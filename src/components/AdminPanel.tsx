import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import SeoManager from "./SeoManager";
import { AdminServicesPanel } from "./AdminServicesPanel";
import ThemeManager from "./ThemeManager";
import CmsDashboard from "./CmsDashboard";

// Enterprise Submodules Integrations
import CmsAdminCrm from "./CmsAdminCrm";
import CmsAdminMarketing from "./CmsAdminMarketing";
import CmsAdminAutomations from "./CmsAdminAutomations";
import CmsAdminAiAssistant from "./CmsAdminAiAssistant";
import CmsAdminServiceDesk from "./CmsAdminServiceDesk";
import CmsAdminKnowledgeBase from "./CmsAdminKnowledgeBase";
import CmsAdminDocumentVault from "./CmsAdminDocumentVault";
import CmsAdminSecurity from "./CmsAdminSecurity";
import CmsAdminHr from "./CmsAdminHr";
import CmsAdminFinance from "./CmsAdminFinance";

import { 
  BarChart3, 
  Users, 
  FileText, 
  Settings, 
  HelpCircle, 
  MessageSquare, 
  Briefcase, 
  Search, 
  Cpu, 
  CheckCircle, 
  X, 
  Plus, 
  Edit2, 
  Trash2, 
  Sparkles, 
  Activity, 
  Link2,
  BookmarkCheck,
  AlertTriangle,
  Compass,
  FileCheck2,
  RefreshCw,
  Mail,
  Zap,
  BookOpen,
  FolderOpen,
  ShieldCheck,
  Coins,
  Users2
} from "lucide-react";
import { Service, Blog, Lead, FAQ, Testimonial, Career, GeneralSettings, AuditLog } from "../types";

interface AdminPanelProps {
  services: Service[];
  activeLang: "en" | "ar";
  onRefreshData?: () => void;
  vaultDocs?: any[];
  onUpdateVaultDocs?: (docs: any[]) => void;
  onThemeChanged?: (theme: any) => void;
  adminUser?: {
    id: string;
    username: string;
    email: string;
    role: "super_admin" | "admin" | "editor" | "seo_manager" | "content_manager" | "support_agent";
  };
  onLogout?: () => void;
}

export default function AdminPanel({ 
  services, 
  activeLang, 
  onRefreshData, 
  vaultDocs = [], 
  onUpdateVaultDocs, 
  onThemeChanged,
  adminUser,
  onLogout
}: AdminPanelProps) {
  const isAr = activeLang === "ar";
  const [activeTab, setActiveTab] = useState<
    "analytics" | "crm" | "marketing" | "finance" | "hr" | "automations" | "ai_assistant" | "service_desk" | "kb" | "vault" | "security" | "leads" | "blogs" | "cms" | "seo" | "services" | "faqs" | "testimonials" | "careers" | "settings" | "audit" | "themes"
  >("analytics");
  
  // Dynamic State Linked to our Server API
  const [leadsList, setLeadsList] = useState<Lead[]>([]);
  const [blogsList, setBlogsList] = useState<Blog[]>([]);
  const [faqsList, setFaqsList] = useState<FAQ[]>([]);
  const [testList, setTestList] = useState<Testimonial[]>([]);
  const [jobsList, setJobsList] = useState<Career[]>([]);
  const [siteSettings, setSiteSettings] = useState<GeneralSettings | null>(null);
  const [logsList, setLogsList] = useState<AuditLog[]>([]);

  // States for Document Verification Vault Panel
  const [editingDocId, setEditingDocId] = useState<string | null>(null);
  const [tempReason, setTempReason] = useState<string>("");

  const [loading, setLoading] = useState(false);

  // AI Generator Panel Variables
  const [aiTopic, setAiTopic] = useState("");
  const [aiKeyword, setAiKeyword] = useState("");
  const [aiLang, setAiLang] = useState<"en" | "ar">("en");
  const [generatedBlog, setGeneratedBlog] = useState<any>(null);
  const [aiStatus, setAiStatus] = useState("");

  const [newBlogData, setNewBlogData] = useState({
    title: "",
    summary: "",
    content: "",
    author: "Mohammed Al-Sudais",
    category: "Business Setup",
    language: "en" as "en" | "ar",
    focusKeyword: "business setup dubai",
    metaTitle: "",
    metaDescription: "",
    canonicalUrl: ""
  });

  // Admin Configurable Sizing Rules without coding (stored persistently)
  const [adminAccRules, setAdminAccRules] = useState(() => {
    const defaultRules = {
      minScale: 85,
      maxScale: 200,
      smallMobileRules: 105,
      mobileRules: 110,
      tabletRules: 115,
      laptopRules: 100,
      desktopRules: 100,
      fourKRules: 110,
      ultraWideRules: 115
    };
    try {
      const stored = localStorage.getItem("elite_acc_admin_rules");
      if (stored) {
        return { ...defaultRules, ...JSON.parse(stored) };
      }
    } catch (e) {
      console.warn("Unable to read stored admin rules inside AdminPanel panel", e);
    }
    return defaultRules;
  });

  // Fetch all states from Express endpoints initially
  const fetchData = async () => {
    setLoading(true);
    const fetchSafeJson = async (url: string, fallback: any = []) => {
      try {
        const res = await fetch(url);
        if (!res.ok) return fallback;
        const text = await res.text();
        if (!text || text.trim() === "") return fallback;
        return JSON.parse(text);
      } catch (e) {
        console.error(`Safe fetch failed for ${url}:`, e);
        return fallback;
      }
    };

    try {
      const [leadsRes, blogsRes, faqsRes, testRes, jobsRes, settingsRes, logsRes] = await Promise.all([
        fetchSafeJson("/api/leads", []),
        fetchSafeJson("/api/blogs", []),
        fetchSafeJson("/api/faqs", []),
        fetchSafeJson("/api/testimonials", []),
        fetchSafeJson("/api/careers", []),
        fetchSafeJson("/api/settings", {}),
        fetchSafeJson("/api/audit-logs", [])
      ]);

      setLeadsList(leadsRes);
      setBlogsList(blogsRes);
      setFaqsList(faqsRes);
      setTestList(testRes);
      setJobsList(jobsRes);
      setSiteSettings(settingsRes);
      setLogsList(logsRes);
    } catch (err) {
      console.error("Failed to sync backend collections:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const updateLeadStatus = async (leadId: string, nextStatus: string) => {
    try {
      const response = await fetch(`/api/leads/${leadId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: nextStatus })
      });
      if (response.ok) {
        fetchData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Trigger Gemini AI Post Generation
  const runAIBlogGenerator = async () => {
    setAiStatus("Analyzing topic indicators & structural layout options...");
    setGeneratedBlog(null);
    try {
      const response = await fetch("/api/ai/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "blog",
          topic: aiTopic,
          focusKeyword: aiKeyword,
          language: aiLang
        })
      });

      if (response.ok) {
        const result = await response.json();
        setGeneratedBlog(result.text);
        setNewBlogData({
          title: result.text.title || "",
          summary: result.text.summary || "",
          content: result.text.content || "",
          author: aiLang === "ar" ? "عمرو سليم" : "John Devereux",
          category: "Tax & Finance",
          language: aiLang,
          focusKeyword: aiKeyword,
          metaTitle: result.text.seo?.metaTitle || "",
          metaDescription: result.text.seo?.metaDescription || "",
          canonicalUrl: `https://yourconsultancy.ae/${aiLang === "ar" ? "ar/" : ""}blog/${aiTopic.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`
        });
        setAiStatus("Success! Customized blog structure generated.");
      } else {
        setAiStatus("Failed to access model. Check server key routing.");
      }
    } catch (err) {
      console.error(err);
      setAiStatus("Network exception contacting generator.");
    }
  };

  // Create Blog from Generated Data
  const saveGeneratedBlog = async () => {
    try {
      const response = await fetch("/api/blogs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: newBlogData.title,
          summary: newBlogData.summary,
          content: newBlogData.content,
          language: newBlogData.language,
          author: newBlogData.author,
          category: newBlogData.category,
          image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80",
          status: "published",
          seo: {
            focusKeyword: newBlogData.focusKeyword,
            metaTitle: newBlogData.metaTitle,
            metaDescription: newBlogData.metaDescription,
            canonicalUrl: newBlogData.canonicalUrl,
            ogTitle: newBlogData.title,
            ogDescription: newBlogData.summary,
            twitterTitle: newBlogData.title,
            twitterDescription: newBlogData.summary,
            robotsMeta: "index, follow",
            seoScore: 92,
            keywordDensity: 1.8,
            readabilityScore: 85,
            aiSuggestions: ["Link post with VAT Advisory scopes"],
            internalLinksCount: 1
          }
        })
      });

      if (response.ok) {
        alert("Success! Premium Blog Post published live.");
        setGeneratedBlog(null);
        setAiTopic("");
        setAiKeyword("");
        fetchData();
        if (onRefreshData) onRefreshData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const deleteBlog = async (blogId: string) => {
    if (!confirm("Are you sure you want to delete this resource archive?")) return;
    try {
      const response = await fetch(`/api/blogs/${blogId}`, { method: "DELETE" });
      if (response.ok) {
        fetchData();
        if (onRefreshData) onRefreshData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  // FAQ Addition state
  const [newFaqData, setNewFaqData] = useState({ category: "Business Setup" as FAQ["category"], questionEn: "", questionAr: "", answerEn: "", answerAr: "" });
  const saveFAQ = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await fetch("/api/faqs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newFaqData)
      });
      if (response.ok) {
        setNewFaqData({ category: "Business Setup", questionEn: "", questionAr: "", answerEn: "", answerAr: "" });
        fetchData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const deleteFAQ = async (faqId: string) => {
    try {
      const response = await fetch(`/api/faqs/${faqId}`, { method: "DELETE" });
      if (response.ok) {
        fetchData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  // SEO Optimizer Interactive Variables
  const [seoTargetKeyword, setSeoTargetKeyword] = useState("company setup dubai");
  const [seoTargetContent, setSeoTargetContent] = useState("Elite Core Advisory LLC is the premium choice for corporate services provider (CSP) and business setup & company formation across Dubai and Abu Dhabi. We optimize government documents clearing and visa processing.");
  const [seoResult, setSeoResult] = useState<any>(null);
  const [seoTesting, setSeoTesting] = useState(false);

  const runSEOAnalyser = async () => {
    setSeoTesting(true);
    setSeoResult(null);
    try {
      const res = await fetch("/api/ai/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "seo",
          focusKeyword: seoTargetKeyword,
          topic: seoTargetContent,
          language: "en"
        })
      });
      if (res.ok) {
        const out = await res.json();
        setSeoResult(out.text);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setSeoTesting(false);
    }
  };

  // Careers Addition State
  const [newCareerData, setNewCareerData] = useState({ titleEn: "", titleAr: "", departmentEn: "", departmentAr: "", locationEn: "", locationAr: "", typeEn: "Full-time", typeAr: "دوام كامل", salaryRange: "", requirementsEn: "", requirementsAr: "", descriptionEn: "", descriptionAr: "" });
  const saveCareer = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const parsedReqsEn = newCareerData.requirementsEn.split("\n").filter(r => r.trim());
      const parsedReqsAr = newCareerData.requirementsAr.split("\n").filter(r => r.trim());

      const response = await fetch("/api/careers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...newCareerData,
          requirementsEn: parsedReqsEn,
          requirementsAr: parsedReqsAr
        })
      });

      if (response.ok) {
        setNewCareerData({ titleEn: "", titleAr: "", departmentEn: "", departmentAr: "", locationEn: "", locationAr: "", typeEn: "Full-time", typeAr: "دوام كامل", salaryRange: "", requirementsEn: "", requirementsAr: "", descriptionEn: "", descriptionAr: "" });
        fetchData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const menuItems = [
    { id: "analytics", label: "Operations Dashboard", ar: "لوحة التحكم", icon: BarChart3 },
    { id: "crm", label: "Sovereign CRM Panel", ar: "إدارة علاقات العملاء", icon: Users },
    { id: "marketing", label: "Marketing Broadcaster", ar: "منصة التسويق", icon: Mail },
    { id: "finance", label: "Finance & Invoicing", ar: "المالية وتتبع الفواتير", icon: Coins },
    { id: "hr", label: "HR & Roster Management", ar: "الموارد البشرية والموظفين", icon: Users2 },
    { id: "automations", label: "Automation Engine", ar: "محرك الأتمتة", icon: Zap },
    { id: "ai_assistant", label: "AI Business Assistant", ar: "مساعد الذكاء الاصطناعي", icon: Sparkles },
    { id: "service_desk", label: "Advisory Service Desk", ar: "مكتب خدمات الاستشارات", icon: Briefcase },
    { id: "kb", label: "Resource Knowledge Base", ar: "قاعدة المعرفة والخدمات", icon: BookOpen },
    { id: "vault", label: "Document Safety Vault", ar: "خزنة مستندات العملاء", icon: FolderOpen },
    { id: "security", label: "Cyber Policy & IAM", ar: "إعدادات الأمان ومكافحة الانتهاكات", icon: ShieldCheck },
    
    // Website group
    { id: "leads", label: "Form Capture Leads", ar: "استمارات التواصل الواردة", icon: Users },
    { id: "cms", label: "Visual CMS & Builder", ar: "منشئ الصفحات المرئي", icon: Compass },
    { id: "blogs", label: "Blog & AI Writer", ar: "المقالات والذكاء الاصطناعي", icon: FileText },
    { id: "services", label: "Setup Service Pages", ar: "صفحات الخدمات", icon: Briefcase },
    { id: "seo", label: "SEO Metatags Analyzer", ar: "محلل الكلمات والـ SEO", icon: Cpu },
    { id: "faqs", label: "CMS FAQ Manager", ar: "إدارة الأسئلة الشائعة", icon: HelpCircle },
    { id: "testimonials", label: "Reviews", ar: "شهادات العملاء", icon: MessageSquare },
    { id: "careers", label: "Immigration Job Portal", ar: "إدارة الوظائف", icon: Briefcase },
    { id: "themes", label: "UI Themes Manager", ar: "مظهر العميل والسمات", icon: Sparkles },
    { id: "settings", label: "Agency Panel Settings", ar: "إعدادات الهوية", icon: Settings },
    { id: "audit", label: "Security Audit Logs", ar: "سجلات الأمان والامتثال", icon: Activity }
  ] as const;

  // RBAC Access Rights Definition
  const userRole = adminUser?.role || "super_admin";
  const allowedTabsMap: Record<string, string[]> = {
    super_admin: ["analytics", "crm", "marketing", "finance", "hr", "automations", "ai_assistant", "service_desk", "kb", "vault", "security", "leads", "cms", "blogs", "services", "seo", "faqs", "testimonials", "careers", "themes", "settings", "audit"],
    admin: ["analytics", "crm", "marketing", "finance", "hr", "automations", "ai_assistant", "service_desk", "kb", "vault", "security", "leads", "cms", "blogs", "services", "seo", "faqs", "testimonials", "careers", "themes", "settings", "audit"],
    editor: ["blogs", "cms", "seo", "services", "faqs", "testimonials", "kb"],
    seo_manager: ["seo", "blogs", "kb"],
    content_manager: ["blogs", "cms", "faqs", "testimonials", "careers", "kb"],
    support_agent: ["service_desk", "kb", "crm", "leads"]
  };

  const allowedTabs = allowedTabsMap[userRole] || allowedTabsMap.super_admin;
  const filteredMenuItems = menuItems.filter(item => allowedTabs.includes(item.id));

  // Auto-redirect out of forbidden tab on load/role change
  useEffect(() => {
    if (filteredMenuItems.length > 0 && !allowedTabs.includes(activeTab)) {
      setActiveTab(filteredMenuItems[0].id);
    }
  }, [adminUser, allowedTabs, activeTab]);

  return (
    <div id="admin_workspace" className="min-h-screen bg-slate-900 border-t-2 border-brand-gold text-slate-100 flex flex-col font-sans">
      
      {/* Top Header */}
      <header className="bg-brand-blue border-b border-slate-800 py-4 px-6 flex justify-between items-center shadow-lg">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-brand-gold/10 rounded border border-brand-gold/40 flex items-center justify-center text-brand-gold">
            <Compass size={22} className="animate-spin-slow" />
          </div>
          <div>
            <h1 className="text-md font-display font-bold tracking-tight text-white flex items-center gap-2">
              ELITE OS <span className="text-[10px] bg-brand-gold text-brand-blue px-2 py-0.5 rounded font-mono">OPERATING SYSTEM v3.0</span>
            </h1>
            <p className="text-xs text-slate-400">Integrated Enterprise Advisory & Operations Center | Sovereign Hub</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          {/* Active Admin Identity profile indicator */}
          {adminUser && (
            <div className="text-right hidden sm:block">
              <span className="text-xs text-slate-200 font-bold block">{adminUser.username}</span>
              <span className="text-[9px] text-brand-gold font-mono uppercase bg-brand-gold/10 px-1.5 py-0.5 rounded border border-brand-gold/20 font-black">
                {adminUser.role.replace("_", " ")}
              </span>
            </div>
          )}

          <button
            id="refresh_metrics_btn"
            onClick={fetchData}
            title="Force refresh database cache"
            className="p-2 bg-slate-800 hover:bg-slate-700 rounded text-slate-400 transition"
          >
            <RefreshCw size={16} className={loading ? "animate-spin text-brand-gold" : ""} />
          </button>

          {onLogout && (
            <button
              id="admin_logout_btn"
              onClick={onLogout}
              className="bg-rose-600/10 hover:bg-rose-600/20 text-rose-400 border border-rose-500/30 px-3 py-1.5 rounded font-mono text-[10px] uppercase font-bold tracking-wider transition"
            >
              Logout
            </button>
          )}

          <div className="text-xs text-right hidden md:block border-l border-slate-800 pl-4">
            <div className="text-slate-200 font-mono">UTC: 2026-05-31 17:12</div>
            <div className="text-emerald-400 font-semibold text-[10px] flex items-center gap-1 justify-end">
              <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-ping" /> CLOUD RUN INGRESS SECURE
            </div>
          </div>
        </div>
      </header>

      {/* Corporate Grid Wrapper */}
      <div className="flex-1 flex flex-col md:flex-row">
        
        {/* Navigation Sidebar */}
        <aside className="w-full md:w-64 bg-slate-950/80 border-r border-slate-800 p-4 space-y-1">
          {filteredMenuItems.map(item => {
            const IsSelected = activeTab === item.id;
            return (
              <button
                id={`admin_tab_${item.id}`}
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded text-xs font-semibold tracking-wide transition-all ${
                  IsSelected 
                    ? "bg-brand-gold text-brand-blue shadow font-bold" 
                    : "text-slate-400 hover:bg-slate-900 hover:text-slate-200"
                }`}
              >
                <item.icon size={16} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </aside>

        {/* Console Workspace Area */}
        <main className="flex-1 p-6 md:p-8 overflow-y-auto max-h-[85vh]">
          
          <AnimatePresence mode="wait">
            
            {/* TAB: ANALYTICS */}
            {activeTab === "analytics" && (
              <motion.div
                key="analytics"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-6 text-left"
              >
                <div className="flex justify-between items-center border-b border-slate-800 pb-3">
                  <h3 className="text-lg font-bold text-white uppercase tracking-wider font-display">System Overview & Performance Analytics</h3>
                  <span className="text-xs bg-slate-800 px-3 py-1 rounded text-slate-300 font-mono">Database In-Memory Synchronized</span>
                </div>

                {/* AI Proactive Recommendations Feed */}
                <div className="bg-slate-900 border border-brand-gold/20 rounded-xl p-5 relative overflow-hidden shadow-lg shadow-brand-gold/5">
                  <div className="absolute top-0 right-0 p-3 bg-brand-gold/10 text-brand-gold text-[10px] font-mono font-bold tracking-wider uppercase rounded-bl-xl flex items-center gap-1">
                    <Sparkles size={11} className="animate-pulse" /> Autopilot Recommendations Engine
                  </div>
                  <h4 className="text-sm font-display font-medium text-white uppercase tracking-wider flex items-center gap-2 mb-3.5">
                    <Sparkles className="text-brand-gold animate-bounce" size={16} /> Elite OS AI Proactive Analytics Recommendations
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                    
                    {/* Recommendation 1 */}
                    <div className="bg-slate-950 p-4 rounded-lg border border-slate-850 flex items-start gap-3 hover:border-brand-gold/25 transition">
                      <div className="p-2 bg-emerald-500/10 text-emerald-400 rounded-lg shrink-0 mt-0.5">
                        <Activity size={16} />
                      </div>
                      <div className="space-y-1 flex-1">
                        <div className="flex justify-between items-center">
                          <span className="font-mono text-[9px] font-bold text-emerald-400 uppercase tracking-wider">SEO & Traffic Autopilot</span>
                          <span className="text-[9px] font-mono text-slate-500">Verified just now</span>
                        </div>
                        <p className="text-xs text-slate-300 leading-relaxed">
                          <strong>"Core Business Setup" page traffic increased 28.4%</strong> this week. High consumer purchase intent detected.
                        </p>
                        <button 
                          onClick={() => setActiveTab("seo")} 
                          className="text-[10px] font-mono font-bold text-brand-gold hover:underline flex items-center gap-0.5 mt-1"
                        >
                          Optimize Meta Tags & Target Clusters →
                        </button>
                      </div>
                    </div>

                    {/* Recommendation 2 */}
                    <div className="bg-slate-950 p-4 rounded-lg border border-slate-850 flex items-start gap-3 hover:border-brand-gold/25 transition">
                      <div className="p-2 bg-amber-500/10 text-amber-405 rounded-lg text-amber-450 shrink-0 mt-0.5">
                        <Users size={16} />
                      </div>
                      <div className="space-y-1 flex-1">
                        <div className="flex justify-between items-center">
                          <span className="font-mono text-[9px] font-bold text-amber-400 uppercase tracking-wider">Conversion & Lead Pipeline</span>
                          <span className="text-[9px] font-mono text-slate-500">Action Required</span>
                        </div>
                        <p className="text-xs text-slate-300 leading-relaxed">
                          <strong>Five qualified HNW leads require advisor callback</strong> today to advance through corporate setup timeline phases.
                        </p>
                        <button 
                          onClick={() => setActiveTab("crm")} 
                          className="text-[10px] font-mono font-bold text-brand-gold hover:underline flex items-center gap-0.5 mt-1"
                        >
                          Launch Sovereign CRM Panel →
                        </button>
                      </div>
                    </div>

                    {/* Recommendation 3 */}
                    <div className="bg-slate-950 p-4 rounded-lg border border-slate-850 flex items-start gap-3 hover:border-brand-gold/25 transition">
                      <div className="p-2 bg-rose-500/10 text-rose-400 rounded-lg shrink-0 mt-0.5">
                        <FolderOpen size={16} />
                      </div>
                      <div className="space-y-1 flex-1">
                        <div className="flex justify-between items-center">
                          <span className="font-mono text-[9px] font-bold text-rose-450 uppercase tracking-wider">Sovereign Compliance Vault</span>
                          <span className="text-[9px] font-mono text-rose-400 font-bold animate-pulse">Urgent Renewals</span>
                        </div>
                        <p className="text-xs text-slate-300 leading-relaxed">
                          Commercial trade licenses and residency visas for Mirza Wealth Group are <strong>approaching expiry in 14 days</strong>.
                        </p>
                        <button 
                          onClick={() => setActiveTab("vault")} 
                          className="text-[10px] font-mono font-bold text-brand-gold hover:underline flex items-center gap-0.5 mt-1"
                        >
                          Check Document Vault & Notify Advisor →
                        </button>
                      </div>
                    </div>

                    {/* Recommendation 4 */}
                    <div className="bg-slate-950 p-4 rounded-lg border border-slate-850 flex items-start gap-3 hover:border-brand-gold/25 transition">
                      <div className="p-2 bg-indigo-500/10 text-indigo-405 rounded-lg text-indigo-400 shrink-0 mt-0.5">
                        <FileText size={16} />
                      </div>
                      <div className="space-y-1 flex-1">
                        <div className="flex justify-between items-center">
                          <span className="font-mono text-[9px] font-bold text-indigo-400 uppercase tracking-wider">Corporate Tax Advisory</span>
                          <span className="text-[9px] font-mono text-slate-500">Corporate Tax Alert</span>
                        </div>
                        <p className="text-xs text-slate-300 leading-relaxed">
                          Federal FTA updates require Restructuring of <strong>Corporate Federal Tax advisory guidelines</strong> across public modules.
                        </p>
                        <button 
                          onClick={() => setActiveTab("blogs")} 
                          className="text-[10px] font-mono font-bold text-brand-gold hover:underline flex items-center gap-0.5 mt-1"
                        >
                          Co-Author Article via AI Writer →
                        </button>
                      </div>
                    </div>

                  </div>
                </div>

                {/* Analytical Bento Cards */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div className="bg-slate-800/60 p-5 rounded-lg border border-slate-700/60 shadow-md">
                    <span className="text-xs text-slate-400 block uppercase font-mono">Total Registrations</span>
                    <strong className="text-3xl font-display text-white mt-1 block">{leadsList.length} leads</strong>
                    <div className="text-xs text-emerald-400 mt-2">▲ 14% From Previous Quarter</div>
                  </div>
                  <div className="bg-slate-800/60 p-5 rounded-lg border border-slate-700/60 shadow-md">
                    <span className="text-xs text-slate-400 block uppercase font-mono">Bilingual Blog Posts</span>
                    <strong className="text-3xl font-display text-white mt-1 block">{blogsList.length} articles</strong>
                    <div className="text-xs text-slate-400 mt-2">Active in English & Arabic</div>
                  </div>
                  <div className="bg-slate-800/60 p-5 rounded-lg border border-slate-700/60 shadow-md">
                    <span className="text-xs text-slate-400 block uppercase font-mono">Active Job Placements</span>
                    <strong className="text-3xl font-display text-white mt-1 block">{jobsList.length} openings</strong>
                    <div className="text-xs text-brand-gold mt-2">Immigration Golden Visa tier</div>
                  </div>
                  <div className="bg-slate-800/60 p-5 rounded-lg border border-slate-700/60 shadow-md">
                    <span className="text-xs text-slate-400 block uppercase font-mono">VAT/Tax Compliance Rate</span>
                    <strong className="text-3xl font-display text-emerald-400 mt-1 block">100% compliant</strong>
                    <div className="text-xs text-emerald-400 mt-2">Verified UAE FTA SOP</div>
                  </div>
                </div>

                {/* Lead Distribution list */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* Recent leads index */}
                  <div className="bg-slate-800/40 p-5 rounded-lg border border-slate-800 col-span-2">
                    <h4 className="text-xs uppercase font-mono text-brand-gold tracking-widest mb-4">Urgent Customer Intake Leads ({leadsList.filter(l => l.status === "new").length} New)</h4>
                    <div className="space-y-3">
                      {leadsList.slice(0, 4).map(l => (
                        <div key={l.id} className="bg-slate-900/60 p-3 rounded border border-slate-800 flex justify-between items-center gap-4">
                          <div>
                            <h5 className="text-xs font-semibold text-white">{l.name} {l.companyName && <span className="text-brand-gold/80">({l.companyName})</span>}</h5>
                            <p className="text-[11px] text-slate-400 mt-0.5 line-clamp-1">{l.message}</p>
                            <span className="text-[10px] px-2 py-0.5 bg-slate-800 rounded font-mono text-slate-400 mt-1.5 inline-block">{l.source}</span>
                          </div>
                          
                          <div className="flex flex-col items-end gap-1.5 min-w-[100px]">
                            <span className={`text-[9px] uppercase font-bold tracking-widest px-2.5 py-0.5 rounded-full ${
                              l.status === "new" 
                                ? "bg-red-500/10 text-red-400 border border-red-500/20" 
                                : l.status === "contacted" 
                                  ? "bg-blue-500/10 text-blue-400 border border-blue-500/20" 
                                  : "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                            }`}>
                              {l.status}
                            </span>
                            <span className="text-[9px] text-slate-500 font-mono">{new Date(l.createdAt).toLocaleDateString()}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Operational status timeline */}
                  <div className="bg-slate-800/40 p-5 rounded-lg border border-slate-800">
                    <h4 className="text-xs uppercase font-mono text-brand-gold tracking-widest mb-4">Corporate Lead Funnel Analytics</h4>
                    <div className="space-y-4">
                      <div>
                        <div className="flex justify-between text-xs mb-1">
                          <span>New Inquiries</span>
                          <span className="font-mono text-brand-gold font-semibold">{leadsList.filter(l => l.status === 'new').length}</span>
                        </div>
                        <div className="w-full h-2 bg-slate-900 rounded-full overflow-hidden">
                          <div className="h-full bg-red-400" style={{ width: `${(leadsList.filter(l => l.status === 'new').length / Math.max(leadsList.length, 1)) * 100}%` }} />
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between text-xs mb-1">
                          <span>Connected Specialists</span>
                          <span className="font-mono text-brand-gold font-semibold">{leadsList.filter(l => l.status === 'contacted').length}</span>
                        </div>
                        <div className="w-full h-2 bg-slate-900 rounded-full overflow-hidden">
                          <div className="h-full bg-blue-400" style={{ width: `${(leadsList.filter(l => l.status === 'contacted').length / Math.max(leadsList.length, 1)) * 100}%` }} />
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between text-xs mb-1">
                          <span>Qualified Contracts</span>
                          <span className="font-mono text-brand-gold font-semibold">{leadsList.filter(l => l.status === 'qualified' || l.status === 'closed').length}</span>
                        </div>
                        <div className="w-full h-2 bg-slate-900 rounded-full overflow-hidden">
                          <div className="h-full bg-emerald-400" style={{ width: `${(leadsList.filter(l => l.status === 'qualified' || l.status === 'closed').length / Math.max(leadsList.length, 1)) * 100}%` }} />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* TAB: LEADS CRM */}
            {activeTab === "leads" && (
              <motion.div
                key="leads"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-6"
              >
                <div className="flex justify-between items-center border-b border-slate-800 pb-3">
                  <h3 className="text-lg font-bold text-white uppercase tracking-wider font-display">Client Relationship Management (CRM) Leads</h3>
                  <span className="text-xs bg-slate-800 px-3 py-1 rounded text-slate-300 font-mono">Authorized DB Read Nodes</span>
                </div>

                <div className="space-y-4">
                  {leadsList.map(lead => (
                    <div key={lead.id} className="bg-slate-850 p-5 rounded-lg border border-slate-850 relative group">
                      <div className="flex flex-col md:flex-row justify-between md:items-start gap-4">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <h4 className="text-sm font-bold text-white">{lead.name}</h4>
                            {lead.companyName && (
                              <span className="text-xs font-semibold text-brand-gold">@ {lead.companyName}</span>
                            )}
                          </div>
                          
                          <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-300">
                            <div>EM: <span className="font-mono">{lead.email}</span></div>
                            <div>PH: <span className="font-mono">{lead.phone}</span></div>
                            {lead.serviceName && (
                              <div className="text-brand-gold/90 font-medium">Interest: {lead.serviceName}</div>
                            )}
                          </div>

                          <p className="text-xs text-slate-300 mt-2 bg-slate-900/60 p-3 rounded font-sans leading-relaxed italic border border-slate-800">
                            "{lead.message}"
                          </p>
                          
                          {lead.preferredDate && (
                            <div className="text-[10px] text-slate-400 font-mono bg-slate-950 px-2 py-0.5 rounded border border-slate-800 w-fit mt-1">
                              Appointment Slot: {lead.preferredDate} @ {lead.preferredTime || "N/A"}
                            </div>
                          )}
                        </div>

                        {/* Status Update Sector */}
                        <div className="flex flex-col items-end gap-3 min-w-[150px]">
                          <span className="text-[10px] text-slate-400 font-mono">Intake: {new Date(lead.createdAt).toLocaleString()}</span>
                          
                          <div className="flex gap-2">
                            {(["new", "contacted", "qualified", "closed"] as const).map(status => (
                              <button
                                id={`lead_status_${lead.id}_${status}`}
                                key={status}
                                onClick={() => updateLeadStatus(lead.id, status)}
                                className={`text-[9px] font-bold uppercase tracking-widest px-2 py-1 rounded border transition ${
                                  lead.status === status
                                    ? "bg-brand-gold text-brand-blue border-brand-gold"
                                    : "bg-slate-900 text-slate-400 border-slate-800 hover:text-slate-200"
                                }`}
                              >
                                {status === "new" ? "New" : status === "contacted" ? "Contact" : status === "qualified" ? "Qual" : "Done"}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* TAB: BLOGS & AI WRITER */}
            {activeTab === "blogs" && (
              <motion.div
                key="blogs"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-6"
              >
                <div className="flex justify-between items-center border-b border-slate-800 pb-3">
                  <h3 className="text-lg font-bold text-white uppercase tracking-wider font-display">Sovereign Intel AI Writer & Blog Manager</h3>
                  <span className="text-xs bg-slate-800 px-3 py-1 rounded text-slate-300 font-mono">Gemini 3.5 Flash Model active</span>
                </div>

                {/* AI Generator parameters input box */}
                <div className="bg-slate-900 border border-slate-800 p-6 rounded-lg space-y-4">
                  <div className="flex items-center gap-2.5 text-brand-gold border-b border-slate-800 pb-2">
                    <Sparkles className="animate-pulse" size={18} />
                    <h4 className="text-xs font-bold uppercase tracking-wider">Enterprise AI Post Generation Engine</h4>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold uppercase text-slate-400 tracking-wider">Focus Target Keyword</label>
                      <input
                        id="ai_keyword_input"
                        type="text"
                        value={aiKeyword}
                        onChange={e => setAiKeyword(e.target.value)}
                        placeholder="Dubai Business Setup"
                        className="w-full p-2 text-xs bg-slate-800 rounded border border-slate-700 outline-none focus:border-brand-gold text-white"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-bold uppercase text-slate-400 tracking-wider">Detailed Subject / Title Target</label>
                      <input
                        id="ai_topic_input"
                        type="text"
                        value={aiTopic}
                        onChange={e => setAiTopic(e.target.value)}
                        placeholder="E-Commerce Licensing Procedures"
                        className="w-full p-2 text-xs bg-slate-800 rounded border border-slate-700 outline-none focus:border-brand-gold text-white"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-bold uppercase text-slate-400 tracking-wider">Language Output Profile</label>
                      <select
                        id="ai_lang_select"
                        value={aiLang}
                        onChange={e => setAiLang(e.target.value as "en" | "ar")}
                        className="w-full p-2 text-xs bg-slate-800 rounded border border-slate-700 outline-none focus:border-brand-gold text-white"
                      >
                        <option value="en">English (LTR Corporate)</option>
                        <option value="ar">Arabic (RTL Premium Cairo)</option>
                      </select>
                    </div>
                  </div>

                  <button
                    id="trigger_ai_blog_generator"
                    onClick={runAIBlogGenerator}
                    disabled={!aiTopic}
                    className="w-full py-2.5 bg-brand-gold hover:bg-brand-amber text-brand-blue font-bold text-xs uppercase tracking-widest rounded transition flex items-center justify-center gap-2"
                  >
                    <Sparkles size={16} />
                    Run AI Blog Generator Algorithm
                  </button>

                  {aiStatus && (
                    <div className="text-xs bg-slate-950 p-2 rounded text-slate-400 border border-slate-850 font-mono text-center">
                      🤖 Status Trace: {aiStatus}
                    </div>
                  )}

                  {/* AI Generated Draft display */}
                  {generatedBlog && (
                    <motion.div
                      id="ai_generation_output_card"
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="bg-slate-950 p-5 rounded border border-brand-gold/30 mt-4 space-y-4 text-[#e2e8f0]"
                    >
                      <div className="flex justify-between items-center bg-slate-900 p-2.5 rounded border border-slate-850">
                        <span className="text-xs font-bold text-brand-gold uppercase tracking-wider flex items-center gap-1">
                          <CheckCircle size={14} /> AI Optimized Draft Generation (Score: {generatedBlog.seo?.seoScore || 90}%)
                        </span>
                        
                        <button
                          id="btn_publish_ai_generation"
                          onClick={saveGeneratedBlog}
                          className="bg-emerald-500 hover:bg-emerald-600 text-slate-900 font-bold text-xs px-3 py-1.5 rounded transition"
                        >
                          Approve & Publish Live
                        </button>
                      </div>

                      <div className="space-y-2">
                        <div className="text-sm font-bold text-white border-b border-slate-850 pb-1">TITLE: {generatedBlog.title}</div>
                        <div className="text-xs text-slate-400 italic">SUMMARY: {generatedBlog.summary}</div>
                        
                        <div className="text-xs text-slate-400 font-mono grid grid-cols-2 gap-4 bg-slate-900 p-3 rounded">
                          <div>META TITLE: <span className="text-purple-400">{generatedBlog.seo?.metaTitle}</span></div>
                          <div>META DESC: <span className="text-purple-400">{generatedBlog.seo?.metaDescription}</span></div>
                          <div>KEYWORD DENSITY: <span className="text-brand-gold">{generatedBlog.seo?.keywordDensity}%</span></div>
                          <div>READABILITY RATING: <span className="text-brand-gold">{generatedBlog.seo?.readabilityScore}</span></div>
                        </div>

                        <div>
                          <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">Markdown Body Content preview:</label>
                          <textarea
                            id="ai_edited_markdown_body"
                            value={newBlogData.content}
                            onChange={e => setNewBlogData(p => ({ ...p, content: e.target.value }))}
                            rows={8}
                            className="w-full bg-slate-900 border border-slate-800 rounded p-3 font-mono text-xs text-slate-300"
                          />
                        </div>
                      </div>
                    </motion.div>
                  )}
                </div>

                {/* Published Blogs lists */}
                <div className="space-y-3">
                  <h4 className="text-xs uppercase text-slate-400 font-bold tracking-widest">Active Blog Archives ({blogsList.length} total)</h4>
                  
                  {blogsList.map(blog => (
                    <div key={blog.id} className="bg-slate-850 p-4 rounded border border-slate-800 flex justify-between items-center gap-4">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className={`text-[9px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded ${blog.language === "ar" ? "bg-orange-500/10 text-orange-400" : "bg-blue-500/10 text-blue-400"}`}>
                            {blog.language === "ar" ? "AR" : "EN"}
                          </span>
                          <span className="text-xs font-bold text-white">{blog.title}</span>
                        </div>
                        <p className="text-[11px] text-slate-400 mt-1">{blog.summary}</p>
                        <div className="flex gap-4 text-[10px] text-slate-500 font-mono mt-1.5">
                          <span>Focus Keyword: <strong className="text-brand-gold">{blog.seo?.focusKeyword}</strong></span>
                          <span>Score: <strong className="text-emerald-400">{blog.seo?.seoScore}%</strong></span>
                          <span>Published: {blog.publishedAt}</span>
                        </div>
                      </div>

                      <button
                        id={`btn_delete_blog_${blog.id}`}
                        onClick={() => deleteBlog(blog.id)}
                        className="p-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded transition"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* TAB: SEO OPTIMIZER */}
            {activeTab === "seo" && (
              <motion.div
                key="seo"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-6"
              >
                <SeoManager activeLang={activeLang} />
              </motion.div>
            )}

            {/* TAB: SERVICES PAGE MANAGER */}
            {activeTab === "services" && (
              <motion.div
                key="services"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-6"
              >
                <AdminServicesPanel services={services as any} isAr={isAr} onRefreshData={onRefreshData} />
              </motion.div>
            )}

            {/* TAB: FAQS */}
            {activeTab === "faqs" && (
              <motion.div
                key="faqs"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-6"
              >
                <div className="flex justify-between items-center border-b border-slate-800 pb-3">
                  <h3 className="text-lg font-bold text-white uppercase tracking-wider font-display">FAQ Manager</h3>
                  <span className="text-xs bg-slate-800 px-3 py-1 rounded text-slate-300 font-mono">English / Arabic RTL Synchronized</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* Addition Form */}
                  <form onSubmit={saveFAQ} className="bg-slate-850 p-5 rounded border border-slate-800 space-y-4">
                    <h4 className="text-xs font-bold uppercase text-brand-gold tracking-widest border-b border-slate-800 pb-2">Add New FAQ Card</h4>
                    
                    <div className="space-y-1">
                      <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">SOP Category</label>
                      <select
                        id="faq_category_select"
                        value={newFaqData.category}
                        onChange={e => setNewFaqData(p => ({ ...p, category: e.target.value as FAQ["category"] }))}
                        className="w-full bg-slate-900 border border-slate-800 p-2.5 rounded text-xs text-white"
                      >
                        <option value="General">General</option>
                        <option value="Business Setup">Business Setup</option>
                        <option value="Tax & VAT">Tax & VAT</option>
                        <option value="Immigration">Immigration</option>
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Question (English)</label>
                      <input
                        id="faq_question_en_input"
                        type="text"
                        required
                        value={newFaqData.questionEn}
                        onChange={e => setNewFaqData(p => ({ ...p, questionEn: e.target.value }))}
                        className="w-full bg-slate-900 border border-slate-800 p-2.5 rounded text-xs text-white"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Question (Arabic)</label>
                      <input
                        id="faq_question_ar_input"
                        type="text"
                        required
                        value={newFaqData.questionAr}
                        onChange={e => setNewFaqData(p => ({ ...p, questionAr: e.target.value }))}
                        className="w-full bg-slate-900 border border-slate-800 p-2.5 rounded text-xs text-white text-right"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Answer (English)</label>
                      <textarea
                        id="faq_answer_en_textarea"
                        required
                        value={newFaqData.answerEn}
                        onChange={e => setNewFaqData(p => ({ ...p, answerEn: e.target.value }))}
                        rows={3}
                        className="w-full bg-slate-900 border border-slate-800 p-2.5 rounded text-xs text-slate-200 resize-none"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Answer (Arabic)</label>
                      <textarea
                        id="faq_answer_ar_textarea"
                        required
                        value={newFaqData.answerAr}
                        onChange={e => setNewFaqData(p => ({ ...p, answerAr: e.target.value }))}
                        rows={3}
                        className="w-full bg-slate-900 border border-slate-800 p-2.5 rounded text-xs text-slate-200 resize-none text-right"
                      />
                    </div>

                    <button
                      id="save_faq_btn"
                      type="submit"
                      className="w-full py-2 bg-brand-gold hover:bg-brand-amber text-brand-blue text-xs font-bold uppercase tracking-widest rounded"
                    >
                      Save FAQ Card
                    </button>
                  </form>

                  {/* Render Lists */}
                  <div className="col-span-2 space-y-3">
                    {faqsList.map(faq => (
                      <div key={faq.id} className="bg-slate-900/60 p-4 border border-slate-800 rounded-lg flex justify-between gap-4">
                        <div className="space-y-1">
                          <span className="text-[9px] bg-slate-850 px-2 py-0.5 rounded text-brand-gold font-mono tracking-wider">{faq.category}</span>
                          <div className="text-xs font-semibold text-white">Q: {faq.questionEn}</div>
                          <div className="text-[11px] text-slate-400">A: {faq.answerEn}</div>
                          
                          <div className="text-xs font-semibold text-brand-gold text-right dark_rtl">س: {faq.questionAr}</div>
                          <div className="text-[11px] text-slate-400 text-right dark_rtl font-sans pb-1 font-light">ج: {faq.answerAr}</div>
                        </div>

                        <button
                          id={`delete_faq_btn_${faq.id}`}
                          onClick={() => deleteFAQ(faq.id)}
                          className="text-slate-500 hover:text-red-400 transition"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {/* TAB: REVIEWS */}
            {activeTab === "testimonials" && (
              <motion.div
                key="testimonials"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-6"
              >
                <div className="flex justify-between items-center border-b border-slate-800 pb-3">
                  <h3 className="text-lg font-bold text-white uppercase tracking-wider font-display">Client Reviews Manager</h3>
                  <span className="text-xs bg-slate-800 px-3 py-1 rounded text-slate-300 font-mono">Bilingual testimonials ledger</span>
                </div>

                <div className="space-y-3">
                  {testList.map(test => (
                    <div key={test.id} className="bg-slate-905 p-4 rounded-lg border border-slate-800 flex justify-between items-center gap-4">
                      <div className="flex items-center gap-3">
                        <img src={test.image} alt={test.nameEn} className="w-10 h-10 rounded-full object-cover border border-brand-gold/40" />
                        <div>
                          <h4 className="text-xs font-bold text-white">{test.nameEn} / {test.nameAr}</h4>
                          <span className="text-[10px] text-brand-gold">{test.companyEn} - {test.roleEn}</span>
                          <p className="text-[11px] text-slate-400 mt-1">"{test.reviewEn}"</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* TAB: CAREERS */}
            {activeTab === "careers" && (
              <motion.div
                key="careers"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-6"
              >
                <div className="flex justify-between items-center border-b border-slate-800 pb-3">
                  <h3 className="text-lg font-bold text-white uppercase tracking-wider font-display">Immigration Golden Visa Job Portal</h3>
                  <span className="text-xs bg-slate-800 px-3 py-1 rounded text-slate-300 font-mono">Active recruitment logs</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* form */}
                  <form onSubmit={saveCareer} className="bg-slate-850 p-5 rounded border border-slate-800 space-y-3">
                    <h4 className="text-xs font-bold uppercase text-brand-gold tracking-widest border-b border-slate-800 pb-1.5">Post Job Opening</h4>
                    
                    <div className="grid grid-cols-2 gap-2">
                      <div className="space-y-0.5">
                        <label className="text-[9px] text-slate-400 font-bold uppercase">En Title</label>
                        <input
                          id="career_title_en_input"
                          type="text"
                          required
                          value={newCareerData.titleEn}
                          onChange={e => setNewCareerData(p => ({ ...p, titleEn: e.target.value }))}
                          className="w-full bg-slate-900 border border-slate-800 p-2 rounded text-xs text-white"
                        />
                      </div>
                      <div className="space-y-0.5">
                        <label className="text-[9px] text-slate-400 font-bold uppercase">Ar Title</label>
                        <input
                          id="career_title_ar_input"
                          type="text"
                          required
                          value={newCareerData.titleAr}
                          onChange={e => setNewCareerData(p => ({ ...p, titleAr: e.target.value }))}
                          className="w-full bg-slate-900 border border-slate-800 p-2 rounded text-xs text-white text-right"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div className="space-y-0.5">
                        <label className="text-[9px] text-slate-400 font-bold uppercase">Location En</label>
                        <input
                          id="career_location_en_input"
                          type="text"
                          required
                          value={newCareerData.locationEn}
                          onChange={e => setNewCareerData(p => ({ ...p, locationEn: e.target.value }))}
                          className="w-full bg-slate-900 border border-slate-800 p-2 rounded text-xs text-white"
                        />
                      </div>
                      <div className="space-y-0.5">
                        <label className="text-[9px] text-slate-400 font-bold uppercase">Salary Band</label>
                        <input
                          id="career_salary_input"
                          type="text"
                          value={newCareerData.salaryRange}
                          onChange={e => setNewCareerData(p => ({ ...p, salaryRange: e.target.value }))}
                          className="w-full bg-slate-900 border border-slate-800 p-2 rounded text-xs text-white"
                          placeholder="AED 15,000"
                        />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[9px] text-slate-400 font-bold uppercase tracking-wider block">Requirements (En, Split using Enter key)</label>
                      <textarea
                        id="career_req_en_textarea"
                        required
                        value={newCareerData.requirementsEn}
                        onChange={e => setNewCareerData(p => ({ ...p, requirementsEn: e.target.value }))}
                        rows={2}
                        className="w-full bg-slate-900 border border-slate-800 p-2 rounded text-xs text-slate-300"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[9px] text-slate-400 font-bold uppercase tracking-wider block font-sans">Requirements (Arabic)</label>
                      <textarea
                        id="career_req_ar_textarea"
                        required
                        value={newCareerData.requirementsAr}
                        onChange={e => setNewCareerData(p => ({ ...p, requirementsAr: e.target.value }))}
                        rows={2}
                        className="w-full bg-slate-900 border border-slate-800 p-2 rounded text-xs text-slate-300 text-right"
                      />
                    </div>

                    <button
                      id="save_job_btn"
                      type="submit"
                      className="w-full py-2 bg-brand-gold hover:bg-brand-amber text-brand-blue text-xs font-bold uppercase tracking-widest rounded"
                    >
                      Post Career Ticket
                    </button>
                  </form>

                  {/* listings */}
                  <div className="col-span-2 space-y-3">
                    {jobsList.map(job => (
                      <div key={job.id} className="bg-slate-900/60 p-4 border border-slate-850 rounded-lg space-y-2">
                        <div className="flex justify-between items-start">
                          <div>
                            <h4 className="text-xs font-bold text-white">{job.titleEn} / {job.titleAr}</h4>
                            <span className="text-[10px] text-brand-gold font-mono">{job.departmentEn} - {job.locationEn}</span>
                          </div>
                          
                          <span className="text-[9px] bg-slate-800 border border-slate-700 px-2 py-0.5 rounded text-slate-400 font-mono font-bold uppercase">
                            {job.status}
                          </span>
                        </div>
                        
                        <div className="text-[10px] text-slate-400 font-mono">ESTIMATED COMP: {job.salaryRange || "Ad-hoc basis"}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {/* TAB: PANEL SETTINGS */}
            {activeTab === "settings" && (
              <motion.div
                key="settings"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-6"
              >
                <div className="flex justify-between items-center border-b border-slate-800 pb-3">
                  <h3 className="text-lg font-bold text-white uppercase tracking-wider font-display">General Advisory Site Configuration Panel</h3>
                  <span className="text-xs bg-slate-800 px-3 py-1 rounded text-slate-300 font-mono">System Config Singlet node</span>
                </div>

                {siteSettings && (
                  <form onSubmit={async (e) => {
                    e.preventDefault();
                    try {
                      const res = await fetch("/api/settings", {
                        method: "PUT",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify(siteSettings)
                      });
                      if (res.ok) {
                        alert("Site parameters and local keywords synchronized successfully.");
                      }
                    } catch (err) {
                      console.error(err);
                    }
                  }} className="bg-slate-850 p-6 rounded-lg border border-slate-800 space-y-4">
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Site Brand Name (English)</label>
                        <input
                          id="settings_site_name_en"
                          type="text"
                          value={siteSettings.siteNameEn}
                          onChange={e => setSiteSettings(p => (p ? { ...p, siteNameEn: e.target.value } : null))}
                          className="w-full bg-slate-900 border border-slate-800 p-2.5 rounded text-xs text-white font-mono"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Site Brand Name (Arabic)</label>
                        <input
                          id="settings_site_name_ar"
                          type="text"
                          value={siteSettings.siteNameAr}
                          onChange={e => setSiteSettings(p => (p ? { ...p, siteNameAr: e.target.value } : null))}
                          className="w-full bg-slate-900 border border-slate-800 p-2.5 rounded text-xs text-white font-sans text-right"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="space-y-1">
                        <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Company Hotline Phone</label>
                        <input
                          id="settings_phone"
                          type="text"
                          value={siteSettings.phone}
                          onChange={e => setSiteSettings(p => (p ? { ...p, phone: e.target.value } : null))}
                          className="w-full bg-slate-900 border border-slate-800 p-2.5 rounded text-xs text-white font-mono"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">WhatsApp Hotline Mobile</label>
                        <input
                          id="settings_whatsapp"
                          type="text"
                          value={siteSettings.whatsappNumber}
                          onChange={e => setSiteSettings(p => (p ? { ...p, whatsappNumber: e.target.value } : null))}
                          className="w-full bg-slate-900 border border-slate-800 p-2.5 rounded text-xs text-white font-mono"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Executive Inbox Email</label>
                        <input
                          id="settings_email"
                          type="email"
                          value={siteSettings.email}
                          onChange={e => setSiteSettings(p => (p ? { ...p, email: e.target.value } : null))}
                          className="w-full bg-slate-900 border border-slate-800 p-2.5 rounded text-xs text-white font-mono"
                        />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Office Physical Address (Downtown Dubai - Sheikh Zayed Road)</label>
                      <input
                        id="settings_address_en"
                        type="text"
                        value={siteSettings.addressEn}
                        onChange={e => setSiteSettings(p => (p ? { ...p, addressEn: e.target.value } : null))}
                        className="w-full bg-slate-900 border border-slate-800 p-2.5 rounded text-xs text-white font-mono"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">LinkedIn URL</label>
                        <input
                          id="settings_linkedin"
                          type="url"
                          value={siteSettings.linkedinUrl || ""}
                          onChange={e => setSiteSettings(p => (p ? { ...p, linkedinUrl: e.target.value } : null))}
                          className="w-full bg-slate-900 border border-slate-800 p-2.5 rounded text-xs text-white font-mono"
                          placeholder="https://linkedin.com/company/..."
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Twitter / X URL</label>
                        <input
                          id="settings_twitter"
                          type="url"
                          value={siteSettings.twitterUrl || ""}
                          onChange={e => setSiteSettings(p => (p ? { ...p, twitterUrl: e.target.value } : null))}
                          className="w-full bg-slate-900 border border-slate-800 p-2.5 rounded text-xs text-white font-mono"
                          placeholder="https://x.com/..."
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Facebook URL</label>
                        <input
                          id="settings_facebook"
                          type="url"
                          value={siteSettings.facebookUrl || ""}
                          onChange={e => setSiteSettings(p => (p ? { ...p, facebookUrl: e.target.value } : null))}
                          className="w-full bg-slate-900 border border-slate-800 p-2.5 rounded text-xs text-white font-mono"
                          placeholder="https://facebook.com/..."
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Instagram URL</label>
                        <input
                          id="settings_instagram"
                          type="url"
                          value={siteSettings.instagramUrl || ""}
                          onChange={e => setSiteSettings(p => (p ? { ...p, instagramUrl: e.target.value } : null))}
                          className="w-full bg-slate-900 border border-slate-800 p-2.5 rounded text-xs text-white font-mono"
                          placeholder="https://instagram.com/..."
                        />
                      </div>
                    </div>

                    <div className="flex items-center gap-3 bg-slate-900/60 p-3 rounded-lg border border-slate-800/80">
                      <input
                        id="settings_qr_audio"
                        type="checkbox"
                        checked={siteSettings.enableQrAudioFeedback ?? true}
                        onChange={e => setSiteSettings(p => (p ? { ...p, enableQrAudioFeedback: e.target.checked } : null))}
                        className="accent-brand-gold w-4 h-4 rounded cursor-pointer"
                      />
                      <div className="flex flex-col text-left">
                        <label htmlFor="settings_qr_audio" className="text-xs font-bold text-white uppercase tracking-wider cursor-pointer">
                          Enable WhatsApp QR Code 'Scan-Complete' Audio
                        </label>
                        <span className="text-[10px] text-slate-400">
                          Plays a high-fidelity synthetic confirmation soundscape when a customer interacts with the WhatsApp QR codes.
                        </span>
                      </div>
                    </div>

                    {siteSettings.enableQrAudioFeedback !== false && (
                      <motion.div 
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        className="bg-slate-900/40 border border-slate-800 rounded-lg p-3.5 space-y-2 text-left"
                      >
                        <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                          QR Scan Success Soundscape Selection
                        </label>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                          {[
                            { value: "chime", label: "Chime", description: "Harmonious double tone" },
                            { value: "ping", label: "Ping", description: "Crisp sonar tracking ping" },
                            { value: "voice", label: "Voice Feedback", description: "Bilingual vocal success readout" }
                          ].map(opt => (
                            <button
                              key={opt.value}
                              type="button"
                              onClick={() => setSiteSettings(p => (p ? { ...p, qrAudioSoundscape: opt.value as any } : null))}
                              className={`p-2.5 rounded-lg border text-left transition-all cursor-pointer ${
                                (siteSettings.qrAudioSoundscape || "chime") === opt.value
                                  ? "bg-brand-gold/10 border-brand-gold text-white"
                                  : "bg-slate-950 border-slate-850 hover:border-slate-700 text-slate-300"
                              }`}
                            >
                              <div className="text-xs font-bold">{opt.label}</div>
                              <div className="text-[9px] text-slate-400 mt-0.5 leading-tight">{opt.description}</div>
                            </button>
                          ))}
                        </div>
                      </motion.div>
                    )}

                    <button
                      id="save_settings_btn"
                      type="submit"
                      className="py-2.5 px-6 bg-brand-gold hover:bg-brand-amber text-brand-blue font-bold text-xs uppercase tracking-widest rounded transition"
                    >
                      Sync Credentials Live
                    </button>
                  </form>
                )}

                {/* Intelligent Font & UI Auto-Fit Baseline Settings (WCAG AA Accessibility Rules Panel) */}
                <form onSubmit={(e) => {
                  e.preventDefault();
                  try {
                    localStorage.setItem("elite_acc_admin_rules", JSON.stringify(adminAccRules));
                    // Propagate change
                    window.dispatchEvent(new CustomEvent("elite_acc_rules_changed", { detail: adminAccRules }));
                    alert(isAr 
                      ? "تم حفظ قواعد مواءمة الشاشات وخيارات تيسير الوصول الرقمي بنجاح." 
                      : "Intelligent Font & UI Auto-Fit guidelines persisted and synchronized successfully."
                    );
                  } catch (err) {
                    console.error(err);
                  }
                }} className="bg-slate-850 p-6 rounded-lg border border-slate-800 space-y-5 text-left mt-6">
                  
                  <div className="border-b border-slate-800 pb-2">
                    <h4 className="text-sm font-bold text-brand-gold uppercase tracking-wider font-display flex items-center gap-2">
                      <Compass size={16} />
                      {isAr ? "دليل قواعد الملاءمة الذكية للشاشات (WCAG AA)" : "Intelligent Screen Auto-Fit Guidelines (WCAG AA)"}
                    </h4>
                    <p className="text-[10px] text-slate-400 mt-1 leading-normal">
                      {isAr 
                        ? "اضبط نسب تكبير الواجهة البصرية ومستوى توافق الخطوط الافتراضية بملاءمة تلقائية في الأجهزة المختلفة بدون تعديل برمجي."
                        : "Configure standard text scaling rules and clamping bounds applied by the dynamic font engine on layout components."}
                    </p>
                  </div>

                  {/* Clamping Bounds */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">
                        {isAr ? "الحد الأدنى لمقياس التكبير (%)" : "Minimum Sizing Bound (%)"}
                      </label>
                      <input
                        id="admin_min_scale_input"
                        type="number"
                        min="50"
                        max="120"
                        value={adminAccRules.minScale}
                        onChange={e => setAdminAccRules({ ...adminAccRules, minScale: Number(e.target.value) })}
                        className="w-full bg-slate-900 border border-slate-800 p-2.5 rounded text-xs text-white font-mono"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">
                        {isAr ? "الحد الأقصى لمقياس التكبير (%)" : "Maximum Sizing Bound (%)"}
                      </label>
                      <input
                        id="admin_max_scale_input"
                        type="number"
                        min="150"
                        max="300"
                        value={adminAccRules.maxScale}
                        onChange={e => setAdminAccRules({ ...adminAccRules, maxScale: Number(e.target.value) })}
                        className="w-full bg-slate-900 border border-slate-800 p-2.5 rounded text-xs text-white font-mono"
                      />
                    </div>
                  </div>

                  {/* Device specific scaling factor guidelines */}
                  <div className="border-t border-slate-800 pt-3">
                    <span className="text-[10px] text-brand-gold font-bold uppercase tracking-widest block mb-3">
                      {isAr ? "مضاعِفات تكبير الخطوط المخصصة للأجهزة" : "Target Device Profiling Baselines (%)"}
                    </span>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {/* Small Mobile */}
                      <div className="space-y-1">
                        <label className="text-[9px] text-slate-400 font-bold uppercase tracking-wider block">
                          Small Mobile (&lt; 380px)
                        </label>
                        <input
                          id="admin_small_mobile_val"
                          type="number"
                          min="80"
                          max="180"
                          value={adminAccRules.smallMobileRules || 105}
                          onChange={e => setAdminAccRules({ ...adminAccRules, smallMobileRules: Number(e.target.value) })}
                          className="w-full bg-slate-900 border border-slate-800 p-2 rounded text-xs text-white font-mono"
                        />
                      </div>

                      {/* Large Mobile */}
                      <div className="space-y-1">
                        <label className="text-[9px] text-slate-400 font-bold uppercase tracking-wider block">
                          Large Mobile (&gt; 380px)
                        </label>
                        <input
                          id="admin_mobile_val"
                          type="number"
                          min="80"
                          max="180"
                          value={adminAccRules.mobileRules}
                          onChange={e => setAdminAccRules({ ...adminAccRules, mobileRules: Number(e.target.value) })}
                          className="w-full bg-slate-900 border border-slate-800 p-2 rounded text-xs text-white font-mono"
                        />
                      </div>

                      {/* Tablet */}
                      <div className="space-y-1">
                        <label className="text-[9px] text-slate-400 font-bold uppercase tracking-wider block">
                          Tablet Device
                        </label>
                        <input
                          id="admin_tablet_val"
                          type="number"
                          min="80"
                          max="180"
                          value={adminAccRules.tabletRules}
                          onChange={e => setAdminAccRules({ ...adminAccRules, tabletRules: Number(e.target.value) })}
                          className="w-full bg-slate-900 border border-slate-800 p-2 rounded text-xs text-white font-mono"
                        />
                      </div>

                      {/* Laptop */}
                      <div className="space-y-1">
                        <label className="text-[9px] text-slate-400 font-bold uppercase tracking-wider block">
                          Laptop Sizing Factor
                        </label>
                        <input
                          id="admin_laptop_val"
                          type="number"
                          min="80"
                          max="180"
                          value={adminAccRules.laptopRules}
                          onChange={e => setAdminAccRules({ ...adminAccRules, laptopRules: Number(e.target.value) })}
                          className="w-full bg-slate-900 border border-slate-800 p-2 rounded text-xs text-white font-mono"
                        />
                      </div>

                      {/* Desktop */}
                      <div className="space-y-1">
                        <label className="text-[9px] text-slate-400 font-bold uppercase tracking-wider block">
                          Standard Desktop Sizing
                        </label>
                        <input
                          id="admin_desktop_val"
                          type="number"
                          min="80"
                          max="180"
                          value={adminAccRules.desktopRules}
                          onChange={e => setAdminAccRules({ ...adminAccRules, desktopRules: Number(e.target.value) })}
                          className="w-full bg-slate-900 border border-slate-800 p-2 rounded text-xs text-white font-mono"
                        />
                      </div>

                      {/* Ultra Wide */}
                      <div className="space-y-1">
                        <label className="text-[9px] text-slate-400 font-bold uppercase tracking-wider block">
                          Ultra-Wide Curves
                        </label>
                        <input
                          id="admin_ultrawide_val"
                          type="number"
                          min="80"
                          max="180"
                          value={adminAccRules.ultraWideRules || 115}
                          onChange={e => setAdminAccRules({ ...adminAccRules, ultraWideRules: Number(e.target.value) })}
                          className="w-full bg-slate-900 border border-slate-800 p-2 rounded text-xs text-white font-mono"
                        />
                      </div>

                      {/* 4K monitor */}
                      <div className="space-y-1">
                        <label className="text-[9px] text-slate-400 font-bold uppercase tracking-wider block">
                          4K Ultra-HD Screen
                        </label>
                        <input
                          id="admin_fourk_val"
                          type="number"
                          min="80"
                          max="180"
                          value={adminAccRules.fourKRules || 110}
                          onChange={e => setAdminAccRules({ ...adminAccRules, fourKRules: Number(e.target.value) })}
                          className="w-full bg-slate-900 border border-slate-800 p-2 rounded text-xs text-white font-mono"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="pt-2 flex justify-start">
                    <button
                      id="btn_save_accessibility_guidelines"
                      type="submit"
                      className="py-2.5 px-6 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-extrabold text-xs uppercase tracking-wider rounded transition shadow cursor-pointer border-none"
                    >
                      {isAr ? "حفظ قواعد تيسير الشاشات" : "Save Sizing Guidelines"}
                    </button>
                  </div>
                </form>
              </motion.div>
            )}

            {/* NEW ENTERPRISE CLUSTERS */}
            {activeTab === "finance" && (
              <motion.div
                key="finance"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="space-y-6"
              >
                <CmsAdminFinance isAr={isAr} />
              </motion.div>
            )}

            {activeTab === "hr" && (
              <motion.div
                key="hr"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="space-y-6"
              >
                <CmsAdminHr isAr={isAr} />
              </motion.div>
            )}

            {activeTab === "crm" && (
              <motion.div
                key="crm"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="space-y-6"
              >
                <CmsAdminCrm isAr={isAr} />
              </motion.div>
            )}

            {activeTab === "marketing" && (
              <motion.div
                key="marketing"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="space-y-6"
              >
                <CmsAdminMarketing isAr={isAr} />
              </motion.div>
            )}

            {activeTab === "automations" && (
              <motion.div
                key="automations"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="space-y-6"
              >
                <CmsAdminAutomations />
              </motion.div>
            )}

            {activeTab === "ai_assistant" && (
              <motion.div
                key="ai_assistant"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="space-y-6"
              >
                <CmsAdminAiAssistant />
              </motion.div>
            )}

            {activeTab === "service_desk" && (
              <motion.div
                key="service_desk"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="space-y-6"
              >
                <CmsAdminServiceDesk />
              </motion.div>
            )}

            {activeTab === "kb" && (
              <motion.div
                key="kb"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="space-y-6"
              >
                <CmsAdminKnowledgeBase />
              </motion.div>
            )}

            {activeTab === "security" && (
              <motion.div
                key="security"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="space-y-6"
              >
                <CmsAdminSecurity isAr={isAr} />
              </motion.div>
            )}

            {/* TAB: DOCUMENT SAFETY VAULT */}
            {activeTab === "vault" && (
              <motion.div
                key="vault"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="space-y-6"
              >
                <CmsAdminDocumentVault />
              </motion.div>
            )}

            {/* TAB: VERIFY UPLOADED DOCS */}
            {activeTab === "vault_legacy" && (
              <motion.div
                key="vault"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-6 text-slate-100"
              >
                <div className="flex justify-between items-center border-b border-slate-800 pb-3">
                  <div>
                    <h3 className="text-lg font-bold text-white uppercase tracking-wider font-display">Sovereign Document Verification Console</h3>
                    <p className="text-xs text-slate-400">Review corporate KYC, registration certificates, MOA drafts, and tenancy deeds.</p>
                  </div>
                  <span className="text-xs bg-slate-800 px-3 py-1 rounded text-brand-gold font-mono">
                    {vaultDocs.filter((d: any) => d.status !== "Verified").length} Pending Review
                  </span>
                </div>

                {vaultDocs.length === 0 ? (
                  <div className="p-8 text-center bg-slate-950 rounded-xl border border-slate-800 text-slate-400 space-y-2">
                    <FileText size={40} className="mx-auto text-slate-600 animate-pulse" />
                    <p className="text-sm font-bold">No Client Documents Staged in Secure Vault</p>
                    <p className="text-xs">Once users upload documents in the Boardroom Vault tab, they will appear here for administrative sign-off.</p>
                  </div>
                ) : (
                  <div className="space-y-6">
                    {/* Summary cards */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="bg-slate-950 p-4 rounded-xl border border-slate-850 space-y-1 block text-left">
                        <span className="text-[10px] text-slate-500 uppercase font-mono block">Verified Assets</span>
                        <strong className="text-xl font-bold text-emerald-400 font-mono">
                          {vaultDocs.filter((d: any) => d.status === "Verified").length}
                        </strong>
                        <span className="text-[9px] text-slate-500 block">Safe corporate clearance</span>
                      </div>
                      <div className="bg-slate-950 p-4 rounded-xl border border-slate-850 space-y-1 block text-left">
                        <span className="text-[10px] text-slate-500 uppercase font-mono block">Under Active Review</span>
                        <strong className="text-xl font-bold text-purple-400 font-mono">
                          {vaultDocs.filter((d: any) => d.status === "Under Review").length}
                        </strong>
                        <span className="text-[9px] text-slate-500 block">Federal compliance audit desk</span>
                      </div>
                      <div className="bg-slate-950 p-4 rounded-xl border border-slate-850 space-y-1 block text-left">
                        <span className="text-[10px] text-slate-500 uppercase font-mono block">Pending Verification</span>
                        <strong className="text-xl font-bold text-amber-400 font-mono">
                          {vaultDocs.filter((d: any) => d.status === "Pending").length}
                        </strong>
                        <span className="text-[9px] text-slate-500 block">Requires human vetting</span>
                      </div>
                    </div>

                    {/* Table of active items */}
                    <div className="bg-slate-950 border border-slate-850 rounded-xl overflow-hidden shadow-lg">
                      <div className="overflow-x-auto">
                        <table className="w-full text-xs text-left border-collapse">
                          <thead>
                            <tr className="bg-slate-900 border-b border-slate-800 text-slate-400 uppercase font-mono text-[10px] font-bold tracking-wider">
                              <th className="p-4">Document Details</th>
                              <th className="p-4">Category</th>
                              <th className="p-4">Current Status</th>
                              <th className="p-4">Verification Audit Insight / Reason for Client</th>
                              <th className="p-4 text-right">Actions</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-850">
                            {vaultDocs.map((doc: any) => {
                              const isEditing = editingDocId === doc.id;

                              const handleStartEdit = () => {
                                setEditingDocId(doc.id);
                                setTempReason(doc.reviewReason || "");
                              };

                              const handleSaveReason = () => {
                                if (onUpdateVaultDocs) {
                                  const updated = vaultDocs.map((d: any) => 
                                    d.id === doc.id ? { ...d, reviewReason: tempReason } : d
                                  );
                                  onUpdateVaultDocs(updated);
                                }
                                setEditingDocId(null);
                              };

                              const updateStatus = (nextStatus: "Verified" | "Under Review" | "Pending") => {
                                if (onUpdateVaultDocs) {
                                  const defaultReasons = {
                                    Verified: "Cleared & verified by Elite Core administrative auditor. Standard regulatory standards met.",
                                    "Under Review": "Awaiting final confirmation lookup against sovereign databases.",
                                    Pending: "Awaiting administrator manual validation check."
                                  };
                                  const updated = vaultDocs.map((d: any) => 
                                    d.id === doc.id ? { 
                                      ...d, 
                                      status: nextStatus,
                                      reviewReason: (d.reviewReason && d.reviewReason !== "") ? d.reviewReason : defaultReasons[nextStatus]
                                    } : d
                                  );
                                  onUpdateVaultDocs(updated);
                                }
                              };

                              return (
                                <tr key={doc.id} className="hover:bg-slate-900/50 transition">
                                  <td className="p-4">
                                    <div className="space-y-1">
                                      <span className="font-bold text-white block">{doc.name}</span>
                                      <div className="flex gap-2 text-[10px] font-mono text-slate-500">
                                        <span>Uploaded: {doc.date}</span>
                                        <span>•</span>
                                        <span>{doc.size}</span>
                                      </div>
                                    </div>
                                  </td>
                                  <td className="p-4">
                                    <span className="text-[10px] bg-slate-800 text-slate-350 px-2.5 py-0.5 rounded font-mono uppercase font-bold">
                                      {doc.category}
                                    </span>
                                  </td>
                                  <td className="p-4 col_status">
                                    <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded text-[9px] font-mono font-bold uppercase border ${
                                      doc.status === "Verified"
                                        ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                                        : doc.status === "Under Review"
                                        ? "bg-purple-500/10 text-purple-400 border-purple-500/20"
                                        : "bg-amber-500/10 text-amber-400 border-amber-500/20"
                                    }`}>
                                      <span className={`w-1 h-1 rounded-full ${
                                        doc.status === "Verified" ? "bg-emerald-400" : doc.status === "Under Review" ? "bg-purple-400" : "bg-amber-400"
                                      }`}></span>
                                      {doc.status}
                                    </span>
                                  </td>
                                  <td className="p-4 max-w-xs">
                                    {isEditing ? (
                                      <div className="flex flex-col gap-2">
                                        <textarea
                                          value={tempReason}
                                          onChange={(e) => setTempReason(e.target.value)}
                                          className="bg-slate-900 border border-slate-700 text-slate-100 p-2 rounded text-[11px] font-mono resize-y min-h-[60px]"
                                          placeholder="Enter review notes..."
                                        />
                                        <div className="flex gap-1">
                                          <button
                                            id={`save_reason_btn_${doc.id}`}
                                            onClick={handleSaveReason}
                                            className="bg-brand-gold text-brand-blue font-bold px-2.5 py-1 rounded text-[10px] uppercase font-mono hover:bg-brand-amber transition cursor-pointer"
                                          >
                                            Save
                                          </button>
                                          <button
                                            onClick={() => setEditingDocId(null)}
                                            className="bg-slate-800 text-slate-300 font-bold px-2.5 py-1 rounded text-[10px] uppercase font-mono hover:bg-slate-750 transition cursor-pointer"
                                          >
                                            Cancel
                                          </button>
                                        </div>
                                      </div>
                                    ) : (
                                      <div className="space-y-1.5">
                                        <p className="text-slate-300 font-mono text-[11px] leading-relaxed">
                                          {doc.reviewReason || <span className="text-slate-600 italic">No notes provided. Clients see a default review explanation.</span>}
                                        </p>
                                        <button
                                          id={`edit_reason_btn_${doc.id}`}
                                          onClick={handleStartEdit}
                                          className="text-[9px] font-mono text-brand-gold hover:underline uppercase block tracking-wider cursor-pointer"
                                        >
                                          ✏️ Customise Insight Note
                                        </button>
                                      </div>
                                    )}
                                  </td>
                                  <td className="p-4 text-right">
                                    <div className="flex flex-wrap gap-1.5 justify-end">
                                      <button
                                        id={`approve_doc_btn_${doc.id}`}
                                        onClick={() => updateStatus("Verified")}
                                        className={`px-2.5 py-1.5 rounded text-[10px] font-mono font-bold uppercase transition ${
                                          doc.status === "Verified"
                                            ? "bg-emerald-600/30 text-emerald-400 border border-emerald-500/30 font-black cursor-default"
                                            : "bg-emerald-950 text-emerald-400 hover:bg-emerald-900 border border-emerald-800 cursor-pointer"
                                        }`}
                                      >
                                        ✔ Approve
                                      </button>
                                      <button
                                        id={`audit_doc_btn_${doc.id}`}
                                        onClick={() => updateStatus("Under Review")}
                                        className={`px-2.5 py-1.5 rounded text-[10px] font-mono font-bold uppercase transition ${
                                          doc.status === "Under Review"
                                            ? "bg-purple-600/30 text-purple-400 border border-purple-500/30 font-black cursor-default"
                                            : "bg-purple-950 text-purple-400 hover:bg-purple-900 border border-purple-850 cursor-pointer"
                                        }`}
                                      >
                                        Audit
                                      </button>
                                      <button
                                        id={`pending_doc_btn_${doc.id}`}
                                        onClick={() => updateStatus("Pending")}
                                        className={`px-2.5 py-1.5 rounded text-[10px] font-mono font-bold uppercase transition ${
                                          doc.status === "Pending"
                                            ? "bg-amber-600/30 text-amber-400 border border-amber-500/30 font-black cursor-default"
                                            : "bg-amber-950 text-amber-400 hover:bg-amber-900 border border-amber-850 cursor-pointer"
                                        }`}
                                      >
                                        Pending
                                      </button>
                                    </div>
                                  </td>
                                </tr>
                              );
                            })}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                )}
              </motion.div>
            )}

            {/* TAB: AUDIT LOGS */}
            {activeTab === "audit" && (
              <motion.div
                key="audit"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-6"
              >
                <div className="flex justify-between items-center border-b border-slate-800 pb-3">
                  <h3 className="text-lg font-bold text-white uppercase tracking-wider font-display">Enterprise Operations Audit Logs</h3>
                  <span className="text-xs bg-slate-800 px-3 py-1 rounded text-slate-300 font-mono">Immutable Compliance Log Records</span>
                </div>

                <div className="space-y-3.5">
                  {logsList.map(log => (
                    <div key={log.id} className="bg-slate-950 p-4 rounded-lg border border-slate-850 flex items-center justify-between gap-4 font-mono text-[11px]">
                      <div className="space-y-1">
                        <div className="flex items-center gap-3">
                          <span className="text-slate-500 font-bold">[{new Date(log.timestamp).toLocaleTimeString()}]</span>
                          <span className="text-brand-gold font-semibold uppercase"> {log.action}</span>
                          <span className="text-slate-400 font-sans"> {log.details}</span>
                        </div>
                      </div>

                      <div className="text-right text-slate-500 text-[10px]">
                        <span>USER: {log.user}</span> | <span>IP: {log.ip}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* TAB: CMS PAGE BUILDER */}
            {activeTab === "cms" && (
              <motion.div
                key="cms"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="space-y-6"
              >
                <CmsDashboard />
              </motion.div>
            )}

            {/* TAB: THEME MANAGER */}
            {activeTab === "themes" && (
              <motion.div
                key="themes"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="space-y-6"
              >
                <ThemeManager activeLang={activeLang} onThemeChanged={onThemeChanged} />
              </motion.div>
            )}

          </AnimatePresence>
        </main>
      </div>

    </div>
  );
}
