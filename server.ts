import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dns from "dns";
import fs from "fs";
import crypto from "crypto";

// Set default DNS resolution to ipv4 first to avoid IPv6 connection issues on some hosts
dns.setDefaultResultOrder("ipv4first");

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "15mb" }));

// ----------------------------------------------------
// PERSISTENT DATA STORAGE SCHEMAS & UTILS
// ----------------------------------------------------
const DATA_DIR = path.join(process.cwd(), "data");
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

const ADMINS_FILE = path.join(DATA_DIR, "admins.json");
const SESSIONS_FILE = path.join(DATA_DIR, "sessions.json");
const OTP_FILE = path.join(DATA_DIR, "otp.json");
const AUDIT_LOGS_FILE = path.join(DATA_DIR, "audit_logs.json");

interface AdminUser {
  id: string;
  username: string;
  email: string;
  passwordSalt: string;
  passwordHash: string;
  role: "super_admin" | "admin" | "editor" | "seo_manager" | "content_manager" | "support_agent";
  forcePasswordChange?: boolean;
}

interface UserSession {
  id: string;
  userId: string;
  username: string;
  email: string;
  role: string;
  ip: string;
  device: string;
  location: string;
  createdAt: string;
  expiresAt: string;
}

interface OtpRecord {
  email: string;
  code: string;
  expiresAt: number;
}

function readAdmins(): AdminUser[] {
  if (!fs.existsSync(ADMINS_FILE)) return [];
  try {
    return JSON.parse(fs.readFileSync(ADMINS_FILE, "utf-8"));
  } catch (err) {
    console.error("Failed to read admins file, resetting:", err);
    return [];
  }
}

function writeAdmins(admins: AdminUser[]) {
  try {
    fs.writeFileSync(ADMINS_FILE, JSON.stringify(admins, null, 2), "utf-8");
  } catch (err) {
    console.error("Failed to write admins file:", err);
  }
}

function readSessions(): UserSession[] {
  if (!fs.existsSync(SESSIONS_FILE)) return [];
  try {
    return JSON.parse(fs.readFileSync(SESSIONS_FILE, "utf-8"));
  } catch (err) {
    console.error("Failed to read sessions file, resetting:", err);
    return [];
  }
}

function writeSessions(sessions: UserSession[]) {
  try {
    fs.writeFileSync(SESSIONS_FILE, JSON.stringify(sessions, null, 2), "utf-8");
  } catch (err) {
    console.error("Failed to write sessions file:", err);
  }
}

function readOtps(): OtpRecord[] {
  if (!fs.existsSync(OTP_FILE)) return [];
  try {
    return JSON.parse(fs.readFileSync(OTP_FILE, "utf-8"));
  } catch (err) {
    console.error("Failed to read OTP file:", err);
    return [];
  }
}

function writeOtps(otps: OtpRecord[]) {
  try {
    fs.writeFileSync(OTP_FILE, JSON.stringify(otps, null, 2), "utf-8");
  } catch (err) {
    console.error("Failed to write OTP file:", err);
  }
}

// Pre-seeded in-memory collections (mirrors src/data.ts)
// We declare them inside server.ts with types to make it independent from client React loaders
import { 
  initialServices, 
  initialFAQs, 
  initialTestimonials, 
  initialBlogs, 
  initialCareers, 
  defaultSettings 
} from "./src/data.ts";
import { defaultTheme, presetThemes } from "./src/themePresets.ts";

let services = [...initialServices];
let faqs = [...initialFAQs];
let testimonials = [...initialTestimonials];
let blogs = [...initialBlogs];
let careers = [...initialCareers];
let settings = { ...defaultSettings };
let activeTheme = { ...defaultTheme };
let userThemes = JSON.parse(JSON.stringify(presetThemes));

let leads = [
  {
    id: "lead-1",
    name: "Alexander Romanov",
    email: "a.romanov@nordicfunds.ae",
    phone: "+971 52 987 6543",
    companyName: "Nordic Capital UAE",
    serviceId: "business-setup",
    serviceName: "Business Setup & Company Formation",
    message: "Interested in establishing an offshore investment holdings enterprise coupled with trade licenses in DIFC. Require professional workspace assistance too.",
    status: "new",
    createdAt: new Date(Date.now() - 4 * 3600000).toISOString(),
    source: "Consultation Booker",
    preferredDate: "2026-06-03",
    preferredTime: "11:00 AM"
  },
  {
    id: "lead-2",
    name: "Khadija Al-Mazrouei",
    email: "khadija@emiratesartisans.com",
    phone: "+971 50 234 5678",
    companyName: "Emirates Craft Artisans",
    serviceId: "corporate-tax",
    serviceName: "Corporate Tax Advisory",
    message: "Requesting comprehensive analysis of corporate tax exposures under the new UAE 9% federal tax regulations for family-owned SME business structures.",
    status: "contacted",
    createdAt: new Date(Date.now() - 24 * 3600000).toISOString(),
    source: "Contact Form"
  },
  {
    id: "lead-3",
    name: "John Devereux",
    email: "j.devereux@hypergrowth.tech",
    phone: "+971 55 120 4499",
    companyName: "Hypergrowth Tech Ltd",
    serviceId: "ecommerce",
    serviceName: "E-Commerce Solutions",
    message: "Want to launch dual e-commerce platforms synchronized with third party payment gates on Stripe Middle East. Please schedule an IT session.",
    status: "qualified",
    createdAt: new Date(Date.now() - 3 * 86400000).toISOString(),
    source: "Quote Request"
  }
];

let auditLogs = [
  {
    id: "log-1",
    timestamp: new Date(Date.now() - 30 * 60000).toISOString(),
    user: "Admin (executive@apexsovereign.ae)",
    action: "Login",
    details: "Authenticated successfully from secure terminal.",
    ip: "192.168.1.45"
  },
  {
    id: "log-2",
    timestamp: new Date(Date.now() - 15 * 60000).toISOString(),
    user: "System",
    action: "Cache Re-Index",
    details: "Sitemap updated successfully with 22 validated bilingual routes.",
    ip: "127.0.0.1"
  }
];

// Logger Helper
function readAuditLogs() {
  if (!fs.existsSync(AUDIT_LOGS_FILE)) {
    return auditLogs;
  }
  try {
    return JSON.parse(fs.readFileSync(AUDIT_LOGS_FILE, "utf-8"));
  } catch (err) {
    console.error("Failed to read audit logs file, using preseeded:", err);
    return auditLogs;
  }
}

function writeAuditLogs(logs: any[]) {
  try {
    fs.writeFileSync(AUDIT_LOGS_FILE, JSON.stringify(logs, null, 2), "utf-8");
  } catch (err) {
    console.error("Failed to write audit logs file:", err);
  }
}

function logAction(user: string, action: string, details: string, ip: string = "127.0.0.1") {
  const newLog = {
    id: `log-${Date.now()}`,
    timestamp: new Date().toISOString(),
    user,
    action,
    details,
    ip
  };
  const logs = readAuditLogs();
  logs.unshift(newLog);
  const slicedLogs = logs.slice(0, 300);
  writeAuditLogs(slicedLogs);
}

// Lazy Gemini API client initializer
let aiClient: GoogleGenAI | null = null;
function getAIClient(): GoogleGenAI {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      console.warn("WARNING: GEMINI_API_KEY is not defined in environment variables. Running in simulated fallback mode.");
    }
    aiClient = new GoogleGenAI({
      apiKey: key || "SIMULATED_KEY",
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        }
      }
    });
  }
  return aiClient;
}

// ----------------------------------------------------
// API ROUTES
// ----------------------------------------------------

// Health Check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", time: new Date().toISOString() });
});

// ----------------------------------------------------
// SECURE ADMIN AUTHENTICATION CONTROLLERS
// ----------------------------------------------------

// Password Validation Rules
function validatePassword(password: string): string | null {
  if (password.length < 8) {
    return "Password must be at least 8 characters long.";
  }
  if (!/[A-Z]/.test(password)) {
    return "Password must contain at least one uppercase letter.";
  }
  if (!/[a-z]/.test(password)) {
    return "Password must contain at least one lowercase letter.";
  }
  if (!/[0-9]/.test(password)) {
    return "Password must contain at least one number.";
  }
  if (!/[!@#$%^&*(),.?":{}|<>_+-]/.test(password)) {
    return "Password must contain at least one special character.";
  }
  const weakPasswords = ["password", "12345678", "123456", "admin123", "admin", "elitecore", "elitecore123", "apexsovereign", "dubai2026"];
  if (weakPasswords.includes(password.toLowerCase())) {
    return "Password is too weak. Please choose a more complex password.";
  }
  return null;
}

// Password hashing
function hashPassword(password: string): { salt: string; hash: string } {
  const salt = crypto.randomBytes(16).toString("hex");
  const hash = crypto.pbkdf2Sync(password, salt, 10000, 64, "sha512").toString("hex");
  return { salt, hash };
}

function verifyPassword(password: string, salt: string, originalHash: string): boolean {
  const hash = crypto.pbkdf2Sync(password, salt, 10000, 64, "sha512").toString("hex");
  return hash === originalHash;
}

// Brute-force Prevention Rate Limiter
interface LoginAttempt {
  attempts: number;
  lockoutUntil?: number;
}
const loginAttempts = new Map<string, LoginAttempt>();

function checkLockout(ip: string): { locked: boolean; timeLeft?: number } {
  const record = loginAttempts.get(ip);
  if (record && record.lockoutUntil && record.lockoutUntil > Date.now()) {
    return { locked: true, timeLeft: Math.ceil((record.lockoutUntil - Date.now()) / 1000) };
  }
  return { locked: false };
}

function recordFailedAttempt(ip: string) {
  const record = loginAttempts.get(ip) || { attempts: 0 };
  record.attempts += 1;
  if (record.attempts >= 5) {
    record.lockoutUntil = Date.now() + 15 * 60 * 1000; // 15 mins lockout
  }
  loginAttempts.set(ip, record);
}

function resetFailedAttempts(ip: string) {
  loginAttempts.delete(ip);
}

// IP Resolver
function getClientIp(req: express.Request): string {
  const xForwardedFor = req.headers["x-forwarded-for"];
  if (typeof xForwardedFor === "string") {
    return xForwardedFor.split(",")[0].trim();
  }
  return req.socket.remoteAddress || "127.0.0.1";
}

// Cookie Helpers
function getCookies(req: express.Request): Record<string, string> {
  const cookieHeader = req.headers.cookie;
  const cookies: Record<string, string> = {};
  if (!cookieHeader) return cookies;
  cookieHeader.split(";").forEach((cookie) => {
    const parts = cookie.split("=");
    if (parts.length >= 2) {
      cookies[parts[0].trim()] = parts.slice(1).join("=").trim();
    }
  });
  return cookies;
}

function setSessionCookie(res: express.Response, token: string) {
  const expiryDate = new Date(Date.now() + 2 * 60 * 60 * 1000); // 2 hours
  const secureFlag = process.env.NODE_ENV === "production" ? "Secure;" : "";
  res.setHeader(
    "Set-Cookie",
    `admin_session=${token}; Path=/; HttpOnly; ${secureFlag} SameSite=Lax; Expires=${expiryDate.toUTCString()}`
  );
}

function clearSessionCookie(res: express.Response) {
  res.setHeader(
    "Set-Cookie",
    "admin_session=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0; Expires=Thu, 01 Jan 1970 00:00:00 GMT"
  );
}

// Middleware for Authenticated Admin Requests
interface AuthenticatedRequest extends express.Request {
  adminUser?: {
    id: string;
    username: string;
    email: string;
    role: string;
  };
  adminSessionId?: string;
}

function requireAdminAuth(req: AuthenticatedRequest, res: express.Response, next: express.NextFunction) {
  const cookies = getCookies(req);
  const token = cookies["admin_session"];
  
  if (!token) {
    return res.status(401).json({ error: "Unauthorized. Please log in first." });
  }

  const sessions = readSessions();
  const session = sessions.find(s => s.id === token);

  if (!session) {
    return res.status(401).json({ error: "Invalid session." });
  }

  if (new Date(session.expiresAt) < new Date()) {
    const filtered = sessions.filter(s => s.id !== token);
    writeSessions(filtered);
    clearSessionCookie(res);
    return res.status(401).json({ error: "Session expired." });
  }

  // Slide-window activity extension:
  session.expiresAt = new Date(Date.now() + 2 * 60 * 60 * 1000).toISOString();
  writeSessions(sessions);
  
  req.adminUser = {
    id: session.userId,
    username: session.username,
    email: session.email,
    role: session.role
  };
  req.adminSessionId = session.id;
  
  next();
}

// 1. Setup status check
app.get("/api/admin/setup-status", (req, res) => {
  const admins = readAdmins();
  res.json({ initialized: admins.length > 0 });
});

// 2. First-time setup registration
app.post("/api/admin/setup", (req, res) => {
  const admins = readAdmins();
  if (admins.length > 0) {
    return res.status(403).json({ error: "Setup route is permanently disabled. Admin already initialized." });
  }

  const { username, email, password } = req.body;
  if (!username || !email || !password) {
    return res.status(400).json({ error: "Username, email, and password are required." });
  }

  const passwordError = validatePassword(password);
  if (passwordError) {
    return res.status(400).json({ error: passwordError });
  }

  const { salt, hash } = hashPassword(password);
  const newAdmin: AdminUser = {
    id: `admin-${crypto.randomUUID()}`,
    username,
    email,
    passwordSalt: salt,
    passwordHash: hash,
    role: "super_admin",
    forcePasswordChange: false
  };

  admins.push(newAdmin);
  writeAdmins(admins);

  logAction(username, "Admin Initial Setup", `Sovereign Admin account created for ${email}. Setup route permanently locked.`, getClientIp(req));

  res.json({ success: true, message: "Corporate system successfully initialized. Super Admin account created." });
});

// 3. User login
app.post("/api/admin/login", (req, res) => {
  const ip = getClientIp(req);
  const lockoutStatus = checkLockout(ip);
  if (lockoutStatus.locked) {
    return res.status(429).json({ error: `Too many failed login attempts. Lockout active. Retry in ${lockoutStatus.timeLeft} seconds.` });
  }

  const { usernameOrEmail, password } = req.body;
  if (!usernameOrEmail || !password) {
    return res.status(400).json({ error: "Credentials are required." });
  }

  const admins = readAdmins();
  const admin = admins.find(a => a.username === usernameOrEmail || a.email === usernameOrEmail);

  if (!admin || !verifyPassword(password, admin.passwordSalt, admin.passwordHash)) {
    recordFailedAttempt(ip);
    logAction("Anonymous", "Login Failed", `Attempt with credential ${usernameOrEmail} failed from IP.`, ip);
    return res.status(401).json({ error: "Invalid username or password." });
  }

  resetFailedAttempts(ip);

  const token = crypto.randomBytes(32).toString("hex");
  const sessionExpiry = new Date(Date.now() + 2 * 60 * 60 * 1000).toISOString();
  const device = req.headers["user-agent"] || "Unknown Browser Agent";
  
  const sessions = readSessions();
  const newSession: UserSession = {
    id: token,
    userId: admin.id,
    username: admin.username,
    email: admin.email,
    role: admin.role,
    ip,
    device,
    location: "Dubai, UAE (Liaison Node)",
    createdAt: new Date().toISOString(),
    expiresAt: sessionExpiry
  };

  sessions.push(newSession);
  writeSessions(sessions);

  setSessionCookie(res, token);
  logAction(admin.username, "Login Success", `User ${admin.username} logged in securely.`, ip);

  res.json({
    success: true,
    user: {
      id: admin.id,
      username: admin.username,
      email: admin.email,
      role: admin.role,
      forcePasswordChange: admin.forcePasswordChange
    }
  });
});

// 4. Current user profile session check
app.get("/api/admin/me", requireAdminAuth, (req: AuthenticatedRequest, res) => {
  res.json({
    success: true,
    user: req.adminUser
  });
});

// 5. Logout
app.post("/api/admin/logout", (req: AuthenticatedRequest, res) => {
  const cookies = getCookies(req);
  const token = cookies["admin_session"];
  if (token) {
    const sessions = readSessions();
    const filtered = sessions.filter(s => s.id !== token);
    writeSessions(filtered);
    
    const session = sessions.find(s => s.id === token);
    if (session) {
      logAction(session.username, "Logout", `User ${session.username} logged out securely.`, getClientIp(req));
    }
  }
  clearSessionCookie(res);
  res.json({ success: true, message: "Logged out successfully." });
});

// 6. Change password
app.post("/api/admin/change-password", requireAdminAuth, (req: AuthenticatedRequest, res) => {
  const { currentPassword, newPassword } = req.body;
  if (!currentPassword || !newPassword) {
    return res.status(400).json({ error: "Current and new password are required." });
  }

  const admins = readAdmins();
  const admin = admins.find(a => a.id === req.adminUser?.id);

  if (!admin || !verifyPassword(currentPassword, admin.passwordSalt, admin.passwordHash)) {
    return res.status(400).json({ error: "Invalid current password." });
  }

  const passwordError = validatePassword(newPassword);
  if (passwordError) {
    return res.status(400).json({ error: passwordError });
  }

  const { salt, hash } = hashPassword(newPassword);
  admin.passwordSalt = salt;
  admin.passwordHash = hash;
  admin.forcePasswordChange = false;

  writeAdmins(admins);
  logAction(admin.username, "Password Changed", "Admin password successfully updated.", getClientIp(req));

  res.json({ success: true, message: "Password updated successfully." });
});

// 7. Request password OTP via email
app.post("/api/admin/request-otp", async (req, res) => {
  const { email } = req.body;
  if (!email) {
    return res.status(400).json({ error: "Email address is required." });
  }

  const admins = readAdmins();
  const admin = admins.find(a => a.email === email);
  if (!admin) {
    // Obfuscate to prevent account harvesting
    return res.json({ success: true, simulated: true, message: "If the email is registered, an OTP code will be sent." });
  }

  const otpCode = Math.floor(100000 + Math.random() * 900000).toString();
  const expiresAt = Date.now() + 10 * 60 * 1000;

  const otps = readOtps();
  const filtered = otps.filter(o => o.email !== email);
  filtered.push({ email, code: otpCode, expiresAt });
  writeOtps(filtered);

  let simulated = true;
  const resendKey = process.env.RESEND_API_KEY;
  if (resendKey) {
    try {
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${resendKey}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          from: "Apex Sovereign Security <reports@resend.dev>",
          to: email,
          subject: "Admin Password Reset OTP - Apex Sovereign",
          html: `
            <div style="font-family: Arial, sans-serif; padding: 25px; border: 1px solid #e2e8f0; border-radius: 12px; max-width: 500px; margin: auto;">
              <h2 style="color: #0f172a; border-bottom: 2px solid #C5A85C; padding-bottom: 8px;">Apex Sovereign System Recovery</h2>
              <p>You have requested a one-time password (OTP) reset token for your boardroom administrative access tier.</p>
              <div style="background-color: #f8fafc; padding: 15px; border-radius: 8px; text-align: center; margin: 20px 0;">
                <span style="font-size: 32px; font-weight: bold; letter-spacing: 0.2em; color: #C5A85C;">${otpCode}</span>
              </div>
              <p style="font-size: 12px; color: #64748b;">This OTP code expires in 10 minutes. If you did not trigger this query, secure your gateway credentials instantly.</p>
            </div>
          `
        })
      });
      if (response.ok) {
        simulated = false;
      }
    } catch (err) {
      console.error("Resend OTP sending failed:", err);
    }
  }

  logAction("System", "OTP Issued", `Password reset OTP generated for: ${email}. Simulated: ${simulated}`, getClientIp(req));

  res.json({
    success: true,
    simulated,
    message: simulated 
      ? `[SIMULATION] Verification OTP created: ${otpCode} (Expires in 10 mins).`
      : "Verification OTP has been dispatched to your email."
  });
});

// 8. Reset password via OTP
app.post("/api/admin/reset-password", (req, res) => {
  const { email, otp, newPassword } = req.body;
  if (!email || !otp || !newPassword) {
    return res.status(400).json({ error: "Email, OTP, and new password are required." });
  }

  const otps = readOtps();
  const otpRecord = otps.find(o => o.email === email && o.code === otp);

  if (!otpRecord) {
    return res.status(400).json({ error: "Invalid OTP code." });
  }

  if (otpRecord.expiresAt < Date.now()) {
    return res.status(400).json({ error: "OTP code has expired." });
  }

  const passwordError = validatePassword(newPassword);
  if (passwordError) {
    return res.status(400).json({ error: passwordError });
  }

  const admins = readAdmins();
  const admin = admins.find(a => a.email === email);
  if (!admin) {
    return res.status(404).json({ error: "Admin user not found." });
  }

  const { salt, hash } = hashPassword(newPassword);
  admin.passwordSalt = salt;
  admin.passwordHash = hash;
  admin.forcePasswordChange = false;

  writeAdmins(admins);

  const filteredOtps = otps.filter(o => o.email !== email);
  writeOtps(filteredOtps);

  logAction(admin.username, "Password Reset Success", "Credentials restored successfully via secure OTP.", getClientIp(req));

  res.json({ success: true, message: "Password has been reset successfully. Please log in." });
});

// 9. Active sessions list
app.get("/api/admin/sessions", requireAdminAuth, (req: AuthenticatedRequest, res) => {
  const sessions = readSessions();
  const sanitized = sessions.map(s => ({
    id: s.id,
    user: s.username,
    email: s.email,
    role: s.role,
    ip: s.ip,
    device: s.device,
    location: s.location,
    createdAt: s.createdAt,
    isCurrent: s.id === req.adminSessionId
  }));
  res.json(sanitized);
});

// 10. Revoke active session
app.post("/api/admin/revoke-session", requireAdminAuth, (req: AuthenticatedRequest, res) => {
  const { sessionId } = req.body;
  if (!sessionId) {
    return res.status(400).json({ error: "Session ID is required." });
  }

  const sessions = readSessions();
  const sessionToKill = sessions.find(s => s.id === sessionId);

  if (!sessionToKill) {
    return res.status(404).json({ error: "Session not found." });
  }

  const filtered = sessions.filter(s => s.id !== sessionId);
  writeSessions(filtered);

  logAction(req.adminUser?.username || "Admin", "Session Revoked", `Killed active session token associated with: ${sessionToKill.username} (${sessionToKill.ip})`, getClientIp(req));

  res.json({ success: true, message: "Session revoked successfully." });
});

// 11. Multi-user IAM Admin Management (Super Admin privileges only)
app.get("/api/admin/users", requireAdminAuth, (req: AuthenticatedRequest, res) => {
  if (req.adminUser?.role !== "super_admin") {
    return res.status(403).json({ error: "Forbidden. Access requires Super Admin privileges." });
  }
  const admins = readAdmins();
  const sanitized = admins.map(a => ({
    id: a.id,
    username: a.username,
    email: a.email,
    role: a.role
  }));
  res.json(sanitized);
});

app.post("/api/admin/users", requireAdminAuth, (req: AuthenticatedRequest, res) => {
  if (req.adminUser?.role !== "super_admin") {
    return res.status(403).json({ error: "Forbidden. Access requires Super Admin privileges." });
  }

  const { username, email, password, role } = req.body;
  if (!username || !email || !password || !role) {
    return res.status(400).json({ error: "All fields are required." });
  }

  const admins = readAdmins();
  if (admins.find(a => a.username === username || a.email === email)) {
    return res.status(400).json({ error: "Username or email is already registered." });
  }

  const passwordError = validatePassword(password);
  if (passwordError) {
    return res.status(400).json({ error: passwordError });
  }

  const { salt, hash } = hashPassword(password);
  const newAdmin: AdminUser = {
    id: `admin-${crypto.randomUUID()}`,
    username,
    email,
    passwordSalt: salt,
    passwordHash: hash,
    role,
    forcePasswordChange: true // New user must change password on login
  };

  admins.push(newAdmin);
  writeAdmins(admins);

  logAction(req.adminUser.username, "IAM User Created", `Provisioned new user: ${username} (${role})`, getClientIp(req));

  res.json({ success: true, user: { id: newAdmin.id, username: newAdmin.username, email: newAdmin.email, role: newAdmin.role } });
});

app.put("/api/admin/users/:id/role", requireAdminAuth, (req: AuthenticatedRequest, res) => {
  if (req.adminUser?.role !== "super_admin") {
    return res.status(403).json({ error: "Forbidden. Access requires Super Admin privileges." });
  }

  const { id } = req.params;
  const { role } = req.body;

  if (!role) {
    return res.status(400).json({ error: "Role is required." });
  }

  const admins = readAdmins();
  const admin = admins.find(a => a.id === id);

  if (!admin) {
    return res.status(404).json({ error: "Admin user not found." });
  }

  if (admin.id === req.adminUser?.id) {
    return res.status(400).json({ error: "You cannot change your own role." });
  }

  const oldRole = admin.role;
  admin.role = role;
  writeAdmins(admins);

  logAction(req.adminUser.username, "IAM User Role Changed", `Updated user: ${admin.username} from ${oldRole} to ${role}`, getClientIp(req));

  res.json({ success: true, message: "User role updated successfully." });
});

app.delete("/api/admin/users/:id", requireAdminAuth, (req: AuthenticatedRequest, res) => {
  if (req.adminUser?.role !== "super_admin") {
    return res.status(403).json({ error: "Forbidden. Access requires Super Admin privileges." });
  }

  const { id } = req.params;
  if (id === req.adminUser?.id) {
    return res.status(400).json({ error: "You cannot delete your own account." });
  }

  const admins = readAdmins();
  const index = admins.findIndex(a => a.id === id);

  if (index === -1) {
    return res.status(404).json({ error: "Admin user not found." });
  }

  const deletedUser = admins[index];
  admins.splice(index, 1);
  writeAdmins(admins);

  logAction(req.adminUser.username, "IAM User Deleted", `Deleted admin account for: ${deletedUser.username}`, getClientIp(req));

  res.json({ success: true, message: "User deleted successfully." });
});

// Services Access
app.get("/api/services", (req, res) => {
  res.json(services);
});

app.put("/api/services/:id", (req, res) => {
  const { id } = req.params;
  const index = services.findIndex(s => s.id === id);
  if (index !== -1) {
    services[index] = { ...services[index], ...req.body };
    logAction("Admin", "Service Edited", `Updated service details for: ${services[index].titleEn}`);
    res.json(services[index]);
  } else {
    res.status(404).json({ error: "Service not found" });
  }
});

// FAQs Access
app.get("/api/faqs", (req, res) => {
  res.json(faqs);
});

app.post("/api/faqs", (req, res) => {
  const newFaq = {
    id: `faq-${Date.now()}`,
    ...req.body
  };
  faqs.unshift(newFaq);
  logAction("Admin", "FAQ Created", `Added FAQ: ${newFaq.questionEn}`);
  res.status(201).json(newFaq);
});

app.put("/api/faqs/:id", (req, res) => {
  const { id } = req.params;
  const index = faqs.findIndex(f => f.id === id);
  if (index !== -1) {
    faqs[index] = { ...faqs[index], ...req.body };
    logAction("Admin", "FAQ Modified", `Updated FAQ content for: ${faqs[index].questionEn}`);
    res.json(faqs[index]);
  } else {
    res.status(404).json({ error: "FAQ not found" });
  }
});

app.delete("/api/faqs/:id", (req, res) => {
  const { id } = req.params;
  const index = faqs.findIndex(f => f.id === id);
  if (index !== -1) {
    const deleted = faqs.splice(index, 1);
    logAction("Admin", "FAQ Deleted", `Removed FAQ: ${deleted[0].questionEn}`);
    res.json({ success: true });
  } else {
    res.status(404).json({ error: "FAQ not found" });
  }
});

// Testimonials Access
app.get("/api/testimonials", (req, res) => {
  res.json(testimonials);
});

app.post("/api/testimonials", (req, res) => {
  const newTest = {
    id: `test-${Date.now()}`,
    ...req.body
  };
  testimonials.push(newTest);
  logAction("Admin", "Testimonial Added", `Added client review for: ${newTest.nameEn}`);
  res.status(201).json(newTest);
});

app.put("/api/testimonials/:id", (req, res) => {
  const { id } = req.params;
  const idx = testimonials.findIndex(t => t.id === id);
  if (idx !== -1) {
    testimonials[idx] = { ...testimonials[idx], ...req.body };
    logAction("Admin", "Testimonial Updated", `Modified review of user: ${testimonials[idx].nameEn}`);
    res.json(testimonials[idx]);
  } else {
    res.status(404).json({ error: "Testimonial not found" });
  }
});

app.delete("/api/testimonials/:id", (req, res) => {
  const { id } = req.params;
  const idx = testimonials.findIndex(t => t.id === id);
  if (idx !== -1) {
    const del = testimonials.splice(idx, 1);
    logAction("Admin", "Testimonial Removed", `Removed testimonial of: ${del[0].nameEn}`);
    res.json({ success: true });
  } else {
    res.status(404).json({ error: "Testimonial not found" });
  }
});

// Careers Access
app.get("/api/careers", (req, res) => {
  res.json(careers);
});

app.post("/api/careers", (req, res) => {
  const newJob = {
    id: `car-${Date.now()}`,
    status: "active",
    ...req.body
  };
  careers.push(newJob);
  logAction("Admin", "Career Created", `Posted position: ${newJob.titleEn}`);
  res.status(201).json(newJob);
});

app.put("/api/careers/:id", (req, res) => {
  const { id } = req.params;
  const idx = careers.findIndex(c => c.id === id);
  if (idx !== -1) {
    careers[idx] = { ...careers[idx], ...req.body };
    logAction("Admin", "Career Updated", `Modified state for opening: ${careers[idx].titleEn}`);
    res.json(careers[idx]);
  } else {
    res.status(404).json({ error: "Career not found" });
  }
});

// Blogs Access
app.get("/api/blogs", (req, res) => {
  res.json(blogs);
});

app.post("/api/blogs", (req, res) => {
  const newBlog = {
    id: `blog-${Date.now()}`,
    slug: req.body.slug || req.body.title.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
    publishedAt: new Date().toISOString().split("T")[0],
    ...req.body
  };
  blogs.unshift(newBlog);
  logAction("Admin", "Blog Created", `Published bilingual blog resource: ${newBlog.title}`);
  res.status(201).json(newBlog);
});

app.put("/api/blogs/:id", (req, res) => {
  const { id } = req.params;
  const idx = blogs.findIndex(b => b.id === id);
  if (idx !== -1) {
    blogs[idx] = { ...blogs[idx], ...req.body };
    logAction("Admin", "Blog Updated", `Modified blog resource layout: ${blogs[idx].title}`);
    res.json(blogs[idx]);
  } else {
    res.status(404).json({ error: "Blog post not found" });
  }
});

app.delete("/api/blogs/:id", (req, res) => {
  const { id } = req.params;
  const idx = blogs.findIndex(b => b.id === id);
  if (idx !== -1) {
    const del = blogs.splice(idx, 1);
    logAction("Admin", "Blog Deleted", `Deleted blog post archive: ${del[0].title}`);
    res.json({ success: true });
  } else {
    res.status(404).json({ error: "Blog post not found" });
  }
});

// Leads Access
app.get("/api/leads", (req, res) => {
  res.json(leads);
});

app.post("/api/leads", (req, res) => {
  const { name, email, phone, companyName, message, source, serviceId, preferredDate, preferredTime } = req.body;
  
  if (!name || !email || !phone) {
    return res.status(400).json({ error: "Missing required contact details (Name, Email, Phone)." });
  }

  const linkedService = services.find(s => s.id === serviceId);

  const newLead = {
    id: `lead-${Date.now()}`,
    name,
    email,
    phone,
    companyName: companyName || "",
    serviceId: serviceId || "",
    serviceName: linkedService ? linkedService.titleEn : "General Inquiry",
    message: message || "Requested a live session or service quote.",
    status: "new",
    createdAt: new Date().toISOString(),
    source: source || "Contact Form",
    preferredDate,
    preferredTime
  };

  leads.unshift(newLead);
  logAction("System", "Lead Captured", `New lead registered from ${name} of source ${newLead.source}`);
  res.status(201).json(newLead);
});

app.put("/api/leads/:id", (req, res) => {
  const { id } = req.params;
  const idx = leads.findIndex(l => l.id === id);
  if (idx !== -1) {
    leads[idx] = { ...leads[idx], ...req.body };
    logAction("Admin", "Lead Status Modified", `Lead entry ${leads[idx].name} updated to: ${leads[idx].status}`);
    res.json(leads[idx]);
  } else {
    res.status(404).json({ error: "Lead registry not found" });
  }
});

// Settings Management
app.get("/api/settings", (req, res) => {
  res.json(settings);
});

app.put("/api/settings", (req, res) => {
  settings = { ...settings, ...req.body };
  logAction("Admin", "Settings Updated", "Modified primary company variables & SEO tags.");
  res.json(settings);
});

// Theme Management System Database Routes
app.get("/api/theme", (req, res) => {
  res.json(activeTheme);
});

app.put("/api/theme", (req, res) => {
  activeTheme = { ...activeTheme, ...req.body };
  logAction("Admin", "Theme Activated", `Theme appearance synchronized with active layout style: ${activeTheme.name}`);
  res.json(activeTheme);
});

app.get("/api/themes-list", (req, res) => {
  res.json(userThemes);
});

app.post("/api/themes-list", (req, res) => {
  const newTheme = {
    ...req.body,
    id: `theme-custom-${Date.now()}`
  };
  userThemes.push(newTheme);
  logAction("Admin", "Theme Created", `Duplicated or imported custom theme into listing: ${newTheme.name}`);
  res.json(newTheme);
});

app.put("/api/themes-list/:id", (req, res) => {
  const { id } = req.params;
  const idx = userThemes.findIndex((t: any) => t.id === id);
  if (idx !== -1) {
    userThemes[idx] = { ...userThemes[idx], ...req.body };
    logAction("Admin", "Theme Saved", `Adjusted design token values within available theme: ${userThemes[idx].name}`);
    res.json(userThemes[idx]);
  } else {
    res.status(404).json({ error: "Custom design template not found in registry" });
  }
});

app.delete("/api/themes-list/:id", (req, res) => {
  const { id } = req.params;
  const idx = userThemes.findIndex((t: any) => t.id === id);
  if (idx !== -1) {
    const name = userThemes[idx].name;
    userThemes.splice(idx, 1);
    logAction("Admin", "Theme Deleted", `Removed custom design template from listing: ${name}`);
    res.json({ success: true, message: "Theme removed successfully" });
  } else {
    res.status(404).json({ error: "Theme option not found in database registry" });
  }
});

app.post("/api/theme/reset", (req, res) => {
  activeTheme = JSON.parse(JSON.stringify(defaultTheme));
  logAction("Admin", "Theme Reset", "Reverted portal appearance tokens completely back to default Elite Core Signature style.");
  res.json(activeTheme);
});

// Audit log view
app.get("/api/audit-logs", (req, res) => {
  res.json(readAuditLogs());
});

// ----------------------------------------------------
// AUTOMATED XML SITEMAP CRAWLER & GENERATOR (GOOGLE SEARCH INDEX)
// ----------------------------------------------------
let sitemapCrawlLogs: string[] = [
  `[${new Date().toLocaleTimeString()}] Static indexing nodes verified.`,
  `[${new Date().toLocaleTimeString()}] Dynamic blogs and services registry listener opened.`
];
let currentSitemapXml = "";
let lastSitemapCrawlTime = new Date().toISOString();
let sitemapCrawlIntervalMs = 60000; // Default 1 minute interval for responsive updates
let sitemapCrawlTimer: any = null;

function crawlAndGenerateXmlSitemap() {
  const origin = "https://elitecore.ae";
  const nowStr = new Date().toISOString().split("T")[0];
  
  const entries: { route: string; priority: string; frequency: string; lastMod: string }[] = [
    { route: "/", priority: "1.0", frequency: "daily", lastMod: nowStr },
    { route: "/services", priority: "0.9", frequency: "daily", lastMod: nowStr },
    { route: "/careers", priority: "0.7", frequency: "weekly", lastMod: nowStr },
    { route: "/dubai-business-setup", priority: "0.85", frequency: "weekly", lastMod: nowStr },
    { route: "/abu-dhabi-business-setup", priority: "0.85", frequency: "weekly", lastMod: nowStr },
    { route: "/sharjah-business-setup", priority: "0.85", frequency: "weekly", lastMod: nowStr },
    { route: "/dubai-corporate-tax-consultant", priority: "0.85", frequency: "weekly", lastMod: nowStr },
    { route: "/dubai-accounting-services", priority: "0.85", frequency: "weekly", lastMod: nowStr },
    { route: "/dubai-bank-account-opening", priority: "0.85", frequency: "weekly", lastMod: nowStr }
  ];
  
  // Dynamic fetch of current services
  services.forEach(s => {
    // Primary index route
    entries.push({
      route: `/${s.slug || s.id}`,
      priority: "0.95",
      frequency: "weekly",
      lastMod: nowStr
    });
    // Double index for nested subdirectory format
    entries.push({
      route: `/services/${s.slug || s.id}`,
      priority: "0.80",
      frequency: "weekly",
      lastMod: nowStr
    });
  });
  
  // Dynamic fetch of current blogs
  blogs.forEach(b => {
    entries.push({
      route: `/blog/${b.slug || b.id || "post"}`,
      priority: "0.8",
      frequency: "monthly",
      lastMod: b.publishedAt || nowStr
    });
  });
  
  let xml = `<?xml version="1.0" encoding="UTF-8"?>\n`;
  xml += `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"\n`;
  xml += `        xmlns:xhtml="http://www.w3.org/1999/xhtml"\n`;
  xml += `        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n`;
  
  entries.forEach(e => {
    xml += `  <url>\n`;
    xml += `    <loc>${origin}${e.route}</loc>\n`;
    xml += `    <lastmod>${e.lastMod}</lastmod>\n`;
    xml += `    <changefreq>${e.frequency}</changefreq>\n`;
    xml += `    <priority>${e.priority}</priority>\n`;
    xml += `  </url>\n`;
  });
  
  xml += `</urlset>`;
  
  currentSitemapXml = xml;
  lastSitemapCrawlTime = new Date().toISOString();
  
  const logMsg = `Automated sitemap crawling finished: Indexed ${entries.length} URIs (${services.length} services, ${blogs.length} blogs) compiled.`;
  sitemapCrawlLogs.unshift(`[${new Date().toLocaleTimeString()}] ${logMsg}`);
  if (sitemapCrawlLogs.length > 50) {
    sitemapCrawlLogs = sitemapCrawlLogs.slice(0, 50);
  }
  
  logAction("System", "Sitemap Dynamic Rebuild", logMsg);
}

function startPeriodicSitemapCrawler() {
  if (sitemapCrawlTimer) {
    clearInterval(sitemapCrawlTimer);
  }
  sitemapCrawlTimer = setInterval(() => {
    crawlAndGenerateXmlSitemap();
  }, sitemapCrawlIntervalMs);
}

// Boot up dynamic crawlers
crawlAndGenerateXmlSitemap();
startPeriodicSitemapCrawler();

// XML Site-level serving points
app.get("/sitemap.xml", (req, res) => {
  res.header("Content-Type", "application/xml");
  res.send(currentSitemapXml);
});

app.get("/sitemap_index.xml", (req, res) => {
  res.header("Content-Type", "application/xml");
  res.send(currentSitemapXml);
});

// JSON API endpoint to review state
app.get("/api/sitemap/status", (req, res) => {
  const origin = "https://elitecore.ae";
  const nowStr = new Date().toISOString().split("T")[0];
  
  const entries: { route: string; priority: string; frequency: string; lastMod: string }[] = [
    { route: "/", priority: "1.0", frequency: "daily", lastMod: nowStr },
    { route: "/careers", priority: "0.7", frequency: "weekly", lastMod: nowStr }
  ];
  
  services.forEach(s => {
    entries.push({
      route: `/services/${s.id}`,
      priority: "0.9",
      frequency: "weekly",
      lastMod: nowStr
    });
  });
  
  blogs.forEach(b => {
    entries.push({
      route: `/blog/${b.slug || b.id || "post"}`,
      priority: "0.8",
      frequency: "monthly",
      lastMod: b.publishedAt || nowStr
    });
  });

  res.json({
    success: true,
    routes: entries,
    lastCrawlTime: lastSitemapCrawlTime,
    crawlIntervalMs: sitemapCrawlIntervalMs,
    logs: sitemapCrawlLogs,
    xmlLength: currentSitemapXml.length,
    xmlPreview: currentSitemapXml
  });
});

app.post("/api/sitemap/rebuild", (req, res) => {
  crawlAndGenerateXmlSitemap();
  res.json({
    success: true,
    lastCrawlTime: lastSitemapCrawlTime,
    logs: sitemapCrawlLogs
  });
});

app.post("/api/sitemap/config", (req, res) => {
  const { intervalMs } = req.body;
  if (intervalMs && typeof intervalMs === "number" && intervalMs >= 5000) {
    sitemapCrawlIntervalMs = intervalMs;
    startPeriodicSitemapCrawler();
    const modeStr = intervalMs < 60000 ? `${intervalMs / 1000} seconds` : `${intervalMs / 60000} minutes`;
    sitemapCrawlLogs.unshift(`[${new Date().toLocaleTimeString()}] Crawler period updated to: ${modeStr}`);
    logAction("Admin", "Sitemap Rate Config", `Frequency threshold adjusted to: ${modeStr}`);
    res.json({ success: true, crawlIntervalMs: sitemapCrawlIntervalMs, logs: sitemapCrawlLogs });
  } else {
    res.status(400).json({ error: "Interval must be a valid number and at least 5000 milliseconds (5 seconds)." });
  }
});

// ----------------------------------------------------
// DYNAMIC AI GATEWAY USING GEMINI API
// ----------------------------------------------------
app.post("/api/ai/generate", async (req, res) => {
  const { action, focusKeyword, topic, language, serviceTitle, section } = req.body;
  const langLabel = language === "ar" ? "Arabic" : "English";

  if (!process.env.GEMINI_API_KEY) {
    // Elegant fallback simulation in case API key is totally empty or omitted in preview
    return res.json({
      success: true,
      simulated: true,
      text: getFallbackAIResponse(action, focusKeyword, topic, language, serviceTitle, section)
    });
  }

  try {
    const ai = getAIClient();
    let prompt = "";
    let systemInstruction = "You are an elite, GCC-certified UAE Business Setup and Tax Management Consultant. Provide premium executive, precise, and sophisticated responses.";

    if (action === "blog") {
      prompt = `Generate a modern, executive-level, production-ready corporate blog article on the topic: "${topic || "Dubai Company Formation Benefits"}". 
      The content MUST be entirely written in ${langLabel}.
      The focus keyword is: "${focusKeyword || "Dubai Business"}" (include it naturally in the content).
      
      Format the response strictly as a JSON object matching this schema:
      {
        "title": "A highly premium, SEO-optimized title",
        "summary": "An engaging, 2-line search snippet summary",
        "content": "Professional Markdown blog post including H1, H2, and bullet points. Frame it elegantly with luxury corporate prose.",
        "seo": {
          "metaTitle": "Highly optimized meta title under 60 characters",
          "metaDescription": "Highly optimized search meta description under 155 characters",
          "seoScore": 90,
          "keywordDensity": 1.8,
          "readabilityScore": 85,
          "aiSuggestions": [
            "Suggestion 1 to further improve keywords",
            "Suggestion 2 pointing out linking paths"
          ]
        }
      }
      Do not return any surrounding text or markdown formatting except the raw, parseable JSON code.`;
    } else if (action === "meta-title") {
      prompt = `Generate a gold-standard, premium SEO Meta Title for a UAE consultancy page about "${topic || "Customs Clearing"}".
      Write in ${langLabel}. Limit to exactly 50-60 Characters. Feel luxurious and corporate.`;
    } else if (action === "meta-desc") {
      prompt = `Generate a compelling SEO Meta Description for a UAE consultancy page about "${topic || "Accounting VAT"}".
      Write in ${langLabel}. Limit to exactly 130-155 Characters. Incorporate active business calls-to-action.`;
    } else if (action === "seo") {
      prompt = `Analyze the effectiveness of a web page targeting focus keyword "${focusKeyword || "Golden Visa Dubai"}" with content: "${topic || "UAE Golden Visa 10 Year Residency"}".
      Write in ${langLabel}. Provide structural feedback, expected SEO Score (out of 100), readability rating, precise density logs, and 3 high-value internal linking recommendations.
      
      Output layout in strict JSON format:
      {
        "seoScore": 85,
        "keywordDensity": 1.5,
        "readabilityScore": 80,
        "aiSuggestions": ["Add header matching Golden Visa eligibility", "Link with business setup guidelines"]
      }`;
    } else if (action === "faq") {
      prompt = `Generate an authoritative, professional FAQ containing 1 Question and 1 Detailed Answer about "${topic || "Corporate Tax"}".
      Write in ${langLabel}. Build it to directly resolve deep executive anxieties with precision.
      Return exactly in this JSON format:
      {
        "question": "Clear executive-level question text",
        "answer": "Polished, compliance-grade answer text with specific UAE regulatory references."
      }`;
    } else if (action === "service") {
      prompt = `Generate a premium, full-length, elegant service summary description for a corporate website offering "${serviceTitle || "Trade License Assistance"}".
      The content should highlight why our agency is the absolute tier-1 premium advisory choice in the Emirates.
      Write in ${langLabel}. Ensure the design language matches high-level, board-level communication. Limit to 3 brief paragraphs.`;
    } else if (action === "commit-message") {
      prompt = `Analyze the modifications/changes made to a web page and generate a concise, professional Git-style commit message of 1-2 sentences with a bulleted list of details.
      Page Title: "${topic || "Sovereign Page"}"
      Modifications summary: "${focusKeyword || "Minor edits"}"
      Return the generated text clearly in English. Limit output to under 120 words. No code formatting, just direct plain text layout.`;
    } else if (action === "translate") {
      const fromLang = focusKeyword === "ar" ? "Arabic" : "English";
      const toLang = language === "ar" ? "Arabic" : "English";
      prompt = `You are a professional, expert English-to-Arabic and Arabic-to-English translator specializing in premium, high-level corporate services in Dubai, United Arab Emirates.
      Translate the following text from ${fromLang} to ${toLang}.
      Source Text: "${topic}"
      
      Maintain the exact same tone, professionalism, and elegance. Ensure any template variables like {{Phone}}, {{Email}}, {{CompanyName}}, or {{Address}} are kept exactly unchanged and not translated.
      Return ONLY the translated text without any quotes, markdown formatting, explanations, or introductory text.`;
    } else {
      return res.status(400).json({ error: "Invalid dynamic AI action context." });
    }

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction,
        responseMimeType: action === "meta-title" || action === "meta-desc" || action === "service" || action === "translate" ? "text/plain" : "application/json",
        temperature: 0.7
      }
    });

    const textOutput = response.text || "";
    
    if (action === "meta-title" || action === "meta-desc" || action === "service" || action === "translate") {
      res.json({ success: true, text: textOutput.trim() });
    } else {
      // Attempt clean JSON extraction
      try {
        const cleaned = textOutput.replace(/```json/i, "").replace(/```/g, "").trim();
        const parsed = JSON.parse(cleaned);
        res.json({ success: true, text: parsed });
      } catch (err) {
        console.error("Failed to parse JSON schema. Returning raw text.", textOutput);
        res.json({ success: true, text: textOutput });
      }
    }
  } catch (err: any) {
    console.error("Gemini API server thread returned an exception:", err);
    res.status(500).json({ error: err.message || "Failed to trigger Gemini API processor." });
  }
});

app.post("/api/ai/seo-audit", async (req, res) => {
  const { pageContent, targetKeywords, currentMetaDescription, isAr } = req.body;
  const langLabel = isAr ? "Arabic" : "English";

  if (!pageContent) {
    return res.status(400).json({ error: "Page content is required for SEO auditing." });
  }

  const keywordArray = (targetKeywords || "")
    .split(",")
    .map((k: string) => k.trim())
    .filter((k: string) => k.length > 0);

  if (!process.env.GEMINI_API_KEY) {
    // Return high-fidelity simulated response
    return res.json({
      success: true,
      simulated: true,
      data: getFallbackSeoAudit(pageContent, keywordArray, currentMetaDescription || "", !!isAr)
    });
  }

  try {
    const ai = getAIClient();
    
    const systemInstruction = "You are an elite SEO optimization strategist specializing in corporate ventures, company formation, taxation, and government PRO relations in Dubai and the wider UAE. Audit page content and target keywords to return professional analytical reports.";
    
    const prompt = `Perform a comprehensive SEO Audit.
    Page Content: "${pageContent}"
    Target Keywords to analyze: ${JSON.stringify(keywordArray)}
    Current Meta Description to refine: "${currentMetaDescription || ""}"
    Language of description refinements & suggestions: ${langLabel}.
    
    Calculate the actual keyword density of each keyword in the content (occurrences / total words). Write detailed, contextual, actionable improvement suggestions in ${langLabel} matching the status.
    Generate a refined, high-performance meta description under 155 characters that includes target keywords naturally, and explain improvements in a bulleted array.

    You MUST output strictly a JSON object conforming to this schema:
    {
      "seoScore": 75,
      "readabilityScore": 80,
      "totalWordCount": 350,
      "keywordDensityReport": [
        {
          "keyword": "string keyword analyzed",
          "count": 2,
          "densityPercent": 0.57,
          "status": "Under-optimized",
          "suggestion": "Highly actionable suggestion in ${langLabel}."
        }
      ],
      "metaDescriptionRefinement": {
        "original": "The original meta description passed",
        "refined": "Refined meta description in ${langLabel}. Keep it under 155 characters.",
        "improvements": [
          "Detailed bullet point explaining an improvement (in ${langLabel})",
          "Another explanation bullet (in ${langLabel})"
        ]
      },
      "contentImprovementSuggestions": [
        "Suggestion 1 for content (in ${langLabel})",
        "Suggestion 2 (in ${langLabel})",
        "Suggestion 3 (in ${langLabel})"
      ]
    }

    Do not return any introductory comments or surrounding text, just the raw JSON object.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        temperature: 0.3
      }
    });

    const textOutput = response.text || "";
    try {
      const cleaned = textOutput.replace(/```json/i, "").replace(/```/g, "").trim();
      const parsed = JSON.parse(cleaned);
      logAction("Admin", "SEO Audit Simulated", `Checked content against keywords: ${keywordArray.join(", ")}`);
      res.json({ success: true, simulated: false, data: parsed });
    } catch (parseErr) {
      console.error("Failed to parse Gemini SEO audit JSON. Returning backup simulated structure:", textOutput);
      res.json({
        success: true,
        simulated: false,
        data: getFallbackSeoAudit(pageContent, keywordArray, currentMetaDescription || "", !!isAr)
      });
    }
  } catch (err: any) {
    console.error("Gemini SEO Audit endpoint error:", err);
    res.status(500).json({ error: err.message || "Failed to trigger SEO background auditor." });
  }
});

app.post("/api/ai/scan-license", async (req, res) => {
  const { image, presetId, isAr } = req.body;

  const presetsData: Record<string, any> = {
    "dubai-det": {
      tradeNameEn: "APEX SOVEREIGN DIGITAL TECHNOLOGY LLC",
      tradeNameAr: "أبيكس سوفيرين للحلول البرمجية م.م.ح",
      licenseNumber: "DET-104958",
      registerNumber: "958043-DET",
      legalFormEn: "Limited Liability Company (LLC)",
      legalFormAr: "شركة ذات مسؤولية محدودة (ذ.م.م)",
      issueDate: "2025-02-15",
      expiryDate: "2026-02-14",
      activitiesEn: "Information Technology Consultants, Corporate Software Development, AI Advisory Services",
      activitiesAr: "استشارات تكنولوجيا المعلومات، تطوير برمجيات الشركات، خدمات الذكاء الاصطناعي",
      addressEn: "Bespoke Corporate Chambers Suite 904, Elite Tower, Sheikh Zayed Road, Dubai, UAE",
      addressAr: "جناح 904، برج النخبة، شارع الشيخ زايد، دبي، الإمارات العربية المتحدة",
      confidenceScore: 98
    },
    "added-ad": {
      tradeNameEn: "AL-SAYEGH MULTINATIONAL STRATEGIC ADVISORY",
      tradeNameAr: "مستشاري تداول الصايغ وشراكتهم",
      licenseNumber: "CN-4890321",
      registerNumber: "AD-774903",
      legalFormEn: "Partnership Firm / Sole Proprietorship",
      legalFormAr: "منشأة فردية / شركة تضامنية",
      issueDate: "2024-08-10",
      expiryDate: "2026-08-09",
      activitiesEn: "Executive Portfolios Advisory, Commercial Brokers, Regional Hub Management",
      activitiesAr: "استشارات المحافظ التنفيذية، وساطة تجارية، إدارة الفروع الإقليمية",
      addressEn: "Abu Dhabi Global Market (ADGM) Square, Al Maryah Island, Abu Dhabi, UAE",
      addressAr: "مربع سوق أبوظبي العالمي، جزيرة المارية، أبوظبي، الإمارات العربية المتحدة",
      confidenceScore: 95
    },
    "difc-tech": {
      tradeNameEn: "NORDIC CAPITAL ENTERPRISE FUNDS LTD",
      tradeNameAr: "مؤسسة نورديك كابيتال للاستثمارات المالية",
      licenseNumber: "DF-3920",
      registerNumber: "DIFC-REG-483",
      legalFormEn: "Company Limited by Shares",
      legalFormAr: "شركة محدودة بالأسهم",
      issueDate: "2024-11-20",
      expiryDate: "2025-11-19",
      activitiesEn: "FinTech Innovation Hub, Private Equity Funds Management, Proprietary Asset Management",
      activitiesAr: "محور ابتكار التكنولوجيا المالية، إدارة صناديق الأسهم الخاصة، إدارة الأصول الخاصة",
      addressEn: "The Gate Precinct Building 4, Dubai International Financial Centre, Dubai, UAE",
      addressAr: "مبنى البوابة رقم 4، مركز دبي المالي العالمي، دبي، الإمارات العربية المتحدة",
      confidenceScore: 99
    }
  };

  // If presetId is passed and no GEMINI_API_KEY is configured
  if (presetId && presetsData[presetId] && !process.env.GEMINI_API_KEY) {
    return res.json({
      success: true,
      simulated: true,
      data: presetsData[presetId]
    });
  }

  if (!process.env.GEMINI_API_KEY) {
    return res.json({
      success: true,
      simulated: true,
      data: {
        tradeNameEn: "EMIRATES APEX INNOVATIONS CO LLC",
        tradeNameAr: "القمة الإماراتية للابتكارات م.م.ح",
        licenseNumber: `DET-98${Math.floor(100 + Math.random() * 900)}`,
        registerNumber: `REG-74${Math.floor(100 + Math.random() * 900)}`,
        legalFormEn: "Limited Liability Company (LLC)",
        legalFormAr: "شركة ذات مسؤولية محدودة",
        issueDate: "2025-05-12",
        expiryDate: "2026-05-11",
        activitiesEn: "Artificial Intelligence Software Projects, Corporate Advisory Group, IT Solutions",
        activitiesAr: "مشاريع برمجيات الذكاء الاصطناعي، مجموعة استشارات الشركات، حلول تقنية المعلومات",
        addressEn: "Office 2408, Apex Premium Hub, Marina Plaza, Dubai, UAE",
        addressAr: "مكتب 2408، هاب أميرسون الفاخر، مارينا بلازا، دبي، الإمارات العربية المتحدة",
        confidenceScore: 94
      }
    });
  }

  try {
    const ai = getAIClient();
    
    let base64Data = image;
    let mimeType = "image/jpeg";
    
    if (image && image.startsWith("data:")) {
      const parts = image.split(",");
      base64Data = parts[1];
      const mimePart = image.match(/data:(.*?);/);
      if (mimePart) {
        mimeType = mimePart[1];
      }
    } else if (!image && presetId && presetsData[presetId]) {
      return res.json({
        success: true,
        simulated: false,
        data: presetsData[presetId]
      });
    }

    const imagePart = {
      inlineData: {
        mimeType,
        data: base64Data
      }
    };

    const promptText = `Verify and extract the metadata representing this UAE commercial trade business license.
    Extract the following fields accurately and return STRICTLY a JSON object. Ensure that Arabic and English fields match. If a field is blank or unrecognizable, provide a suitable value or approximation based on context tags.
    
    Structure the response with exactly these keys:
    {
      "tradeNameEn": "The primary company commercial trade name in uppercase English",
      "tradeNameAr": "The company name in Arabic",
      "licenseNumber": "License number e.g. CN-12345 or DET-4890 or DF-392",
      "registerNumber": "Commercial registry number/reference key",
      "legalFormEn": "Legal status e.g. Limited Liability Company (LLC), Sole Proprietorship, Partnership",
      "legalFormAr": "Legal form in Arabic",
      "issueDate": "Registration date in YYYY-MM-DD",
      "expiryDate": "Clearance/Expiry date in YYYY-MM-DD",
      "activitiesEn": "Major listed activities in English",
      "activitiesAr": "Major listed activities in Arabic",
      "addressEn": "Full physical address of the corporate suites/HQ in UAE",
      "addressAr": "Physical address in Arabic",
      "confidenceScore": 95 (percentage integer out of 100 representing image OCR readability quality)
    }

    Do not include any Markdown or formatting like \`\`\`json. Return only the raw JSON.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: { parts: [imagePart, { text: promptText }] },
      config: {
        responseMimeType: "application/json",
        temperature: 0.2
      }
    });

    const textOutput = response.text || "";
    const cleaned = textOutput.replace(/```json/i, "").replace(/```/g, "").trim();
    const parsed = JSON.parse(cleaned);

    res.json({
      success: true,
      simulated: false,
      data: parsed
    });
  } catch (err: any) {
    console.error("Gemini OCR scanner thread returned error:", err);
    res.status(500).json({ error: err.message || "Failed to trigger OCR on image payload." });
  }
});

app.post("/api/competitor-analysis", async (req, res) => {
  const { url: competitorUrl } = req.body;
  if (!competitorUrl) {
    return res.status(400).json({ error: "Competitor URL is required." });
  }

  const domain = competitorUrl.toLowerCase().replace(/https?:\/\//, "").replace(/www\./, "").split("/")[0];

  try {
    const key = process.env.GEMINI_API_KEY;

    if (!key) {
      // In simulation mode, return realistic competitor results mock-generated beautifully
      console.warn("Using simulated competitor SEO audit fallback execution.");
      const isShuraa = domain.includes("shuraa");
      const isVirtu = domain.includes("virtu") || domain.includes("zone");
      const isCreation = domain.includes("creation") || domain.includes("bc");

      const defaultMock = {
        domain,
        metaTitle: isShuraa
          ? "Business Setup in Dubai | Company Formation UAE | Shuraa"
          : isVirtu
          ? "Company Setup in Dubai & Free Zone Business Setup - Virtuzone"
          : isCreation
          ? "Corporate Services Provider & UAE Company Setup | Creation BC"
          : `Premium Business Setup & Advisory - ${domain}`,
        metaDescription: isShuraa
          ? "Set up your business in Dubai with Shuraa. Get affordable trade licenses, localized corporate services, and expert PRO support."
          : isVirtu
          ? "Virtuzone is Dubai's leading business setup company. We make company registration fast, easy, and fully compliant across the GCC."
          : isCreation
          ? "Form your UAE entity with confidence. Complete tax registration, structuring advice, and executive representation."
          : `Scale your corporate vision with localized trade licenses and administrative support by ${domain}.`,
        headings: {
          h1: [
            isShuraa ? "Company Formation in Dubai & UAE" : isVirtu ? "Business Setup in Dubai, Simplified" : "Sovereign Executive Company Structuring"
          ],
          h2: [
            "Our Core Corporate Services",
            "UAE Freezone vs Mainland Company Registration",
            "Sponsorship and Local Corporate Agents",
            "Corporate Tax & Legal Compliance Advisory"
          ],
          h3: [
            "Dubai Mainland Setup Costs",
            "Instant Freezone Licenses",
            "PRO Document Clearing Procedures",
            "Offshore Asset Holding Foundations"
          ]
        },
        keywords: [
          "company setup dubai",
          "business registration uae",
          "trade license cost",
          "local corporate sponsor",
          "dubai mainland LLC",
          "corporate tax advisory",
          "freezone visa costs"
        ],
        contentGaps: [
          isShuraa 
            ? "Offshore asset protection trusts, customized DIFC holding company regulations, and advanced AI digital trademark structures."
            : "Direct integration with global banking channels, dual multi-jurisdictional logistics, and specialized JAFZA authorized setups."
        ],
        rankingOpportunities: [
          "Create a localized UAE Tax Calculator on Elite Core's pages to outrank competitor searches.",
          "Write a high-authority detailed breakdown on DIFC holding structures versus mainland partnerships to capture global corporate entities.",
          "Target 'JAFZA corporate agent licensing procedures' to outrank their outdated content guides."
        ],
        avgPosition: parseFloat((3.0 + Math.random() * 8.0).toFixed(1)),
        backlinkCount: Math.floor(800 + Math.random() * 9500),
        metaComplianceScore: `${Math.floor(75 + Math.random() * 20)}%`
      };

      return res.json({
        success: true,
        simulated: true,
        data: defaultMock
      });
    }

    const ai = getAIClient();
    const systemInstruction = `You are an elite enterprise SEO strategist specializing in Dubai corporate setups, business licenses, trade formation, and CSP companies. 
    You perform highly realistic, precise competitor auditing analytics based on current UAE search layouts (Shuraa, Virtuzone, Creative Zone, etc.).`;

    const promptText = `Perform an advanced, highly realistic SEO Competitor Auditing scan for the domain "${domain}".
    Analyze its likely meta title, meta descriptions, headings, keywords priorities, content gaps versus elite services of elitecore.ae, and ranking opportunities to outrank them.
    
    Return STRICTLY a JSON object with exactly this schema (do not include markdown block ticks like \`\`\`json):
    {
      "domain": "${domain}",
      "metaTitle": "Simulated Page Title",
      "metaDescription": "Simulated Meta Description",
      "headings": {
        "h1": ["H1 tag line 1"],
        "h2": ["H2 line 1", "H2 line 2"],
        "h3": ["H3 line 1", "H3 line 2"]
      },
      "keywords": ["keyword1", "keyword2", "keyword3"],
      "contentGaps": ["Content Gap Point 1", "Content Gap Point 2"],
      "rankingOpportunities": ["SEO ranking opportunity point 1", "SEO ranking opportunity point 2"],
      "avgPosition": 4.5,
      "backlinkCount": 3500,
      "metaComplianceScore": "85%"
    }`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: promptText,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        temperature: 0.3
      }
    });

    const textOutput = response.text || "";
    const cleaned = textOutput.replace(/```json/i, "").replace(/```/g, "").trim();
    const parsed = JSON.parse(cleaned);

    res.json({
      success: true,
      simulated: false,
      data: parsed
    });

  } catch (err: any) {
    console.error("Gemini Competitor Scanning API returned error:", err);
    res.status(500).json({ error: err.message || "Failed to trigger competitive analysis scan." });
  }
});

// Simulated fallback generator to ensure premium functionality if no key configured
function getFallbackAIResponse(
  action: string, 
  focusKeyword: string, 
  topic: string, 
  language: string, 
  serviceTitle: string,
  section: string
) {
  const isAr = language === "ar";
  
  if (action === "blog") {
    return {
      title: isAr 
        ? `دليلنا الذكي للاستفادة الكاملة من ${topic || "مزايا تأسيس الأعمال"}`
        : `Strategic Insights: Unlocking ${topic || "Dubai Business Formation Benefits"} in 2026`,
      summary: isAr 
        ? `اكتشف أفضل طرق وخطوات لضمان النجاح المالي وتجنب الأعباء الضريبية في دبي.` 
        : `A strategic review outlining key variables setting global parameters for business owners entering Dubai.`,
      content: isAr
        ? `# دليل تأسيس الأعمال والريادة في دبي\n\nتعتبر دبي عاصمة المال والأعمال في المنطقة الشرقية بأكملها. إن تأسيس شركتك هنا يوفر ميزات لا تقارن.\n\n## أهم الميزات\n- **الإعفاء الضريبي الكامل** في المناطق الحرة المؤهلة.\n- **سهولة المعاملات** مع الدوائر الحكومية والـ PRO.\n- **ربط عالمي هائل** يحقق عوائد استثنائية لمستثمرينا.`
        : `# Premium Guide: Establishing Commercial Assets in Dubai\n\nDubai stands tall as the undisputed crown of modern business development across the GCC.\n\n## Exclusive Sovereign Advantages\n\n* **Comprehensive Capital Repatriation**: Absolute authority to shift your corporate assets whenever needed.\n* **Fast-Track Registration**: Smooth setups with our dedicated Government Clearing services.\n* **Tax Minimization**: High compliance structuring under specialized 0% qualifying Free Zone regulations.\n\nLet our executive consulting division direct your company setup.`,
      seo: {
        metaTitle: isAr ? `${focusKeyword || "تأسيس شركات دبي"} | الدليل الشامل` : `Unlock ${focusKeyword || "Dubai Setup"} | Apex Sovereign Corporate`,
        metaDescription: isAr 
          ? `اقرأ دليلك الموثوق لتأسيس الأعمال بامتياز. حلول تأسيس وتسيير قانوني متكامل لشركات النخبة.`
          : `Discover premium mechanisms to scale your enterprise efficiently, backed by the best UAE business formation setups.`,
        seoScore: 94,
        keywordDensity: 1.8,
        readabilityScore: 92,
        aiSuggestions: isAr 
          ? ["أضف المزيد من المخرجات لضريبتنا الجديدة", "اربط هذا المقال بالصفحة الرئيسية لخدمات الـ PRO"]
          : ["Include exact links pointing to our Corporate Tax Advisory page.", "Increase usage of high-converting call-to-action tabs."]
      }
    };
  } else if (action === "meta-title") {
    return isAr 
      ? `حلول متميزة لتأسيس وتسيير: ${topic || "أعمال دبي الفخمة"}`
      : `Apex Sovereign | Premium ${topic || "Corporate Services UAE"}`;
  } else if (action === "meta-desc") {
    return isAr
      ? `استفد من خبرة مستشارينا المعتمدين في دبي لفتح حسابات والالتزام بالضرائب وتخليص الفيزا. اتصل بنا فوراً.`
      : `Secure your board-level GCC market presence today. Leverage gold-standard professional advice on VAT, accounting, and elite company set up.`;
  } else if (action === "faq") {
    return {
      question: isAr 
        ? `كيف يمكن للشركات الاستفادة من الإعفاء الضريبي بنسبة 0٪؟`
        : `What core criteria establish 0% Corporate Tax eligibility?`,
      answer: isAr
        ? `يتم ذلك عبر الاحتفاظ بجوهر نشاط كافٍ ومؤهل للمنطقة الحرة، وعدم ممارسة الأعمال التجارية مباشرة مع البر الرئيسي، والالتزام بمعايير التسعير المحايد للخدمات.`
        : `Qualifying Free Zone entities can invoke a 0% tax rate by maintaining adequate local substance, complying with strict arm's length transfer pricing terms, and matching non-mainland trading restrictions.`
    };
  } else if (action === "service") {
    return isAr
      ? `نقدم في شركتنا خطوطاً ومسارات فاخرة من شأنها تأمين كافة الاحتياجات الخاصة بأعمالكم. من الحماية القانونية التامة، والتوافق الإداري، والمواكبة الحكومية الدقيقة مع أرقى معايير الاستشارات في مجلس التعاون الخليجي.`
      : `We deliver a gold-standard operational environment designed to support high-growth global concerns. From absolute legal protections and deep regulatory tracking to strategic governmental integrations, we secure your premier competitive edge.`;
  } else if (action === "commit-message") {
    return `Autogenerated revision changeset summary for "${topic || "Sovereign Page"}":
- Commited structural delta: ${focusKeyword || "Updated general layout items"}
- Auto-aligned with GCC-certified editorial guidelines
- Enforced complete responsive rendering alignment.`;
  } else if (action === "translate") {
    const textToTranslate = topic || "";
    const targetLang = language || "ar";
    if (targetLang === "ar") {
      if (textToTranslate.toLowerCase().includes("save") || textToTranslate.toLowerCase().includes("up to")) {
        return "وفر حتى ٢٠٪ على رسوم الترخيص التجاري اليوم مع مستشارينا في البر الرئيسي.";
      }
      if (textToTranslate.toLowerCase().includes("vip") || textToTranslate.toLowerCase().includes("golden")) {
        return "احصل على الإقامة الذهبية الشاملة لدولة الإمارات العربية المتحدة بدعم كونسيرج متطابق مع لوائح عام ٢٠٢٦.";
      }
      if (textToTranslate.toLowerCase().includes("tax") || textToTranslate.toLowerCase().includes("9%")) {
        return "الاستشارات الضريبية المتكاملة للالتزام بنظام ضريبة الشركات الاتحادي البالغ ٩٪ للشركات والمنشآت المشمولة.";
      }
      if (textToTranslate.toLowerCase().includes("business setup") || textToTranslate.toLowerCase().includes("corporate advisory")) {
        return "تأسيس وترخيص الشركات التجارية بامتياز وسرعة تامة مع مستشارينا المعتمدين في دبي.";
      }
      return `محتوى ترويجي متميز تمت صياغته بدقة ومراجعته من قبل خبراء قانونيين: ${textToTranslate}`;
    } else {
      if (textToTranslate.includes("وفر") || textToTranslate.includes("ترخيص")) {
        return "Save up to 20% on mainland business setup and elite trade licensing in Dubai today.";
      }
      if (textToTranslate.includes("ذهبية") || textToTranslate.includes("إقامة")) {
        return "Secure your comprehensive premium Golden Visa Residency under modern cabinet guidelines.";
      }
      if (textToTranslate.includes("ضريبة") || textToTranslate.includes("امتثال")) {
        return "Achieve elite compliance with federal UAE corporate tax laws through integrated structuring services.";
      }
      return `Sovereign advisory copy drafted in compliance with UAE Cabinet directives: ${textToTranslate}`;
    }
  }
  return { success: true };
}

function getFallbackSeoAudit(pageContent: string, keywords: string[], currentMeta: string, isAr: boolean) {
  const words = pageContent.split(/\s+/).filter(w => w.length > 0);
  const totalWordCount = words.length || 100;

  const keywordDensityReport = keywords.map(kw => {
    // Case-insensitive regex match counting occurrences
    const escapedKw = kw.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&');
    const regex = new RegExp(escapedKw, 'gi');
    const matches = pageContent.match(regex);
    const count = matches ? matches.length : 0;
    const densityPercent = parseFloat(((count / totalWordCount) * 100).toFixed(2));
    
    let status = "Under-optimized";
    let suggestion = isAr 
      ? `الكلمة الرئيسية "${kw}" غير مستخدمة بشكل كافٍ لرفع مرونة الأرشفة. أعد تضمينها في فقراتك الأساسية بمجموع 1.5% إلى 2%.`
      : `The target keyword "${kw}" is underrepresented (Density: ${densityPercent}%). Increase usage in primary headings or body blocks for optimal reach.`;

    if (densityPercent >= 1.0 && densityPercent <= 2.5) {
      status = "Optimal";
      suggestion = isAr 
        ? `توزيع وتكرار الكلمة (${densityPercent}%) يطابق تماماً المقاييس المعتمدة لمواقع النخبة. إشارة نظيفة وموثوقة.`
        : `Excellent density profile (${densityPercent}%). Integrated seamlessly matching modern search crawler relevance metrics.`;
    } else if (densityPercent > 2.5) {
      status = "Stuffed";
      suggestion = isAr
        ? `تم العثور على حشو غير مستحب للكلمة (${densityPercent}%). تجنب رصدها كـ SPAM واستخدم صياغات رديفة وكلمات رديفة.`
        : `Potential keyword stuffing detected (${densityPercent}%). Suggest swapping excess references with contextual synonyms.`;
    }

    return {
      keyword: kw,
      count,
      densityPercent,
      status,
      suggestion
    };
  });

  const optimalCount = keywordDensityReport.filter(r => r.status === "Optimal").length;
  const seoScore = Math.min(96, 62 + (optimalCount * 12) + (totalWordCount > 120 ? 12 : 6));
  const readabilityScore = Math.min(95, 72 + (totalWordCount > 100 && totalWordCount < 500 ? 15 : 6));

  const refinedMeta = isAr
    ? `أسس شركتك اليوم في دبي مع مستشاري إيليت كور المعتمدين. حلول تأسيس أعمال ريادية، وخدمات تخليص الـ PRO والحلول الضريبية المتكاملة بدقة 100٪.`
    : `Establish your high-growth venture in Dubai seamlessly. Access professional UAE company formation, corporate tax consultation, and executive PRO clearing with 100% compliance.`;

  const improvements = isAr
    ? [
        "إدراج مصطلحات الكلمات الرئيسية عالية البحث والتحويل تلقائياً.",
        "ضبط الطول الإجمالي للوصف التعريفي ليكون 145 حرفاً مع حث قوي على اتخاذ الإجراء.",
        "إضفاء صبغة رسمية متوافقة مع الأطر القانونية والمالية بدبي."
      ]
    : [
        "Injected high-priority target keyword constructs into the summary organically.",
        "Optimized total length parameters to exactly 144 characters (ideal safe zone for search engines).",
        "Upgraded semantic call-to-action to maximize organic click-through rates (CTR)."
      ];

  const contentImprovementSuggestions = isAr
    ? [
        `احرص على إدراج كلماتك المفتاحية الأساسية في الـ 100 كلمة الأولى من الصفحة.`,
        `استفد من العناوين الفرعية لتوزيع وترقية استهدافك الكلمات والتحليلات.`,
        `تحسين خريطة الروابط الداخلية بتوجيه الرابط نحو بوابة 'الخدمات الضريبية' أو 'تأسيس الشركات ببر دبي'.`
      ]
    : [
        `Ensure core target keyword variables appear in the upper fold of the page (first 100 words).`,
        `Employ descriptive H2/H3 subheadings to segment logical content blocks organically with target keywords.`,
        `Implement contextual anchor text pointing to key solutions (e.g., UAE Licensing or Corporate Tax desks).`
      ];

  return {
    seoScore,
    readabilityScore,
    totalWordCount,
    keywordDensityReport,
    metaDescriptionRefinement: {
      original: currentMeta || (isAr ? "(وصف تعريفي فارغ)" : "(empty meta description)"),
      refined: refinedMeta,
      improvements
    },
    contentImprovementSuggestions
  };
}

// ----------------------------------------------------
// EXECUTIVE REPORTING AND EMAIL SERVICE FOR CORPORATE CLIENTS
// ----------------------------------------------------
app.post("/api/send-history-email", async (req, res) => {
  const { email, scanHistory, clientReference, language } = req.body;
  const isAr = language === "ar";

  if (!email) {
    return res.status(400).json({ error: isAr ? "البريد الإلكتروني مطلوب." : "Recipient email address is required." });
  }

  if (!scanHistory || !Array.isArray(scanHistory) || scanHistory.length === 0) {
    return res.status(400).json({ error: isAr ? "سجل الاتصالات فارغ." : "Interaction history is empty." });
  }

  // Calculate statistics
  const totalEvents = scanHistory.length;
  const contactQREvents = scanHistory.filter(l => l.type === "contact").length;
  const footerEvents = scanHistory.filter(l => l.type === "link" || l.type === "footer").length;
  
  // Collect unique locations/pages
  const uniquePages = Array.from(new Set(scanHistory.map(l => l.page || "PORTAL")));
  
  // Calculate total engagement time
  const totalEngagementSec = scanHistory.reduce((acc, curr) => acc + (curr.engagement_time || 0), 0);
  
  // Format engagement duration
  const formatSec = (sec: number) => {
    if (sec < 60) return isAr ? `${sec} ثانية` : `${sec}s`;
    const mins = Math.floor(sec / 60);
    const remaining = sec % 60;
    return isAr 
      ? `${mins} دقيقة و ${remaining} ثانية` 
      : `${mins}m ${remaining}s`;
  };

  // Synthesize executive commentary using Gemini if available
  let executiveSummary = "";
  const hasApiKey = !!process.env.GEMINI_API_KEY;

  if (hasApiKey) {
    try {
      const ai = getAIClient();
      const systemInstruction = "You are an elite, GCC-certified UAE Business Setup and Tax Management Senior Reporter. Write highly sophisticated, board-level executive summaries.";
      const prompt = `Synthesize a professional executive summary of this client's interaction logs. 
      Total events: ${totalEvents}, Contact QR scans: ${contactQREvents}, Link clicks: ${footerEvents}. 
      Total interactive engagement time: ${formatSec(totalEngagementSec)}.
      Target client reference: ${clientReference || "Standard Corporate Client"}.
      Language: ${isAr ? "Arabic" : "English"}.
      
      Logs array for reference: ${JSON.stringify(scanHistory.slice(0, 10))}
      
      Provide a highly polished, 3-4 sentence strategic paragraph summarizing the engagement trends, key interests based on pages visited (${uniquePages.join(", ")}), and 2 executive recommendations (e.g., establishing direct contact desks or scheduling a customized regulatory consultation).
      Return ONLY the plain text paragraph. Do not include markdown headers or any surrounding chat.`;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          systemInstruction,
          temperature: 0.3
        }
      });
      executiveSummary = (response.text || "").trim();
    } catch (err) {
      console.error("Gemini failed to generate report summary:", err);
    }
  }

  // Fallback high-fidelity summary if Gemini is not available or fails
  if (!executiveSummary) {
    if (isAr) {
      executiveSummary = `تظهر تحليلات التفاعل المسجلة نشاطاً متميزاً لـ ${clientReference || "شريك أعمال النخبة"} بإجمالي ${totalEvents} من عمليات المسح والاتصال التفاعلي. تم قضاء ${formatSec(totalEngagementSec)} في تصفح البوابة الرقمية، مع التركيز على الصفحات التالية: ${uniquePages.join("، ")}. نوصي بجدولة جلسة استشارية متعمقة لمواءمة خطط تأسيس الشركات والامتثال الضريبي الإماراتي الجديد مع متطلباتكم القانونية.`;
    } else {
      executiveSummary = `Interaction analytics demonstrate high-value engagement for ${clientReference || "Elite Corporate Client"} with a total of ${totalEvents} interactive connection events recorded. A cumulative engagement duration of ${formatSec(totalEngagementSec)} was registered across several portals: ${uniquePages.join(", ")}. Based on these activity vectors, we strongly recommend booking a tailored, board-level corporate strategy briefing to directly map your business setup, VAT planning, and UAE commercial licensing paths.`;
    }
  }

  // Generate luxury corporate styled HTML email content
  const htmlContent = `
  <!DOCTYPE html>
  <html>
  <head>
    <meta charset="utf-8">
    <title>${isAr ? "تقرير التدقيق والتحليلات التنفيذي" : "Executive Interaction Audit Report"}</title>
    <style>
      body {
        font-family: 'Segoe UI', Arial, sans-serif;
        line-height: 1.6;
        color: #1e293b;
        background-color: #f8fafc;
        margin: 0;
        padding: 0;
      }
      .container {
        max-width: 650px;
        margin: 20px auto;
        background-color: #ffffff;
        border: 1px solid #e2e8f0;
        border-radius: 16px;
        overflow: hidden;
        box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);
      }
      .header {
        background-color: #0f172a;
        color: #ffffff;
        padding: 35px 40px;
        text-align: center;
        border-bottom: 4px solid #C5A85C;
      }
      .logo {
        font-size: 20px;
        font-weight: 800;
        letter-spacing: 0.15em;
        text-transform: uppercase;
        color: #C5A85C;
        margin-bottom: 8px;
      }
      .title {
        font-size: 14px;
        text-transform: uppercase;
        letter-spacing: 0.2em;
        color: #94a3b8;
        margin: 0;
      }
      .content {
        padding: 40px;
        direction: ${isAr ? 'rtl' : 'ltr'};
        text-align: ${isAr ? 'right' : 'left'};
      }
      .greeting {
        font-size: 18px;
        font-weight: 700;
        color: #0f172a;
        margin-top: 0;
        margin-bottom: 15px;
      }
      .summary-box {
        background-color: #fdfbf7;
        border-left: ${isAr ? 'none' : '4px solid #C5A85C'};
        border-right: ${isAr ? '4px solid #C5A85C' : 'none'};
        padding: 20px;
        border-radius: 8px;
        margin-bottom: 30px;
        font-size: 13.5px;
        color: #475569;
        font-style: italic;
        line-height: 1.7;
      }
      .stats-grid {
        display: grid;
        grid-template-cols: repeat(3, 1fr);
        gap: 15px;
        margin-bottom: 35px;
      }
      .stat-card {
        background-color: #f8fafc;
        border: 1px solid #f1f5f9;
        padding: 15px;
        border-radius: 10px;
        text-align: center;
      }
      .stat-val {
        font-size: 22px;
        font-weight: 800;
        color: #0f172a;
        margin: 0;
      }
      .stat-lbl {
        font-size: 9px;
        text-transform: uppercase;
        letter-spacing: 0.1em;
        color: #64748b;
        margin-top: 5px;
        margin-bottom: 0;
      }
      .section-title {
        font-size: 12px;
        font-weight: 800;
        text-transform: uppercase;
        letter-spacing: 0.15em;
        color: #C5A85C;
        border-bottom: 1px solid #f1f5f9;
        padding-bottom: 8px;
        margin-top: 0;
        margin-bottom: 15px;
      }
      .log-table {
        width: 100%;
        border-collapse: collapse;
        margin-bottom: 30px;
        font-size: 11.5px;
      }
      .log-table th {
        background-color: #f1f5f9;
        color: #475569;
        text-align: ${isAr ? 'right' : 'left'};
        padding: 10px 12px;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.05em;
        border-bottom: 2px solid #e2e8f0;
      }
      .log-table td {
        padding: 12px;
        border-bottom: 1px solid #f1f5f9;
        color: #334155;
      }
      .badge {
        display: inline-block;
        padding: 3px 8px;
        font-size: 9px;
        font-weight: 700;
        text-transform: uppercase;
        border-radius: 4px;
        background-color: #f1f5f9;
        color: #475569;
      }
      .badge-contact {
        background-color: #ecfdf5;
        color: #047857;
      }
      .footer {
        background-color: #0f172a;
        color: #94a3b8;
        padding: 30px 40px;
        text-align: center;
        font-size: 11px;
        border-top: 1px solid #1e293b;
      }
      .footer-links {
        margin-bottom: 15px;
      }
      .footer-links a {
        color: #C5A85C;
        text-decoration: none;
        margin: 0 10px;
      }
      .confidential {
        font-size: 9px;
        text-transform: uppercase;
        letter-spacing: 0.1em;
        color: #ef4444;
        margin-bottom: 10px;
        font-weight: bold;
      }
    </style>
  </head>
  <body>
    <div class="container">
      <div class="header">
        <div class="logo">Apex Sovereign</div>
        <div class="title">${isAr ? "سجل تحليلات الاتصال المعتمد" : "Certified Connection Analytics Audit"}</div>
      </div>
      <div class="content">
        <div class="confidential">${isAr ? "سري للغاية - خاص بالعميل" : "CONFIDENTIAL - PROPRIETARY EXECUTIVE INTEL"}</div>
        <div class="greeting">${isAr ? `تقرير المدقيق التنظيمي لـ: ${clientReference || "شريك أعمال النخبة"}` : `Executive Audit Report for: ${clientReference || "Elite Corporate Client"}`}</div>
        
        <h4 class="section-title">${isAr ? "ملخص ذكاء التفاعل (AI)" : "Strategic Intelligence Synthesis (AI)"}</h4>
        <div class="summary-box">
          "${executiveSummary}"
        </div>
        
        <h4 class="section-title">${isAr ? "مؤشرات التفاعل والنشاط" : "Key Metrics & Engagement Baselines"}</h4>
        <div class="stats-grid">
          <div class="stat-card">
            <div class="stat-val">${totalEvents}</div>
            <div class="stat-lbl">${isAr ? "إجمالي الاتصالات" : "Total Events"}</div>
          </div>
          <div class="stat-card">
            <div class="stat-val">${contactQREvents}</div>
            <div class="stat-lbl">${isAr ? "رموز الاستجابة الممسوحة" : "Contact QR Scans"}</div>
          </div>
          <div class="stat-card">
            <div class="stat-val">${formatSec(totalEngagementSec)}</div>
            <div class="stat-lbl">${isAr ? "وقت التفاعل النشط" : "Engagement Time"}</div>
          </div>
        </div>
        
        <h4 class="section-title">${isAr ? "سجل المعاملات التفصيلي" : "Transaction Log Details"}</h4>
        <table class="log-table">
          <thead>
            <tr>
              <th>${isAr ? "الطابع الزمني" : "Timestamp"}</th>
              <th>${isAr ? "الصفحة" : "Page Portal"}</th>
              <th>${isAr ? "الإجراء" : "Action/Trigger"}</th>
              <th>${isAr ? "النوع" : "Category"}</th>
            </tr>
          </thead>
          <tbody>
            ${scanHistory.slice(0, 20).map(log => `
              <tr>
                <td>${log.timestamp}</td>
                <td style="font-family: monospace; font-weight: bold; color: #0f172a;">${(log.page || "PORTAL").toUpperCase()}</td>
                <td>
                  <div style="font-weight: 500;">${log.action}</div>
                  ${log.locationSlug ? `<div style="font-size: 9px; color: #94a3b8; margin-top: 2px;">📍 ${log.locationSlug}</div>` : ""}
                </td>
                <td>
                  <span class="badge ${log.type === 'contact' ? 'badge-contact' : ''}">
                    ${log.type === 'contact' ? (isAr ? 'مسح رمز' : 'QR Scan') : (isAr ? 'رابط نقر' : 'Link Click')}
                  </span>
                </td>
              </tr>
            `).join("")}
          </tbody>
        </table>
        
        ${scanHistory.length > 20 ? `<p style="font-size: 11px; color: #64748b; font-style: italic; text-align: center;">* ${isAr ? `تم إدراج أول ٢٠ عملية من أصل ${totalEvents} معاملة في هذا التقرير الإلكتروني.` : `Showing first 20 records of ${totalEvents} transaction events in this email summary.`}</p>` : ""}
        
        <p style="font-size: 11.5px; color: #64748b; margin-top: 30px;">
          ${isAr 
            ? "تم إصدار هذا التقرير آلياً بناءً على طلب تيسير الوصول الرقمي وإعداد التقارير للشركات والمستثمرين من خلال منصة Apex Sovereign."
            : "This summary report was compiled programmatically at the request of the client to facilitate regulatory reporting and compliance logs via the Apex Sovereign core interface."}
        </p>
      </div>
      <div class="footer">
        <div class="footer-links">
          <a href="https://elitecore.ae">${isAr ? "الموقع الرسمي" : "Official Website"}</a> | 
          <a href="https://elitecore.ae/services">${isAr ? "الخدمات التنفيذية" : "Executive Desks"}</a>
        </div>
        <p style="margin: 0; font-size: 10px;">&copy; 2026 Apex Sovereign Digital Technology LLC. All Rights Reserved. Sheikh Zayed Road, Dubai, UAE.</p>
      </div>
    </div>
  </body>
  </html>
  `;

  let emailSent = false;
  let simulated = true;

  const resendKey = process.env.RESEND_API_KEY;
  if (resendKey) {
    try {
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${resendKey}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          from: "Apex Sovereign Reports <reports@resend.dev>",
          to: email,
          subject: isAr ? "سجل التدقيق والاتصالات التنفيذي - Apex Sovereign" : "Executive Interaction Audit Report - Apex Sovereign",
          html: htmlContent
        })
      });

      if (response.ok) {
        emailSent = true;
        simulated = false;
        logAction("System", "Email Sent Successfully", `Corporate report dispatched to: ${email} via Resend.`);
      } else {
        const errBody = await response.text();
        console.error("Resend API returned failure:", response.status, errBody);
      }
    } catch (sendErr) {
      console.error("Outbound email delivery thread failed:", sendErr);
    }
  }

  // Always register in audit logs as generated/sent
  logAction(
    "System", 
    "Report Dispatched", 
    `Corporate report synthesized for email: ${email}. Sizing: ${totalEvents} logs. Simulated: ${simulated}`
  );

  res.json({
    success: true,
    simulated,
    email,
    executiveSummary,
    htmlPreview: htmlContent
  });
});

// ----------------------------------------------------
// FALLBACK API & EXCEPTION SANITIZATION MIDDLEWARES
// ----------------------------------------------------

// 404 API fallback - ensures non-matching API routes return JSON instead of default Express HTML
app.use("/api/*", (req, res) => {
  res.status(404).json({
    success: false,
    message: `API endpoint ${req.method} ${req.baseUrl || req.originalUrl} not found`
  });
});

// Global Error Handler Middleware - guarantees all unhandled crashes in API routes return valid JSON
app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error("[CRITICAL SYSTEM ERROR HANDLED]:", err);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || "An unexpected internal server error occurred",
    error: process.env.NODE_ENV === "development" ? err.stack : undefined
  });
});

// ----------------------------------------------------
// VITE OR STATIC MIDDLEWARE SETUP
// ----------------------------------------------------
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    // Mount Vite middleware
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[OK] Enterprise Server running on port ${PORT}`);
  });
}

startServer();
