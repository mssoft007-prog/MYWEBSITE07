import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Building, 
  Building2, 
  Percent, 
  Coins, 
  Receipt, 
  Users2, 
  FileCheck, 
  Search, 
  Sliders, 
  Sparkles, 
  ArrowRightLeft, 
  ChevronRight, 
  ShieldCheck, 
  Calculator, 
  Info, 
  CheckCircle2, 
  AlertTriangle,
  FileText,
  UserPlus,
  ArrowUpRight
} from "lucide-react";

interface InteractiveToolsSuiteProps {
  isAr: boolean;
  onBookNow: (toolName: string) => void;
}

export function InteractiveToolsSuite({ isAr, onBookNow }: InteractiveToolsSuiteProps) {
  const [activeTool, setActiveTool] = useState<
    "setup" | "tax" | "vat" | "visa" | "compare_fz" | "compare_ml_fz" | "activity" | "recommend" | "banking" | "readiness"
  >("setup");

  // Lead capture feedback state for tools with forms
  const [leadSubmitted, setLeadSubmitted] = useState<string | null>(null);
  const [leadForm, setLeadForm] = useState({ name: "", email: "", phone: "", notes: "" });

  const handleLeadSubmit = (e: React.FormEvent, toolTitle: string) => {
    e.preventDefault();
    if (!leadForm.name || !leadForm.email || !leadForm.phone) return;
    setLeadSubmitted(toolTitle);
    setLeadForm({ name: "", email: "", phone: "", notes: "" });
    setTimeout(() => setLeadSubmitted(null), 5000);
  };

  // 1. BUSINESS SETUP CALCULATOR STATE
  const [setupType, setSetupType] = useState<"mainland" | "freezone">("freezone");
  const [setupBaseActivity, setSetupBaseActivity] = useState<"commercial" | "professional" | "ecommerce" | "holding">("commercial");
  const [setupVisas, setSetupVisas] = useState<number>(1);
  const [setupOffice, setSetupOffice] = useState<"none" | "flexi" | "executive">("flexi");

  const getSetupCostDetails = () => {
    const isFreezone = setupType === "freezone";
    const baseFee = isFreezone 
      ? (setupBaseActivity === "holding" ? 18500 : setupBaseActivity === "ecommerce" ? 14900 : 12500)
      : (setupBaseActivity === "holding" ? 25000 : setupBaseActivity === "ecommerce" ? 19800 : 18000);
    
    const officeFee = setupOffice === "none" ? 0 : setupOffice === "flexi" ? 3500 : 19000;
    const visaFee = setupVisas * 4800;
    const licenseCardAndVatRegistration = 2200;
    
    return {
      baseFee,
      officeFee,
      visaFee,
      licenseCardAndVatRegistration,
      total: baseFee + officeFee + visaFee + licenseCardAndVatRegistration
    };
  };

  // 2. CORPORATE TAX CALCULATOR STATE
  const [ctOnshoreProfit, setCtOnshoreProfit] = useState<number>(500000);
  const [ctFreezoneProfit, setCtFreezoneProfit] = useState<number>(200000);
  const [ctQualifyingFz, setCtQualifyingFz] = useState<boolean>(false);
  const [ctExpenses, setCtExpenses] = useState<number>(80000);

  const calculateCorporateTax = () => {
    const totalRevenue = ctOnshoreProfit + ctFreezoneProfit;
    const netProfit = Math.max(0, totalRevenue - ctExpenses);
    
    let taxableProfit = 0;
    if (ctQualifyingFz) {
      taxableProfit = Math.max(0, ctOnshoreProfit);
    } else {
      taxableProfit = netProfit;
    }

    const threshold = 375000;
    const subjectToTax = Math.max(0, taxableProfit - threshold);
    const taxLiability = subjectToTax * 0.09;
    const effectiveRate = netProfit > 0 ? (taxLiability / netProfit) * 100 : 0;

    return {
      netProfit,
      taxableProfit,
      subjectToTax,
      taxLiability,
      effectiveRate
    };
  };

  // 3. VAT CALCULATOR STATE
  const [vatAmount, setVatAmount] = useState<number>(150000);
  const [vatClass, setVatClass] = useState<"standard" | "zero" | "exempt">("standard");
  const [vatDirection, setVatDirection] = useState<"exclusive" | "inclusive">("exclusive");

  const calculateVat = () => {
    const rate = vatClass === "standard" ? 0.05 : 0;
    let baseline = vatAmount;
    let vatPart = 0;
    let totalPlusVat = vatAmount;

    if (vatDirection === "exclusive") {
      vatPart = vatAmount * rate;
      totalPlusVat = vatAmount + vatPart;
    } else {
      baseline = vatAmount / (1 + rate);
      vatPart = vatAmount - baseline;
    }

    return {
      baseline,
      vatPart,
      totalPlusVat,
      registrationIndicator: vatAmount >= 375000 ? "Mandatory" : vatAmount >= 187500 ? "Voluntary" : "None"
    };
  };

  // 4. VISA COST CALCULATOR STATE
  const [visaType, setVisaType] = useState<"investor" | "employment_skilled" | "employment_unskilled">("investor");
  const [visaMedical, setVisaMedical] = useState<"standard" | "vip">("vip");
  const [visaInsurance, setVisaInsurance] = useState<"ebp" | "comprehensive">("ebp");
  const [visaQuantity, setVisaQuantity] = useState<number>(1);

  const calculateVisaCosts = () => {
    const entryPermit = visaType === "investor" ? 1150 : 850;
    const statusChange = 750;
    const medical = visaMedical === "vip" ? 950 : 380;
    const emiratesID = 385;
    const typingFees = 220;
    const insurance = visaInsurance === "comprehensive" ? 3500 : 750;
    const proFee = 1600;

    const CostPerVisa = entryPermit + statusChange + medical + emiratesID + typingFees + insurance + proFee;
    return {
      perVisa: CostPerVisa,
      total: CostPerVisa * visaQuantity,
      breakdown: {
        entryPermit,
        statusChange,
        medical,
        emiratesID,
        insurance,
        proFee
      }
    };
  };

  // 5. FREE ZONE COMPARISON DATA
  const freeZonesList = [
    {
      id: "ifza",
      name: "IFZA (Silicon Oasis, Dubai)",
      activity: "Consultancy, Service, Trading",
      licenseFee: "AED 12,900",
      visaCapital: "AED 0 (No capital lock-in)",
      setupSpeed: "2 - 3 Days",
      flexiSpace: "Included",
      rating: "Best Value for Startups"
    },
    {
      id: "dmcc",
      name: "DMCC (JLT, Dubai)",
      activity: "Commodity, Crypto, Trading",
      licenseFee: "AED 22,500",
      visaCapital: "AED 50,000",
      setupSpeed: "10 - 15 Days",
      flexiSpace: "Mandatory office space desk",
      rating: "Premium Authority Credibility"
    },
    {
      id: "meydan",
      name: "Meydan Free Zone",
      activity: "E-Commerce, Coaching, Services",
      licenseFee: "AED 14,000",
      visaCapital: "AED 0",
      setupSpeed: "2 - 4 Days",
      flexiSpace: "Premium shared lounge",
      rating: "Ideal for Digital Creators"
    },
    {
      id: "adgm",
      name: "ADGM (Abu Dhabi)",
      activity: "Fintech, Asset Holdings, VCs",
      licenseFee: "AED 38,000",
      visaCapital: "AED 150,000+",
      setupSpeed: "15 - 20 Days",
      flexiSpace: "Assigned Physical space",
      rating: "Premier Common Law Framework"
    }
  ];

  // 6. MAINLAND VS FREE ZONE MATRIX
  const comparisonMatrix = [
    {
      metricEn: "Ownership Limits",
      metricAr: "نسبة تملك الأجانب",
      mainland: "100% foreign ownership allowed under most typical commercial setups with local agent structures.",
      freezone: "100% foreign ownership structurally guaranteed. No local partner required under any scenario."
    },
    {
      metricEn: "Trading Geography",
      metricAr: "حدود التجارة الجغرافية",
      mainland: "Unlimited trading inside UAE Local Market, Government bodies, & global exports.",
      freezone: "Trade primarily inside own freezone and globally. Third party mainland trade requires distributor."
    },
    {
      metricEn: "Office Spaces",
      metricAr: "مساحات العمل والمكاتب",
      mainland: "Requires minimum 140 sq ft office space registered with Ejari tenancy certificate.",
      freezone: "Highly flexible models from virtual desks to shell-and-core office spaces."
    },
    {
      metricEn: "Corporate Tax Regime",
      metricAr: "المعاملة الضريبية",
      mainland: "Taxed at standard 9% above AED 375,000.",
      freezone: "Qualified FZ Person can apply for 0% tax rate on qualifying income streams."
    }
  ];

  // 7. BUSINESS ACTIVITY FINDER STATE
  const [activityQuery, setActivityQuery] = useState("");
  const businessActivities = [
    { nameEn: "E-Commerce Trading", nameAr: "التجارة الإلكترونية", sector: "Trading", regulator: "DED / Freezone", fee: "Medium" },
    { nameEn: "AI Software Development & Consultancy", nameAr: "تطوير برمجيات الذكاء الاصطناعي", sector: "Technology", regulator: "DED / Freezone", fee: "Low" },
    { nameEn: "Real Estate Brokerage & Advisory", nameAr: "الوساطة والاستشارات العقارية", sector: "Property", regulator: "RERA / Dubai DET", fee: "High (Approval required)" },
    { nameEn: "Investment Management holding", nameAr: "إدارة الاستثمارات والشركة القابضة", sector: "Finance", regulator: "DFSA / ADGM FSRA", fee: "High (Capital proof)" },
    { nameEn: "Tax & Financial Bookkeeping", nameAr: "الاستشارات الضريبية والمالية", sector: "Professional", regulator: "DED / FTA Bound", fee: "Low" },
    { nameEn: "Logistics and Freight Forwarding", nameAr: "الشحن اللوجستي والتخليص", sector: "Logistics", regulator: "Customs / DED", fee: "High" }
  ];

  const filteredActivities = businessActivities.filter(item => 
    item.nameEn.toLowerCase().includes(activityQuery.toLowerCase()) ||
    item.nameAr.includes(activityQuery)
  );

  // 8. LICENSE RECOMMENDATION WIZARD
  const [recAnswers, setRecAnswers] = useState({
    sector: "tech",
    market: "hybrid",
    visas: "1"
  });

  const getWizardRecommendation = () => {
    const { sector, market } = recAnswers;
    if (sector === "trading" && market === "local") {
      return {
        titleEn: "Dubai Mainland DET LLC Registration",
        titleAr: "رخصة دبي البري الرئيسي ذات المسؤولية المحدودة",
        confidence: "98% Fit Rating",
        reasons: isAr 
          ? ["حل مثالي للتجارة والملاك المحليين بدون موانع جغرافية", "تفويض جمركي ممتاز وتيسير التوزيع المحلي والبلدية"]
          : ["Allows unlimited local UAE consumer distribution directly.", "Enables direct street showrooms, retail outlets, and commercial storage."]
      };
    } else if (sector === "holding") {
      return {
        titleEn: "ADGM or DIFC Trust/Holding Corporate Entity",
        titleAr: "شركة قابضة وهيكل حماية أصول (سوق أبوظبي / مركز دبي المالي)",
        confidence: "94% Fit Rating",
        reasons: isAr
          ? ["حماية الأصول وهيكلة قانونية تخضع للقانون العام الإنجليزي", "تأشيرات فئة ذهبية ونطام تملك ومساهمة خاص"]
          : ["Structured asset protection under direct English Common Law frameworks.", "Ideal separation from standard operational local business risk."]
      };
    } else {
      return {
        titleEn: "Meydan / IFZA Elite Digital Free Zone Package",
        titleAr: "باقة المنطقة الحرة المميزة (ميدان أو إيفزا)",
        confidence: "96% Fit Rating",
        reasons: isAr
          ? ["تأسيس رقمي سريع خلال ٤٨ ساعة بدون لجان تدقيق عيني", "أهلية الإعفاء الكامل بنسبة ٪٠ لضريبة الشركات عند المحافظة على الجوهر القانوني"]
          : ["Unbeatable setup speed (remote approval in 48-72 hours).", "0% Corporate tax advantage on qualifying international & FZ income streams."]
      };
    }
  };

  // 9. BANK ACCOUNT ELIGIBILITY CHECKER STATE
  const [bankActivity, setBankActivity] = useState<"agency" | "crypto" | "trading">("agency");
  const [bankNationality, setBankNationality] = useState<"low" | "high">("low");
  const [bankTurnover, setBankTurnover] = useState<"yes" | "no">("yes");

  const checkBankEligibility = () => {
    let score = 95;
    if (bankActivity === "crypto") score -= 45;
    if (bankActivity === "trading") score -= 15;
    if (bankNationality === "high") score -= 35;
    if (bankTurnover === "no") score -= 15;

    let level = "Low Risk / Pre-Approved";
    let color = "text-emerald-600 bg-emerald-50 border-emerald-100";
    if (score < 50) {
      level = "High Audit Risk (Specialized Desk Required)";
      color = "text-rose-600 bg-rose-50 border-rose-100";
    } else if (score < 80) {
      level = "Standard Risk Assessment Process";
      color = "text-amber-600 bg-amber-50 border-amber-100";
    }

    return { score, level, color };
  };

  // 10. TAX READINESS ASSESSMENT STATE
  const [assessmentAnswers, setAssessmentAnswers] = useState<Record<number, boolean>>({
    0: false, 1: false, 2: false, 3: false, 4: false, 5: false
  });

  const readinessQuestions = [
    { id: 0, textEn: "Do you have formal bookkeeping aligning with IFRS standards?", textAr: "هل تمتلك نظام محاسبي رسمي يطابق معايير IFRS؟" },
    { id: 1, textEn: "Are you registered for UAE Corporate Tax with the Federal Tax Authority?", textAr: "هل أكملت التسجيل لضريبة الشركات لدى الهيئة الاتحادية؟" },
    { id: 2, textEn: "Do you maintain a secure legal archive of invoices for 5+ years?", textAr: "هل تحتفظ بأرشيف آمن للفواتير والمستندات لمدة ٥ سنوات أو كثر؟" },
    { id: 3, textEn: "Are transactions with related parties audited under transfer pricing?", textAr: "هل تدقق المعاملات مع الأطراف والشركاء ذوي الصلة قانونياً؟" },
    { id: 4, textEn: "Do you track both Mainland and Free Zone revenue streams separately?", textAr: "هل يتم فصل إيرادات البر الرئيسي والمناطق الحرة محاسبياً بشكل مستقل؟" },
    { id: 5, textEn: "Have you declared ultimate beneficial owners (UBO) to your registrar?", textAr: "هل صرحت بسجل المستفيد الحقيقي النهائي (UBO) لسلطة الترخيص؟" }
  ];

  const getReadinessScore = () => {
    const yesCount = Object.values(assessmentAnswers).filter(Boolean).length;
    return Math.round((yesCount / readinessQuestions.length) * 100);
  };

  return (
    <div id="interactive_tools_suite_block" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch w-full">
      
      {/* 10-IN-1 TOOL SELECTION NAVIGATION RAIL */}
      <div className="lg:col-span-4 flex flex-col gap-2 bg-slate-900 border border-slate-800 p-4 rounded-xl text-white">
        <div className="border-b border-white/10 pb-3 mb-2 flex items-center gap-2">
          <Sliders className="text-brand-gold shrink-0" size={18} />
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider">{isAr ? "حقيبة الأدوات والتشريعات" : "COMPLIANCE & LEGAL SUITE"}</h4>
            <span className="text-[10px] text-slate-400 font-mono">{isAr ? "١٠ أدوات استشارية فورية" : "10-in-1 Executive Suite"}</span>
          </div>
        </div>

        {[
          { id: "setup", titleEn: "1. Business Setup Estimator", titleAr: "١. حاسبة رسوم التأسيس والترخيص", icon: <Building size={14} /> },
          { id: "tax", titleEn: "2. Corporate Tax Simulator", titleAr: "٢. حاسبة ضريبة الشركات المعتمدة", icon: <Coins size={14} /> },
          { id: "vat", titleEn: "3. Federal VAT Calculator", titleAr: "٣. حاسبة ضريبة القيمة المضافة", icon: <Receipt size={14} /> },
          { id: "visa", titleEn: "4. Residency Visa Estimator", titleAr: "٤. حاسبة كلفة فيزا الإقامة", icon: <Users2 size={14} /> },
          { id: "compare_fz", titleEn: "5. Free Zone Specifications", titleAr: "٥. منصة مقارنة المناطق الحرة", icon: <ArrowRightLeft size={14} /> },
          { id: "compare_ml_fz", titleEn: "6. Mainland vs Free Zone Guide", titleAr: "٦. البر الرئيسي مقابل المنطقة الحرة", icon: <Building2 size={14} /> },
          { id: "activity", titleEn: "7. Business Activity Finder", titleAr: "٧. منقب الأنشطة وسلطات الترخيص", icon: <Search size={14} /> },
          { id: "recommend", titleEn: "8. Smart Licensing Wizard", titleAr: "٨. مرشح الرخصة والهيكل القانوني", icon: <Sparkles size={14} /> },
          { id: "banking", titleEn: "9. Banking Acceptability Check", titleAr: "٩. جودة وأهلية الحساب البنكي", icon: <ShieldCheck size={14} /> },
          { id: "readiness", titleEn: "10. Tax Readiness Diagnostic", titleAr: "١٠. تشخيص الملاءمة والجاهزية", icon: <FileCheck size={14} /> }
        ].map(item => (
          <button
            id={`tools_rail_btn_${item.id}`}
            key={item.id}
            onClick={() => {
              setActiveTool(item.id as any);
              setLeadSubmitted(null);
            }}
            className={`w-full text-left px-3 py-2.5 rounded-lg text-xs font-semibold flex items-center justify-between transition-all cursor-pointer ${
              activeTool === item.id 
                ? "bg-brand-gold text-brand-blue font-bold shadow-md transform translate-x-1" 
                : "hover:bg-white/5 text-slate-300"
            }`}
          >
            <div className="flex items-center gap-2">
              <span className={activeTool === item.id ? "text-brand-blue" : "text-brand-gold shrink-0"}>{item.icon}</span>
              <span className="truncate">{isAr ? item.titleAr : item.titleEn}</span>
            </div>
            <ChevronRight size={12} className={activeTool === item.id ? "text-brand-blue" : "text-slate-500"} />
          </button>
        ))}

        <div className="mt-4 pt-3 border-t border-white/5 bg-white/5 p-3 rounded-lg flex items-start gap-2">
          <ShieldCheck className="text-emerald-500 shrink-0 mt-0.5" size={14} />
          <div>
            <span className="text-[8px] tracking-wider font-mono font-bold text-brand-gold uppercase block">REGULATORY STANDARDS</span>
            <p className="text-[10px] text-slate-300 leading-normal">
              {isAr ? "كافة الحسابات والأنظمة محدثة وفقاً للتشريعات المالية المعتمدة بالإمارات لعام ٢٠٢٦." : "Values integrated based on active 2026 Ministry of Finance updates."}
            </p>
          </div>
        </div>
      </div>

      {/* DYNAMIC SCREEN OUTPUT PANEL */}
      <div className="lg:col-span-8 flex flex-col bg-white border border-slate-150 rounded-xl shadow-sm overflow-hidden min-h-[550px]">
        {/* Panel Header */}
        <div className="bg-slate-50 border-b border-slate-150 p-5 flex justify-between items-center bg-gradient-to-r from-slate-50 to-amber-50/20">
          <div>
            <span className="text-[10px] bg-brand-blue/10 text-brand-blue font-bold uppercase py-0.5 px-2 rounded-full font-mono">
              {activeTool.toUpperCase()} LEDGER DESK
            </span>
            <h3 className="text-base font-display font-black text-brand-blue mt-1">
              {activeTool === "setup" && (isAr ? "حاسبة رسوم التأسيس والترخيص الاسترشادية" : "UAE Corporate Business Cost Estimator")}
              {activeTool === "tax" && (isAr ? "حاسبة ضريبة الشركات الاتحادية (٩٪)" : "UAE Federal Corporate Tax Simulator (9% Threshold)")}
              {activeTool === "vat" && (isAr ? "أداة محاكاة ونسب ضريبة القيمة المضافة" : "Interactive Federal VAT Compliance Dashboard")}
              {activeTool === "visa" && (isAr ? "رصد تكاليف فيزا الإقامة وكافة مصاريف الـ PRO" : "Residency Visa & VIP Medical Allocator")}
              {activeTool === "compare_fz" && (isAr ? "منصة مقارنة وتصنيف المناطق الحرة" : "Premier UAE Free Zones Direct Specification Matrix")}
              {activeTool === "compare_ml_fz" && (isAr ? "البر الرئيسي مقابل المناطق الحرة" : "Sovereign Jurisdiction Comparison Matrix")}
              {activeTool === "activity" && (isAr ? "منقب الأنشطة والجهات والتشريعات المطلوبة" : "Instant Business Activity & Regulatory Authority Search")}
              {activeTool === "recommend" && (isAr ? "مرشح وموجه التراخيص وهيكلية الأعمال الذكي" : "Sovereign License Recommendation Wizard")}
              {activeTool === "banking" && (isAr ? "فحص جودة معاملة فتح الحساب البنكي" : "Corporate Banking Eligibility & Risk Quality Shield")}
              {activeTool === "readiness" && (isAr ? "تقييم الجاهزية والامتثال للمتطلبات والضرائب" : "Regulatory & Tax Readiness Diagnostic Center")}
            </h3>
          </div>
          <Calculator className="text-brand-gold animate-pulse hidden sm:block shrink-0" size={24} />
        </div>

        {/* Dynamic Inner Panel View with Transit animations */}
        <div className="p-6 flex-grow flex flex-col">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTool}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="space-y-6 text-slate-800 flex-grow"
            >

              {/* TOOL 1: UPDATE BUSINESS SETUP COST ESTIMATOR */}
              {activeTool === "setup" && (
                <div className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="space-y-1 text-left">
                      <label className="text-[10px] font-bold text-slate-400 uppercase">{isAr ? "نوع الترخيص" : "Jurisdiction"}</label>
                      <select 
                        id="setup_jurisdict_sel"
                        value={setupType}
                        onChange={e => setSetupType(e.target.value as any)}
                        className="w-full text-xs font-semibold p-2 border border-slate-200 rounded bg-white text-slate-800"
                      >
                        <option value="freezone">{isAr ? "منطقة حرة (Freezone)" : "Free Zone Authority"}</option>
                        <option value="mainland">{isAr ? "البر الرئيسي (Mainland)" : "Dubai Mainland DET"}</option>
                      </select>
                    </div>

                    <div className="space-y-1 text-left">
                      <label className="text-[10px] font-bold text-slate-400 uppercase">{isAr ? "النشاط المعتمد" : "Business Activity"}</label>
                      <select 
                        value={setupBaseActivity}
                        onChange={e => setSetupBaseActivity(e.target.value as any)}
                        className="w-full text-xs font-semibold p-2 border border-slate-200 rounded bg-white text-slate-800"
                      >
                        <option value="commercial">{isAr ? "تجاري (Commercial)" : "Commercial Trading"}</option>
                        <option value="professional">{isAr ? "مهني / خدمات" : "Services & Agency"}</option>
                        <option value="ecommerce">{isAr ? "تجارة رقمية" : "Digital E-Commerce"}</option>
                        <option value="holding">{isAr ? "قابضة / أصول" : "Holding Assets"}</option>
                      </select>
                    </div>

                    <div className="space-y-1 text-left">
                      <label className="text-[10px] font-bold text-slate-400 uppercase">{isAr ? "مقر الشركة" : "Workspace Plan"}</label>
                      <select 
                        value={setupOffice}
                        onChange={e => setSetupOffice(e.target.value as any)}
                        className="w-full text-xs font-semibold p-2 border border-slate-200 rounded bg-white text-slate-800"
                      >
                        <option value="none">{isAr ? "بدون مكتب عيني" : "No Physical Office"}</option>
                        <option value="flexi">{isAr ? "مكتب افتراضي مشترك" : "Smart Flexi-Desk"}</option>
                        <option value="executive">{isAr ? "مكتب تنفيذي مخصص" : "Executive Office Suite"}</option>
                      </select>
                    </div>

                    <div className="space-y-1 text-left">
                      <label className="text-[10px] font-bold text-slate-400 uppercase">{isAr ? "تأشيرات الإقامة" : "Target Visas Allocation"}</label>
                      <input 
                        type="number"
                        min={0}
                        max={10}
                        value={setupVisas}
                        onChange={e => setSetupVisas(Math.min(10, Math.max(0, parseInt(e.target.value) || 0)))}
                        className="w-full text-xs font-semibold p-2 border border-slate-200 rounded bg-white text-slate-800"
                      />
                    </div>
                  </div>

                  {(() => {
                    const costs = getSetupCostDetails();
                    return (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
                        <div className="bg-slate-50 border border-slate-150 p-4 rounded-lg space-y-3 text-left">
                          <h4 className="text-xs font-bold text-slate-500 uppercase">{isAr ? "تفصيل الرسوم المقدرة" : "Itemized Spec Assessment"}</h4>
                          <div className="space-y-2 text-xs font-mono">
                            <div className="flex justify-between border-b pb-1 border-slate-200">
                              <span>{isAr ? "رخصة التأسيس" : "Primary License Base Fee"}:</span>
                              <span className="font-bold">AED {costs.baseFee.toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between border-b pb-1 border-slate-200">
                              <span>{isAr ? "مساحة العمل" : "Workspace Office Fee"}:</span>
                              <span className="font-bold">AED {costs.officeFee.toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between border-b pb-1 border-slate-200">
                              <span>{isAr ? "رسوم التأشيرة المخصصة" : "Visa Quota Allocation"}:</span>
                              <span className="font-bold">AED {costs.visaFee.toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between border-b pb-1 border-slate-200">
                              <span>{isAr ? "بطاقة المنشأة والتراخيص" : "Corporate Establishment Setup"}:</span>
                              <span className="font-bold">AED {costs.licenseCardAndVatRegistration.toLocaleString()}</span>
                            </div>
                          </div>
                        </div>

                        <div className="bg-brand-blue text-white p-5 rounded-lg flex flex-col justify-between items-center text-center relative overflow-hidden">
                          <div className="space-y-1 relative z-10 w-full">
                            <span className="text-[10px] text-brand-gold font-bold uppercase tracking-widest block font-mono">{isAr ? "مجموع الرسوم الإجمالية" : "ESTIMATED TOTAL SYSTEM CAPEX"}</span>
                            <div className="text-3xl font-display font-black text-white py-2">
                              AED {costs.total.toLocaleString()}
                            </div>
                            <p className="text-[9px] text-slate-300 max-w-xs mx-auto leading-normal">
                              {isAr 
                                ? "*كافة القيم تمثل تقديرات متوسطة لدوائر التنمية والبلديات ومكتب مساحات دبي." 
                                : "*Algorithmic estimates exclude refundable bank deposits or external custom clearance fees."}
                            </p>
                          </div>
                        </div>
                      </div>
                    );
                  })()}
                </div>
              )}

              {/* TOOL 2: CORPORATE TAX CALCULATOR */}
              {activeTool === "tax" && (
                <div className="space-y-6">
                  <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 text-xs text-amber-800 flex items-start gap-2 text-left">
                    <Info className="shrink-0 mt-0.5 text-amber-600 font-mono" size={14} />
                    <div>
                      <p className="font-bold">{isAr ? "تشريع ضريبة الشركات الاتحادية ٢٠٢٦" : "Federal Corporate Tax Guidance"}</p>
                      <p className="text-[11px] leading-relaxed">
                        {isAr 
                          ? "تطبق ضريبة اتحادية بنسبة ٩٪ على الأرباح المحققة التي تزيد عن ٣٧٥ ألف درهم سنوياً لدعم ريادة الأعمال والاستقرار المالي."
                          : "Any taxable income up to AED 375,000 threshold enjoys 0% tax. Standard rate of 9% kicks in only above this boundary limit."}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
                    <div className="space-y-4">
                      <div className="space-y-1">
                        <div className="flex justify-between text-xs font-bold font-mono">
                          <span>{isAr ? "أرباح داخل الدولة (البر الرئيسي)" : "Mainland Core Income (AED)"}</span>
                          <span className="text-brand-blue">AED {ctOnshoreProfit.toLocaleString()}</span>
                        </div>
                        <input 
                          type="range"
                          min={0}
                          max={2000000}
                          step={50000}
                          value={ctOnshoreProfit}
                          onChange={e => setCtOnshoreProfit(Number(e.target.value))}
                          className="w-full accent-brand-gold h-1.5 bg-slate-100 rounded-lg cursor-pointer"
                        />
                      </div>

                      <div className="space-y-1">
                        <div className="flex justify-between text-xs font-bold font-mono">
                          <span>{isAr ? "أرباح المناطق الحرة (درهم)" : "Free Zone Earnings (AED)"}</span>
                          <span className="text-brand-blue">AED {ctFreezoneProfit.toLocaleString()}</span>
                        </div>
                        <input 
                          type="range"
                          min={0}
                          max={2000000}
                          step={50000}
                          value={ctFreezoneProfit}
                          onChange={e => setCtFreezoneProfit(Number(e.target.value))}
                          className="w-full accent-brand-gold h-1.5 bg-slate-100 rounded-lg cursor-pointer"
                        />
                      </div>

                      <div className="space-y-1">
                        <div className="flex justify-between text-xs font-bold font-mono">
                          <span>{isAr ? "المصاريف التشغيلية المعترف بها" : "Deductible Business Expenses (AED)"}</span>
                          <span className="text-brand-blue">AED {ctExpenses.toLocaleString()}</span>
                        </div>
                        <input 
                          type="range"
                          min={0}
                          max={500000}
                          step={10000}
                          value={ctExpenses}
                          onChange={e => setCtExpenses(Number(e.target.value))}
                          className="w-full accent-brand-gold h-1.5 bg-slate-100 rounded-lg cursor-pointer"
                        />
                      </div>

                      <div className="flex items-center gap-2 pt-2">
                        <input 
                          type="checkbox"
                          id="tax_fz_checkbox"
                          checked={ctQualifyingFz}
                          onChange={e => setCtQualifyingFz(e.target.checked)}
                          className="w-4 h-4 text-brand-gold bg-slate-100 border-slate-300 rounded focus:ring-0 cursor-pointer"
                        />
                        <label htmlFor="tax_fz_checkbox" className="text-xs font-bold text-slate-700 cursor-pointer">
                          {isAr ? "الشركة ذو وضع منطقة حرة مؤهلة (٪٠ ضريبة)" : "Apply Qualified Free Zone exemption status (0% rate)"}
                        </label>
                      </div>
                    </div>

                    {(() => {
                      const taxData = calculateCorporateTax();
                      return (
                        <div className="bg-slate-900 text-white rounded-lg p-5 space-y-4 flex flex-col justify-between">
                          <span className="text-[9px] tracking-wide font-mono text-brand-gold font-bold uppercase block">{isAr ? "ملخص الالتزام الضريبي السنوي" : "ACTUAL CORPORATE TAX CALCULATION"}</span>
                          
                          <div className="space-y-2 text-xs font-mono">
                            <div className="flex justify-between border-b border-white/10 pb-1">
                              <span>{isAr ? "الربح الصافي السنوي" : "Annual Net Profit"}:</span>
                              <span>AED {taxData.netProfit.toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between border-b border-white/10 pb-1">
                              <span>{isAr ? "الوعاء الضريبي المحكوم" : "Subject to Tax Pool"}:</span>
                              <span className="font-bold">AED {taxData.taxableProfit.toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between border-b border-white/10 pb-1">
                              <span>{isAr ? "الأرباح الخاضعة لنسبة ٩٪" : "Profit Above 375k baseline"}:</span>
                              <span>AED {taxData.subjectToTax.toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between border-b border-white/10 pb-1 text-emerald-400 font-bold">
                              <span>{isAr ? "الضريبة المستحقة للهيئة" : "Federal Tax Liability"}:</span>
                              <span>AED {taxData.taxLiability.toLocaleString()}</span>
                            </div>
                          </div>

                          <div className="text-center bg-white/5 p-3 rounded">
                            <span className="text-[10px] text-slate-400 uppercase font-bold block">{isAr ? "معدل الضريبة الفعلي" : "Effective Corporate Tax Rate"}</span>
                            <div className="text-2xl font-bold font-mono text-brand-gold mt-0.5">
                              {taxData.effectiveRate.toFixed(2)}%
                            </div>
                          </div>
                        </div>
                      );
                    })()}
                  </div>
                </div>
              )}

              {/* TOOL 3: VAT CALCULATOR */}
              {activeTool === "vat" && (
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
                    <div className="space-y-4">
                      <div className="space-y-1">
                        <div className="flex justify-between text-xs font-bold font-mono">
                          <span>{isAr ? "قيمة المعاملة / الفاتورة" : "Invoice/Gross Amount (AED)"}</span>
                          <span className="text-brand-blue">AED {vatAmount.toLocaleString()}</span>
                        </div>
                        <input 
                          type="range"
                          min={1000}
                          max={1000000}
                          step={5000}
                          value={vatAmount}
                          onChange={e => setVatAmount(Number(e.target.value))}
                          className="w-full accent-brand-gold h-1.5 bg-slate-100 rounded-lg cursor-pointer"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div className="space-y-1">
                          <label className="text-[10px] font-bold text-slate-400 uppercase block">{isAr ? "فئة النسبة المعتمدة" : "VAT Category"}</label>
                          <select 
                            value={vatClass}
                            onChange={e => setVatClass(e.target.value as any)}
                            className="bg-white border border-slate-200 text-xs font-semibold p-2 rounded w-full"
                          >
                            <option value="standard">{isAr ? "ضريبة قياسية (٪٥)" : "Standard Rate (5%)"}</option>
                            <option value="zero">{isAr ? "نسبة الصفر (٪٠)" : "Zero Rate (0%)"}</option>
                            <option value="exempt">{isAr ? "معفاة بالكامل" : "Exempt"}</option>
                          </select>
                        </div>

                        <div className="space-y-1">
                          <label className="text-[10px] font-bold text-slate-400 uppercase block">{isAr ? "طريقة الاحتساب" : "Calculation Method"}</label>
                          <select 
                            value={vatDirection}
                            onChange={e => setVatDirection(e.target.value as any)}
                            className="bg-white border border-slate-200 text-xs font-semibold p-2 rounded w-full"
                          >
                            <option value="exclusive">{isAr ? "شامل الضريبة" : "VAT Exclusive"}</option>
                            <option value="inclusive">{isAr ? "غير شامل الضريبة" : "VAT Inclusive"}</option>
                          </select>
                        </div>
                      </div>
                    </div>

                    {(() => {
                      const vatCalc = calculateVat();
                      return (
                        <div className="bg-slate-50 border border-slate-200 rounded-lg p-5 flex flex-col justify-between">
                          <span className="text-[9px] tracking-wide font-mono text-slate-500 font-bold uppercase block">{isAr ? "تقسيم ضريبة القيمة المضافة" : "FEDERAL VAT RETURN LEDGER"}</span>
                          
                          <div className="space-y-2 text-xs font-mono py-3">
                            <div className="flex justify-between border-b border-slate-200 pb-1">
                              <span>{isAr ? "المبلغ الأساسي (دون ضريبة)" : "Core Net Amount"}:</span>
                              <span>AED {vatCalc.baseline.toLocaleString(undefined, { maximumFractionDigits: 2 })}</span>
                            </div>
                            <div className="flex justify-between border-b border-slate-200 pb-1 text-brand-blue font-bold">
                              <span>{isAr ? "مبلغ ضريبة القيمة المضافة المحسوب" : "Calculated VAT Element"}:</span>
                              <span>AED {vatCalc.vatPart.toLocaleString(undefined, { maximumFractionDigits: 2 })}</span>
                            </div>
                            <div className="flex justify-between border-b border-slate-200 pb-1 font-bold">
                              <span>{isAr ? "المجموع الكلي" : "Total Gross invoice"}:</span>
                              <span>AED {vatCalc.totalPlusVat.toLocaleString(undefined, { maximumFractionDigits: 2 })}</span>
                            </div>
                            <div className="flex justify-between border-b border-slate-200 pb-1 font-bold text-slate-700">
                              <span>{isAr ? "مؤشر التسجيل لدى الهيئة" : "FTA Registration Duty"}:</span>
                              <span className="text-amber-600">{vatCalc.registrationIndicator}</span>
                            </div>
                          </div>

                          <div className="bg-brand-blue/5 border border-brand-blue/10 p-2.5 rounded text-left">
                            <p className="text-[11px] leading-relaxed text-slate-600">
                              <span className="font-bold text-brand-blue">{isAr ? "التسجيل الإلزامي" : "Mandatory Limit"}:</span> {isAr ? "يجب التسجيل عند بلوغ المعاملات السنوية ٣٧٥,٠٠٠ درهم." : "Requires mandatory FTA sign-on at AED 375k annual turnover."}
                            </p>
                          </div>
                        </div>
                      );
                    })()}
                  </div>
                </div>
              )}

              {/* TOOL 4: RESIDENCY VISA COST ESTIMATOR */}
              {activeTool === "visa" && (
                <div className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 text-left">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-400 uppercase">{isAr ? "فئة الإقامة والفيزا" : "Visa Category"}</label>
                      <select 
                        value={visaType}
                        onChange={e => setVisaType(e.target.value as any)}
                        className="bg-white border border-slate-200 text-xs font-semibold p-2 rounded w-full"
                      >
                        <option value="investor">{isAr ? "شريك / مستثمر" : "Investor / Partner"}</option>
                        <option value="employment_skilled">{isAr ? "موظف فئة أولى (Skilled)" : "Employment Skilled"}</option>
                        <option value="employment_unskilled">{isAr ? "عمالة عادية" : "Employment Unskilled"}</option>
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-400 uppercase">{isAr ? "الفحص الطبي" : "Medical Screening"}</label>
                      <select 
                        value={visaMedical}
                        onChange={e => setVisaMedical(e.target.value as any)}
                        className="bg-white border border-slate-200 text-xs font-semibold p-2 rounded w-full"
                      >
                        <option value="standard">{isAr ? "فحص عادي" : "Standard 48hr"}</option>
                        <option value="vip">{isAr ? "عاجل VIP (٤ ساعات)" : "VIP Fast-track (4hr)"}</option>
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-400 uppercase">{isAr ? "التأمين الصحي" : "Health Insurance"}</label>
                      <select 
                        value={visaInsurance}
                        onChange={e => setVisaInsurance(e.target.value as any)}
                        className="bg-white border border-slate-200 text-xs font-semibold p-2 rounded w-full"
                      >
                        <option value="ebp">{isAr ? "تأمين أساسي (EBP)" : "Basic Plan (EBP)"}</option>
                        <option value="comprehensive">{isAr ? "تأمين شامل متقدم" : "Comprehensive Premium"}</option>
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-400 uppercase">{isAr ? "عدد التأشيرات المطلوبة" : "Total Visas"}</label>
                      <input 
                        type="number"
                        min={1}
                        max={15}
                        value={visaQuantity}
                        onChange={e => setVisaQuantity(Math.min(15, Math.max(1, parseInt(e.target.value) || 1)))}
                        className="bg-white border border-slate-200 text-xs font-semibold p-2 rounded w-full text-slate-800"
                      />
                    </div>
                  </div>

                  {(() => {
                    const visaCosts = calculateVisaCosts();
                    return (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
                        <div className="bg-slate-50 border border-slate-150 p-4 rounded-lg space-y-2 text-left">
                          <h4 className="text-xs font-bold text-slate-500 uppercase">{isAr ? "تفاصيل كلفة الفيزا الواحدة" : "Itemized Allocation (Per Visa)"}</h4>
                          <div className="space-y-1 text-xs font-mono">
                            <div className="flex justify-between border-b pb-0.5 border-slate-150">
                              <span>{isAr ? "إذن الدخول والبلديات" : "Entry Permit & Immigration"}:</span>
                              <span>AED {visaCosts.breakdown.entryPermit.toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between border-b pb-0.5 border-slate-150">
                              <span>{isAr ? "تعديل الموضع القانوني" : "In-Country Status Adjustment"}:</span>
                              <span>AED {visaCosts.breakdown.statusChange.toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between border-b pb-0.5 border-slate-150">
                              <span>{isAr ? "الفحص الطبي والشهادة" : "Medical Screening"}:</span>
                              <span>AED {visaCosts.breakdown.medical.toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between border-b pb-0.5 border-slate-150">
                              <span>{isAr ? "الهوية الإماراتية وطباعتها" : "Emirates ID Typing & Issuance"}:</span>
                              <span>AED {visaCosts.breakdown.emiratesID.toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between border-b pb-0.5 border-slate-150">
                              <span>{isAr ? "التأمين المعتمد" : "Health Insurance"}:</span>
                              <span>AED {visaCosts.breakdown.insurance.toLocaleString()}</span>
                            </div>
                          </div>
                        </div>

                        <div className="bg-gradient-to-br from-brand-blue to-indigo-950 text-white p-5 rounded-lg flex flex-col justify-between text-center">
                          <div className="space-y-1">
                            <span className="text-[10px] text-brand-gold font-bold uppercase tracking-widest block font-mono">{isAr ? "التكلفة الكلية لتأشيرات الإقامة" : "TOTAL RESIDENCY COST ALLOCATION"}</span>
                            <div className="text-3xl font-display font-black text-white py-2">
                              AED {visaCosts.total.toLocaleString()}
                            </div>
                            <span className="text-xs text-slate-300 block font-mono">
                              AED {visaCosts.perVisa.toLocaleString()} {isAr ? "لكل فيزا إقامة" : "per visa breakdown"}
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  })()}
                </div>
              )}

              {/* TOOL 5: FREE ZONE COMPARISON MATRIX */}
              {activeTool === "compare_fz" && (
                <div className="space-y-4">
                  <p className="text-slate-500 text-xs text-left leading-normal">
                    {isAr 
                      ? "جدول مواصفات استقرائي يوضح الفروقات الجوهرية والرسوم التقريبية بين أشهر سلطات المناطق الحرة بدولة الإمارات العربية المتحدة لمساعدة رائد الأعمال." 
                      : "Direct comparative data of top tier corporate registry hubs located inside Dubai/Abu Dhabi zone jurisdictions."}
                  </p>
                  <div className="overflow-x-auto border border-slate-150 rounded">
                    <table className="w-full text-left text-xs border-collapse">
                      <thead>
                        <tr className="bg-slate-50 border-b border-slate-150 text-slate-600 font-bold">
                          <th className="p-3">{isAr ? "المنطقة الحرة ورخصة التأسيس" : "Free Zone Registry"}</th>
                          <th className="p-3">{isAr ? "أشهر الأنشطة" : "Key Sector Focus"}</th>
                          <th className="p-3">{isAr ? "الرسوم الأساسية" : "Est. Base Fee"}</th>
                          <th className="p-3">{isAr ? "سرعة التأسيس" : "Setup Timeline"}</th>
                          <th className="p-3">{isAr ? "مقر الشركة" : "Flexi Workspace"}</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {freeZonesList.map(fz => (
                          <tr key={fz.id} className="hover:bg-slate-50">
                            <td className="p-3 font-semibold text-brand-blue">{fz.name}</td>
                            <td className="p-3 text-slate-600">{fz.activity}</td>
                            <td className="p-3 font-mono font-bold text-indigo-950">{fz.licenseFee}</td>
                            <td className="p-3 text-slate-500">{fz.setupSpeed}</td>
                            <td className="p-3 text-[11px] text-slate-600">{fz.flexiSpace}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* TOOL 6: MAINLAND VS FREE ZONE GUIDE */}
              {activeTool === "compare_ml_fz" && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
                    {comparisonMatrix.map((matrix, idx) => (
                      <div key={idx} className="bg-slate-50 border border-slate-150 rounded-lg p-4 space-y-2">
                        <div className="flex justify-between items-center border-b border-slate-200 pb-1.5">
                          <h4 className="text-xs font-bold text-brand-blue">{isAr ? matrix.metricAr : matrix.metricEn}</h4>
                          <span className="text-[9px] font-mono font-semibold uppercase text-brand-gold bg-slate-900 px-1.5 rounded">INDEXED</span>
                        </div>
                        <div className="space-y-1.5 text-xs text-slate-700">
                          <p className="leading-relaxed">
                            <span className="font-bold text-indigo-950 block text-[11px]">🏢 {isAr ? "البر الرئيسي" : "Mainland DET"}:</span>
                            {matrix.mainland}
                          </p>
                          <p className="leading-relaxed">
                            <span className="font-bold text-amber-600 block text-[11px]">🌐 {isAr ? "المنطقة الحرة" : "Free Zones"}:</span>
                            {matrix.freezone}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TOOL 7: BUSINESS ACTIVITY FINDER */}
              {activeTool === "activity" && (
                <div className="space-y-4">
                  <div className="relative text-left w-full">
                    <Search className="absolute left-3 top-2.5 text-slate-400" size={16} />
                    <input 
                      type="text"
                      id="act_find_inp"
                      placeholder={isAr ? "ابحث عن النشاط التجاري (مثال: تجارة الكترونية)..." : "Search business activities (e.g. AI, Real Estate)..."}
                      value={activityQuery}
                      onChange={e => setActivityQuery(e.target.value)}
                      className="w-full text-xs font-semibold pl-10 pr-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-brand-gold"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-left">
                    {filteredActivities.length > 0 ? (
                      filteredActivities.map((act, idx) => (
                        <div key={idx} className="border border-slate-150 p-3.5 rounded-lg space-y-1.5 hover:shadow-sm bg-slate-50">
                          <div className="flex justify-between items-start">
                            <h4 className="text-xs font-bold text-brand-blue">{isAr ? act.nameAr : act.nameEn}</h4>
                            <span className="text-[9px] font-semibold bg-brand-gold/10 text-brand-gold border border-brand-gold/20 px-1.5 py-0.5 rounded font-mono uppercase">{act.sector}</span>
                          </div>
                          <div className="space-y-1 text-[11px] text-slate-600 font-mono">
                            <div className="flex justify-between">
                              <span>{isAr ? "سلطة الترخيص والبلدية" : "Regulator Authority"}:</span>
                              <span className="font-bold">{act.regulator}</span>
                            </div>
                            <div className="flex justify-between">
                              <span>{isAr ? "الكلفة التراكمية التقريبية" : "Estimated Capex"}:</span>
                              <span className="font-bold text-indigo-950">{act.fee}</span>
                            </div>
                          </div>
                        </div>
                      ))
                    ) : (
                      <p className="text-slate-400 text-xs text-center py-4 col-span-2">{isAr ? "لا توجد نتائج مطابقة، يرجى الاستفسار من المستشار." : "No specific activities found matching search term."}</p>
                    )}
                  </div>
                </div>
              )}

              {/* TOOL 8: SMART LICENSE RECOMMENDATION */}
              {activeTool === "recommend" && (
                <div className="space-y-6 text-left">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-400 uppercase">{isAr ? "مجال ورصيد أعمال التأسيس" : "Primary Sector"}</label>
                      <select 
                        value={recAnswers.sector}
                        onChange={e => setRecAnswers({...recAnswers, sector: e.target.value})}
                        className="bg-white border border-slate-200 text-xs font-semibold p-2 rounded w-full"
                      >
                        <option value="tech">{isAr ? "تكنولوجيا وذكاء اصطناعي" : "Technology & AI"}</option>
                        <option value="trading">{isAr ? "تجارة عامة واستيراد وتصدير" : "Trading & Logistics"}</option>
                        <option value="holding">{isAr ? "مجموعة شركات قابضة" : "Asset Holding"}</option>
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-400 uppercase">{isAr ? "الجمهور والمستهلك المستهدف" : "Target Audience Clients"}</label>
                      <select 
                        value={recAnswers.market}
                        onChange={e => setRecAnswers({...recAnswers, market: e.target.value})}
                        className="bg-white border border-slate-200 text-xs font-semibold p-2 rounded w-full"
                      >
                        <option value="local">{isAr ? "عملاء داخل دولة الإمارات" : "Local Mainland UAE Clients"}</option>
                        <option value="global">{isAr ? "عملاء في الخارج فقط" : "Purely International Customers"}</option>
                        <option value="hybrid">{isAr ? "نموذج مشترك (داخل وخارج الدولة)" : "Hybrid Client Pool"}</option>
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-400 uppercase">{isAr ? "عدد التأشيرات المطلوبة" : "Target Visa Quota"}</label>
                      <select 
                        value={recAnswers.visas}
                        onChange={e => setRecAnswers({...recAnswers, visas: e.target.value})}
                        className="bg-white border border-slate-200 text-xs font-semibold p-2 rounded w-full"
                      >
                        <option value="0">{isAr ? "لا أريد تأشيرات حالياً" : "0 (No Visas)"}</option>
                        <option value="1">{isAr ? "تأشيرة لشخص واحد" : "1 Visa Allocation"}</option>
                        <option value="5">{isAr ? "٥ تأشيرات إقامة أو أكثر" : "5+ Team Visas"}</option>
                      </select>
                    </div>
                  </div>

                  {(() => {
                    const rec = getWizardRecommendation();
                    return (
                      <div className="bg-slate-50 border border-slate-150 p-5 rounded-lg space-y-3">
                        <div className="flex justify-between items-center">
                          <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 border border-emerald-100 px-2 py-0.5 rounded uppercase">{rec.confidence}</span>
                          <span className="text-slate-400 font-mono text-[9px]">DIAGNOSED IN Realtime</span>
                        </div>
                        <h4 className="text-sm font-bold text-slate-800">{isAr ? rec.titleAr : rec.titleEn}</h4>
                        <ul className="space-y-1.5 text-xs text-slate-600">
                          {rec.reasons.map((reason, idx) => (
                            <li key={idx} className="flex gap-2 items-start">
                              <span className="text-brand-gold shrink-0 mt-0.5">•</span>
                              <span>{reason}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    );
                  })()}
                </div>
              )}

              {/* TOOL 9: BANK ACCOUNT ELIGIBILITY CHECKER */}
              {activeTool === "banking" && (
                <div className="space-y-6 text-left">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-400 uppercase">{isAr ? "النشاط الأساسي المعتمد" : "Operational Core Activity"}</label>
                      <select 
                        value={bankActivity}
                        onChange={e => setBankActivity(e.target.value as any)}
                        className="bg-white border border-slate-200 text-xs font-semibold p-2 rounded w-full"
                      >
                        <option value="agency">{isAr ? "خدمات تسويق وتطوير ومهنية" : "Agency & Business Consultancy"}</option>
                        <option value="trading">{isAr ? "تجارة بضائع ومقاولات" : "General Trading Goods"}</option>
                        <option value="crypto">{isAr ? "أصول افتراضية وهياكل بلوكشين" : "Virtual/Crypto Assets"}</option>
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-400 uppercase">{isAr ? "جنسية المالك وحالة السجل" : "Ownership Nationality risk"}</label>
                      <select 
                        value={bankNationality}
                        onChange={e => setBankNationality(e.target.value as any)}
                        className="bg-white border border-slate-200 text-xs font-semibold p-2 rounded w-full"
                      >
                        <option value="low">{isAr ? "مواطني دول منخفضة التدقيق" : "Standard Risk Jurisdiction"}</option>
                        <option value="high">{isAr ? "شركات متعددة الجنسيات / دول عالية التدقيق" : "Enhanced KYC Required list"}</option>
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-400 uppercase">{isAr ? "الملاءمة المالية وإيداع رأس المال" : "Immediate Funding Deck"}</label>
                      <select 
                        value={bankTurnover}
                        onChange={e => setBankTurnover(e.target.value as any)}
                        className="bg-white border border-slate-200 text-xs font-semibold p-2 rounded w-full"
                      >
                        <option value="yes">{isAr ? "يتوفر إثبات تدفق مالي من الشركات القائمة" : "Verified financial track proof"}</option>
                        <option value="no">{isAr ? "لا يتوفر تدفق مالي حالياً (جديد)" : "Newly Incorporated startup"}</option>
                      </select>
                    </div>
                  </div>

                  {(() => {
                    const bankResult = checkBankEligibility();
                    return (
                      <div className="border border-slate-200 rounded-lg p-5 space-y-4">
                        <div className="flex justify-between items-center">
                          <span className="text-[10px] font-bold text-slate-400 uppercase block font-mono">{isAr ? "معايرة جودة فتح الحساب" : "BANK ACCEPTANCE CHANCE METERS"}</span>
                          <span className={`text-xs px-2.5 py-0.5 rounded font-bold ${bankResult.color}`}>{bankResult.level}</span>
                        </div>

                        <div className="flex items-center gap-4">
                          <div className="text-3xl font-display font-black text-brand-blue font-mono">{bankResult.score}%</div>
                          <div className="flex-grow bg-slate-100 h-2 rounded-full overflow-hidden">
                            <div className="bg-brand-gold h-full rounded-full transition-all" style={{ width: `${bankResult.score}%` }} />
                          </div>
                        </div>

                        <p className="text-slate-600 text-xs leading-normal">
                          {isAr 
                            ? "تتطلب البنوك الإماراتية المستندات الرسمية وإثباتات السكن، بينما توفر الحلول الرقمية مثل Wio فتحاً فورياً خلال ٤٨ ساعة." 
                            : "Traditional tier-1 banks require physical address proof and typical average balance of AED 50k. Digital-first banks (Wio, Mashreq Neo) offer streamlined, pre-approved startup portals."}
                        </p>
                      </div>
                    );
                  })()}
                </div>
              )}

              {/* TOOL 10: TAX READINESS ASSESSMENT */}
              {activeTool === "readiness" && (
                <div className="space-y-6 text-left">
                  <p className="text-slate-500 text-xs leading-normal">
                    {isAr 
                      ? "قم بتشخيص حالتك الامتثالية الحالية عبر الإجابة بـ نعم أو لا لتحديد جاهزيتك للخضوع لتدقيق الهيئة الاتحادية للضرائب." 
                      : "Perform a quick self-evaluation of your local compliance structure to verify your readiness under strict audit laws."}
                  </p>

                  <div className="space-y-3.5">
                    {readinessQuestions.map((q, idx) => (
                      <div key={q.id} className="flex justify-between items-center border-b border-slate-100 pb-2">
                        <p className="text-xs text-slate-700 font-semibold max-w-lg">{isAr ? q.textAr : q.textEn}</p>
                        <div className="flex gap-2">
                          <button
                            id={`readiness_yes_${idx}`}
                            onClick={() => setAssessmentAnswers({...assessmentAnswers, [q.id]: true})}
                            className={`px-3 py-1 rounded text-[11px] font-bold cursor-pointer transition-all ${assessmentAnswers[q.id] === true ? "bg-emerald-600 text-white" : "bg-slate-100 text-slate-700 hover:bg-slate-200"}`}
                          >
                            {isAr ? "نعم" : "Yes"}
                          </button>
                          <button
                            id={`readiness_no_${idx}`}
                            onClick={() => setAssessmentAnswers({...assessmentAnswers, [q.id]: false})}
                            className={`px-3 py-1 rounded text-[11px] font-bold cursor-pointer transition-all ${assessmentAnswers[q.id] === false ? "bg-slate-400 text-white" : "bg-slate-100 text-slate-700 hover:bg-slate-200"}`}
                          >
                            {isAr ? "لا" : "No"}
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="bg-slate-900 text-white rounded-lg p-5 flex flex-col md:flex-row justify-between items-center gap-4">
                    <div>
                      <span className="text-[10px] text-brand-gold font-bold uppercase tracking-widest font-mono block">{isAr ? "نتيجة الجاهزية والامتثال" : "ASSESSED SYSTEM COMPLIANCE RATING"}</span>
                      <p className="text-xs text-slate-300 mt-1">
                        {isAr ? "مستوى مراجعة الحسابات والهيكل الضريبي لدى رخصتك" : "Based on verified statutory benchmarks from the VAT and tax guidelines."}
                      </p>
                    </div>
                    <div className="text-center font-mono">
                      <div className="text-3xl font-bold text-white mb-1">{getReadinessScore()}%</div>
                      <span className="text-[10px] text-brand-gold uppercase block font-bold">{getReadinessScore() >= 80 ? (isAr ? "جاهزية كاملة" : "Fully Secure") : (isAr ? "يتطلب استشارة فورية" : "Needs Review")}</span>
                    </div>
                  </div>
                </div>
              )}

            </motion.div>
          </AnimatePresence>
        </div>

        {/* Lead Capture Module inside interactive tool suite */}
        <div className="bg-slate-50 border-t border-slate-150 p-6">
          <div className="bg-white border border-slate-200 rounded-lg p-4 grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
            <div className="md:col-span-4 text-left">
              <span className="text-[9px] text-brand-gold font-bold tracking-wider font-mono block uppercase">{isAr ? "احصل على كشف رسمي معتمد" : "WANT AN OFFICIAL WRITTEN DIAGNOSTIC?"}</span>
              <h4 className="text-xs font-bold text-brand-blue mt-0.5">{isAr ? "مستشارينا الماليين جاهزين لمراجعة حالتك مجاناً" : "Book a corporate structural review"}</h4>
              <p className="text-[10px] text-slate-500 mt-1 leading-normal">{isAr ? "سنقوم بإرسال الكشف وتثبيت الرسوم الخاصة بك في ملف PDF بروتوكول معتمد." : "Get a customized cost breakdown and regulatory certificate drafted."}</p>
            </div>
            
            <form onSubmit={(e) => handleLeadSubmit(e, activeTool)} className="md:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-2 text-left">
              <input 
                type="text" 
                placeholder={isAr ? "الاسم الكريم" : "Your Name"}
                value={leadForm.name}
                required
                onChange={e => setLeadForm({...leadForm, name: e.target.value})}
                className="text-xs font-semibold p-2 border border-slate-200 rounded text-slate-800 focus:outline-none focus:ring-1 focus:ring-brand-gold bg-white"
              />
              <input 
                type="email" 
                placeholder={isAr ? "البريد الإلكتروني" : "Email Address"}
                value={leadForm.email}
                required
                onChange={e => setLeadForm({...leadForm, email: e.target.value})}
                className="text-xs font-semibold p-2 border border-slate-200 rounded text-slate-800 focus:outline-none focus:ring-1 focus:ring-brand-gold bg-white"
              />
              <input 
                type="tel" 
                placeholder={isAr ? "رقم الهاتف" : "Phone Number"}
                value={leadForm.phone}
                required
                onChange={e => setLeadForm({...leadForm, phone: e.target.value})}
                className="text-xs font-semibold p-2 border border-slate-200 rounded text-slate-800 focus:outline-none focus:ring-1 focus:ring-brand-gold bg-white"
              />
              <div className="sm:col-span-3 flex justify-end gap-2 pt-2">
                <button 
                  type="submit"
                  id={`submit_lead_${activeTool}`} 
                  className="bg-brand-blue hover:bg-indigo-950 text-white font-bold py-1.5 px-4 rounded text-xs transition-all cursor-pointer flex items-center gap-1.5"
                >
                  <UserPlus size={12} />
                  <span>{isAr ? "إرسال الطلب وحجز موعد" : "Submit Request & Book Consultation"}</span>
                </button>
              </div>
            </form>
          </div>

          <AnimatePresence>
            {leadSubmitted && (
              <motion.div 
                initial={{ opacity: 0, y: -10 }} 
                animate={{ opacity: 1, y: 0 }} 
                exit={{ opacity: 0, y: -10 }} 
                className="bg-emerald-600 text-white font-bold p-3 rounded-lg text-center font-display text-xs mt-3 flex items-center justify-center gap-2"
              >
                <CheckCircle2 size={16} />
                <span>
                  {isAr 
                    ? `تم استلام طلب الاستشاري المالي لـ (${leadSubmitted}) بنجاح. سنتواصل معك في غضون ٢٤ ساعة.` 
                    : `Your consultation request for ${leadSubmitted} has been lodged. Our executive advisors will be in touch shortly.`}
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </div>
  );
}
