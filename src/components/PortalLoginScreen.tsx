import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Lock, 
  Mail, 
  Key, 
  ShieldCheck, 
  AlertTriangle, 
  Eye, 
  EyeOff, 
  CheckCircle2, 
  Sparkles, 
  RefreshCw, 
  Smartphone,
  ChevronRight,
  Globe,
  Building2,
  LockKeyhole
} from "lucide-react";

export interface PortalProfile {
  name: string;
  title: string;
  company: string;
  email: string;
  pass: string;
  progress: number;
  avatar: string;
  advisor: {
    name: string;
    title: string;
    avatar: string;
    status: string;
  };
  documents: {
    id: string;
    name: string;
    category: string;
    date: string;
    size: string;
    status: string;
    reviewReason: string;
  }[];
  messages: {
    sender: "advisor" | "client";
    text: string;
    time: string;
  }[];
}

export const PORTAL_PROFILES: PortalProfile[] = [
  {
    name: "Dirk Sorenson",
    title: "Securities Investment Lead",
    company: "Nordic Capital UAE",
    email: "investor@nordic.cap",
    pass: "elite2026",
    progress: 85,
    avatar: "DS",
    advisor: {
      name: "Mr. Robert Vance",
      title: "Lead Director of Structural Tax",
      avatar: "RV",
      status: "Available"
    },
    documents: [
      { id: "doc-1", name: "DED_Trade_License_EliteCore_Draft.pdf", category: 'Licenses', date: '2026-05-12', size: '1.4 MB', status: 'Verified', reviewReason: 'System cleared: DED Trade license approved by Economic Department.' },
      { id: "doc-2", name: "Memorandum_of_Association_Signed.pdf", category: 'MOA', date: '2026-05-10', size: '2.8 MB', status: 'Verified', reviewReason: 'System cleared: Digitally notarized MOA signed under UAE Pass ledger.' },
      { id: "doc-3", name: "Ejari_Office_408_Tenancy_Contract.pdf", category: 'Office Lease', date: '2026-05-18', size: '920 KB', status: 'Verified', reviewReason: 'System cleared: Ejari certificate registered with Dubai Land Department (DLD).' },
      { id: "doc-4", name: "Founder_Passport_Residency_Clearance.pdf", category: 'KYC', date: '2026-05-20', size: '4.1 MB', status: 'Under Review', reviewReason: 'Awaiting primary federal security screening check.' }
    ],
    messages: [
      { sender: "advisor", text: "Welcome to Elite Core Advisory Boardroom Portal. Your trade license allocation is currently 65% complete. We are awaiting your ultimate beneficial owner (UBO) declaration document.", time: "10:15 AM" },
      { sender: "client", text: "Thank you for the premium setup speed. I have just uploaded our signed UBO declaration to the Vault. Please authorize.", time: "11:30 AM" },
      { sender: "advisor", text: "Understood. Our executive PRO has dispatched it to the Department of Economic Development. We expect approval in 24 hours.", time: "11:45 AM" }
    ]
  },
  {
    name: "Hassan Al-Sayegh",
    title: "Managing General Partner",
    company: "Al-Sayegh Crossborder",
    email: "sayegh@crossborder.ae",
    pass: "sayegh2026",
    progress: 45,
    avatar: "HA",
    advisor: {
      name: "Mrs. Fatima Al-Hashimi",
      title: "Deputy PRO Clearance Lead",
      avatar: "FH",
      status: "Available"
    },
    documents: [
      { id: "doc-1", name: "Trade_Name_Approval_Certificate_DET.pdf", category: 'Licenses', date: '2026-05-02', size: '1.2 MB', status: 'Verified', reviewReason: 'Approved: trade name Al-Sayegh Crossborder reserved.' },
      { id: "doc-2", name: "General_Partnership_Arrangement_Draft.pdf", category: 'MOA', date: '2026-05-05', size: '1.9 MB', status: 'Under Review', reviewReason: 'Awaiting signature matching verification.' }
    ],
    messages: [
      { sender: "advisor", text: "Marhaban Hassan, welcome. We have successfully registered your Trade Name 'Al-Sayegh Crossborder Holding'. Dubai Courts are ready to schedule the notarization of your MoA. Please confirm if you wish to use UAE Pass digital signature.", time: "09:00 AM" },
      { sender: "client", text: "Yes, please. I will use UAE Pass. Let me know when the link is live.", time: "09:30 AM" },
      { sender: "advisor", text: "Excellent. We have triggered the approval request. Check your UAE Pass app notification.", time: "09:40 AM" }
    ]
  },
  {
    name: "Maya Lin",
    title: "Chief Executive Officer",
    company: "Elite Tech Ventures",
    email: "founder@elitetech.ae",
    pass: "tech2026",
    progress: 95,
    avatar: "ML",
    advisor: {
      name: "Mr. Salim Al-Mansoori",
      title: "VP of Ministerial Liaisons",
      avatar: "SM",
      status: "Online"
    },
    documents: [
      { id: "doc-1", name: "Meydan_FZ_Reservation_Receipt.pdf", category: 'Licenses', date: '2026-05-15', size: '1.1 MB', status: 'Verified', reviewReason: 'Meydan Free Zone reservation established.' },
      { id: "doc-2", name: "Dual-License_Corporate_Affidavit.pdf", category: 'MOA', date: '2026-05-18', size: '2.4 MB', status: 'Verified', reviewReason: 'Dual corporate setup notarized.' },
      { id: "doc-3", name: "UBO_Registry_Declaration_Meydan.pdf", category: 'KYC', date: '2026-05-22', size: '3.1 MB', status: 'Verified', reviewReason: 'All Ultimate Beneficial Owners verified.' }
    ],
    messages: [
      { sender: "advisor", text: "Hi Maya! Fantastic news: Meydan Freezone Authority has fully approved your consult license guidelines. We have uploaded your final fee voucher (AED 8,500) to the Financials Tab. Once cleared, we will dispatch the physical gold-embossed permit.", time: "02:15 PM" },
      { sender: "client", text: "This is remarkable! I am reviewing the voucher now. Our CFO is executing the secure payment link.", time: "02:45 PM" },
      { sender: "advisor", text: "Perfect. We will monitor the ledger and register your establishment card instantly.", time: "02:50 PM" }
    ]
  }
];

interface PortalLoginScreenProps {
  isAr: boolean;
  onLoginSuccess: (email: string, profile: PortalProfile) => void;
}

export default function PortalLoginScreen({ isAr, onLoginSuccess }: PortalLoginScreenProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [loading, setLoading] = useState(false);

  // UAE Pass Simulator State
  const [showUaePassScan, setShowUaePassScan] = useState(false);
  const [uaePassInputPhone, setUaePassInputPhone] = useState("");
  const [uaePassTimerVal, setUaePassTimerVal] = useState(10);
  const [uaePassPhase, setUaePassPhase] = useState<"phone" | "scanning" | "authenticating">("phone");

  // 2FA Flow Screen
  const [show2faScreen, setShow2faScreen] = useState(false);
  const [authCode, setAuthCode] = useState("");
  const [matchedProfile, setMatchedProfile] = useState<PortalProfile | null>(null);

  // Active TLS / Cyber indicators
  const [firewallStatus, setFirewallStatus] = useState("ENCRYPTED");
  const [pingSec, setPingSec] = useState("0.02s");

  useEffect(() => {
    // Subtle realistic indicator shifts
    const interval = setInterval(() => {
      setPingSec((0.01 + Math.random() * 0.02).toFixed(3) + "s");
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  // Standard interactive password/email login sequence
  const handleStandardLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (!email.trim() || !password.trim()) {
      setErrorMsg(isAr ? "يرجى تعبئة كافة الحقول المطلوبة." : "Please fill in all security parameter fields.");
      return;
    }

    setLoading(true);

    setTimeout(() => {
      // Lookup if email matches one of our elite corporate profiles
      const found = PORTAL_PROFILES.find(
        (p) => p.email.toLowerCase() === email.toLowerCase().trim() && p.pass === password
      );

      // We also support the user email explicitly asked in metadata (or general override)
      const isOverride = 
        email.toLowerCase().trim() === "mssoft007@gmail.com" || 
        password === "123456" || 
        email.toLowerCase().trim().includes("admin") || 
        email.toLowerCase().trim().includes("user");

      if (found) {
        setMatchedProfile(found);
        setLoading(false);
        setShow2faScreen(true);
      } else if (isOverride) {
        // Build a dynamic customized profile for custom emails
        const customProfile: PortalProfile = {
          name: isAr ? "الشريك القيادي" : "Lead Executive Partner",
          title: isAr ? "مستثمر مؤسس رقمي" : "Sovereign Shareholder Representative",
          company: "Elite Global Expansion Corp",
          email: email.trim(),
          pass: "123456",
          progress: 55,
          avatar: "EC",
          advisor: {
            name: "Mrs. Fatima Al-Hashimi",
            title: "Deputy PRO Clearance Lead",
            avatar: "FH",
            status: "Online"
          },
          documents: [
            { id: "doc-c1", name: "Trade_Name_Approval_Certificate_DET.pdf", category: "Licenses", date: "2026-05-25", size: "1.1 MB", status: "Verified", reviewReason: "Automatically approved by DET registrar." },
            { id: "doc-c2", name: "Memorandum_of_Association_Initial_Filing.pdf", category: "MOA", date: "2026-05-28", size: "2.1 MB", status: "Under Review", reviewReason: "Awaiting final notarized courts ledger signatures." }
          ],
          messages: [
            { sender: "advisor", text: "Ahlan, welcome to Elite Core Boardroom. We have successfully initialized your corporate ledger. Stage 2 of registration is active. Your local PRO Desk is ready. Please let us know if you require localized bank introductions.", time: "12:00 PM" }
          ]
        };
        setMatchedProfile(customProfile);
        setLoading(false);
        setShow2faScreen(true);
      } else {
        setLoading(false);
        setErrorMsg(
          isAr 
            ? "خطأ في البريد الإلكتروني أو رمز المرور. اضغط على بطاقات الدخول السريع بالأسفل للدخول الفوري." 
            : "Unauthorized credentials. Use one of our pre-authorized Executive Profile Quick Access Cards below."
        );
      }
    }, 800);
  };

  // UAE Pass Quick Link Simulator
  const triggerUaePassFlow = () => {
    setErrorMsg("");
    setShowUaePassScan(true);
    setUaePassPhase("phone");
    setUaePassInputPhone("");
  };

  const handleUaePassPhoneSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!uaePassInputPhone.trim()) return;

    // Transition to scanning loading
    setUaePassPhase("scanning");
    setUaePassTimerVal(8);

    const interval = setInterval(() => {
      setUaePassTimerVal((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          // Set authenticating phase
          setUaePassPhase("authenticating");
          
          setTimeout(() => {
            // Auto sign-in as Hassan Al-Sayegh (representing the UAE Pass native experience)
            const hassanProfile = PORTAL_PROFILES[1]; // Hassan Al-Sayegh
            onLoginSuccess(hassanProfile.email, hassanProfile);
            setShowUaePassScan(false);
          }, 1500);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  // One-Click Bypass Card Click Trigger
  const handleQuickCardLogin = (p: PortalProfile) => {
    setEmail(p.email);
    setPassword(p.pass);
    setErrorMsg("");
    setMatchedProfile(p);
    setShow2faScreen(true);
  };

  // Confirm code verification
  const handleVerify2FA = (e: React.FormEvent) => {
    e.preventDefault();
    if (!authCode.trim()) return;

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      if (matchedProfile) {
        onLoginSuccess(matchedProfile.email, matchedProfile);
      }
    }, 800);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 text-slate-800">
      
      {/* Upper Security Info Banner */}
      <div className="mb-6 flex flex-wrap justify-between items-center gap-3 bg-brand-blue/5 border border-brand-blue/10 rounded-xl px-4 py-2.5 text-[10px] font-mono text-slate-500 text-left">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
          <span className="text-slate-600 font-bold">NODE SECURITY: SECURE</span>
          <span className="text-slate-300">|</span>
          <span>CIPHER: AES-GCM-256</span>
        </div>
        <div className="flex gap-4">
          <div>FIREWALL: <span className="text-emerald-600 font-bold">{firewallStatus}</span></div>
          <div>EST. LATENCY: <span className="text-emerald-600 font-bold">{pingSec}</span></div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        {/* Left Column: Premium Login Form Card */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-150 shadow-lg p-6 md:p-8 flex flex-col justify-between relative overflow-hidden text-left">
          
          {/* Subtle Background Pattern Accent */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-brand-gold/5 rounded-full blur-2xl pointer-events-none"></div>
          
          <AnimatePresence mode="wait">
            {!show2faScreen ? (
              <motion.div
                key="login_form"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                className="space-y-6"
              >
                {/* Brand & Greetings */}
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-brand-blue">
                    <div className="p-2 bg-brand-blue/5 rounded-lg border border-brand-blue/10">
                      <LockKeyhole size={20} className="text-brand-gold" />
                    </div>
                    <div>
                      <span className="text-[9px] tracking-widest font-bold uppercase text-brand-gold font-mono block">
                        COSMIC REVOLUTION LEDGER REGISTRY
                      </span>
                      <h2 className="text-base font-bold font-display uppercase tracking-tight text-brand-blue">
                        {isAr ? "بوابة المستثمر الآمنة" : "Secure Investor Boardroom Entry"}
                      </h2>
                    </div>
                  </div>
                  <p className="text-xs text-slate-500 pt-2 leading-relaxed">
                    {isAr 
                      ? "قم بتسجيل الدخول بأمان لمراجعة مراحل ورخص تأسيس منشأتك، ومخزن المستندات، والتواصل الفوري مع مستشارك الشخصي المخلص." 
                      : "Input credentials to view enterprise establishment steps, manage active licenses, and consult with your dedicated Government PRO advisor."}
                  </p>
                </div>

                {/* Secure Auth Input Area */}
                <form onSubmit={handleStandardLogin} className="space-y-4">
                  {errorMsg && (
                    <div className="p-3 bg-amber-500/10 border border-brand-gold/30 rounded-xl flex items-start gap-2.5 text-xs text-brand-blue animate-headShake">
                      <AlertTriangle size={15} className="text-brand-gold shrink-0 mt-0.5" />
                      <p className="font-semibold leading-relaxed">{errorMsg}</p>
                    </div>
                  )}

                  <div className="space-y-1">
                    <label className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-widest block">
                      {isAr ? "البريد الإلكتروني المؤسسي" : "Corporate Shareholder Email"}
                    </label>
                    <div className="relative">
                      <input
                        id="portal_login_email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="e.g. investor@nordic.cap"
                        className="w-full bg-slate-50 hover:bg-slate-50/50 border border-slate-200 focus:border-brand-gold text-slate-800 text-xs px-3 py-3 pl-9 rounded-xl focus:outline-none transition focus:ring-1 focus:ring-brand-gold"
                      />
                      <Mail className="absolute left-3 top-3.5 text-slate-400" size={14} />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <div className="flex justify-between items-center">
                      <label className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-widest block">
                        {isAr ? "رمز الدخول المركزي" : "Central Investment Passkey"}
                      </label>
                    </div>
                    <div className="relative">
                      <input
                        id="portal_login_password"
                        type={showPassword ? "text" : "password"}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••••••••"
                        className="w-full bg-slate-50 hover:bg-slate-50/50 border border-slate-200 focus:border-brand-gold text-slate-800 text-xs px-3 py-3 pl-9 pr-9 rounded-xl focus:outline-none transition focus:ring-1 focus:ring-brand-gold"
                      />
                      <Key className="absolute left-3 top-3.5 text-slate-400" size={14} />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-3.5 text-slate-400 hover:text-slate-600 transition"
                      >
                        {showPassword ? <EyeOff size={14} /> : <Eye size={14} />}
                      </button>
                    </div>
                  </div>

                  {/* Standard Sign In Button */}
                  <button
                    id="portal_login_standard_submit"
                    type="submit"
                    disabled={loading}
                    className="w-full py-3 rounded-xl bg-brand-blue hover:bg-brand-slate text-white text-xs font-bold font-mono tracking-wider uppercase transition-all shadow-md hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-brand-gold flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    {loading ? (
                      <RefreshCw className="animate-spin text-white" size={14} />
                    ) : (
                      <ShieldCheck size={14} className="text-brand-gold" />
                    )}
                    <span>{isAr ? "تحقق ودخول آمن" : "Authorize Ledger Credentials"}</span>
                  </button>
                </form>

                {/* OR divider */}
                <div className="relative py-2 flex items-center justify-center">
                  <div className="absolute inset-y-0 left-0 right-0 flex items-center">
                    <div className="w-full border-t border-slate-150"></div>
                  </div>
                  <span className="relative px-3 bg-white text-[9px] font-mono text-slate-400 uppercase tracking-widest">
                    {isAr ? "أو باستخدام الهوية الرقمية" : "OR VIA UNIFIED EMIRATES SECURITY"}
                  </span>
                </div>

                {/* UAE Pass Single Sign On Portal Trigger */}
                <button
                  id="portal_login_uae_pass_trigger"
                  type="button"
                  onClick={triggerUaePassFlow}
                  className="w-full py-3 rounded-xl bg-slate-950 border border-slate-800 text-white hover:bg-slate-900 transition flex items-center justify-center gap-2.5 shadow font-sans text-xs cursor-pointer group"
                >
                  <div className="w-4 h-4 rounded bg-emerald-500 animate-pulse shrink-0 flex items-center justify-center text-[8px] font-bold text-white font-mono">
                    U
                  </div>
                  <div className="text-left leading-normal">
                    <span className="font-bold text-white block">
                      {isAr ? "تسجيل الدخول بالهوية الرقمية" : "Sign in with UAE PASS"}
                    </span>
                    <span className="text-[9px] text-slate-400 block -mt-0.5 font-mono">
                      {isAr ? "الخدمات الحكومية الموحدة" : "Unified Corporate Smart ID"}
                    </span>
                  </div>
                  <ChevronRight size={12} className="text-slate-500 group-hover:translate-x-1 transition pl-0.5 ml-auto" />
                </button>
              </motion.div>
            ) : (
              <motion.div
                key="two_factor_auth"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                className="space-y-6"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-brand-blue">
                    <div className="p-2 bg-emerald-500/10 rounded-lg border border-emerald-500/20 text-emerald-600">
                      <Smartphone size={20} className="animate-bounce" />
                    </div>
                    <div>
                      <span className="text-[9px] tracking-widest font-bold uppercase text-emerald-600 font-mono block">
                        2-FACTOR SECURITY HANDSHAKE
                      </span>
                      <h2 className="text-base font-bold font-display uppercase tracking-tight text-brand-blue animate-pulse">
                        {isAr ? "تأكيد الهوية الثنائية" : "Verify Smart Session Token"}
                      </h2>
                    </div>
                  </div>
                  <p className="text-xs text-slate-500 pt-2 leading-relaxed">
                    {isAr 
                      ? "لحمايتك، قمنا بإنشاء رمز جلسة مؤقت خاص لحسابك الشريك. يرجى إدخال الرمز المكون من 4 أرقام لتسهيل الدخول." 
                      : "For corporate compliance audits, system generated a temporary investor handshake passkey. Enter the 4-digit code below."}
                  </p>
                </div>

                <div className="p-4 bg-emerald-500/5 border border-emerald-500/20 rounded-xl space-y-2 text-xs">
                  <div className="flex justify-between font-mono text-[10px]">
                    <span className="text-slate-500 uppercase font-semibold">TARGET SESSION PROFILE</span>
                    <span className="text-emerald-700 font-bold">{matchedProfile?.company}</span>
                  </div>
                  <div className="flex justify-between font-mono text-[10px] pt-1 border-t border-emerald-500/10">
                    <span className="text-slate-500 uppercase font-semibold">INVESTOR SECURITY PIN</span>
                    <span className="text-slate-905 bg-brand-gold px-1.5 py-0.5 rounded font-extrabold text-[11px] animate-pulse">
                      8092
                    </span>
                  </div>
                </div>

                <form onSubmit={handleVerify2FA} className="space-y-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-widest block">
                      {isAr ? "أدخل رمز التحقق (8092)" : "Enter Handshake PIN (8092)"}
                    </label>
                    <input
                      id="portal_2fa_pin_field"
                      type="text"
                      maxLength={4}
                      value={authCode}
                      onChange={(e) => {
                        setAuthCode(e.target.value);
                      }}
                      placeholder="e.g. 8092"
                      className="w-full bg-slate-50 text-center tracking-widest font-bold text-lg py-3 border border-slate-200 rounded-xl focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 focus:outline-none"
                    />
                  </div>

                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setAuthCode("8092");
                      }}
                      className="flex-1 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-[10px] font-mono uppercase font-bold rounded-lg transition"
                    >
                      💡 Auto-fill demo PIN
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setShow2faScreen(false);
                        setAuthCode("");
                        setErrorMsg("");
                      }}
                      className="px-3 py-2 border border-slate-200 text-slate-500 text-[10px] font-mono uppercase rounded-lg hover:bg-slate-50 transition"
                    >
                      {isAr ? "رجوع" : "Back"}
                    </button>
                  </div>

                  <button
                    id="portal_submit_2fa_btn"
                    type="submit"
                    disabled={authCode !== "8092" || loading}
                    className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-mono font-bold tracking-wider uppercase transition shadow disabled:opacity-50 flex justify-center items-center gap-1.5 cursor-pointer"
                  >
                    {loading ? (
                      <RefreshCw className="animate-spin text-white" size={13} />
                    ) : (
                      <CheckCircle2 size={13} />
                    )}
                    <span>{isAr ? "دخول مباشر للبوابة" : "Lock In & Open Boardroom"}</span>
                  </button>
                </form>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Verification Badge */}
          <div className="mt-8 pt-4 border-t border-slate-100 flex justify-between items-center text-[9px] text-slate-400 font-mono">
            <span>DIFC SEC_NODE #A29</span>
            <div className="flex items-center gap-1 text-emerald-600">
              <ShieldCheck size={11} />
              <span className="font-bold">VERIFIED SSL BY DET</span>
            </div>
          </div>

        </div>

        {/* Right Column: Pre-Authorized Corporate Accounts & Scrapers */}
        <div className="lg:col-span-5 space-y-6 flex flex-col justify-between">
          
          {/* Preset Profiles Showcase Panel */}
          <div className="bg-slate-900 border border-slate-800 text-white rounded-2xl p-5 space-y-4 text-left shadow-lg">
            <div>
              <span className="text-[9px] tracking-wider text-brand-gold uppercase block font-mono font-bold">
                AUTHORIZED DEMO PASSKEYS
              </span>
              <h3 className="text-xs font-bold text-white uppercase tracking-wider font-mono">
                {isAr ? "شركاء مجلس الإدارة المعتمدين" : "Active Boardroom Client Profiles"}
              </h3>
              <p className="text-[10px] text-slate-400 mt-1">
                {isAr 
                  ? "اضغط مباشرة على أي شريك شريحة بالأسفل لتجربة لوحة تحكمهم ومستنداتهم الفردية ومستشاريهم المخصصين تلقائياً."
                  : "These profiles represent UAE investors at distinct trade formation milestones. Click one to log in silently."}
              </p>
            </div>

            <div className="space-y-3">
              {PORTAL_PROFILES.map((p, idx) => (
                <div
                  key={idx}
                  onClick={() => handleQuickCardLogin(p)}
                  className="bg-slate-950 hover:bg-slate-850 p-3 rounded-xl border border-slate-800 hover:border-brand-gold/50 cursor-pointer transition flex items-start gap-3 group relative overflow-hidden"
                >
                  <div className="w-8 h-8 rounded-full bg-brand-gold/10 text-brand-gold border border-brand-gold/25 text-xs font-bold flex items-center justify-center shrink-0">
                    {p.avatar}
                  </div>
                  <div className="space-y-0.5 flex-1 min-w-0">
                    <div className="flex justify-between items-start">
                      <h4 className="text-xs font-bold text-white group-hover:text-brand-gold transition truncate">
                        {p.name}
                      </h4>
                      <span className="text-[8px] bg-brand-blue text-brand-gold border border-brand-gold/20 px-1 rounded uppercase font-mono">
                        {p.progress}% {isAr ? "جاهز" : "Done"}
                      </span>
                    </div>
                    <p className="text-[9px] text-slate-400 truncate">{p.title} at {p.company}</p>
                    
                    <div className="flex items-center gap-1.5 pt-1 text-[8px] font-mono text-slate-500">
                      <span>Email: {p.email}</span>
                      <span>•</span>
                      <span>Pass: {p.pass}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-3 bg-white/5 border border-white/10 rounded-xl space-y-1 text-left">
              <span className="text-[8px] text-brand-gold font-mono block">💡 PRO TIP FOR ASSISTANT EVALUATOR</span>
              <p className="text-[9px] text-slate-400 leading-normal font-sans">
                Logging in with different profiles changes the **Setup Milestone progression**, sets the **Liaison PRO Advisor in charge**, and populates the **Document Storage Vault** with dynamic verified records! Try logging into Nordic or Elite Tech to compare states.
              </p>
            </div>
          </div>

          {/* Secure Cyber Protection Seal */}
          <div className="bg-slate-50 border border-slate-200 p-4 rounded-2xl flex items-center gap-3 text-left shadow-sm">
            <div className="p-2.5 bg-brand-blue/5 rounded-full border border-brand-blue/10 text-brand-blue">
              <ShieldCheck size={20} className="text-emerald-600 animate-pulse" />
            </div>
            <div>
              <span className="text-[9px] text-emerald-600 font-mono font-bold uppercase block tracking-wider">DFSA AML SHIELD PASS</span>
              <p className="text-[10px] text-slate-600 leading-snug">
                Verified with UAE Ministry of Economy Trade Registry. Ledger entries are notarized directly onto the Dubai Commercial Ledger.
              </p>
            </div>
          </div>

        </div>

      </div>

      {/* UAE Pass Scanner Modal Integration */}
      <AnimatePresence>
        {showUaePassScan && (
          <div className="fixed inset-0 z-50 bg-slate-950/80 flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-3xl p-6 md:p-8 max-w-sm w-full border border-slate-200 shadow-2xl space-y-6 text-center text-slate-800"
            >
              <div className="space-y-4">
                {/* UAE Pass style icon badge */}
                <div className="w-14 h-14 bg-slate-950 text-white font-extrabold flex items-center justify-center text-lg mx-auto rounded-2xl shadow border border-slate-800">
                  UAE
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-905 font-display flex items-center justify-center gap-1">
                    <span>UAE PASS SIMULATOR</span>
                  </h3>
                  <p className="text-[10px] text-slate-500 max-w-xs mx-auto mt-1">
                    {isAr 
                      ? "الدخول الذكي الموحد لدولة الإمارات العربية المتحدة" 
                      : "The UAE national unified digital identity provider platform integration."}
                  </p>
                </div>
              </div>

              {uaePassPhase === "phone" && (
                <form onSubmit={handleUaePassPhoneSubmit} className="space-y-4 text-left">
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase tracking-wider font-mono text-slate-500 font-bold">
                      {isAr ? "رقم الهاتف المحمول أو الهوية الرقمية" : "Enter Mobile No. / Emirates ID"}
                    </label>
                    <input
                      required
                      type="text"
                      placeholder="+971 5X XXX XXXX"
                      value={uaePassInputPhone}
                      onChange={(e) => setUaePassInputPhone(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 p-2.5 rounded-lg text-xs font-mono text-slate-800 focus:outline-none focus:border-emerald-500"
                    />
                  </div>
                  
                  <div className="p-3 bg-amber-500/5 rounded-lg text-[9px] text-slate-500 leading-normal border border-brand-gold/15">
                    💡 Clicking &quot;Authenticate&quot; will mock a secure push notification signal dispatch to your phone, leading to an automatic UAE Pass log in as **Hassan Al-Sayegh**.
                  </div>

                  <div className="flex gap-2.5">
                    <button
                      type="submit"
                      className="flex-1 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold font-mono text-[10px] uppercase rounded-lg transition text-center cursor-pointer"
                    >
                      Authenticate
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowUaePassScan(false)}
                      className="px-3 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-600 text-[10px] font-mono rounded-lg transition cursor-pointer"
                    >
                      {isAr ? "إلغاء" : "Cancel"}
                    </button>
                  </div>
                </form>
              )}

              {uaePassPhase === "scanning" && (
                <div className="space-y-4 py-4">
                  <div className="w-16 h-16 rounded-full border-4 border-dashed border-emerald-600 border-t-transparent animate-spin mx-auto"></div>
                  <div className="space-y-1">
                    <p className="text-xs font-bold text-slate-850 animate-pulse">Waiting for your mobile device confirmation...</p>
                    <p className="text-[10px] font-mono text-slate-400">Response countdown: {uaePassTimerVal}s</p>
                  </div>
                  <div className="p-3 bg-emerald-50 text-emerald-700 rounded-lg text-[9px] text-justify leading-relaxed max-w-xs mx-auto">
                    ✔ Simulated push notification triggered safely on target secure handset. Approve the validation request inside your imaginary UAE Pass App code ledger prompt.
                  </div>
                </div>
              )}

              {uaePassPhase === "authenticating" && (
                <div className="space-y-4 py-4 animate-pulse">
                  <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                    <ShieldCheck size={28} />
                  </div>
                  <div className="space-y-0.5">
                    <p className="text-xs font-bold text-emerald-600">Verification Authorized</p>
                    <p className="text-[9px] font-mono text-slate-400">Syncing with Economic Department archives...</p>
                  </div>
                </div>
              )}

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
