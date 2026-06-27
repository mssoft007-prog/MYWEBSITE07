import React, { useState, useEffect } from "react";
import AnimatedCounter from "./AnimatedCounter";
import { motion, AnimatePresence } from "motion/react";
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from "recharts";
import {
  Building,
  Building2,
  Users,
  Shield,
  Check,
  Zap,
  Sparkles,
  ArrowUpRight,
  Globe,
  MapPin,
  FileText,
  HelpCircle,
  Clock,
  Layers,
  FileCheck,
  Award,
  DollarSign,
  Trash2,
  Bookmark
} from "lucide-react";

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    return (
      <div className="bg-slate-950 border border-slate-800 p-2 rounded text-[10px] font-mono shadow-xl text-slate-200">
        <p className="font-semibold text-white">{data.name}</p>
        <p className="text-brand-gold mt-1 font-bold">AED {data.value.toLocaleString()}</p>
        <p className="text-[9px] text-slate-400">({data.percent}%)</p>
      </div>
    );
  }
  return null;
};

interface SetupSimulatorProps {
  jurisdiction: "mainland" | "freezone";
  setJurisdiction: (val: "mainland" | "freezone") => void;
  visaCount: number;
  setVisaCount: (val: number) => void;
  officeType: "none" | "flexi" | "executive";
  setOfficeType: (val: "none" | "flexi" | "executive") => void;
  isAr: boolean;
  onBookNow: () => void;
}

export default function SetupSimulator({
  jurisdiction,
  setJurisdiction,
  visaCount,
  setVisaCount,
  officeType,
  setOfficeType,
  isAr,
  onBookNow
}: SetupSimulatorProps) {
  // Simulator internal sub-options for enhanced visualization
  const [companyName, setCompanyName] = useState("");
  const [activeStep, setActiveStep] = useState<number>(1);
  const [licenseActivity, setLicenseActivity] = useState<"commercial" | "professional" | "ecommerce" | "general">("commercial");
  const [freezoneAuthority, setFreezoneAuthority] = useState<"ifza" | "dmcc" | "meydan">("ifza");
  const [mainlandStructure, setMainlandStructure] = useState<"sole" | "llc">("llc");
  const [showExplanation, setShowExplanation] = useState<string | null>(null);
  const [showBreakdownModal, setShowBreakdownModal] = useState(false);

  // COMPARISON SYSTEM STATE
  const [setup1, setSetup1] = useState<any>(() => {
    try {
      const saved = localStorage.getItem("setup_compare_slot_1");
      return saved ? JSON.parse(saved) : null;
    } catch (e) {
      return null;
    }
  });

  const [setup2, setSetup2] = useState<any>(() => {
    try {
      const saved = localStorage.getItem("setup_compare_slot_2");
      return saved ? JSON.parse(saved) : null;
    } catch (e) {
      return null;
    }
  });

  const saveCurrentSetup = (slot: 1 | 2) => {
    const newSetup = {
      slot,
      nameEn: `Setup Slot ${slot === 1 ? "A" : "B"}`,
      nameAr: `خيار المقارنة ${slot === 1 ? "أ" : "ب"}`,
      jurisdiction,
      visaCount,
      officeType,
      companyName: companyName.trim() || (isAr ? "شركة افتراضية" : "Custom Venture Ltd"),
      licenseActivity,
      freezoneAuthority,
      mainlandStructure,
      totalCost,
      calculatedBase,
      calculatedOffice,
      calculatedVisas,
      calculatedSponsorFee,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    if (slot === 1) {
      setSetup1(newSetup);
      try {
        localStorage.setItem("setup_compare_slot_1", JSON.stringify(newSetup));
      } catch (e) {
        console.error("Local storage persistent quota exceeded", e);
      }
    } else {
      setSetup2(newSetup);
      try {
        localStorage.setItem("setup_compare_slot_2", JSON.stringify(newSetup));
      } catch (e) {
        console.error("Local storage persistent quota exceeded", e);
      }
    }
  };

  const loadSetup = (setup: any) => {
    if (!setup) return;
    setJurisdiction(setup.jurisdiction);
    setVisaCount(setup.visaCount);
    setOfficeType(setup.officeType);
    if (setup.companyName && setup.companyName !== "Custom Venture Ltd" && setup.companyName !== "شركة افتراضية") {
      setCompanyName(setup.companyName);
    } else {
      setCompanyName("");
    }
    setLicenseActivity(setup.licenseActivity);
    setFreezoneAuthority(setup.freezoneAuthority);
    setMainlandStructure(setup.mainlandStructure);
  };

  const clearSlot = (slot: 1 | 2) => {
    if (slot === 1) {
      setSetup1(null);
      localStorage.removeItem("setup_compare_slot_1");
    } else {
      setSetup2(null);
      localStorage.removeItem("setup_compare_slot_2");
    }
  };

  // Lock body scroll when detailed breakdown modal is open
  useEffect(() => {
    if (showBreakdownModal) {
      document.body.style.overflow = "hidden";
      document.body.style.height = "100vh";
    } else {
      document.body.style.overflow = "";
      document.body.style.height = "";
    }
    return () => {
      document.body.style.overflow = "";
      document.body.style.height = "";
    };
  }, [showBreakdownModal]);

  // Dynamic cost calculation based on all sub-options
  const [calculatedBase, setCalculatedBase] = useState(12000);
  const [calculatedVisas, setCalculatedVisas] = useState(0);
  const [calculatedOffice, setCalculatedOffice] = useState(3500);
  const [calculatedSponsorFee, setCalculatedSponsorFee] = useState(0);
  const [totalCost, setTotalCost] = useState(15500);

  // Sync calculation parameters
  useEffect(() => {
    let base = 0;
    let office = 0;
    let sponsor = 0;

    if (jurisdiction === "mainland") {
      base = mainlandStructure === "llc" ? 14000 : 11000;
      sponsor = mainlandStructure === "llc" ? 2500 : 0;
    } else {
      // Free zone
      if (freezoneAuthority === "ifza") base = 8500;
      else if (freezoneAuthority === "dmcc") base = 13500;
      else base = 10500; // Meydan
    }

    // License activity minor variations
    if (licenseActivity === "general") {
      base += 3000; // General trading has higher gov fees
    } else if (licenseActivity === "ecommerce") {
      base += 1000;
    }

    // Workspace pricing
    if (officeType === "none") {
      office = 0;
    } else if (officeType === "flexi") {
      office = jurisdiction === "mainland" ? 4000 : 3000;
    } else {
      // Executive office
      office = jurisdiction === "mainland" ? 14000 : 11500;
    }

    // Visa pricing (1850 AED per visa)
    const visas = visaCount * 1850;

    setCalculatedBase(base);
    setCalculatedVisas(visas);
    setCalculatedOffice(office);
    setCalculatedSponsorFee(sponsor);
    setTotalCost(base + visas + office + sponsor);
  }, [jurisdiction, visaCount, officeType, mainlandStructure, freezoneAuthority, licenseActivity]);

  // Specific labels and metadata for visa slots
  const getVisaRole = (index: number) => {
    const rolesEn = [
      "Managing Director (UBO)",
      "Technical Partner",
      "Operations Manager",
      "Executive Secretary",
      "Senior Consultant",
      "Software Engineer",
      "Creative Specialist",
      "Support Representative"
    ];
    const rolesAr = [
      "المدير العام (المالك المستفيد)",
      "الشريك الفني والتنفيذي",
      "مدير العمليات",
      "سكرتير تنفيذي",
      "مستشار أول المبيعات",
      "مهندس برمجيات ونظم",
      "أخصائي إبداعي وتسويق",
      "مسؤول دعم العملاء"
    ];
    return isAr ? rolesAr[index % r.length] : rolesEn[index % rolesEn.length];
  };

  const r = isAr ? ["أول", "ثاني", "ثالث"] : ["first", "second", "third"];

  const activities = [
    { id: "commercial", labelEn: "Commercial Trading", labelAr: "التجارة العامة والسلع", descEn: "Import, export, and local product distribution", descAr: "الاستيراد والتصدير وتوزيع السلع محلياً" },
    { id: "professional", labelEn: "Professional / Consulting", labelAr: "الخدمات المهنية والاستشارية", descEn: "Legal, engineering, IT advice, or services", descAr: "الاستشارات القانونية، الهندسية، التقنية أو المهنية" },
    { id: "ecommerce", labelEn: "E-commerce license", labelAr: "التجارة الإلكترونية الرقمية", descEn: "Digital marketplaces and online shopping portals", descAr: "متوافق مع بوابات الدفع والبيع الإلكتروني" },
    { id: "general", labelEn: "General Holding & Trading", labelAr: "التجارة العامة المتعددة", descEn: "Broad multi-sector corporate representation", descAr: "مظلة أعمال واسعة لتجارة كافة السلع المسموحة" }
  ];

  const handleCardClick = (stepIndex: number) => {
    setActiveStep(stepIndex);
    if (stepIndex === 1) {
      const input = document.getElementById("simulator_company_name_input");
      if (input) {
        input.focus();
        input.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    } else if (stepIndex === 2) {
      const el = document.getElementById("simulator_jurisdiction_mainland") || document.getElementById("simulator_jurisdiction_freezone");
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    } else if (stepIndex === 3) {
      const el = document.getElementById("workspace_simulator_btn_flexi") || document.getElementById("workspace_simulator_btn_none");
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    } else if (stepIndex === 4) {
      const el = document.getElementById("simulator_visa_slider");
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    } else if (stepIndex === 5) {
      const el = document.getElementById("simulator_btn_comprehensive_quote");
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }
  };

  return (
    <div id="visual_setup_simulator_wrapper" className="space-y-8 text-left max-w-6xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* LEFT COLUMN: INTERACTIVE FORM CONTROLS */}
        <div className="lg:col-span-7 bg-white rounded-2xl shadow-sm border border-slate-100 p-6 space-y-6">
          
          {/* Section Heading */}
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="text-sm font-bold text-brand-blue uppercase flex items-center gap-2">
              <Sparkles size={16} className="text-brand-gold animate-pulse" />
              {isAr ? "مدخلات ترخيص وتأسيس الشركة" : "1. Custom Formation Inputs"}
            </h3>
            <span className="text-[10px] bg-brand-gold/10 text-brand-gold font-mono font-bold px-2 py-0.5 rounded-full uppercase">
              {isAr ? "محاكي مرئي تفاعلي" : "Live CAD Simulator"}
            </span>
          </div>

          {/* Quick Company Name Input */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
              {isAr ? "الاسم التجاري المقترح" : "My Proposed Trade Name"}
            </label>
            <div className="relative">
              <input
                id="simulator_company_name_input"
                type="text"
                maxLength={45}
                value={companyName}
                onChange={(e) => {
                  setCompanyName(e.target.value);
                  setActiveStep(1);
                }}
                onFocus={() => setActiveStep(1)}
                placeholder={isAr ? "مثال: الشمس للحلول الرقمية" : "e.g. AL SHAMS DIGITAL SOLUTIONS"}
                className="w-full bg-slate-50/50 hover:bg-slate-50 text-slate-800 border border-slate-200 focus:border-brand-blue rounded-xl p-3 text-xs focus:ring-1 focus:ring-brand-blue/30 focus:outline-none transition font-semibold"
              />
              <div className="absolute right-3 top-3.5 text-[9px] font-mono text-slate-400 uppercase tracking-wider">
                {isAr ? "الحجر القانوني" : "DED Trade Name Checked"}
              </div>
            </div>
          </div>

          {/* PRIMARY SELECTOR: JURISDICTION CARD MATRIX */}
          <div className="space-y-2.5">
            <div className="flex justify-between items-center">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
                {isAr ? "انتقاء النطاق القضائي" : "Select Sovereign Jurisdiction"}
              </label>
              <button 
                id="view_jurisdiction_tip"
                onClick={() => setShowExplanation(showExplanation === "jurisdiction" ? null : "jurisdiction")}
                className="text-[10px] font-mono text-brand-blue hover:text-brand-gold font-bold flex items-center gap-1 cursor-pointer"
              >
                <HelpCircle size={12} />
                <span>{isAr ? "دليل الفروقات" : "Compare Specs"}</span>
              </button>
            </div>

            {showExplanation === "jurisdiction" && (
              <motion.div 
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-brand-blue/5 border border-brand-blue/15 p-3 rounded-lg text-[11px] text-slate-600 leading-relaxed"
              >
                {isAr ? (
                  <p>
                    <strong>المنطقة الحرة (Free Zone)</strong> تتيح تملكاً أجنبياً كاملاً وإعفاءات ضريبية لكن تحد من تداول السلع مباشرة داخل البر الرئيسي دون وكيل. بينما 
                    <strong> البر الرئيسي (Mainland)</strong> يسمح لك بالعمل بحرية مطلقة في كافة الأسواق المحلية والتعاقدات الحكومية بموافقة دائرة التنمية الاقتصادية (DED).
                  </p>
                ) : (
                  <p>
                    <strong>Free Zone</strong> offers 100% foreign wealth repatriation and simplified corporate setup, limited to specific geographic ecosystems.
                    <strong> Mainland (DED)</strong> guarantees absolute operational freedom to trade inside the local UAE onshore markets and execute federal tenders directly.
                  </p>
                )}
              </motion.div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Mainland Card */}
              <button
                id="simulator_jurisdiction_mainland"
                onClick={() => {
                  setJurisdiction("mainland");
                  setActiveStep(2);
                }}
                className={`p-4 rounded-xl border text-left transition-all duration-300 cursor-pointer relative overflow-hidden group ${
                  jurisdiction === "mainland"
                    ? "bg-brand-blue/5 border-brand-blue text-brand-blue shadow-sm ring-1 ring-brand-blue/10"
                    : "border-slate-200 text-slate-600 hover:border-slate-350 hover:bg-slate-50/50"
                }`}
              >
                {jurisdiction === "mainland" && (
                  <div className="absolute right-0 top-0 bg-brand-gold text-slate-905 text-[8px] font-mono font-bold px-2.5 py-0.5 rounded-bl uppercase">
                    {isAr ? "البر الرئيسي" : "Active Mainland"}
                  </div>
                )}
                <div className="flex items-center gap-3">
                  <div className={`p-2.5 rounded-lg ${jurisdiction === "mainland" ? "bg-brand-blue/10 text-brand-blue" : "bg-slate-100 text-slate-500"}`}>
                    <Building2 size={18} />
                  </div>
                  <div>
                    <strong className="text-xs block font-bold">{isAr ? "دبي البر الرئيسي (DED)" : "Mainland Dubai License"}</strong>
                    <span className="text-[10px] text-slate-400 block mt-0.5">
                      {isAr ? "موافقة دائرة التنمية الاقتصادية بدبي" : "Direct Onshore DED Registration"}
                    </span>
                  </div>
                </div>
                <div className="mt-3 pt-3 border-t border-slate-100 text-[10px] text-slate-500 leading-relaxed">
                  {isAr 
                    ? "الخيار الأقوى للشركات التجارية والمقاولات والخدمات المفتوحة مباشرة للجمهور في الإمارات."
                    : "Optimal for massive scaling, multi-branch setups, onshore retail, and executing government-level contracts."}
                </div>
              </button>

              {/* Freezone Card */}
              <button
                id="simulator_jurisdiction_freezone"
                onClick={() => {
                  setJurisdiction("freezone");
                  setActiveStep(2);
                }}
                className={`p-4 rounded-xl border text-left transition-all duration-300 cursor-pointer relative overflow-hidden group ${
                  jurisdiction === "freezone"
                    ? "bg-brand-blue/5 border-brand-blue text-brand-blue shadow-sm ring-1 ring-brand-blue/10"
                    : "border-slate-200 text-slate-600 hover:border-slate-350 hover:bg-slate-50/50"
                }`}
              >
                {jurisdiction === "freezone" && (
                  <div className="absolute right-0 top-0 bg-brand-gold text-slate-905 text-[8px] font-mono font-bold px-2.5 py-0.5 rounded-bl uppercase">
                    {isAr ? "المنطقة الحرة الإعفائية" : "Active Freezone"}
                  </div>
                )}
                <div className="flex items-center gap-3">
                  <div className={`p-2.5 rounded-lg ${jurisdiction === "freezone" ? "bg-brand-blue/10 text-brand-blue" : "bg-slate-100 text-slate-500"}`}>
                    <Globe size={18} />
                  </div>
                  <div>
                    <strong className="text-xs block font-bold">{isAr ? "المناطق الحرة المعتمدة" : "Freezone Authority"}</strong>
                    <span className="text-[10px] text-slate-400 block mt-0.5">
                      {isAr ? "شاملاً IFZA / DMCC / Meydan" : "IFZA / Meydan / DMCC Portals"}
                    </span>
                  </div>
                </div>
                <div className="mt-3 pt-3 border-t border-slate-100 text-[10px] text-slate-500 leading-relaxed">
                  {isAr 
                    ? "ملكية أجنبية 100% وإعفاء جمركي كامل. مثالي للمشاريع الرقمية والاستشارات والتصدير العالمي."
                    : "Unlocking 100% profit wealth repatriation, complete custom tariffs exemption, and simplified filings."}
                </div>
              </button>
            </div>
          </div>

          {/* SUB-OPTIONS BASED ON JURISDICTION CHOSEN */}
          <div className="p-4 bg-slate-50 rounded-xl border border-slate-100 space-y-3">
            {jurisdiction === "mainland" ? (
              <div className="space-y-2 animate-fadeIn text-left">
                <label className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-wider block">
                  {isAr ? "الهيكل القانوني للبر الرئيسي" : "Select Mainland Legal Structure"}
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    id="structure_llc"
                    onClick={() => setMainlandStructure("llc")}
                    className={`p-2.5 rounded-lg border text-xs text-center font-bold transition cursor-pointer ${
                      mainlandStructure === "llc"
                        ? "bg-slate-950 text-white border-slate-950"
                        : "bg-white border-slate-200 text-slate-600 hover:bg-slate-100"
                    }`}
                  >
                    {isAr ? "شركة ذات مسؤولية محدودة (LLC)" : "Limited Liability Co (LLC)"}
                  </button>
                  <button
                    id="structure_sole"
                    onClick={() => setMainlandStructure("sole")}
                    className={`p-2.5 rounded-lg border text-xs text-center font-bold transition cursor-pointer ${
                      mainlandStructure === "sole"
                        ? "bg-slate-950 text-white border-slate-950"
                        : "bg-white border-slate-200 text-slate-600 hover:bg-slate-100"
                    }`}
                  >
                    {isAr ? "مؤسسة فردية (Sole)" : "Sole Establishment"}
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-2 animate-fadeIn text-left">
                <label className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-wider block">
                  {isAr ? "منطقة الترخيص المفضلة بدبي" : "Preferred Freezone Regulatory Domain"}
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: "ifza", label: "IFZA", desc: isAr ? "دبي واحة السيليكون" : "Silicon Oasis" },
                    { id: "meydan", label: "Meydan", desc: isAr ? "نادي ميدان الملكي" : "Royal Club" },
                    { id: "dmcc", label: "DMCC", desc: isAr ? "أبراج بحيرات جميرا" : "JLT Towers (+Premium)" }
                  ].map((auth) => (
                    <button
                      id={`auth_fz_${auth.id}`}
                      key={auth.id}
                      onClick={() => setFreezoneAuthority(auth.id as any)}
                      className={`p-2 rounded-lg border text-xs text-center transition cursor-pointer flex flex-col justify-center items-center ${
                        freezoneAuthority === auth.id
                          ? "bg-slate-950 text-white border-slate-950"
                          : "bg-white border-slate-200 text-slate-600 hover:bg-slate-100"
                      }`}
                    >
                      <strong className="text-xs font-bold block">{auth.label}</strong>
                      <span className="text-[8px] opacity-75 block font-normal mt-0.5">{auth.desc}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* LICENCE ACTIVITY TYPES */}
          <div className="space-y-2.5">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
              {isAr ? "فئات النشاط التجاري ونطاق العمل" : "Commercial License Activity Field"}
            </label>
            <div className="grid grid-cols-2 gap-3">
              {activities.map((act) => (
                <button
                  id={`activity_selector_${act.id}`}
                  key={act.id}
                  onClick={() => setLicenseActivity(act.id as any)}
                  className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                    licenseActivity === act.id
                      ? "bg-slate-950 text-white border-slate-950 shadow-inner"
                      : "bg-white border-slate-200 text-slate-700 hover:bg-slate-50/50"
                  }`}
                >
                  <strong className="text-xs font-bold block">{isAr ? act.labelAr : act.labelEn}</strong>
                  <span className="text-[9px] text-slate-400 block mt-0.5 leading-snug">
                    {isAr ? act.descAr : act.descEn}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* VISA COUNT INTERACTIVE SLIDER */}
          <div className="space-y-4 pt-2">
            <div className="flex justify-between items-center">
              <div className="space-y-0.5">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
                  {isAr ? "حصة تأشيرات الإقامة السنوية" : "Residency Visa Quota Allocations"}
                </label>
                <span className="text-[10px] text-slate-400 block">
                  {isAr ? "تأشيرات الإقامة للمستثمرين والموظفين" : "Visas for business partners & essential staff"}
                </span>
              </div>
              <div className="flex items-center gap-1">
                <button
                  id="visa_decrement_btn"
                  onClick={() => {
                    setVisaCount(Math.max(0, visaCount - 1));
                    setActiveStep(4);
                  }}
                  className="w-7 h-7 rounded-lg border border-slate-200 flex items-center justify-center hover:bg-slate-55 text-slate-650 cursor-pointer text-xs font-bold font-mono"
                >
                  -
                </button>
                <span className="font-mono text-brand-blue text-xs uppercase px-2.5 py-1 bg-brand-blue/5 rounded font-extrabold min-w-[70px] text-center">
                  {visaCount} / 8 {isAr ? "تأشيرة" : "Visa"}
                </span>
                <button
                  id="visa_increment_btn"
                  onClick={() => {
                    setVisaCount(Math.min(8, visaCount + 1));
                    setActiveStep(4);
                  }}
                  className="w-7 h-7 rounded-lg border border-slate-200 flex items-center justify-center hover:bg-slate-55 text-slate-650 cursor-pointer text-xs font-bold font-mono"
                >
                  +
                </button>
              </div>
            </div>

            <div className="px-1">
              <input
                id="simulator_visa_slider"
                type="range"
                min={0}
                max={8}
                value={visaCount}
                onChange={(e) => {
                  setVisaCount(Number(e.target.value));
                  setActiveStep(4);
                }}
                className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-brand-gold"
              />
              <div className="flex justify-between text-[9px] font-mono text-slate-400 mt-1.5 uppercase">
                <span>0 {isAr ? "لا تأشيرات" : "0 Visas"}</span>
                <span>4 {isAr ? "حجم متوسط" : "4 (SME Limit)"}</span>
                <span>8 {isAr ? "الحد الأقصى للتسجيل" : "8 Max Allocation"}</span>
              </div>
            </div>

            {/* Sub-Visualizer: Dynamic Visa Holder Avatars */}
            <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
              <span className="text-[9px] font-mono font-bold text-slate-400 uppercase tracking-widest block mb-2">
                {isAr ? "المسميات الوظيفية النشطة تحت الكفالة" : "Sponsored Roles Deployment Monitor"}
              </span>

              {visaCount === 0 ? (
                <div className="text-center py-2 text-[10.5px] text-slate-400 italic">
                  {isAr ? "تأسيس شركة بدون تأشيرات (مناسب للمستثمرين غير المقيمين)" : "No residence visa quotas allocated. Suitable for non-resident stakeholders."}
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {Array.from({ length: visaCount }).map((_, idx) => (
                    <motion.div
                      id={`visa_card_deploy_${idx}`}
                      key={idx}
                      initial={{ scale: 0.9, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ delay: idx * 0.05 }}
                      className="bg-white p-2 rounded-lg border border-slate-200/80 shadow-[0_1px_2px_rgba(0,0,0,0.02)] flex items-center gap-2"
                    >
                      <div className="w-6 h-6 rounded-full bg-brand-gold/15 text-brand-gold text-[10px] flex items-center justify-center font-bold font-mono">
                        0{idx + 1}
                      </div>
                      <div className="text-left overflow-hidden min-w-0">
                        <span className="text-[9px] font-bold text-brand-blue block truncate">
                          {getVisaRole(idx)}
                        </span>
                        <span className="text-[7.5px] font-mono text-emerald-500 flex items-center gap-0.5">
                          <span className="inline-block w-1 h-1 rounded-full bg-emerald-500 animate-pulse"></span>
                          {isAr ? "مرخص" : "Approved"}
                        </span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* WORKSPACE SELECTION & EXCLUSIVE BLUEPRINT INDICATOR */}
          <div className="space-y-3">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
              {isAr ? "مقر العمل المعتمد لإثبات التموقع" : "Physical Address and Compliance Workspace"}
            </label>
            <div className="grid grid-cols-3 gap-3">
              {[
                { id: "none", titleEn: "No Office", titleAr: "بدون مكتب مادي", icon: <Globe size={14} />, descEn: "Virtual address desk only", descAr: "مسجل افتراضياً" },
                { id: "flexi", titleEn: "Flexi Desk", titleAr: "مكتب عمل مرن", icon: <Building size={14} />, descEn: "Shared co-working setup", descAr: "مساحة مدمجة مرنة" },
                { id: "executive", titleEn: "Executive Port", titleAr: "مكتب تنفيذي خالص", icon: <Building2 size={14} />, descEn: "Private dedicated office", descAr: "مساحة فخمة متكاملة" }
              ].map(item => {
                const isActive = officeType === item.id;
                return (
                  <button
                    id={`workspace_simulator_btn_${item.id}`}
                    key={item.id}
                    onClick={() => {
                      setOfficeType(item.id as any);
                      setActiveStep(3);
                    }}
                    className={`p-3 rounded-xl border text-center transition-all cursor-pointer flex flex-col justify-between h-20 ${
                      isActive
                        ? "bg-brand-blue text-white border-brand-blue shadow-inner"
                        : "bg-white text-slate-650 border-slate-200 hover:bg-slate-50"
                    }`}
                  >
                    <div className="flex justify-between items-center w-full">
                      <span className={`p-1 rounded ${isActive ? "bg-white/10 text-brand-gold" : "bg-slate-100 text-slate-550"}`}>
                        {item.icon}
                      </span>
                      {isActive && <Check size={11} className="text-brand-gold shrink-0 border border-brand-gold/20 rounded-full bg-slate-905" />}
                    </div>
                    <div className="text-left w-full">
                      <strong className="text-[10px] block font-bold truncate">{isAr ? item.titleAr : item.titleEn}</strong>
                      <span className={`text-[8px] block truncate ${isActive ? "text-slate-300" : "text-slate-400"}`}>
                        {isAr ? item.descAr : item.descEn}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* DYNAMIC BLUEPRINT DRAWINGS */}
            <div className="bg-slate-950 p-4 rounded-xl border border-slate-900 font-mono text-[9px] text-slate-400 text-left space-y-3 relative overflow-hidden">
              <span className="text-[8px] font-bold text-slate-450 uppercase tracking-widest block border-b border-slate-900 pb-1.5 flex items-center gap-1.5">
                <Layers size={10} className="text-brand-gold shrink-0" />
                <span>{isAr ? "مخطط مساحة العمل الفني المعتمد للمجموعة" : "Corporate Workspace Spatial Layout Matrix"}</span>
              </span>

              {officeType === "none" && (
                <div className="flex flex-col items-center justify-center py-4 text-center space-y-2">
                  <Globe className="text-slate-700 animate-spin-slow" size={24} />
                  <p className="text-slate-400 max-w-sm">
                    {isAr 
                      ? "عنوان افتراضي معتمد لتمرير الترخيص (لا يدعم متطلبات التوظيف الموسعة لـ MoHRE)."
                      : "Registered virtual office address for immediate regulatory clearing (0 sq ft onshore footprint)."}
                  </p>
                </div>
              )}

              {officeType === "flexi" && (
                <div className="space-y-2 text-slate-300">
                  <div className="grid grid-cols-6 gap-1 bg-slate-905 p-2 rounded border border-slate-900 text-center">
                    <div className="border border-indigo-500/20 bg-indigo-550/10 p-1.5 rounded text-[8px] text-indigo-400">Flexi-A1</div>
                    <div className="border border-indigo-500/20 bg-indigo-550/10 p-1.5 rounded text-[8px] text-indigo-400">Flexi-A2</div>
                    <div className="border border-slate-900 bg-slate-950 p-1.5 rounded text-[8px] opacity-40">Shared Path</div>
                    <div className="border border-indigo-500/20 bg-indigo-550/10 p-1.5 rounded text-[8px] text-indigo-405">Meeting Tab</div>
                    <div className="border border-indigo-500/20 bg-indigo-550/10 p-1.5 rounded text-[8px] text-emerald-400 font-semibold">My Desk</div>
                    <div className="border border-indigo-500/20 bg-indigo-550/10 p-1.5 rounded text-[8px] text-indigo-400">Pantry</div>
                  </div>
                  <p className="text-slate-400 text-[8px] leading-relaxed">
                    {isAr 
                      ? "خطوط إنترنت فايبر مدمجة، خدمات استعلام PRO، وممرات ممتدة بمتوسط ​​40 ساعة استعمال شهرياً مخصصة لشركتك."
                      : "Shared smart layout: Compliant with standard Ministry (MoHRE) quotas. Accommodates basic business administration."}
                  </p>
                </div>
              )}

              {officeType === "executive" && (
                <div className="space-y-2 text-slate-300">
                  <div className="grid grid-cols-4 gap-1.5 bg-slate-905 p-2.5 rounded border border-slate-900 text-center text-[7.5px] font-mono leading-none">
                    <div className="border border-emerald-500/30 bg-emerald-500/10 p-2.5 rounded uppercase font-bold text-emerald-400">CEO OFFICE <br/> (15 sq m)</div>
                    <div className="border border-amber-500/30 bg-amber-500/10 p-2.5 rounded uppercase font-bold text-amber-500">Board Room <br/> (Shared 24/7)</div>
                    <div className="border border-blue-500/30 bg-blue-500/10 p-2.5 rounded uppercase font-bold text-blue-400">Front Desk <br/> (Reception)</div>
                    <div className="border border-indigo-500/30 bg-indigo-550/5 p-2.5 rounded uppercase font-bold text-slate-400">Archive Vault <br/> (Compliance)</div>
                  </div>
                  <p className="text-slate-400 text-[8px] leading-relaxed text-left">
                    {isAr 
                      ? "مكتب فخم ومستقل بالكامل بمساحات وقوف سيارات خاصة، لافتة تجارية خارجية على المدخل، وقدرة استيعاب غير محدودة للفيزا."
                      : "Dedicated Premium Suite: Independent entry, private branding plate, dedicated gigabit connection, and maximum visa capacity approval."}
                  </p>
                </div>
              )}
            </div>
          </div>

        </div>

        {/* RIGHT COLUMN: REAL-TIME INVOICE RECEIPT & LIVE TRADE LICENSE */}
        <div className="lg:col-span-12 xl:lg:col-span-5 space-y-6">
          
          {/* LIVE LICENSE CERTIFICATE PREVIEW PLAQUE */}
          <div className="bg-gradient-to-tr from-slate-950 via-slate-900 to-slate-955 p-5 rounded-2xl border border-slate-800 text-white space-y-5 shadow-2xl relative overflow-hidden">
            
            {/* Background luxury seal accent */}
            <div className="absolute -right-16 -bottom-16 w-48 h-48 rounded-full bg-brand-gold/5 blur-3xl pointer-events-none"></div>

            {/* Document Header */}
            <div className="flex justify-between items-start border-b border-slate-800/80 pb-3">
              <div className="text-left space-y-1">
                <span className="text-[7px] tracking-widest font-mono text-brand-gold uppercase block">UNITED ARAB EMIRATES</span>
                <span className="text-[8px] tracking-wider text-slate-400 uppercase font-bold block">GOVERNMENT OF DUBAI</span>
                <strong className="text-[11px] uppercase text-white font-serif tracking-widest block mt-0.5">TRADE LICENCE - رخصة تجارية</strong>
              </div>
              <div className="text-right flex flex-col items-end">
                <div className="w-8 h-8 rounded-full border border-brand-gold/30 bg-brand-gold/5 flex items-center justify-center">
                  <Award size={14} className="text-brand-gold transform rotate-12" />
                </div>
                <span className="text-[7px] text-slate-500 font-mono mt-1">Ref ID: XL-894-A</span>
              </div>
            </div>

            {/* Document Details Body */}
            <div className="space-y-3 font-mono text-[9px] text-left">
              <div className="grid grid-cols-2 gap-3 pb-2 border-b border-slate-850/60">
                <div>
                  <span className="text-slate-500 uppercase block text-[7px]">{isAr ? "الاسم التجاري للشركة" : "Company Trade Name"}</span>
                  <strong className="text-[10px] text-brand-gold uppercase block font-semibold tracking-wide">
                    {companyName.trim() ? companyName.toUpperCase() : (isAr ? "شركة المشرق لخدمات التكنولوجيا" : "MY DUBAI VENTURE CO.")}
                  </strong>
                </div>
                <div>
                  <span className="text-slate-500 uppercase block text-[7px]">{isAr ? "الهيكل المعتمد" : "Legal Entity Status"}</span>
                  <strong className="text-slate-350 block uppercase font-bold">
                    {jurisdiction === "mainland" 
                      ? (mainlandStructure === "llc" ? "Limited Liability Company" : "Sole Establishment")
                      : "Free Zone Limited Liability Co"
                    }
                  </strong>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 pb-2 border-b border-slate-850/60">
                <div>
                  <span className="text-slate-500 uppercase block text-[7px]">{isAr ? "النطاق ومجال النشاط" : "Active Register Activity"}</span>
                  <strong className="text-slate-300 block uppercase font-semibold">
                    {licenseActivity === "commercial" && (isAr ? "الاستيراد والتصدير التجاري" : "Commercial Trading Setup")}
                    {licenseActivity === "professional" && (isAr ? "الخدمات المهنية والاستشارية" : "Professional & Consult")}
                    {licenseActivity === "ecommerce" && (isAr ? "رخصة تجارة إلكترونية ذكية" : "Digital & E-Commerce")}
                    {licenseActivity === "general" && (isAr ? "خدمات تجارية متعددة النطاق" : "General Enterprise Desk")}
                  </strong>
                </div>
                <div>
                  <span className="text-slate-500 uppercase block text-[7px]">{isAr ? "المنطقة والموقع المسجل" : "Registered Physical Address"}</span>
                  <strong className="text-slate-300 block uppercase">
                    {jurisdiction === "mainland" 
                      ? "Level 14, Boulevard Towers, Downtown Dubai, UAE" 
                      : `Silicon Oasis HQ Ecosystem, IFZA Domain, Dubai`
                    }
                  </strong>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 pb-1 text-[8.5px]">
                <div>
                  <span className="text-slate-500 uppercase block text-[7px]">{isAr ? "حصة الفيزا" : "Visa Quota"}</span>
                  <strong className="text-emerald-450 block font-bold">{visaCount} {isAr ? "مصدقة" : "Slots Active"}</strong>
                </div>
                <div>
                  <span className="text-slate-500 uppercase block text-[7px]">{isAr ? "كود الرخصة" : "Licence Code"}</span>
                  <strong className="text-slate-300 block font-bold">DED-{jurisdiction === "mainland" ? "934" : "IFZ"}-94B</strong>
                </div>
                <div>
                  <span className="text-slate-500 uppercase block text-[7px]">{isAr ? "تاريخ الإصدار المقدر" : "Est Date of Registry"}</span>
                  <strong className="text-slate-305 block font-bold">08-JUN-2026</strong>
                </div>
              </div>
            </div>

            {/* Decorative Golden Seal Plaque */}
            <div className="flex items-center justify-between pt-1 border-t border-slate-800/80">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-ping opacity-75"></span>
                <span className="text-[7.5px] font-mono uppercase text-slate-400">
                  {isAr ? "جاهز للتمرير الفوري عبر القنوات" : "APPROVED FOR IMMEDIATE DISPATCH"}
                </span>
              </div>
              
              {/* Seal design */}
              <div className="flex items-center gap-2">
                <div className="text-[7px] font-mono text-slate-500 text-right font-semibold">
                  <span>OFFICIAL SEAL</span> <br/>
                  <span>DUBAI DED / CSP</span>
                </div>
                <div className="w-10 h-10 rounded-full bg-slate-950 border-2 border-brand-gold flex items-center justify-center shadow-lg relative shrink-0">
                  <div className="w-8 h-8 rounded-full border border-dashed border-brand-gold/60 flex items-center justify-center">
                    <span className="text-[5px] text-brand-gold font-bold font-mono tracking-tighter">ELITE</span>
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* SIMULATED COST INVOICE breakdown */}
          <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl text-white space-y-6 font-mono text-xs">
            
            {/* Header cost total */}
            <div className="border-b border-slate-800 pb-4 text-center">
              <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">
                {isAr ? "تكلفة التأسيس التقديرية بدبي" : "Simulated Setup Capital Requirement"}
              </span>
              <strong className="text-3xl md:text-3.5xl font-display text-brand-gold font-bold block mt-1.5">
                <AnimatedCounter value={totalCost} prefix="AED " id="animated_simulator_total_cost" />
              </strong>
              <span className="text-[8.5px] text-slate-450 font-mono block mt-1">
                {isAr ? "* شامل للرخص الحكومية وتصاريح الهيئات والمقر" : "*Includes governmental processing fees, licensing steps, and PRO filings"}
              </span>
            </div>

            {/* Compliance Shield Badge */}
            <div id="simulator_compliance_shield_badge" className="bg-slate-950/70 border border-brand-gold/20 hover:border-brand-gold/35 rounded-xl p-3.5 flex items-start gap-2.5 transition-all duration-300">
              <Shield size={18} className="text-brand-gold shrink-0 mt-0.5" />
              <div className="space-y-1 text-left">
                <div className="flex items-center gap-1.5">
                  <span className="text-[9px] uppercase font-bold tracking-wider text-brand-gold font-mono">
                    {isAr ? "درع الامتثال الفيدرالي" : "Compliance Shield Secured"}
                  </span>
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                </div>
                <h5 className="text-[10px] font-sans font-semibold text-slate-200 leading-snug">
                  {isAr 
                    ? "معتمد لمطابقة قوانين ضريبة الشركات الاتحادية (9٪) ومعايير مكافحة غسيل الأموال (AML/goAML)." 
                    : "Calibrated to UAE's Federal Corporate Tax (9%) and national Anti-Money Laundering frameworks."}
                </h5>
                <p className="text-[8.5px] text-slate-450 leading-relaxed font-sans">
                  {isAr 
                    ? "تتم المراجعة الهيكلية لمواءمة الملف بالنافذة الموحدة والتدقيق الفيدرالي الآمن للمنشآت." 
                    : "Structure audits automatically align setups with goAML verification portals & Federal Tax registration requirements."}
                </p>
              </div>
            </div>

            {/* Financial Ledger Section */}
            <div className="space-y-3 pb-4 text-[10.5px]">
              
              {/* Item 1: Govt Licensing fee */}
              <div className="flex justify-between">
                <span className="text-slate-450">{isAr ? "الرخصة الحكومية والنشاط:" : "Corporate License base fee:"}</span>
                <span>AED {calculatedBase.toLocaleString()}</span>
              </div>

              {/* Item 2: Office location rental */}
              <div className="flex justify-between">
                <span className="text-slate-450">{isAr ? "حلول مكتب العمل والتواجد:" : "Workspace lease value:"}</span>
                <span className={calculatedOffice === 0 ? "text-emerald-400 font-bold" : ""}>
                  {calculatedOffice === 0 ? (isAr ? "بدون رسوم (0)" : "AED 0 (Virtual)") : `AED ${calculatedOffice.toLocaleString()}`}
                </span>
              </div>

              {/* Item 3: Visa Residency charges */}
              <div className="flex justify-between">
                <span className="text-slate-450">
                  {isAr ? "رسوم الإقامة والفيزا المعتمدة:" : "Visa Quota Allocation:"} ({visaCount} {isAr ? "أفراد" : "visas"})
                </span>
                <span className={calculatedVisas === 0 ? "text-slate-500" : ""}>
                  AED {calculatedVisas.toLocaleString()}
                </span>
              </div>

              {/* Item 4: Local Service Sponsor (Only for mainland LLC usually) */}
              {calculatedSponsorFee > 0 && (
                <div className="flex justify-between animate-fadeIn">
                  <span className="text-slate-450">{isAr ? "خدمات الوكيل المحلي والترخيص:" : "Nominee Corporate PRO Agent:"}</span>
                  <span>AED {calculatedSponsorFee.toLocaleString()}</span>
                </div>
              )}

              {/* Promo Item: Combined Executive Consultation */}
              <div className="flex justify-between border-t border-slate-800 pt-3 text-brand-gold/90 font-bold">
                <span className="flex items-center gap-1">
                  <Sparkles size={11} className="text-brand-gold" />
                  {isAr ? "استشارة الـ PRO والموافقات الأمنية:" : "PRO Legal Clearance Strategy:"}
                </span>
                <span className="text-brand-gold uppercase text-[10px] tracking-wider">{isAr ? "مشمولة بالكامل" : "COMPLIMENTARY"}</span>
              </div>
            </div>

            {/* 3D-effect Cost Allocation Visualizer (Recharts Pie Chart) */}
            {(() => {
              const totalValForChart = calculatedBase + calculatedOffice + calculatedVisas + calculatedSponsorFee;
              const chartData = [
                { name: isAr ? "رسوم الرخصة للتأسيس" : "License Base Fee", value: calculatedBase, color: "#E2B53E" },
                ...(calculatedOffice > 0 ? [{ name: isAr ? "عقد مقر مكتب العمل" : "Workspace Lease", value: calculatedOffice, color: "#3B82F6" }] : []),
                ...(calculatedVisas > 0 ? [{ name: isAr ? "رسوم الإقامة والفيزا" : "Visa Quota", value: calculatedVisas, color: "#10B981" }] : []),
                ...(calculatedSponsorFee > 0 ? [{ name: isAr ? "خدمات الكفيل والتمثيل" : "Sponsor Nominee", value: calculatedSponsorFee, color: "#8B5CF6" }] : [])
              ];
              const chartDataWithPercent = chartData.map(item => ({
                ...item,
                percent: totalValForChart > 0 ? Math.round((item.value / totalValForChart) * 100) : 0
              }));

              return (
                <div id="formation_cost_pie_chart_panel" className="border-t border-slate-800 pt-5 mt-2 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[9.5px] uppercase font-bold text-slate-400 tracking-wider">
                      {isAr ? "التوزيع النسبي للميزانية الرقمية" : "Allocation Capital breakdown"}
                    </span>
                    <span className="text-[9px] text-brand-gold bg-brand-gold/10 px-2 py-0.5 rounded-full font-mono">
                      {isAr ? "تحليل مرئي" : "Visual Ledger Breakdown"}
                    </span>
                  </div>
                  
                  <div className="flex flex-col sm:flex-row items-center gap-4">
                    {/* Embedded SVG/Pie Recharts */}
                    <div className="w-full sm:w-1/2 h-36 flex items-center justify-center relative">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={chartDataWithPercent}
                            cx="50%"
                            cy="50%"
                            innerRadius={34}
                            outerRadius={52}
                            paddingAngle={3}
                            dataKey="value"
                          >
                            {chartDataWithPercent.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={entry.color} stroke="#0f172a" strokeWidth={2} />
                            ))}
                          </Pie>
                          <Tooltip content={<CustomTooltip />} />
                        </PieChart>
                      </ResponsiveContainer>
                      
                      {/* Center percentage/text */}
                      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                        <span className="text-[8px] text-slate-400 uppercase tracking-widest">{isAr ? "النسبة" : "Ratio"}</span>
                        <span className="text-xs font-bold text-brand-gold">
                          {chartDataWithPercent.length > 0 ? `${chartDataWithPercent[0].percent}%` : "100%"}
                        </span>
                      </div>
                    </div>

                    {/* Legend Details */}
                    <div className="w-full sm:w-1/2 flex flex-col gap-2">
                      {chartDataWithPercent.map((item, idx) => (
                        <div key={idx} className="flex items-center justify-between text-[9.5px] border-b border-slate-800/60 pb-1">
                          <div className="flex items-center gap-1.5 min-w-0">
                            <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: item.color }} />
                            <span className="text-slate-300 truncate font-sans font-medium">{item.name}</span>
                          </div>
                          <div className="text-right font-mono shrink-0 text-[9px]">
                            <span className="text-slate-400 mr-1">{item.percent}%</span>
                            <span className="text-slate-100 font-bold">AED {item.value.toLocaleString()}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })()}

            {/* DED vs Government Administrative breakdown toggle button */}
            <div id="license_fee_breakdown_toggle_container" className="border-t border-slate-800 pt-3 text-center">
              <button
                id="simulator_btn_toggle_breakdown"
                type="button"
                onClick={() => setShowBreakdownModal(true)}
                className="w-full py-2.5 px-3 bg-slate-950/40 hover:bg-slate-950/90 text-[10px] font-bold text-brand-gold hover:text-white border border-slate-800 hover:border-slate-700/80 rounded-xl transition duration-200 uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer"
              >
                <Layers size={13} className="text-brand-gold shrink-0 animate-pulse" />
                <span>{isAr ? "تفصيل رسوم DED والرسوم الإدارية" : "View DED vs Govt Fee Breakdown"}</span>
              </button>
            </div>

            {/* Quick-save snapshot to Compare Suite */}
            <div id="compare_snapshots_save_trigger_box" className="border-t border-slate-800 pt-3 space-y-2 text-left">
              <span className="text-[8.5px] uppercase font-bold tracking-widest text-slate-400 block font-mono">
                {isAr ? "حفظ التكوين الحالي للمقارنة:" : "CAPTURING SIMULATOR SNAPSHOT:"}
              </span>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  id="btn_save_snapshot_a"
                  onClick={() => saveCurrentSetup(1)}
                  className="py-1.5 px-2 bg-slate-950/50 hover:bg-slate-950 text-[9px] font-mono font-bold text-slate-300 hover:text-white border border-slate-800 hover:border-brand-gold/50 rounded-lg transition duration-150 flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Bookmark size={10} className="text-brand-gold" />
                  <span>{isAr ? "حفظ كخيار (أ)" : "Save as Setup A"}</span>
                </button>
                <button
                  type="button"
                  id="btn_save_snapshot_b"
                  onClick={() => saveCurrentSetup(2)}
                  className="py-1.5 px-2 bg-slate-950/50 hover:bg-slate-950 text-[9px] font-mono font-bold text-slate-300 hover:text-white border border-slate-800 hover:border-brand-gold/50 rounded-lg transition duration-150 flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Bookmark size={10} className="text-brand-gold" />
                  <span>{isAr ? "حفظ كخيار (ب)" : "Save as Setup B"}</span>
                </button>
              </div>
            </div>

            {/* Legal Footnote */}
            <p className="text-[8px] text-slate-500 leading-relaxed border-t border-slate-800 pt-3 text-left">
              {isAr 
                ? "*تنبيه: التقديرات أعلاه تتماشى مع رسوم التنمية الاقتصادية بدبي وهيئة الهجرة ووزارة الموارد البشرية MoHRE لعام 2026. تختلف القيمة النهائية حسب تفاصيل الأنشطة الفرعية والتدقيق الأمني."
                : "*Financial assessment notes: Base rates sourced in compliance with 2026 Dubai Government regulations. Final corporate quotation is certified on secure application dispatch and custom activity catalog checks."}
            </p>

            {/* Actions for customer */}
            <div className="pt-2 gap-2 flex flex-col sm:flex-row">
              <button
                id="simulator_btn_download_breakdown"
                onClick={() => {
                  alert(isAr 
                    ? "تم إنشاء وثيقة السيو والجدولة الضريبية بصيغة PDF. جاري تحميل التقرير المالي التفصيلي للتأسيس!" 
                    : "Formulation fee breakdown ledger generated successfully! Custom proposal is downloading."
                  );
                }}
                className="flex-1 py-3 px-2 border border-slate-700 hover:border-slate-600 text-slate-300 hover:text-white font-bold tracking-wider text-[9px] rounded uppercase flex items-center justify-center gap-1.5 transition cursor-pointer"
              >
                <FileText size={13} />
                <span>{isAr ? "تحميل عينة التكلفة" : "Download PDF Audit"}</span>
              </button>

              <button
                id="simulator_btn_comprehensive_quote"
                onClick={onBookNow}
                className="flex-[1.5] py-3 px-4 bg-brand-gold hover:bg-brand-amber text-slate-905 font-extrabold tracking-widest text-[9.5px] rounded uppercase flex items-center justify-center gap-1.5 transition shadow-lg shadow-brand-gold/5 cursor-pointer"
              >
                <ArrowUpRight size={14} /> 
                <span>{isAr ? "الحصول على رخصة مطابقة" : "Apply for Trade License"}</span>
              </button>
            </div>

          </div>

        </div>

      </div>

      {/* SETUP CONFIGURATION COMPARE PANEL */}
      <div id="setup_simulator_compare_panel" className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm space-y-6 text-left">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div className="space-y-1">
            <h4 className="text-sm font-bold text-brand-blue uppercase flex items-center gap-2">
              <Award size={16} className="text-brand-gold" />
              {isAr ? "منصة مقارنة وفحص حزم التأسيس الرياضية" : "Interactive Corporate Setup Comparison Suite"}
            </h4>
            <p className="text-xs text-slate-500 font-sans">
              {isAr ? "قارن بين حزمتين للتأسيس والمفاضلة بين بوابات التسجيل والمزايا الضريبية والمالية بدبي" : "Lock in and weight two distinct setup configurations side-by-side to find your optimal tax & operational route."}
            </p>
          </div>

          <div className="flex gap-2">
            {(!setup1 && !setup2) ? (
              <span className="text-[10px] font-mono bg-slate-100 text-slate-500 font-bold px-2.5 py-1 rounded-md uppercase">
                {isAr ? "بانتظار مسارات الحفظ" : "No Snapshots Saved"}
              </span>
            ) : (
              <button
                type="button"
                id="btn_clear_all_slots"
                onClick={() => {
                  clearSlot(1);
                  clearSlot(2);
                }}
                className="text-[9px] font-mono font-bold text-rose-500 hover:text-white bg-rose-50 hover:bg-rose-600 border border-rose-100 hover:border-rose-600 transition duration-150 px-2.5 py-1 rounded-md uppercase cursor-pointer flex items-center gap-1"
              >
                <Trash2 size={9} />
                <span>{isAr ? "تصفير كل الخيارات" : "Clear All Compare Slots"}</span>
              </button>
            )}
          </div>
        </div>

        {/* COMPARISON SLOTS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* SLOT 1 (SETUP A) */}
          <div className={`p-5 rounded-xl border transition-all duration-300 relative ${setup1 ? "bg-slate-50 border-slate-200" : "bg-slate-50/40 border-slate-100 border-dashed flex flex-col justify-center items-center text-center py-10"}`}>
            {setup1 ? (
              <div className="space-y-4">
                <div className="flex justify-between items-center bg-slate-900 text-white px-3 py-1.5 rounded-lg">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-brand-gold" />
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider">
                      {isAr ? setup1.nameAr : setup1.nameEn}
                    </span>
                  </div>
                  <span className="text-[9px] text-slate-400 font-mono">{setup1.timestamp}</span>
                </div>

                <div className="space-y-2 text-xs">
                  {/* Property list */}
                  <div className="flex justify-between border-b border-slate-200/60 pb-1.5">
                    <span className="text-slate-500">{isAr ? "الولاية القضائية:" : "Jurisdiction:"}</span>
                    <span className="font-semibold text-brand-blue uppercase">
                      {setup1.jurisdiction === "mainland" ? (isAr ? "البر الرئيسي لدبي" : "Dubai Mainland (Onshore)") : (isAr ? "منطقة حرة" : "Dubai Free Zone")}
                    </span>
                  </div>

                  <div className="flex justify-between border-b border-slate-200/60 pb-1.5">
                    <span className="text-slate-500">{isAr ? "نوع النشاط التجاري:" : "License Activity Type:"}</span>
                    <span className="font-semibold text-slate-700 capitalize">
                      {setup1.licenseActivity}
                    </span>
                  </div>

                  <div className="flex justify-between border-b border-slate-200/60 pb-1.5">
                    <span className="text-slate-500">{isAr ? "سجل السلطة المفرز:" : "Registry Authority:"}</span>
                    <span className="font-semibold text-slate-700 font-mono text-[11px]">
                      {setup1.jurisdiction === "mainland" ? "Dubai DED / LLC Status" : `${setup1.freezoneAuthority.toUpperCase()} Portal`}
                    </span>
                  </div>

                  <div className="flex justify-between border-b border-slate-200/60 pb-1.5">
                    <span className="text-slate-500">{isAr ? "حصة الفيزا والإقامة:" : "Visa Quota Allocation:"}</span>
                    <span className="font-semibold text-slate-700">
                      {setup1.visaCount} {isAr ? "تأشيرات معتمدة" : "Visa Slots"}
                    </span>
                  </div>

                  <div className="flex justify-between border-b border-slate-200/60 pb-1.5">
                    <span className="text-slate-500">{isAr ? "مساحة ومقر العمل:" : "Workspace Solution:"}</span>
                    <span className="font-semibold text-slate-700 capitalize">
                      {setup1.officeType === "none" ? (isAr ? "مقر افتراضي" : "Virtual Office") : setup1.officeType}
                    </span>
                  </div>

                  <div className="flex justify-between pt-1.5 bg-brand-gold/10 p-2 rounded-lg border border-brand-gold/20 items-baseline">
                    <strong className="text-slate-700">{isAr ? "إجمالي التكلفة الرأسمالية:" : "Total Cost (Upfront):"}</strong>
                    <strong className="text-sm font-mono text-brand-blue font-extrabold">
                      AED {setup1.totalCost.toLocaleString()}
                    </strong>
                  </div>
                </div>

                <div className="flex gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => loadSetup(setup1)}
                    className="flex-1 py-1.5 px-3 bg-brand-blue hover:bg-slate-800 text-white font-bold text-[10px] rounded-lg transition duration-150 uppercase tracking-wider flex items-center justify-center gap-1 cursor-pointer"
                  >
                    <Layers size={11} />
                    <span>{isAr ? "استعادة في المحاكاة" : "Load into Simulator"}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => clearSlot(1)}
                    className="py-1.5 px-2 bg-slate-200 hover:bg-rose-600 text-slate-700 hover:text-white rounded-lg transition duration-150 cursor-pointer"
                    title={isAr ? "مسح هذا الخيار" : "Clear Slot"}
                  >
                    <Trash2 size={12} />
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-3 flex flex-col items-center">
                <Bookmark className="text-slate-300 transform rotate-12" size={28} />
                <div className="space-y-1">
                  <strong className="text-xs font-bold text-slate-500 block">
                    {isAr ? "خيار المقارنة (أ) فارغ" : "Setup Slot A is Empty"}
                  </strong>
                  <p className="text-[10px] text-slate-400 max-w-xs leading-relaxed">
                    {isAr ? "اضبط معطيات المحاكاة أعلاه ثم اضغط على 'حفظ كخيار (أ)' لتثبيته للمقارنة." : "Adjust inputs above and click 'Save as Setup A' to register this configuration."}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => saveCurrentSetup(1)}
                  className="py-1.5 px-4 bg-slate-900 hover:bg-black text-[9px] font-mono font-bold text-brand-gold uppercase tracking-wider rounded-lg border border-brand-gold/25 transition duration-150 cursor-pointer"
                >
                  {isAr ? "حفظ التكوين الحالي كخيار (أ)" : "Capture Current Setup"}
                </button>
              </div>
            )}
          </div>

          {/* SLOT 2 (SETUP B) */}
          <div className={`p-5 rounded-xl border transition-all duration-300 relative ${setup2 ? "bg-slate-50 border-slate-200" : "bg-slate-50/40 border-slate-100 border-dashed flex flex-col justify-center items-center text-center py-10"}`}>
            {setup2 ? (
              <div className="space-y-4">
                <div className="flex justify-between items-center bg-slate-900 text-white px-3 py-1.5 rounded-lg">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-brand-gold" />
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider">
                      {isAr ? setup2.nameAr : setup2.nameEn}
                    </span>
                  </div>
                  <span className="text-[9px] text-slate-400 font-mono">{setup2.timestamp}</span>
                </div>

                <div className="space-y-2 text-xs">
                  {/* Property list */}
                  <div className="flex justify-between border-b border-slate-200/60 pb-1.5">
                    <span className="text-slate-500">{isAr ? "الولاية القضائية:" : "Jurisdiction:"}</span>
                    <span className="font-semibold text-brand-blue uppercase">
                      {setup2.jurisdiction === "mainland" ? (isAr ? "البر الرئيسي لدبي" : "Dubai Mainland (Onshore)") : (isAr ? "منطقة حرة" : "Dubai Free Zone")}
                    </span>
                  </div>

                  <div className="flex justify-between border-b border-slate-200/60 pb-1.5">
                    <span className="text-slate-500">{isAr ? "نوع النشاط التجاري:" : "License Activity Type:"}</span>
                    <span className="font-semibold text-slate-700 capitalize">
                      {setup2.licenseActivity}
                    </span>
                  </div>

                  <div className="flex justify-between border-b border-slate-200/60 pb-1.5">
                    <span className="text-slate-500">{isAr ? "سجل السلطة المفرز:" : "Registry Authority:"}</span>
                    <span className="font-semibold text-slate-700 font-mono text-[11px]">
                      {setup2.jurisdiction === "mainland" ? "Dubai DED / LLC Status" : `${setup2.freezoneAuthority.toUpperCase()} Portal`}
                    </span>
                  </div>

                  <div className="flex justify-between border-b border-slate-200/60 pb-1.5">
                    <span className="text-slate-500">{isAr ? "حصة الفيزا والإقامة:" : "Visa Quota Allocation:"}</span>
                    <span className="font-semibold text-slate-700">
                      {setup2.visaCount} {isAr ? "تأشيرات معتمدة" : "Visa Slots"}
                    </span>
                  </div>

                  <div className="flex justify-between border-b border-slate-200/60 pb-1.5">
                    <span className="text-slate-500">{isAr ? "مساحة ومقر العمل:" : "Workspace Solution:"}</span>
                    <span className="font-semibold text-slate-700 capitalize">
                      {setup2.officeType === "none" ? (isAr ? "مقر افتراضي" : "Virtual Office") : setup2.officeType}
                    </span>
                  </div>

                  <div className="flex justify-between pt-1.5 bg-brand-gold/10 p-2 rounded-lg border border-brand-gold/20 items-baseline">
                    <strong className="text-slate-700">{isAr ? "إجمالي التكلفة الرأسمالية:" : "Total Cost (Upfront):"}</strong>
                    <strong className="text-sm font-mono text-brand-blue font-extrabold">
                      AED {setup2.totalCost.toLocaleString()}
                    </strong>
                  </div>
                </div>

                <div className="flex gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => loadSetup(setup2)}
                    className="flex-1 py-1.5 px-3 bg-brand-blue hover:bg-slate-800 text-white font-bold text-[10px] rounded-lg transition duration-150 uppercase tracking-wider flex items-center justify-center gap-1 cursor-pointer"
                  >
                    <Layers size={11} />
                    <span>{isAr ? "استعادة في المحاكاة" : "Load into Simulator"}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => clearSlot(2)}
                    className="py-1.5 px-2 bg-slate-200 hover:bg-rose-600 text-slate-700 hover:text-white rounded-lg transition duration-150 cursor-pointer"
                    title={isAr ? "مسح هذا الخيار" : "Clear Slot"}
                  >
                    <Trash2 size={12} />
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-3 flex flex-col items-center">
                <Bookmark className="text-slate-300 transform rotate-12" size={28} />
                <div className="space-y-1">
                  <strong className="text-xs font-bold text-slate-500 block">
                    {isAr ? "خيار المقارنة (ب) فارغ" : "Setup Slot B is Empty"}
                  </strong>
                  <p className="text-[10px] text-slate-400 max-w-xs leading-relaxed">
                    {isAr ? "اضبط معطيات المحاكاة أعلاه ثم اضغط على 'حفظ كخيار (ب)' لتثبيته للمقارنة." : "Adjust inputs above and click 'Save as Setup B' to register this configuration."}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => saveCurrentSetup(2)}
                  className="py-1.5 px-4 bg-slate-900 hover:bg-black text-[9px] font-mono font-bold text-brand-gold uppercase tracking-wider rounded-lg border border-brand-gold/25 transition duration-150 cursor-pointer"
                >
                  {isAr ? "حفظ التكوين الحالي كخيار (ب)" : "Capture Current Setup"}
                </button>
              </div>
            )}
          </div>

        </div>

        {/* COMPARATIVE COST-BENEFIT ANALYSIS DASHBOARD BANNER */}
        {setup1 && setup2 && (
          <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-5 mt-4 space-y-4 animate-fadeIn">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-emerald-500/15 pb-3">
              <div className="flex items-center gap-2">
                <Sparkles size={18} className="text-emerald-600 animate-bounce" />
                <div>
                  <strong className="text-xs uppercase font-mono tracking-widest text-emerald-700 block">
                    {isAr ? "تحليل الكفاءة والمفاضلة الرأسمالية المباشرة" : "Sovereign Setup Cost-Benefit Analysis"}
                  </strong>
                  <h5 className="text-[11.5px] font-sans font-bold text-slate-800">
                    {setup1.totalCost === setup2.totalCost ? (
                      isAr ? "كلا الخيارين لهما نفس الكثافة الرأسمالية الإجمالية!" : "Both setup structures require identical capital intensity investment!"
                    ) : (
                      isAr ? (
                        `خيار المقارنة (${setup1.totalCost < setup2.totalCost ? "أ" : "ب"}) يحقق الكفاءة المالية الأعلى للشركة!`
                      ) : (
                        `Setup Slot ${setup1.totalCost < setup2.totalCost ? "A" : "B"} is the most cost-effective path!`
                      )
                    )}
                  </h5>
                </div>
              </div>
              
              {setup1.totalCost !== setup2.totalCost && (
                <div className="bg-emerald-600 text-white font-mono text-center px-4 py-1.5 rounded-lg shrink-0">
                  <span className="text-[8px] uppercase tracking-wider block opacity-85">{isAr ? "صافي الوفورات" : "NET SAVINGS"}</span>
                  <strong className="text-sm font-extrabold block">
                    AED {Math.abs(setup1.totalCost - setup2.totalCost).toLocaleString()}
                  </strong>
                </div>
              )}
            </div>

            {/* Structured differences breakdown list */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="bg-white/80 border border-slate-100 rounded-lg p-3 space-y-2">
                <span className="text-[10px] font-bold text-slate-700 block border-b border-slate-100 pb-1">
                  {isAr ? "تحليل المزايا والتدفق الضريبي المجدول" : "Tax & Operational Advantage Analysis"}
                </span>
                <p className="text-[10px] text-slate-500 leading-relaxed">
                  {setup1.totalCost < setup2.totalCost ? (
                    setup1.jurisdiction === "mainland" ? (
                      isAr 
                        ? "خيار (أ) بالبر الرئيسي يوفر إمكانية التعاقد الحر غير المحدود مع أي جهة حكومية بدولة الإمارات العربية المتحدة دون وسطاء، وتتم المزاوجة لملف goAML بسلاسة تامة."
                        : "Slot A (Mainland) provides unrestricted local business trading rights without local agent overheads. Safe for full-scale federal DED compliance check."
                    ) : (
                      isAr
                        ? "خيار (أ) بالمنطقة الحرة يلغي الرسوم البلدية تماماً ويمنح إمكانية تملك أجنبي بالكامل بنسبة 100٪ من غير الحاجة لوكيل مواطنة معفى من الرسوم الإدارية."
                        : "Slot A (Free Zone) offers 100% full foreign equity ownership with complete exemption from local onshore municipal rent taxes."
                    )
                  ) : (
                    setup2.jurisdiction === "mainland" ? (
                      isAr 
                        ? "خيار (ب) بالبر الرئيسي يوفر إمكانية التعاقد الحر غير المحدود مع أي جهة حكومية بدولة الإمارات العربية المتحدة دون وسطاء، وتتم المزاوجة لملف goAML بسلاسة تامة."
                        : "Slot B (Mainland) provides unrestricted local business trading rights without local agent overheads. Safe for full-scale federal DED compliance check."
                    ) : (
                      isAr
                        ? "خيار (ب) بالمنطقة الحرة يلغي الرسوم البلدية تماماً ويمنح إمكانية تملك أجنبي بالكامل بنسبة 100٪ من غير الحاجة لوكيل مواطنة معفى من الرسوم الإدارية."
                        : "Slot B (Free Zone) offers 100% full foreign equity ownership with complete exemption from local onshore municipal rent taxes."
                    )
                  )}
                </p>
              </div>

              <div className="bg-white/80 border border-slate-100 rounded-lg p-3 space-y-2">
                <span className="text-[10px] font-bold text-slate-700 block border-b border-slate-100 pb-1">
                  {isAr ? "متطلبات الالتزام الاتحادي لضريبة الدخل" : "Corporate Tax & AML Clearance Check"}
                </span>
                <p className="text-[10px] text-slate-500 leading-relaxed">
                  {isAr 
                    ? "يتماشى كلا الخيارين مع نظام ضريبة الشركات الفيدرالية بحد أقصى 9٪ للأرباح الخاضعة للتكليف فوق 375,000 درهم إماراتي. نوصي بتطهير ومطابقة الرخص مع نظام goAML الاتحادي."
                    : "Both setup selections are structured to meet the new Federal Corporate Tax of 9% (applicable only above AED 375,000 net profits threshold). Safe, compliant pathways for AML compliance checks."}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* DYNAMIC VISUAL MILESTONE ROADMAP TRACKER */}
      <div id="formation_milestone_tracker_panel" className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm space-y-6 text-left">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div className="space-y-1">
            <h4 className="text-sm font-bold text-brand-blue uppercase flex items-center gap-2">
              <Clock size={16} className="text-brand-gold" />
              {isAr ? "خارطة طريق التأسيس والامتثال الفيدرالي" : "Sovereign Setup Milestone & Compliance Roadmap"}
            </h4>
            <p className="text-xs text-slate-500 font-sans">
              {isAr ? "تتبع فوري ومؤتمت لخطوات الإطلاق الفني في دولة الإمارات العربية المتحدة" : "Real-time automated compliance progress tracker for your custom UAE registration."}
            </p>
          </div>
          
          <div className="flex items-center gap-3 bg-slate-50 border border-slate-150 px-3.5 py-2 rounded-xl shrink-0">
            <div className="text-right">
              <span className="text-[9px] font-mono font-bold text-slate-400 block uppercase">{isAr ? "جاهزية الترخيص الأكاديمية" : "Compliance Readiness"}</span>
              <strong className="text-xs font-mono font-extrabold text-brand-blue block">
                {Math.round(((companyName.trim() ? 25 : 10) + 25 + (officeType !== "none" ? 25 : 15) + (visaCount > 0 ? 25 : 10)))}% {isAr ? "مكتمل" : "Ready"}
              </strong>
            </div>
            <div className="w-16 bg-slate-200 h-2 rounded-full overflow-hidden">
              <div 
                className="bg-brand-gold h-full transition-all duration-700" 
                style={{ width: `${Math.round(((companyName.trim() ? 25 : 10) + 25 + (officeType !== "none" ? 25 : 15) + (visaCount > 0 ? 25 : 10)))}%` }}
              />
            </div>
          </div>
        </div>

        {/* Horizontal/Vertical responsive roadmap steps wrapper */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          
          {/* STEP 1: TRADE NAME MINING */}
          <motion.div
            onClick={() => handleCardClick(1)}
            animate={{
              scale: activeStep === 1 ? [1, 1.025, 1] : 1,
              borderColor: activeStep === 1 ? ["rgba(212, 175, 55, 0.35)", "rgba(212, 175, 55, 0.9)", "rgba(212, 175, 55, 0.35)"] : "rgba(226, 232, 240, 0.8)",
              boxShadow: activeStep === 1 ? "0 10px 15px -3px rgba(212, 175, 55, 0.2)" : "0 0px 0px rgba(0,0,0,0)"
            }}
            transition={activeStep === 1 ? {
              scale: { duration: 1.8, repeat: Infinity, ease: "easeInOut" },
              borderColor: { duration: 1.8, repeat: Infinity, ease: "easeInOut" }
            } : undefined}
            className="bg-slate-50 p-4 rounded-xl border border-slate-150/80 space-y-3 relative overflow-hidden transition-all duration-300 cursor-pointer text-left"
          >
            <div className="flex justify-between items-start">
              <span className="text-[10px] font-mono font-bold text-slate-400">01 / STAGE</span>
              {companyName.trim() ? (
                <span className="text-[8px] bg-emerald-500/15 text-emerald-600 font-mono font-semibold px-2 py-0.5 rounded-full uppercase">
                  {isAr ? "نشط ومتبوع" : "Unlocked"}
                </span>
              ) : (
                <span className="text-[8px] bg-amber-500/15 text-amber-600 font-mono font-semibold px-2 py-0.5 rounded-full uppercase animate-pulse">
                  {isAr ? "معلق بالاسم" : "Awaiting Name"}
                </span>
              )}
            </div>

            <div className="space-y-1">
              <strong className="text-xs font-bold text-brand-blue block">
                {isAr ? "حجز وتسجيل الاسم التجاري" : "Trade Name Cleared"}
              </strong>
              <p className="text-[10px] text-slate-400 leading-relaxed min-h-[40px]">
                {companyName.trim() 
                  ? (isAr ? `تم التحقق من تطابق الاسم: ${companyName}` : `Entity Name verified with DED: ${companyName}`) 
                  : (isAr ? "بانتظار إدخال اسم تجاري صالح لتفادي التداخل" : "Verify trade name with the Department of Economic Development.")}
              </p>
            </div>

            <div className="border-t border-slate-200/60 pt-2 flex items-center justify-between text-[9px] font-mono text-slate-500">
              <span>{isAr ? "تخليص الإجراءات" : "PRO SLA"}</span>
              <span className="font-bold">24 {isAr ? "ساعة" : "Hours"}</span>
            </div>
          </motion.div>

          {/* STEP 2: REGULATORY JURISDICTION & SECURITY EXCISE */}
          <motion.div
            onClick={() => handleCardClick(2)}
            animate={{
              scale: activeStep === 2 ? [1, 1.025, 1] : 1,
              borderColor: activeStep === 2 ? ["rgba(212, 175, 55, 0.35)", "rgba(212, 175, 55, 0.9)", "rgba(212, 175, 55, 0.35)"] : "rgba(226, 232, 240, 0.8)",
              boxShadow: activeStep === 2 ? "0 10px 15px -3px rgba(212, 175, 55, 0.2)" : "0 0px 0px rgba(0,0,0,0)"
            }}
            transition={activeStep === 2 ? {
              scale: { duration: 1.8, repeat: Infinity, ease: "easeInOut" },
              borderColor: { duration: 1.8, repeat: Infinity, ease: "easeInOut" }
            } : undefined}
            className="bg-slate-50 p-4 rounded-xl border border-slate-150/80 space-y-3 relative overflow-hidden transition-all duration-300 cursor-pointer text-left"
          >
            <div className="flex justify-between items-start">
              <span className="text-[10px] font-mono font-bold text-slate-400">02 / STAGE</span>
              <span className="text-[8px] bg-emerald-500/15 text-emerald-600 font-mono font-semibold px-2 py-0.5 rounded-full uppercase">
                {isAr ? "مضمون ومصدق" : "Unlocked"}
              </span>
            </div>

            <div className="space-y-1">
              <strong className="text-xs font-bold text-brand-blue block">
                {isAr ? `تطوير نطاق ${jurisdiction === "mainland" ? "البلدية" : "المنطقة الحرة"}` : `Jurisdiction Portal Approval`}
              </strong>
              <p className="text-[10px] text-slate-400 leading-relaxed min-h-[40px]">
                {jurisdiction === "mainland" 
                  ? (isAr ? "تأسيس مباشر بالبر الرئيسي مرخص من DED للعمل كليا " : "Direct onshore economic licensing bypasses regional geographical limits.")
                  : (isAr ? `توزيع على نظام الموانئ في ${freezoneAuthority.toUpperCase()} لملكية 100٪` : `Assigned directly inside ${freezoneAuthority.toUpperCase()} with 100% full foreign ownership.`)}
              </p>
            </div>

            <div className="border-t border-slate-200/60 pt-2 flex items-center justify-between text-[9px] font-mono text-slate-500">
              <span>{isAr ? "فترة التدقيق" : "Sec Audit"}</span>
              <span className="font-bold">1 {isAr ? "يوم" : "Day"}</span>
            </div>
          </motion.div>

          {/* STEP 3: WORKSPACE COMPLIANCE CHECK */}
          <motion.div
            onClick={() => handleCardClick(3)}
            animate={{
              scale: activeStep === 3 ? [1, 1.025, 1] : 1,
              borderColor: activeStep === 3 ? ["rgba(212, 175, 55, 0.35)", "rgba(212, 175, 55, 0.9)", "rgba(212, 175, 55, 0.35)"] : "rgba(226, 232, 240, 0.8)",
              boxShadow: activeStep === 3 ? "0 10px 15px -3px rgba(212, 175, 55, 0.2)" : "0 0px 0px rgba(0,0,0,0)"
            }}
            transition={activeStep === 3 ? {
              scale: { duration: 1.8, repeat: Infinity, ease: "easeInOut" },
              borderColor: { duration: 1.8, repeat: Infinity, ease: "easeInOut" }
            } : undefined}
            className="bg-slate-50 p-4 rounded-xl border border-slate-150/80 space-y-3 relative overflow-hidden transition-all duration-300 cursor-pointer text-left"
          >
            <div className="flex justify-between items-start">
              <span className="text-[10px] font-mono font-bold text-slate-400">03 / STAGE</span>
              {officeType !== "none" ? (
                <span className="text-[8px] bg-emerald-500/15 text-emerald-600 font-mono font-semibold px-2 py-0.5 rounded-full uppercase">
                  {isAr ? "مسجل وعيني" : "Physical Link Built"}
                </span>
              ) : (
                <span className="text-[8px] bg-blue-500/15 text-blue-600 font-mono font-semibold px-2 py-0.5 rounded-full uppercase">
                  {isAr ? "مسجل افتراضياً" : "Virtual Lock"}
                </span>
              )}
            </div>

            <div className="space-y-1">
              <strong className="text-xs font-bold text-brand-blue block">
                {isAr ? "تنسيق عقد إيجار العقار" : "Ejari & Spatial Compliance"}
              </strong>
              <p className="text-[10px] text-slate-400 leading-relaxed min-h-[40px]">
                {officeType === "none" && (isAr ? "تعاقد افتراضي معتمد لتمرير رخص التصدير الفوري" : "Virtual desk clearance - zero footprint compliance activated.")}
                {officeType === "flexi" && (isAr ? "مكتب عمل مرن معتمد لمفتشي وزارة الموارد البشرية" : "Shared smart desk approved for Ministry of Human Resources (MoHRE) audits.")}
                {officeType === "executive" && (isAr ? "مكتب تنفيذي مخصص يوفر حصص توظيف غير محدودة" : "Full executive premises checked. Offers maximum scalability limits.")}
              </p>
            </div>

            <div className="border-t border-slate-200/60 pt-2 flex items-center justify-between text-[9px] font-mono text-slate-500">
              <span>{isAr ? "مساحة مسلحة" : "Verified Floor"}</span>
              <span className="font-bold">{officeType === "none" ? "00" : officeType === "flexi" ? "40" : "150"} sq ft</span>
            </div>
          </motion.div>

          {/* STEP 4: RESIDENCY & GDRFA IMMIGRATION CLEARANCE */}
          <motion.div
            onClick={() => handleCardClick(4)}
            animate={{
              scale: activeStep === 4 ? [1, 1.025, 1] : 1,
              borderColor: activeStep === 4 ? ["rgba(212, 175, 55, 0.35)", "rgba(212, 175, 55, 0.9)", "rgba(212, 175, 55, 0.35)"] : "rgba(226, 232, 240, 0.8)",
              boxShadow: activeStep === 4 ? "0 10px 15px -3px rgba(212, 175, 55, 0.2)" : "0 0px 0px rgba(0,0,0,0)"
            }}
            transition={activeStep === 4 ? {
              scale: { duration: 1.8, repeat: Infinity, ease: "easeInOut" },
              borderColor: { duration: 1.8, repeat: Infinity, ease: "easeInOut" }
            } : undefined}
            className="bg-slate-50 p-4 rounded-xl border border-slate-150/80 space-y-3 relative overflow-hidden transition-all duration-300 cursor-pointer text-left"
          >
            <div className="flex justify-between items-start">
              <span className="text-[10px] font-mono font-bold text-slate-400">04 / STAGE</span>
              {visaCount > 0 ? (
                <span className="text-[8px] bg-emerald-500/15 text-emerald-600 font-mono font-semibold px-2 py-0.5 rounded-full uppercase">
                  {visaCount} {isAr ? "أقسام مفعلة" : "Visas Registered"}
                </span>
              ) : (
                <span className="text-[8px] bg-slate-500/15 text-slate-600 font-mono font-semibold px-2 py-0.5 rounded-full uppercase">
                  {isAr ? "لا يوجد فيزا" : "No Visas Reserved"}
                </span>
              )}
            </div>

            <div className="space-y-1">
              <strong className="text-xs font-bold text-brand-blue block">
                {isAr ? "موافقات الإقامة والعمل" : "Immigration Clearance"}
              </strong>
              <p className="text-[10px] text-slate-400 leading-relaxed min-h-[40px]">
                {visaCount > 0 
                  ? (isAr ? `تأشيرات مخصصة لشركائك مع فحص طبي فوري عبر الهيئة الاتحاديّة` : `Approved ${visaCount} residency quotas through immigration networks. PRO assist covers biometric registry.`)
                  : (isAr ? "لا توجد متطلبات لمقيمي الإمارات. سهولة تفعيل الكفالة مستقبلاً" : "Establishing with zero onshore visas. Suitable for external foreign board members.")}
              </p>
            </div>

            <div className="border-t border-slate-200/60 pt-2 flex items-center justify-between text-[9px] font-mono text-slate-500">
              <span>{isAr ? "حصص العمل" : "Liaison SLA"}</span>
              <span className="font-bold">{visaCount > 0 ? "4" : "0"} {isAr ? "أيام" : "Days"}</span>
            </div>
          </motion.div>

          {/* STEP 5: FINAL REGISTRY DISPATCH */}
          <motion.div
            onClick={() => handleCardClick(5)}
            animate={{
              scale: activeStep === 5 ? [1, 1.025, 1] : 1,
              borderColor: activeStep === 5 ? ["rgba(212, 175, 55, 0.4)", "rgba(212, 175, 55, 0.95)", "rgba(212, 175, 55, 0.4)"] : "rgba(30, 41, 59, 1)",
              boxShadow: activeStep === 5 ? "0 10px 15px -3px rgba(212, 175, 55, 0.25)" : "0 0px 0px rgba(0,0,0,0)"
            }}
            transition={activeStep === 5 ? {
              scale: { duration: 1.8, repeat: Infinity, ease: "easeInOut" },
              borderColor: { duration: 1.8, repeat: Infinity, ease: "easeInOut" }
            } : undefined}
            className="bg-gradient-to-tr from-slate-950 to-slate-900 text-white p-4 rounded-xl border border-slate-800 space-y-3 relative overflow-hidden transition-all duration-300 cursor-pointer text-left"
          >
            <div className="flex justify-between items-start">
              <span className="text-[10px] font-mono font-bold text-slate-500">05 / SUMMARY</span>
              <span className="text-[8px] bg-brand-gold/20 text-brand-gold font-mono font-bold px-2 py-0.5 rounded-full uppercase animate-pulse">
                {isAr ? "جاهز للبث" : "Ready to Dispatch"}
              </span>
            </div>

            <div className="space-y-1 text-left">
              <strong className="text-xs font-bold text-brand-gold block">
                {isAr ? "الحصول على رخصة مطابقة" : "License Dispatch"}
              </strong>
              <p className="text-[10px] text-slate-400 leading-relaxed min-h-[40px]">
                {isAr 
                  ? "إصدار رسمي وإرسال المستندات في حزمة إلكترونية آمنة صالحة لكافة البنوك والتعاقدات." 
                  : "Registry will issue certified digital certificate for immediate bank login and onboarding."}
              </p>
            </div>

            <div className="border-t border-slate-800 pt-2 flex items-center justify-between text-[9px] font-mono text-brand-gold">
              <span>{isAr ? "جاهز دبي" : "Dispatch Pipeline"}</span>
              <span className="font-extrabold">{isAr ? "سريع" : "Immediate"}</span>
            </div>
          </motion.div>

        </div>
      </div>

      {/* DED VS GOVERNMENT PORTAL FEES DETAILED BREAKDOWN MODAL */}
      <AnimatePresence>
        {showBreakdownModal && (
          <>
            {/* Backdrop with a smooth professional blur & fade-in */}
            <motion.div
              initial={{ opacity: 0, backdropFilter: "blur(0px)" }}
              animate={{ opacity: 1, backdropFilter: "blur(4px)" }}
              exit={{ opacity: 0, backdropFilter: "blur(0px)" }}
              transition={{ duration: 0.3, ease: [0.25, 1, 0.5, 1] }}
              onClick={() => setShowBreakdownModal(false)}
              className="fixed inset-0 bg-slate-950/60 z-50 cursor-pointer pointer-events-auto"
              aria-hidden="true"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ duration: 0.35, ease: [0.25, 1, 0.5, 1] }}
              className="fixed inset-x-4 bottom-4 md:bottom-auto md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:max-w-xl bg-slate-900 border border-slate-800 rounded-2xl shadow-xl shadow-slate-950/50 z-50 overflow-hidden text-left text-white"
            >
              {/* Top Bar Banner with Gold Shield */}
              <div className="bg-gradient-to-r from-brand-blue to-slate-950 p-4 border-b border-slate-800 flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <Shield size={16} className="text-brand-gold" />
                  <div>
                    <h3 className="text-xs font-mono font-bold tracking-wider text-brand-gold uppercase">
                      {isAr ? "تحليل الرسوم السيادية والتأسيس" : "Sovereign Fee & DED Analysis"}
                    </h3>
                    <p className="text-[10px] text-slate-400 font-sans">
                      {isAr ? "مطابقة تسعير وزارة الموارد البشرية والدوائر الاقتصادية لعام 2026" : "Audit breakdown calibrated with Dubai DED & Ministry structures."}
                    </p>
                  </div>
                </div>
                <button
                  id="close_fee_breakdown_top_btn"
                  onClick={() => setShowBreakdownModal(false)}
                  className="text-slate-400 hover:text-white font-mono text-xs p-1"
                >
                  [✕]
                </button>
              </div>

              {/* Cost ledger body */}
              <div className="p-5 space-y-5 font-mono text-xs max-h-[70vh] overflow-y-auto custom-scrollbar">
                
                {/* Intro summary block */}
                <div className="bg-slate-950/50 border border-slate-800/80 rounded-xl p-3.5 space-y-1">
                  <span className="text-[9px] uppercase font-bold text-slate-400 tracking-wider block">
                    {isAr ? "إجمالي التكلفة التقديرية للتكامل" : "Total Simulator Allocation"}
                  </span>
                  <div className="flex items-baseline gap-2">
                    <strong className="text-2xl text-brand-gold font-bold">
                      AED {totalCost.toLocaleString()}
                    </strong>
                    <span className="text-[9px] text-slate-400">
                      {isAr ? "(شامل كافة الإقرارات وأتعاب الوكيل)" : "(Govt Fees + PRO processing)"}
                    </span>
                  </div>
                </div>

                {/* 1. Base License Breakdown */}
                <div className="space-y-2">
                  <div className="flex justify-between items-baseline border-b border-slate-800 pb-1.5">
                    <span className="font-bold text-slate-300">
                      1. {isAr ? "رخصة التأسيس الأساسية (بوابة التنمية)" : "Base Incorporation License"}
                    </span>
                    <span className="text-brand-gold font-bold">AED {calculatedBase.toLocaleString()}</span>
                  </div>

                  <div className="pl-3 space-y-2 text-[11px] text-slate-400">
                    <div className="flex justify-between items-center">
                      <span className="flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-brand-gold/70" />
                        {isAr ? "أتعاب حجز ورخص الدائرة الاقتصادية (DED):" : "DED Registry / Authority Fee (65%):"}
                      </span>
                      <span className="text-white">AED {Math.round(calculatedBase * 0.65).toLocaleString()}</span>
                    </div>
                    <p className="text-[9px] pl-3 text-slate-500 italic">
                      {isAr ? "* يوجه مباشرة في معاملات حجز الاسم التجاري والموافقة المبدئية وسجل الشركاء." : "* Directed entirely to trade name reservation, principal registration and initial approval step."}
                    </p>

                    <div className="flex justify-between items-center">
                      <span className="flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-slate-500" />
                        {isAr ? "بوابات التسهيل الإلكترونية والوزارة الإدارية:" : "Govt Administrative & Ministry Portals (35%):"}
                      </span>
                      <span className="text-white">AED {(calculatedBase - Math.round(calculatedBase * 0.65)).toLocaleString()}</span>
                    </div>
                    <p className="text-[9px] pl-3 text-slate-500 italic">
                      {isAr ? "* شامل رسوم فحص مستندات التنمية، بوابة الدرهم الإلكتروني، وأتعاب معالجة الطلبات الفيدرالية." : "* Includes administrative processing, Ministry of Economy registration, and digital smart gateway fees."}
                    </p>
                  </div>
                </div>

                {/* 2. Workspace Lease Breakdown (if applicable) */}
                <div className="space-y-2">
                  <div className="flex justify-between items-baseline border-b border-slate-800 pb-1.5">
                    <span className="font-bold text-slate-300">
                      2. {isAr ? "رسوم حيز وإيجار مقر العمل" : "Workspace Lease Allocation"}
                    </span>
                    <span className="text-brand-gold font-bold">AED {calculatedOffice.toLocaleString()}</span>
                  </div>

                  {calculatedOffice > 0 ? (
                    <div className="pl-3 space-y-2 text-[11px] text-slate-400">
                      <div className="flex justify-between items-center">
                        <span className="flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-brand-gold/70" />
                          {isAr ? "رسوم تصديق عقد إيجاري والبلدية (40%):" : "Sovereign Ejari Cert & Municipality (40%):"}
                        </span>
                        <span className="text-white">AED {Math.round(calculatedOffice * 0.40).toLocaleString()}</span>
                      </div>
                      <p className="text-[9px] pl-3 text-slate-500 italic">
                        {isAr ? "* رسوم توثيق الإيجار البلدي وضريبة السكن والملف العقاري الموحد." : "* Municipal housing fee, landlord validation, Ejari database entry and planning approval."}
                      </p>

                      <div className="flex justify-between items-center">
                        <span className="flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-slate-500" />
                          {isAr ? "صافي استخدام وإيجار ومقر المكتب الفعلي (60%):" : "Workspace base rent value (60%):"}
                        </span>
                        <span className="text-white">AED {(calculatedOffice - Math.round(calculatedOffice * 0.40)).toLocaleString()}</span>
                      </div>
                    </div>
                  ) : (
                    <p className="text-[10px] pl-3 text-emerald-400">
                      {isAr ? "تم اختيار حزمة العمل الافتراضي - رسوم الإيجار والبلدية = صفر" : "Virtual Office setup selected - zero footprint municipal tariff applied."}
                    </p>
                  )}
                </div>

                {/* 3. Immigration / Visa Allocation (if visaCount > 0) */}
                <div className="space-y-2">
                  <div className="flex justify-between items-baseline border-b border-slate-800 pb-1.5">
                    <span className="font-bold text-slate-300">
                      3. {isAr ? "رسوم تأشيرة الإقامة وجوازات دبي" : "Immigration & Visa Quotas"}
                    </span>
                    <span className="text-brand-gold font-bold font-mono">AED {calculatedVisas.toLocaleString()}</span>
                  </div>

                  {calculatedVisas > 0 ? (
                    <div className="pl-3 space-y-2 text-[11px] text-slate-400">
                      <div className="flex justify-between items-center">
                        <span className="flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-brand-gold/70" />
                          {isAr ? "بوابة الهجرة الفيدرالية وقناة ICP للبحث التلقائي (55%):" : "Immigration (ICP) Portals & Quota Locking (55%):"}
                        </span>
                        <span className="text-white">AED {Math.round(calculatedVisas * 0.55).toLocaleString()}</span>
                      </div>
                      <p className="text-[9px] pl-3 text-slate-500 italic">
                        {isAr ? "* يشمل فتح الملف بوازرة الداخلية، وفتح كرت المنشأة الإلكتروني للإيجار." : "* Cover entry permit fees, GDRFA core licensing registry file and quota application processing."}
                      </p>

                      <div className="flex justify-between items-center">
                        <span className="flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-slate-500" />
                          {isAr ? "الفحص الطبي العام واستخراج بطاقة الهوية الإماراتية (45%):" : "Medical fitness & Emirates ID Resourcing (45%):"}
                        </span>
                        <span className="text-white">AED {(calculatedVisas - Math.round(calculatedVisas * 0.55)).toLocaleString()}</span>
                      </div>
                      <p className="text-[9px] pl-3 text-slate-500 italic">
                        {isAr ? "* شامل خدمات مراكز الطب الوقائي الذكية وهيئة الطرق والهوية لإصدار البطاقة البيومترية." : "* Comprehensive of biometric fingerprint capture, smart medical test screening, and physical Emirates ID dispatch."}
                      </p>
                    </div>
                  ) : (
                    <p className="text-[10px] pl-3 text-slate-500">
                      {isAr ? "لا توجد تأشيرات مخصصة لحساب التأسيس الحالي." : "No visa quotas reserved. Safe to scale up anytime in the future."}
                    </p>
                  )}
                </div>

                {/* 4. Corporate Sponsor (if applicable) */}
                {calculatedSponsorFee > 0 && (
                  <div className="space-y-1 text-slate-400">
                    <div className="flex justify-between items-baseline border-b border-slate-800 pb-1.5">
                      <span className="font-bold text-slate-300">
                        4. {isAr ? "خدمات الوكيل القانوني الفيدرالي" : "Corporate Nominee PRO Agent"}
                      </span>
                      <span className="text-white">AED {calculatedSponsorFee.toLocaleString()}</span>
                    </div>
                    <p className="text-[9px] text-slate-500">
                      {isAr 
                        ? "* أتعاب سنوية تدفع بموجب المادة الفيدرالية للشركات لضمان الاستقرار والتوافق الكامل."
                        : "* Annual secure corporate nominee PRO agency fee guaranteeing 100% investor control side-agreements."}
                    </p>
                  </div>
                )}

                {/* Visual Ratio breakdown */}
                <div className="pt-3 border-t border-slate-800 space-y-2">
                  <div className="flex justify-between text-[10px] text-slate-400 font-bold">
                    <span>{isAr ? "سلطة الترخيص (DED): 65%" : "DED / Authority share (65%)"}</span>
                    <span>{isAr ? "القنوات والوزارات الاتحادية: 35%" : "Federal Gov Portals share (35%)"}</span>
                  </div>
                  <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden flex">
                    <div className="bg-brand-gold h-full" style={{ width: "65%" }} />
                    <div className="bg-slate-500 h-full animate-pulse" style={{ width: "35%" }} />
                  </div>
                </div>

              </div>

              {/* Bottom bar with action */}
              <div className="p-4 bg-slate-950/80 border-t border-slate-800 flex justify-end gap-2.5">
                <button
                  id="simulator_modal_btn_close"
                  onClick={() => setShowBreakdownModal(false)}
                  className="py-2.5 px-6 border border-slate-700 hover:border-slate-500 text-[10px] font-bold text-slate-300 hover:text-white uppercase transition-all rounded-lg cursor-pointer"
                >
                  {isAr ? "فهمت وإغلاق التفصيل" : "Close breakdown"}
                </button>
                <button
                  id="simulator_modal_btn_apply"
                  onClick={() => {
                    setShowBreakdownModal(false);
                    onBookNow();
                  }}
                  className="py-2.5 px-5 bg-brand-gold hover:bg-brand-amber text-slate-950 text-[10px] font-extrabold uppercase transition-all rounded-lg cursor-pointer shadow-md shadow-brand-gold/10"
                >
                  {isAr ? "التقديم وتأكيد المعالجة" : "Accept & Proceed"}
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

    </div>
  );
}
