import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import PasswordStrengthMeter from "./PasswordStrengthMeter";
import { safeJson } from "../utils/api";
import { 
  ShieldCheck, Lock, Mail, User, KeyRound, ArrowRight, Eye, EyeOff, 
  AlertCircle, CheckCircle, RefreshCw, Smartphone, Key, ArrowLeft, ShieldAlert
} from "lucide-react";

interface AdminAuthGatewayProps {
  isAr: boolean;
  onAuthenticated: (user: any) => void;
}

export default function AdminAuthGateway({ isAr, onAuthenticated }: AdminAuthGatewayProps) {
  const [loading, setLoading] = useState(true);
  const [isSetupMode, setIsSetupMode] = useState(false);
  const [activeView, setActiveView] = useState<"login" | "otp-request" | "otp-reset" | "force-change">("login");
  
  // Field States
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  
  // Login fields
  const [loginCredential, setLoginCredential] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  
  // Password change / Reset fields
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [otpCode, setOtpCode] = useState("");
  const [resetEmail, setResetEmail] = useState("");

  // UI Helpers
  const [showPwd, setShowPwd] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [simulatedOtp, setSimulatedOtp] = useState<string | null>(null);

  // Password Validation Checks (Dynamic UI indicators)
  const passwordRules = {
    length: newPassword ? newPassword.length >= 8 : password.length >= 8,
    uppercase: newPassword ? /[A-Z]/.test(newPassword) : /[A-Z]/.test(password),
    number: newPassword ? /[0-9]/.test(newPassword) : /[0-9]/.test(password),
    special: newPassword ? /[!@#$%^&*(),.?":{}|<>_+-]/.test(newPassword) : /[!@#$%^&*(),.?":{}|<>_+-]/.test(password),
    notWeak: newPassword 
      ? !["password", "12345678", "123456", "admin123", "admin", "elitecore"].includes(newPassword.toLowerCase())
      : !["password", "12345678", "123456", "admin123", "admin", "elitecore"].includes(password.toLowerCase())
  };

  const isPasswordValid = Object.values(passwordRules).every(Boolean);

  // Initialize status & active session on mount
  useEffect(() => {
    checkStatus();
  }, []);

  const checkStatus = async () => {
    try {
      setLoading(true);
      // 1. Check if setup is initialized
      const setupRes = await fetch("/api/admin/setup-status");
      const setupData = await safeJson(setupRes);
      
      if (!setupData || !setupData.initialized) {
        setIsSetupMode(true);
        setLoading(false);
        return;
      }

      setIsSetupMode(false);

      // 2. Check if already has an active session
      const meRes = await fetch("/api/admin/me");
      if (meRes.ok) {
        const meData = await safeJson(meRes);
        if (meData && meData.success && meData.user) {
          onAuthenticated(meData.user);
        }
      }
    } catch (err) {
      console.error("Auth gateway initial checks failed:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleSetupSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);

    if (!username.trim() || !email.trim() || !password) {
      setErrorMsg(isAr ? "جميع الحقول مطلوبة" : "All fields are required.");
      return;
    }

    if (password !== confirmPassword) {
      setErrorMsg(isAr ? "كلمات المرور غير متطابقة" : "Passwords do not match.");
      return;
    }

    if (!isPasswordValid) {
      setErrorMsg(isAr ? "يرجى تلبية جميع شروط كلمة المرور القوية" : "Please satisfy all strong password requirements.");
      return;
    }

    try {
      setSubmitting(true);
      const res = await fetch("/api/admin/setup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, email, password })
      });
      const data = await safeJson(res);

      if (!res.ok) {
        throw new Error((data && (data.error || data.message)) || "Setup failed");
      }

      setSuccessMsg(isAr ? "تم إنشاء مسؤول النظام بنجاح! جاري تحويلك للموقع..." : "System initialized successfully! Redirecting...");
      setTimeout(() => {
        setIsSetupMode(false);
        setActiveView("login");
        setSuccessMsg(null);
      }, 2500);
    } catch (err: any) {
      setErrorMsg(err.message || "An error occurred.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);

    if (!loginCredential.trim() || !loginPassword) {
      setErrorMsg(isAr ? "يرجى إدخال اسم المستخدم أو البريد الإلكتروني وكلمة المرور" : "Please enter your credentials.");
      return;
    }

    try {
      setSubmitting(true);
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ usernameOrEmail: loginCredential, password: loginPassword })
      });
      const data = await safeJson(res);

      if (!res.ok) {
        throw new Error((data && (data.error || data.message)) || "Authentication failed");
      }

      if (data && data.user?.forcePasswordChange) {
        // Must change password before dashboard access
        setSuccessMsg(isAr ? "مطلوب تغيير كلمة المرور لتسجيل الدخول الأول" : "First-time login: Password update required.");
        setTimeout(() => {
          setActiveView("force-change");
          setSuccessMsg(null);
        }, 1500);
        return;
      }

      setSuccessMsg(isAr ? "تم تسجيل الدخول بنجاح!" : "Authenticated successfully!");
      setTimeout(() => {
        onAuthenticated(data.user);
      }, 1200);
    } catch (err: any) {
      setErrorMsg(err.message || "Login failed.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleRequestOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);
    setSimulatedOtp(null);

    if (!resetEmail.trim()) {
      setErrorMsg(isAr ? "يرجى إدخال البريد الإلكتروني" : "Please enter your email.");
      return;
    }

    try {
      setSubmitting(true);
      const res = await fetch("/api/admin/request-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: resetEmail })
      });
      const data = await safeJson(res);

      if (!res.ok) {
        throw new Error((data && (data.error || data.message)) || "OTP generation failed.");
      }

      if (data && data.simulated && data.message && data.message.includes("Verification OTP created:")) {
        // Extract OTP from simulation message
        const match = data.message.match(/Verification OTP created: (\d+)/);
        if (match) {
          setSimulatedOtp(match[1]);
        }
      }

      setSuccessMsg(isAr ? "تم إرسال رمز التحقق بنجاح!" : "OTP dispatch completed successfully.");
      setTimeout(() => {
        setActiveView("otp-reset");
        setSuccessMsg(null);
      }, 2000);
    } catch (err: any) {
      setErrorMsg(err.message || "Request failed.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);

    if (!otpCode || !newPassword) {
      setErrorMsg(isAr ? "يرجى إدخال الرمز وكلمة المرور الجديدة" : "Please provide the verification code and new password.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setErrorMsg(isAr ? "كلمات المرور غير متطابقة" : "Passwords do not match.");
      return;
    }

    if (!isPasswordValid) {
      setErrorMsg(isAr ? "يرجى تلبية شروط كلمة المرور القوية" : "Password does not meet quality standard rules.");
      return;
    }

    try {
      setSubmitting(true);
      const res = await fetch("/api/admin/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: resetEmail, otp: otpCode, newPassword })
      });
      const data = await safeJson(res);

      if (!res.ok) {
        throw new Error((data && (data.error || data.message)) || "Reset failed");
      }

      setSuccessMsg(isAr ? "تم إعادة تعيين كلمة المرور بنجاح! جاري الانتقال لتسجيل الدخول..." : "Password restored successfully! Loading login gateway...");
      setTimeout(() => {
        setActiveView("login");
        setLoginCredential(resetEmail);
        setSuccessMsg(null);
      }, 2500);
    } catch (err: any) {
      setErrorMsg(err.message || "Failed to reset password.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleForcePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);

    if (!currentPassword || !newPassword) {
      setErrorMsg(isAr ? "يرجى ملء جميع الحقول المطلوبة" : "Please fill out all required fields.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setErrorMsg(isAr ? "كلمات المرور الجديدة غير متطابقة" : "New passwords do not match.");
      return;
    }

    if (!isPasswordValid) {
      setErrorMsg(isAr ? "يرجى تلبية شروط كلمة المرور القوية" : "New password is not sufficiently complex.");
      return;
    }

    try {
      setSubmitting(true);
      const res = await fetch("/api/admin/change-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ currentPassword, newPassword })
      });
      const data = await safeJson(res);

      if (!res.ok) {
        throw new Error(data.error || "Password update failed.");
      }

      setSuccessMsg(isAr ? "تم تغيير كلمة المرور بنجاح! جاري تحويلك..." : "Password successfully updated! Proceeding to boardroom...");
      // Fetch user identity to finalize session
      const meRes = await fetch("/api/admin/me");
      if (meRes.ok) {
        const meData = await safeJson(meRes);
        setTimeout(() => {
          onAuthenticated(meData.user);
        }, 1500);
      }
    } catch (err: any) {
      setErrorMsg(err.message || "Failed to change password.");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center space-y-4">
        <RefreshCw className="animate-spin text-brand-gold" size={36} />
        <span className="text-slate-400 font-mono text-xs uppercase tracking-widest">
          {isAr ? "جاري التحقق من أمن البوابة..." : "Verifying boardroom portal security..."}
        </span>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center px-4 relative overflow-hidden font-sans">
      
      {/* Background vector designs */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-20">
        <div className="absolute -top-40 -left-40 w-96 h-96 rounded-full bg-brand-gold/10 blur-[120px]" />
        <div className="absolute -bottom-40 -right-40 w-96 h-96 rounded-full bg-brand-blue/30 blur-[120px]" />
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl p-8 relative z-10 space-y-6 text-slate-100"
      >
        
        {/* Brand identity badge */}
        <div className="text-center space-y-2">
          <div className="inline-flex p-3 bg-brand-blue/40 rounded-full border border-brand-gold/30 mb-2">
            <ShieldCheck className="text-brand-gold" size={28} />
          </div>
          <h2 className="text-lg font-display uppercase tracking-widest font-black text-white">
            Apex Sovereign LLC
          </h2>
          <p className="text-[10px] font-mono tracking-widest text-brand-gold uppercase">
            {isSetupMode ? (isAr ? "تثبيت النظام لأول مرة" : "FIRST TIME SECURITY SETUP") : (isAr ? "بوابة الإدارة الآمنة" : "SOVEREIGN BOARDROOM GATEWAY")}
          </p>
        </div>

        {/* Global Error/Success Banner displays */}
        {errorMsg && (
          <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-3 rounded-lg flex items-start gap-2 text-xs text-left">
            <AlertCircle className="shrink-0 mt-0.5" size={14} />
            <span>{errorMsg}</span>
          </div>
        )}
        {successMsg && (
          <div className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 p-3 rounded-lg flex items-start gap-2 text-xs text-left">
            <CheckCircle className="shrink-0 mt-0.5" size={14} />
            <span>{successMsg}</span>
          </div>
        )}

        {/* 1. FIRST TIME SETUP ROUTE */}
        {isSetupMode && (
          <form onSubmit={handleSetupSubmit} className="space-y-4 text-left">
            <p className="text-xs text-slate-400 leading-relaxed text-center pb-2">
              {isAr 
                ? "لم يتم العثور على أي حساب مسؤول. يرجى تهيئة حساب المسؤول الأول للنظام بشكل دائم وآمن."
                : "No admin user exists in the database. Initialize your master administrative identity."}
            </p>

            <div className="space-y-1">
              <label className="text-[10px] font-mono uppercase text-slate-400 block font-semibold">{isAr ? "اسم المستخدم" : "Admin Username"}</label>
              <div className="relative">
                <User className="absolute left-3 top-3 text-slate-500" size={16} />
                <input
                  id="setup_username_input"
                  type="text"
                  placeholder="e.g. executive_director"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 pl-10 text-xs focus:border-brand-gold outline-none transition"
                  required
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-mono uppercase text-slate-400 block font-semibold">{isAr ? "البريد الإلكتروني" : "Admin Email Address"}</label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 text-slate-500" size={16} />
                <input
                  id="setup_email_input"
                  type="email"
                  placeholder="name@apexsovereign.ae"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 pl-10 text-xs focus:border-brand-gold outline-none transition"
                  required
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-mono uppercase text-slate-400 block font-semibold">{isAr ? "إنشاء كلمة مرور قوية" : "Create Strong Password"}</label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 text-slate-500" size={16} />
                <input
                  id="setup_password_input"
                  type={showPwd ? "text" : "password"}
                  placeholder="••••••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 pl-10 pr-10 text-xs focus:border-brand-gold outline-none transition"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPwd(!showPwd)}
                  className="absolute right-3 top-3 text-slate-500 hover:text-slate-300"
                >
                  {showPwd ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              <PasswordStrengthMeter password={password} isAr={isAr} rules={passwordRules} />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-mono uppercase text-slate-400 block font-semibold">{isAr ? "تأكيد كلمة المرور" : "Confirm Password"}</label>
              <div className="relative">
                <KeyRound className="absolute left-3 top-3 text-slate-500" size={16} />
                <input
                  id="setup_confirm_password_input"
                  type="password"
                  placeholder="••••••••••••"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 pl-10 text-xs focus:border-brand-gold outline-none transition"
                  required
                />
              </div>
            </div>

            {/* Strength meter display */}
            <div className="bg-slate-950 p-3 rounded-lg border border-slate-850 space-y-1.5 text-[10.5px]">
              <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block border-b border-slate-850 pb-1 font-bold">
                🔒 Security Strength Matrix
              </span>
              <div className="grid grid-cols-2 gap-x-3 gap-y-1 text-slate-400 font-mono">
                <div className="flex items-center gap-1">
                  <span className={`w-1.5 h-1.5 rounded-full ${passwordRules.length ? "bg-emerald-400" : "bg-red-500"}`} />
                  <span>Min 8-12 chars ({password.length})</span>
                </div>
                <div className="flex items-center gap-1">
                  <span className={`w-1.5 h-1.5 rounded-full ${passwordRules.uppercase ? "bg-emerald-400" : "bg-red-500"}`} />
                  <span>1 Uppercase Letter</span>
                </div>
                <div className="flex items-center gap-1">
                  <span className={`w-1.5 h-1.5 rounded-full ${passwordRules.number ? "bg-emerald-400" : "bg-red-500"}`} />
                  <span>1 Number</span>
                </div>
                <div className="flex items-center gap-1">
                  <span className={`w-1.5 h-1.5 rounded-full ${passwordRules.special ? "bg-emerald-400" : "bg-red-500"}`} />
                  <span>1 Special Char</span>
                </div>
                <div className="flex items-center gap-1 col-span-2">
                  <span className={`w-1.5 h-1.5 rounded-full ${passwordRules.notWeak ? "bg-emerald-400" : "bg-red-500"}`} />
                  <span>Prevent standard dictionary weak keywords</span>
                </div>
              </div>
            </div>

            <button
              id="setup_submit_btn"
              type="submit"
              disabled={submitting || !isPasswordValid}
              className="w-full bg-brand-gold text-brand-blue font-bold p-3 rounded-lg text-xs uppercase tracking-widest hover:bg-brand-amber transition duration-200 flex items-center justify-center gap-2 mt-4 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              {submitting ? <RefreshCw className="animate-spin" size={14} /> : <ArrowRight size={14} />}
              <span>{isAr ? "تهيئة وحفظ الحساب" : "Initialize Sovereign Workspace"}</span>
            </button>
          </form>
        )}

        {/* 2. SECURE BOARDROOM LOGIN VIEW */}
        {!isSetupMode && activeView === "login" && (
          <form onSubmit={handleLoginSubmit} className="space-y-4 text-left">
            <div className="space-y-1">
              <label className="text-[10px] font-mono uppercase text-slate-400 block font-semibold">{isAr ? "اسم المستخدم أو البريد الإلكتروني" : "Username or Corporate Email"}</label>
              <div className="relative">
                <User className="absolute left-3 top-3 text-slate-500" size={16} />
                <input
                  id="login_username_input"
                  type="text"
                  placeholder="e.g. administrator"
                  value={loginCredential}
                  onChange={(e) => setLoginCredential(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 pl-10 text-xs focus:border-brand-gold outline-none transition text-white"
                  required
                />
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex justify-between items-center">
                <label className="text-[10px] font-mono uppercase text-slate-400 block font-semibold">{isAr ? "كلمة المرور" : "Gateway Password"}</label>
                <button
                  id="forgot_password_trigger"
                  type="button"
                  onClick={() => {
                    setActiveView("otp-request");
                    setErrorMsg(null);
                    setSuccessMsg(null);
                  }}
                  className="text-[10px] text-brand-gold hover:underline font-mono"
                >
                  {isAr ? "نسيت كلمة المرور؟" : "Forgot Password?"}
                </button>
              </div>
              <div className="relative">
                <Lock className="absolute left-3 top-3 text-slate-500" size={16} />
                <input
                  id="login_password_input"
                  type={showPwd ? "text" : "password"}
                  placeholder="••••••••••••"
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 pl-10 pr-10 text-xs focus:border-brand-gold outline-none transition text-white"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPwd(!showPwd)}
                  className="absolute right-3 top-3 text-slate-500 hover:text-slate-300"
                >
                  {showPwd ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <button
              id="login_submit_btn"
              type="submit"
              disabled={submitting}
              className="w-full bg-brand-gold text-brand-blue font-bold p-3 rounded-lg text-xs uppercase tracking-widest hover:bg-brand-amber transition duration-200 flex items-center justify-center gap-2 mt-4"
            >
              {submitting ? <RefreshCw className="animate-spin" size={14} /> : <ArrowRight size={14} />}
              <span>{isAr ? "تسجيل الدخول الآمن" : "Secure Log In"}</span>
            </button>
          </form>
        )}

        {/* 3. REQUEST PASS RESET OTP */}
        {!isSetupMode && activeView === "otp-request" && (
          <form onSubmit={handleRequestOtp} className="space-y-4 text-left">
            <div className="space-y-1">
              <label className="text-[10px] font-mono uppercase text-slate-400 block font-semibold">{isAr ? "البريد الإلكتروني المسجل" : "Registered Security Email"}</label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 text-slate-500" size={16} />
                <input
                  id="reset_email_input"
                  type="email"
                  placeholder="name@apexsovereign.ae"
                  value={resetEmail}
                  onChange={(e) => setResetEmail(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 pl-10 text-xs focus:border-brand-gold outline-none transition"
                  required
                />
              </div>
            </div>

            <button
              id="otp_request_submit_btn"
              type="submit"
              disabled={submitting}
              className="w-full bg-brand-gold text-brand-blue font-bold p-3 rounded-lg text-xs uppercase tracking-widest hover:bg-brand-amber transition duration-200 flex items-center justify-center gap-2"
            >
              {submitting ? <RefreshCw className="animate-spin" size={14} /> : <Smartphone size={14} />}
              <span>{isAr ? "طلب رمز التحقق OTP" : "Request Reset OTP"}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setActiveView("login");
                setErrorMsg(null);
                setSuccessMsg(null);
              }}
              className="w-full text-center text-slate-400 hover:text-white text-xs font-mono flex items-center justify-center gap-1 mt-2"
            >
              <ArrowLeft size={12} /> {isAr ? "العودة لبوابة الدخول" : "Return to Login Gateway"}
            </button>
          </form>
        )}

        {/* 4. VERIFY OTP & SAVE NEW PASSWORD */}
        {!isSetupMode && activeView === "otp-reset" && (
          <form onSubmit={handleResetPassword} className="space-y-4 text-left">
            {simulatedOtp && (
              <div className="bg-brand-gold/10 border border-brand-gold/30 text-brand-gold p-3 rounded-lg text-xs font-mono space-y-1">
                <strong>📟 Simulation Debug Console:</strong>
                <p>A simulated email OTP code has been dispatched to: {resetEmail}</p>
                <div className="text-center font-bold text-lg tracking-widest bg-slate-950 py-1 rounded select-all">
                  {simulatedOtp}
                </div>
              </div>
            )}

            <div className="space-y-1">
              <label className="text-[10px] font-mono uppercase text-slate-400 block font-semibold">{isAr ? "رمز التحقق المكون من 6 أرقام" : "6-Digit OTP Verification Code"}</label>
              <div className="relative">
                <Key className="absolute left-3 top-3 text-slate-500" size={16} />
                <input
                  id="otp_code_input"
                  type="text"
                  maxLength={6}
                  placeholder="123456"
                  value={otpCode}
                  onChange={(e) => setOtpCode(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 pl-10 text-xs focus:border-brand-gold outline-none transition text-center tracking-[0.4em] font-bold"
                  required
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-mono uppercase text-slate-400 block font-semibold">{isAr ? "كلمة المرور الجديدة" : "New Secure Password"}</label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 text-slate-500" size={16} />
                <input
                  id="reset_new_password_input"
                  type={showPwd ? "text" : "password"}
                  placeholder="••••••••••••"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 pl-10 pr-10 text-xs focus:border-brand-gold outline-none transition"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPwd(!showPwd)}
                  className="absolute right-3 top-3 text-slate-500 hover:text-slate-300"
                >
                  {showPwd ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              <PasswordStrengthMeter password={newPassword} isAr={isAr} rules={passwordRules} />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-mono uppercase text-slate-400 block font-semibold">{isAr ? "تأكيد كلمة المرور الجديدة" : "Confirm New Password"}</label>
              <div className="relative">
                <KeyRound className="absolute left-3 top-3 text-slate-500" size={16} />
                <input
                  id="reset_confirm_password_input"
                  type="password"
                  placeholder="••••••••••••"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 pl-10 text-xs focus:border-brand-gold outline-none transition"
                  required
                />
              </div>
            </div>

            {/* Strength meter display */}
            <div className="bg-slate-950 p-3 rounded-lg border border-slate-850 space-y-1.5 text-[10.5px]">
              <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block border-b border-slate-850 pb-1 font-bold">
                🔒 Security Strength Matrix
              </span>
              <div className="grid grid-cols-2 gap-x-3 gap-y-1 text-slate-400 font-mono">
                <div className="flex items-center gap-1">
                  <span className={`w-1.5 h-1.5 rounded-full ${passwordRules.length ? "bg-emerald-400" : "bg-red-500"}`} />
                  <span>Min 8-12 chars ({newPassword.length})</span>
                </div>
                <div className="flex items-center gap-1">
                  <span className={`w-1.5 h-1.5 rounded-full ${passwordRules.uppercase ? "bg-emerald-400" : "bg-red-500"}`} />
                  <span>1 Uppercase Letter</span>
                </div>
                <div className="flex items-center gap-1">
                  <span className={`w-1.5 h-1.5 rounded-full ${passwordRules.number ? "bg-emerald-400" : "bg-red-500"}`} />
                  <span>1 Number</span>
                </div>
                <div className="flex items-center gap-1">
                  <span className={`w-1.5 h-1.5 rounded-full ${passwordRules.special ? "bg-emerald-400" : "bg-red-500"}`} />
                  <span>1 Special Char</span>
                </div>
              </div>
            </div>

            <button
              id="reset_password_submit_btn"
              type="submit"
              disabled={submitting || !isPasswordValid}
              className="w-full bg-brand-gold text-brand-blue font-bold p-3 rounded-lg text-xs uppercase tracking-widest hover:bg-brand-amber transition duration-200 flex items-center justify-center gap-2 disabled:opacity-40"
            >
              {submitting ? <RefreshCw className="animate-spin" size={14} /> : <CheckCircle size={14} />}
              <span>{isAr ? "إعادة تعيين كلمة المرور" : "Reset Password"}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setActiveView("login");
                setErrorMsg(null);
                setSuccessMsg(null);
              }}
              className="w-full text-center text-slate-400 hover:text-white text-xs font-mono flex items-center justify-center gap-1 mt-2"
            >
              <ArrowLeft size={12} /> {isAr ? "العودة لتسجيل الدخول" : "Return to Login Gateway"}
            </button>
          </form>
        )}

        {/* 5. FORCE CHANGE PASSWORD VIEW (ON FIRST TIME PROVISIONING LOGIN) */}
        {!isSetupMode && activeView === "force-change" && (
          <form onSubmit={handleForcePasswordChange} className="space-y-4 text-left">
            <div className="bg-brand-gold/10 border border-brand-gold/20 text-brand-gold p-3.5 rounded-lg flex gap-2 text-xs">
              <ShieldAlert className="shrink-0 mt-0.5" size={16} />
              <div className="space-y-1">
                <strong className="block font-bold">{isAr ? "مطلوب تغيير كلمة المرور" : "Credentials Update Mandate"}</strong>
                <p className="text-slate-300 leading-normal">
                  {isAr 
                    ? "لقد تم إنشاء حسابك من قِبل مسؤول النظام. يرجى تحديث كلمة المرور الافتراضية بكلمة مرور مخصصة قوية لتأمين حسابك."
                    : "Your account was provisioned with default credentials. You must immediately update your password before accessing the boardroom."}
                </p>
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-mono uppercase text-slate-400 block font-semibold">{isAr ? "كلمة المرور المؤقتة الحالية" : "Current Temp Password"}</label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 text-slate-500" size={16} />
                <input
                  id="force_current_password_input"
                  type="password"
                  placeholder="••••••••••••"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 pl-10 text-xs focus:border-brand-gold outline-none transition"
                  required
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-mono uppercase text-slate-400 block font-semibold">{isAr ? "كلمة المرور القوية الجديدة" : "New Strong Password"}</label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 text-slate-500" size={16} />
                <input
                  id="force_new_password_input"
                  type={showPwd ? "text" : "password"}
                  placeholder="••••••••••••"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 pl-10 pr-10 text-xs focus:border-brand-gold outline-none transition"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPwd(!showPwd)}
                  className="absolute right-3 top-3 text-slate-500 hover:text-slate-300"
                >
                  {showPwd ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              <PasswordStrengthMeter password={newPassword} isAr={isAr} rules={passwordRules} />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-mono uppercase text-slate-400 block font-semibold">{isAr ? "تأكيد كلمة المرور الجديدة" : "Confirm New Password"}</label>
              <div className="relative">
                <KeyRound className="absolute left-3 top-3 text-slate-500" size={16} />
                <input
                  id="force_confirm_password_input"
                  type="password"
                  placeholder="••••••••••••"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 pl-10 text-xs focus:border-brand-gold outline-none transition"
                  required
                />
              </div>
            </div>

            {/* Strength meter display */}
            <div className="bg-slate-950 p-3 rounded-lg border border-slate-850 space-y-1.5 text-[10.5px]">
              <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block border-b border-slate-850 pb-1 font-bold">
                🔒 Security Strength Matrix
              </span>
              <div className="grid grid-cols-2 gap-x-3 gap-y-1 text-slate-400 font-mono">
                <div className="flex items-center gap-1">
                  <span className={`w-1.5 h-1.5 rounded-full ${passwordRules.length ? "bg-emerald-400" : "bg-red-500"}`} />
                  <span>Min 8-12 chars ({newPassword.length})</span>
                </div>
                <div className="flex items-center gap-1">
                  <span className={`w-1.5 h-1.5 rounded-full ${passwordRules.uppercase ? "bg-emerald-400" : "bg-red-500"}`} />
                  <span>1 Uppercase Letter</span>
                </div>
                <div className="flex items-center gap-1">
                  <span className={`w-1.5 h-1.5 rounded-full ${passwordRules.number ? "bg-emerald-400" : "bg-red-500"}`} />
                  <span>1 Number</span>
                </div>
                <div className="flex items-center gap-1">
                  <span className={`w-1.5 h-1.5 rounded-full ${passwordRules.special ? "bg-emerald-400" : "bg-red-500"}`} />
                  <span>1 Special Char</span>
                </div>
              </div>
            </div>

            <button
              id="force_change_password_submit_btn"
              type="submit"
              disabled={submitting || !isPasswordValid}
              className="w-full bg-brand-gold text-brand-blue font-bold p-3 rounded-lg text-xs uppercase tracking-widest hover:bg-brand-amber transition duration-200 flex items-center justify-center gap-2 disabled:opacity-40"
            >
              {submitting ? <RefreshCw className="animate-spin" size={14} /> : <CheckCircle size={14} />}
              <span>{isAr ? "تحديث وفتح البوابة" : "Update Password & Open Gate"}</span>
            </button>
          </form>
        )}

      </motion.div>
    </div>
  );
}
