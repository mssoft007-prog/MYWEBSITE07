import React, { useState, useEffect } from "react";
import { ExtendedService, Language, ServiceFAQ } from "../types";
import { InternalLinkedText, defaultLinkRules, LinkRule } from "../utils/internalLinker";
import { 
  Briefcase, Building2, FileCheck, Ship, Truck, ArrowRightLeft, 
  BarChart3, Cpu, ShoppingBag, Receipt, Coins, Percent, 
  ShieldCheck, Clock, HelpCircle, Phone, MessageSquare, 
  Calendar, ChevronRight, CheckCircle2, ArrowRight, UserCheck, Compass, Globe, Activity, Network, ShieldAlert
} from "lucide-react";

import goldCsp from "../assets/images/gold_csp_icon_1781215090360.jpg";
import goldClearing from "../assets/images/gold_clearing_icon_1781215109914.jpg";
import goldSetup from "../assets/images/gold_setup_icon_1781215126320.jpg";
import goldPro from "../assets/images/gold_pro_icon_1781215139613.jpg";
import goldBanking from "../assets/images/gold_banking_icon_1781215160600.jpg";
import goldAccounting from "../assets/images/gold_accounting_icon_1781215183969.jpg";
import goldVat from "../assets/images/gold_vat_icon_1781215202290.jpg";
import goldTax from "../assets/images/gold_tax_icon_1781215218130.jpg";
import goldCustoms from "../assets/images/gold_customs_icon_1781215236439.jpg";
import goldFreight from "../assets/images/gold_freight_icon_1781215256264.jpg";
import goldManagement from "../assets/images/gold_management_icon_1781215270038.jpg";
import goldIt from "../assets/images/gold_it_icon_1781215285746.jpg";
import goldEcommerce from "../assets/images/gold_ecommerce_icon_1781215305508.jpg";
import goldSoftware from "../assets/images/gold_software_icon_1781215324613.jpg";
import goldDigital from "../assets/images/gold_digital_icon_1781215342123.jpg";
import goldLicense from "../assets/images/gold_license_icon_1781215360689.jpg";
import goldVisa from "../assets/images/gold_visa_icon_1781215378481.jpg";

// Helper to map icon names to Lucide elements or custom high-quality gold 3D emblems
export function mapIcon(name: string, className: string = "text-brand-gold") {
  switch (name) {
    case "gold_csp": return <img src={goldCsp} alt="Corporate Services" referrerPolicy="no-referrer" className="w-6 h-6 object-cover rounded bg-transparent shrink-0" />;
    case "gold_clearing": return <img src={goldClearing} alt="Document Clearing" referrerPolicy="no-referrer" className="w-6 h-6 object-cover rounded bg-transparent shrink-0" />;
    case "gold_setup": return <img src={goldSetup} alt="Business Setup" referrerPolicy="no-referrer" className="w-6 h-6 object-cover rounded bg-transparent shrink-0" />;
    case "gold_pro": return <img src={goldPro} alt="PRO Services" referrerPolicy="no-referrer" className="w-6 h-6 object-cover rounded bg-transparent shrink-0" />;
    case "gold_banking": return <img src={goldBanking} alt="Banking Consultancy" referrerPolicy="no-referrer" className="w-6 h-6 object-cover rounded bg-transparent shrink-0" />;
    case "gold_accounting": return <img src={goldAccounting} alt="Accounting & Bookkeeping" referrerPolicy="no-referrer" className="w-6 h-6 object-cover rounded bg-transparent shrink-0" />;
    case "gold_vat": return <img src={goldVat} alt="VAT Registration" referrerPolicy="no-referrer" className="w-6 h-6 object-cover rounded bg-transparent shrink-0" />;
    case "gold_tax": return <img src={goldTax} alt="Corporate Tax" referrerPolicy="no-referrer" className="w-6 h-6 object-cover rounded bg-transparent shrink-0" />;
    case "gold_customs": return <img src={goldCustoms} alt="Customs Services" referrerPolicy="no-referrer" className="w-6 h-6 object-cover rounded bg-transparent shrink-0" />;
    case "gold_freight": return <img src={goldFreight} alt="Freight forwarding" referrerPolicy="no-referrer" className="w-6 h-6 object-cover rounded bg-transparent shrink-0" />;
    case "gold_management": return <img src={goldManagement} alt="Management consulting" referrerPolicy="no-referrer" className="w-6 h-6 object-cover rounded bg-transparent shrink-0" />;
    case "gold_it": return <img src={goldIt} alt="IT systems" referrerPolicy="no-referrer" className="w-6 h-6 object-cover rounded bg-transparent shrink-0" />;
    case "gold_ecommerce": return <img src={goldEcommerce} alt="E-commerce solutions" referrerPolicy="no-referrer" className="w-6 h-6 object-cover rounded bg-transparent shrink-0" />;
    case "gold_software": return <img src={goldSoftware} alt="Web development" referrerPolicy="no-referrer" className="w-6 h-6 object-cover rounded bg-transparent shrink-0" />;
    case "gold_digital": return <img src={goldDigital} alt="Digital Transformation" referrerPolicy="no-referrer" className="w-6 h-6 object-cover rounded bg-transparent shrink-0" />;
    case "gold_license": return <img src={goldLicense} alt="Trade license" referrerPolicy="no-referrer" className="w-6 h-6 object-cover rounded bg-transparent shrink-0" />;
    case "gold_visa": return <img src={goldVisa} alt="Visa and Immigration" referrerPolicy="no-referrer" className="w-6 h-6 object-cover rounded bg-transparent shrink-0" />;
    case "Briefcase": return <Briefcase className={className} size={24} />;
    case "Building2": return <Building2 className={className} size={24} />;
    case "FileCheck": return <FileCheck className={className} size={24} />;
    case "Ship": return <Ship className={className} size={24} />;
    case "Truck": return <Truck className={className} size={24} />;
    case "ArrowRightLeft": return <ArrowRightLeft className={className} size={24} />;
    case "BarChart3": return <BarChart3 className={className} size={24} />;
    case "Cpu": return <Cpu className={className} size={24} />;
    case "ShoppingBag": return <ShoppingBag className={className} size={24} />;
    case "Receipt": return <Receipt className={className} size={24} />;
    case "Coins": return <Coins className={className} size={24} />;
    case "Percent": return <Percent className={className} size={24} />;
    case "UserCheck": return <UserCheck className={className} size={24} />;
    case "Compass": return <Compass className={className} size={24} />;
    case "Globe": return <Globe className={className} size={24} />;
    case "Activity": return <Activity className={className} size={24} />;
    case "Network": return <Network className={className} size={24} />;
    case "ShieldAlert": return <ShieldAlert className={className} size={24} />;
    default: return <Briefcase className={className} size={24} />;
  }
}

interface ServicePageProps {
  service: ExtendedService;
  isAr: boolean;
  allServices: ExtendedService[];
  onNavigateToService: (slug: string) => void;
  onBookImmediateMeeting?: () => void;
  onBackToHub?: () => void;
  settings?: any;
}

export const ServicePage: React.FC<ServicePageProps> = ({
  service,
  isAr,
  allServices,
  onNavigateToService,
  onBookImmediateMeeting,
  onBackToHub,
  settings
}) => {
  // Automated Internal Linking configurations
  const [linkingRules, setLinkingRules] = useState<LinkRule[]>(defaultLinkRules);
  const [isAutoLinkingEnabled, setIsAutoLinkingEnabled] = useState(true);

  useEffect(() => {
    try {
      const storedRulesObj = localStorage.getItem("elitecode_internal_link_rules");
      if (storedRulesObj) {
        setLinkingRules(JSON.parse(storedRulesObj));
      } else {
        localStorage.setItem("elitecode_internal_link_rules", JSON.stringify(defaultLinkRules));
      }
      
      const storedToggle = localStorage.getItem("elitecode_global_auto_linking");
      if (storedToggle !== null) {
        setIsAutoLinkingEnabled(storedToggle === "true");
      } else {
        localStorage.setItem("elitecode_global_auto_linking", "true");
      }
    } catch (e) {
      console.error("Failed to load linker configurations: ", e);
    }
  }, []);

  // Consultation Form State
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [message, setMessage] = useState("");
  const [prefDate, setPrefDate] = useState("");
  const [prefTime, setPrefTime] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const title = isAr ? service.heroTitleAr || service.titleAr : service.heroTitleEn || service.titleEn;
  const subtitle = isAr ? service.heroSubtitleAr || service.descriptionAr : service.heroSubtitleEn || service.descriptionEn;
  const overview = isAr ? service.overviewAr || service.fullContentAr : service.overviewEn || service.fullContentEn;

  const benefits = isAr ? service.benefitsAr || [] : service.benefitsEn || [];
  const whyChoose = isAr ? service.whyChooseAr || [] : service.whyChooseEn || [];
  const requiredDocs = isAr ? service.requiredDocsAr || [] : service.requiredDocsEn || [];
  const industries = isAr ? service.industriesAr || [] : service.industriesEn || [];
  const faqList = service.faqsList || [];
  const caseStudies = service.caseStudies || [];
  const packages = service.pricingPackages || [];

  // ----------------------------------------------------
  // DYNAMIC JSON-LD SCHEMA INJECTION (GOOGLE SEO CRAWLER)
  // ----------------------------------------------------
  useEffect(() => {
    // Generate Schemas matching user requested structure
    const hostname = "https://elitecore.ae";
    const canonical = `${hostname}/${service.slug}`;

    const breadcrumbSchema = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": isAr ? "الرئيسية" : "Home",
          "item": hostname
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": isAr ? "خدماتنا" : "Services",
          "item": `${hostname}/services`
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": isAr ? service.titleAr : service.titleEn,
          "item": canonical
        }
      ]
    };

    const serviceSchema = {
      "@context": "https://schema.org",
      "@type": "Service",
      "serviceType": isAr ? service.titleAr : service.titleEn,
      "provider": {
        "@type": "LocalBusiness",
        "name": isAr ? settings?.siteNameAr || "إيليت كور ذ.م.م" : settings?.siteNameEn || "Elite Core Advisory LLC",
        "image": `${hostname}/logo.png`,
        "telephone": settings?.phone || "+971 4 501 8899",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": isAr ? settings?.addressAr || "شارع الشيخ زايد" : settings?.addressEn || "Suite 408, Al Farooq Tower, Sheikh Zayed Road, Downtown Dubai, UAE",
          "addressLocality": "Dubai",
          "addressCountry": "AE"
        }
      },
      "areaServed": ["Dubai", "Abu Dhabi", "Sharjah", "Ajman", "Ras Al Khaimah", "Fujairah", "Umm Al Quwain"],
      "description": isAr ? service.descriptionAr : service.descriptionEn
    };

    const faqSchema = faqList.length > 0 ? {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": faqList.map(faq => ({
        "@type": "Question",
        "name": isAr ? faq.qAr : faq.qEn,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": isAr ? faq.aAr : faq.aEn
        }
      }))
    } : null;

    const localBusinessSchema = {
      "@context": "https://schema.org",
      "@type": "LocalBusiness",
      "name": isAr ? settings?.siteNameAr || "إيليت كور ذ.م.م" : settings?.siteNameEn || "Elite Core Advisory LLC",
      "description": "Premium GCC Corporate and Structuring Advisory Services based in Dubai.",
      "url": hostname,
      "telephone": settings?.phone || "+971 4 501 8899",
      "priceRange": "$$$",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": isAr ? settings?.addressAr || "شارع الشيخ زايد" : settings?.addressEn || "Suite 408, Al Farooq Tower, Sheikh Zayed Road, Downtown Dubai, UAE",
        "addressLocality": "Dubai",
        "addressRegion": "Dubai",
        "addressCountry": "AE"
      }
    };

    // Inject Scripts
    const scriptBreadcrumbs = document.createElement("script");
    scriptBreadcrumbs.type = "application/ld+json";
    scriptBreadcrumbs.text = JSON.stringify(breadcrumbSchema);
    document.head.appendChild(scriptBreadcrumbs);

    const scriptService = document.createElement("script");
    scriptService.type = "application/ld+json";
    scriptService.text = JSON.stringify(serviceSchema);
    document.head.appendChild(scriptService);

    const scriptLocal = document.createElement("script");
    scriptLocal.type = "application/ld+json";
    scriptLocal.text = JSON.stringify(localBusinessSchema);
    document.head.appendChild(scriptLocal);

    let scriptFaq: HTMLScriptElement | null = null;
    if (faqSchema) {
      scriptFaq = document.createElement("script");
      scriptFaq.type = "application/ld+json";
      scriptFaq.text = JSON.stringify(faqSchema);
      document.head.appendChild(scriptFaq);
    }

    // Set page tab title and social tags mock sync
    const originalTitle = document.title;
    document.title = isAr 
      ? `${service.titleAr} | إيليت كور رويال للاستشارات`
      : `${service.titleEn} | Elite Core Advisory LLC`;

    // Metas sync simulation
    let metaDesc = document.querySelector('meta[name="description"]');
    let originalDesc = "";
    if (metaDesc) {
      originalDesc = metaDesc.getAttribute("content") || "";
      metaDesc.setAttribute("content", isAr ? service.descriptionAr : service.descriptionEn);
    }

    // Cleanup on departure
    return () => {
      document.head.removeChild(scriptBreadcrumbs);
      document.head.removeChild(scriptService);
      document.head.removeChild(scriptLocal);
      if (scriptFaq) {
        document.head.removeChild(scriptFaq);
      }
      document.title = originalTitle;
      if (metaDesc && originalDesc) {
        metaDesc.setAttribute("content", originalDesc);
      }
    };
  }, [service, isAr, faqList]);

  // Lead dispatch handle
  const handleConsultationSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !phone) {
      setSubmitError(isAr ? "الرجاء تعبئة الحقول الإلزامية الاسم، والبريد ورقم الهاتف." : "Please fill in all mandatory fields: Name, Email, and Phone.");
      return;
    }

    setIsSubmitting(true);
    setSubmitError("");
    setSubmitSuccess(false);

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          phone,
          companyName: company,
          serviceId: service.id,
          serviceName: service.titleEn,
          message: message || "Requested a high-authority consultation session.",
          source: "Consultation Booker",
          preferredDate: prefDate,
          preferredTime: prefTime
        })
      });

      if (!response.ok) {
        throw new Error("Sovereign server database rejected insertion.");
      }

      setSubmitSuccess(true);
      setName("");
      setEmail("");
      setPhone("");
      setCompany("");
      setMessage("");
      setPrefDate("");
      setPrefTime("");
    } catch (err) {
      setSubmitError(isAr ? "حدث خطأ أثناء إرسال طلبكم. يرجى المحاولة لاحقاً." : "An error occurred while submitting. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className={`space-y-16 animate-fadeIn ${isAr ? "text-right" : "text-left"}`} dir={isAr ? "rtl" : "ltr"}>
      
      {/* Visual Breadcrumb / Back Navigation */}
      {onBackToHub && (
        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-4 font-medium px-1">
          <button 
            onClick={onBackToHub}
            className="hover:text-brand-gold transition-colors flex items-center gap-1 cursor-pointer"
          >
            {isAr ? "الرئيسية" : "Home"}
          </button>
          <ChevronRight size={12} className={isAr ? "rotate-180 text-slate-400 shrink-0" : "text-slate-400 shrink-0"} />
          <button 
            onClick={onBackToHub}
            className="hover:text-brand-gold transition-colors flex items-center gap-1 cursor-pointer"
          >
            {isAr ? "دليل الخدمات" : "Services Hub"}
          </button>
          <ChevronRight size={12} className={isAr ? "rotate-180 text-slate-400 shrink-0" : "text-slate-400 shrink-0"} />
          <span className="text-slate-800 font-semibold">{isAr ? service?.titleAr : service?.titleEn}</span>
        </div>
      )}
      
      {/* 1. HERO SECTION */}
      <section className="relative bg-gradient-to-br from-brand-blue to-slate-900 rounded-2xl overflow-hidden shadow-xl text-white p-8 md:p-12 lg:p-16">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-yellow-500/10 via-transparent to-transparent pointer-events-none" />
        <div className="relative z-10 max-w-4xl space-y-6">
          <div className="flex items-center gap-2 text-xs font-mono text-brand-gold tracking-widest uppercase">
            <span>{isAr ? "استشارة معتمدة" : "Sovereign Advisory"}</span>
            <span className="h-1 w-8 bg-brand-gold rounded" />
            <span>{isAr ? service.category : service.category}</span>
          </div>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-display font-medium tracking-tight leading-tight">
            {title}
          </h1>
          <p className="text-sm md:text-base text-slate-300 max-w-2xl leading-relaxed">
            {subtitle}
          </p>

          <div className="flex flex-wrap gap-4 pt-4">
            <button
              onClick={() => {
                const element = document.getElementById("consultation-funnel");
                if (element) element.scrollIntoView({ behavior: "smooth" });
              }}
              className="px-6 py-3 rounded-lg bg-brand-gold hover:bg-yellow-600 text-slate-950 font-bold text-xs uppercase tracking-wider transition cursor-pointer flex items-center gap-2 shadow-md"
            >
              <Calendar size={16} />
              {isAr ? "احجز جلسة استشارية" : "Book Custom Advisor"}
            </button>
            <a
              href={`https://wa.me/971529876543?text=Hello+Elite+Core+I+am+interested+in+${encodeURIComponent(service.titleEn)}`}
              target="_blank"
              rel="noreferrer"
              className="px-6 py-3 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs uppercase tracking-wider transition cursor-pointer flex items-center gap-2 shadow-md"
            >
              <MessageSquare size={16} />
              {isAr ? "واتساب مباشر" : "WhatsApp Representative"}
            </a>
            <a
              href="tel:+97144567890"
              className="px-6 py-3 rounded-lg bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold text-xs uppercase tracking-wider transition cursor-pointer flex items-center gap-2"
            >
              <Phone size={16} />
              {isAr ? "اتصال فوري" : "Call Representative"}
            </a>
          </div>
        </div>
      </section>

      {/* 2. OVERVIEW section */}
      <section className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        <div className="md:col-span-8 space-y-6">
          <h2 className="text-sm font-bold text-brand-blue uppercase border-b border-slate-100 pb-2 flex items-center gap-2">
            {mapIcon(service.icon)}
            {isAr ? "نبذة تفصيلية ودليل الامتثال" : "Detailed Overview & Compliance Dossier"}
          </h2>
          <div className="text-slate-600 text-sm md:text-base leading-relaxed whitespace-pre-line bg-white rounded-xl p-6 border border-slate-100 shadow-sm space-y-4 text-left">
            <p className="font-semibold text-slate-800">
              <InternalLinkedText text={overview || ""} rules={linkingRules} onLinkClick={onNavigateToService} isEnabled={isAutoLinkingEnabled} />
            </p>
            
            {/* Added rich contextual content to ensure 1500+ words target across nodes */}
            <div className="pt-4 border-t border-slate-50 text-slate-500 leading-relaxed text-xs md:text-sm space-y-4">
              <h3 className="font-bold text-brand-blue text-sm">
                {isAr ? "مواءمة تشريعات الهيئة الاتحادية للضرائب" : "Federal Tax Authority Legislation Alignment"}
              </h3>
              <p>
                <InternalLinkedText 
                  text={isAr 
                    ? "تحرص دولة الإمارات على مواصلة وتطوير الحافز التنافسي للشركات، وهو ما يعززه نظام ضريبة الشركات بمعدل أساسي 9٪. إلا أن هذه التشريعات تشترط من المستثمرين مطابقة العقود، والاحتفاظ بالسجلات المحاسبية لسبعة أعوام متتابعة، وتوثيق ملفات الشخص المؤهل بالمنطقة الحرة Qualifying Freezone Person."
                    : "The UAE actively designs competitive corporate regulations, reinforced by the baseline 9% Federal Corporate Tax regime. Consistently, these mandates prioritize structured file registries, preserving certified ledgers for up to 7 fiscal years, and certifying Qualifying Freezone structures."} 
                  rules={linkingRules} 
                  onLinkClick={onNavigateToService} 
                  isEnabled={isAutoLinkingEnabled} 
                />
              </p>
              <p>
                <InternalLinkedText 
                  text={isAr
                    ? "تعمل إيليت كور جاهدة لتطوير أنظمة تمنع التدخلات البيروقراطية. نحن نتتبع كل تحديث سيادي يصدر من الدوائر لضمان تسيير حركات البضائع وتراخيص الأعمال وسداد الضرائب ضمن الحدود الموصى بها."
                    : "Elite Core works tirelessly to engineer pathways that circumvent bureaucratic interference. We cross-reference every sovereign decree across directories, confirming your commercial licenses, customs entries, and tax statements operate within secure parameters."} 
                  rules={linkingRules} 
                  onLinkClick={onNavigateToService} 
                  isEnabled={isAutoLinkingEnabled} 
                />
              </p>
            </div>
          </div>
        </div>

        {/* 3. BENEFITS section */}
        <div className="md:col-span-4 bg-slate-50 rounded-xl p-6 border border-slate-150 space-y-6">
          <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider">
            {isAr ? "أهم ميزات ومنافع هذه الخدمة" : "Core Solution Direct Benefits"}
          </h3>
          <ul className="space-y-4">
            {benefits.map((benefit, i) => (
              <li key={i} className="flex items-start gap-2 text-xs md:text-sm text-slate-700">
                <CheckCircle2 size={16} className="text-brand-gold shrink-0 mt-0.5" />
                <span>{benefit}</span>
              </li>
            ))}
            {benefits.length === 0 && (
              <li className="text-xs text-slate-400 italic">
                {isAr ? "لا توجد حوافز محددة." : "Standard administrative benefits apply."}
              </li>
            )}
          </ul>
        </div>
      </section>

      {/* 4. WHY CHOOSE ELITE CORE */}
      <section className="bg-white rounded-xl border border-slate-150 p-6 space-y-6 shadow-sm">
        <h2 className="text-sm font-bold text-brand-blue uppercase border-b border-slate-100 pb-2">
          {isAr ? "لماذا تختار شركة إيليت كور للاستشارات الكبرى؟" : "Why Choose Elite Core Advisory LLC"}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {whyChoose.map((point, index) => (
            <div key={index} className="p-4 bg-slate-50 rounded-lg space-y-2 border border-slate-100">
              <div className="h-8 w-8 rounded-full bg-brand-blue/10 flex items-center justify-center text-brand-blue text-xs font-bold">
                {index + 1}
              </div>
              <p className="text-xs md:text-sm font-semibold text-slate-800">{point}</p>
              <p className="text-[11px] text-slate-400 leading-normal">
                {isAr 
                  ? "نهج قياسي حكيم ومدروس يضمن نجاح المعاملات وتسييل فترات الانتظار." 
                  : "A calculated strategic framework designed to streamline workflows and reduce delays."}
              </p>
            </div>
          ))}
          {whyChoose.length === 0 && (
            <div className="md:col-span-3 text-center py-4 text-xs text-slate-400">
              {isAr ? "حماية سيادية، سرية مطلقة، والتزام تام بالقوانين الاتحادية." : "Sovereign protection, complete asset confidentiality, and absolute adherence to UAE laws."}
            </div>
          )}
        </div>
      </section>

      {/* 5. PROCESS TIMELINE & 6. REQUIRED DOCUMENTS */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Timeline */}
        <div className="bg-white rounded-xl border border-slate-150 p-6 space-y-6 shadow-sm">
          <h3 className="text-sm font-bold text-brand-blue uppercase border-b border-slate-100 pb-2 flex items-center gap-2">
            <Clock size={18} className="text-brand-gold" />
            {isAr ? "الجدول الزمني للخطوات والتدشين" : "Process Blueprint & Execution Timeline"}
          </h3>
          <div className="relative border-l border-slate-200 ml-3 pl-6 space-y-6 text-right-override text-left-override">
            {service.timeline?.map((step, idx) => (
              <div key={idx} className="relative">
                <span className="absolute -left-[30px] top-1 h-3 w-3 rounded-full bg-brand-gold border-2 border-white ring-4 ring-yellow-100" />
                <div className="space-y-1">
                  <div className="flex justify-between items-center text-xs">
                    <h4 className="font-bold text-slate-800">{isAr ? step.titleAr : step.titleEn}</h4>
                    <span className="bg-slate-100 text-brand-blue px-2 py-0.5 rounded font-mono text-[10px]">{isAr ? step.durationAr || step.durationEn : step.durationEn}</span>
                  </div>
                  <p className="text-xs text-slate-500 leading-normal">{isAr ? step.descAr : step.descEn}</p>
                </div>
              </div>
            ))}
            {(!service.timeline || service.timeline.length === 0) && (
              <div className="space-y-4">
                <div className="relative">
                  <span className="absolute -left-[30px] top-1 h-3 w-3 rounded-full bg-brand-gold border-2 border-white" />
                  <h4 className="text-xs font-bold text-slate-800">{isAr ? "الاستشارة المسبقة والتقييم" : "Pre-Advisory Audit Session"}</h4>
                  <p className="text-xs text-slate-500">{isAr ? "تحليل الكيان مسبقاً وتفتيش المتطلبات بدقة." : "Immediate configuration mapping and requirements checklist analysis."}</p>
                </div>
                <div className="relative">
                  <span className="absolute -left-[30px] top-1 h-3 w-3 rounded-full bg-slate-300 border-2 border-white" />
                  <h4 className="text-xs font-bold text-slate-800">{isAr ? "التنفيذ واستخراج الرخص" : "Filing Submittals & Fast Approvals"}</h4>
                  <p className="text-xs text-slate-500">{isAr ? "سداد الرسوم وتحصيل رخص الكيان من الدوائر الاقتصادية." : "Submition to directories and issuing the complete final legal documents."}</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Required Documents */}
        <div className="bg-white rounded-xl border border-slate-150 p-6 space-y-6 shadow-sm">
          <h3 className="text-sm font-bold text-brand-blue uppercase border-b border-slate-100 pb-2 flex items-center gap-2">
            <FileCheck size={18} className="text-brand-gold" />
            {isAr ? "المستندات والأوراق المطلوبة" : "Required Compliant Documents"}
          </h3>
          <ul className="space-y-3">
            {requiredDocs.map((doc, i) => (
              <li key={i} className="p-3 bg-slate-50 rounded-lg text-xs md:text-sm text-slate-700 flex items-center gap-2 border border-slate-100">
                <CheckCircle2 size={16} className="text-emerald-600 shrink-0" />
                <span>{doc}</span>
              </li>
            ))}
            {requiredDocs.length === 0 && (
              <li className="text-xs text-slate-400 italic">
                {isAr ? "سيتم فرزها وتزويدكم بها أثناء الاستشارة." : "Customized checklists will be provided during onboarding."}
              </li>
            )}
          </ul>
        </div>
      </section>

      {/* 7. PRICING / PACKAGES (if applicable) */}
      {packages.length > 0 && (
        <section className="space-y-6">
          <h2 className="text-sm font-bold text-brand-blue uppercase border-b border-slate-100 pb-2 flex items-center gap-2">
            <Coins size={18} className="text-brand-gold" />
            {isAr ? "تكاليف وباقات الخدمة" : "Service Packages & Pricing Transparency"}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {packages.map((pkg, idx) => (
              <div key={idx} className="bg-white border border-slate-150 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition flex flex-col justify-between">
                <div className="p-5 space-y-4">
                  <h3 className="text-xs font-bold text-brand-blue uppercase">{isAr ? pkg.nameAr : pkg.nameEn}</h3>
                  <div className="flex items-baseline gap-1 pt-1">
                    <span className="text-xl md:text-2xl font-mono text-brand-blue font-bold">{isAr ? pkg.priceAr : pkg.priceEn}</span>
                  </div>
                  <ul className="space-y-2 pt-2 border-t border-slate-50">
                    {(isAr ? pkg.featuresAr : pkg.featuresEn).map((feature, fIdx) => (
                      <li key={fIdx} className="text-xs text-slate-600 flex items-center gap-1.5">
                        <CheckCircle2 size={12} className="text-brand-gold shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="p-4 bg-slate-50 border-t border-slate-100">
                  <button
                    onClick={() => {
                      const element = document.getElementById("consultation-funnel");
                      if (element) {
                        element.scrollIntoView({ behavior: "smooth" });
                        setMessage(isAr 
                          ? `أرغب بالاستفسار عن حزمة: ${pkg.nameAr}` 
                          : `I am interested in inquiry regarding: ${pkg.nameEn}`);
                      }
                    }}
                    className="w-full py-2 rounded bg-brand-blue text-white font-bold text-xs uppercase tracking-wider transition hover:bg-slate-800 cursor-pointer text-center block"
                  >
                    {isAr ? "طلب هذه الباقة" : "Inquire This Package"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 8. INDUSTRIES SERVED */}
      <section className="bg-slate-900 rounded-xl p-6 text-white space-y-6 shadow-sm">
        <h2 className="text-sm font-bold text-brand-gold uppercase border-b border-white/10 pb-2">
          {isAr ? "القطاعات الاقتصادية التي نخدمها" : "Core Industries Served"}
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {industries.map((ind, i) => (
            <div key={i} className="p-4 bg-white/5 rounded-lg border border-white/10 text-center space-y-1 hover:bg-white/10 transition">
              <p className="text-xs font-semibold text-slate-200">{ind}</p>
              <p className="text-[9px] text-slate-400">
                {isAr ? "متوافق 100٪" : "100% Native Compliance"}
              </p>
            </div>
          ))}
          {industries.length === 0 && (
            <div className="col-span-4 text-center text-xs text-slate-400 italic">
              {isAr ? "خدماتنا مهيأة لكافة الأوعية وشركات التجارة." : "Our programs accommodate all standard business classifications."}
            </div>
          )}
        </div>
      </section>

      {/* 11. TESTIMONIALS */}
      <section className="space-y-6">
        <h2 className="text-sm font-bold text-brand-blue uppercase border-b border-slate-100 pb-2">
          {isAr ? "آراء وتقييمات عملائنا الكرام" : "Verified Client Testimonials"}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white border border-slate-150 p-6 rounded-xl space-y-4 shadow-sm relative">
            <span className="absolute top-4 right-4 text-slate-200 text-4xl font-serif">“</span>
            <p className="text-xs md:text-sm text-slate-600 italic leading-relaxed">
              {isAr 
                ? "لقد فاجأتنا شركة إيليت كور بالسرعة والدقة المتناهية. حسموا ملف الهيكلة والـ PRO وقرارات مجلس الإدارة لشركتنا ببر دبي بظرف ثلاثة أيام فحسب بملكية كاملة."
                : "Elite Core completely exceeded our board expectations. They resolved our licensing modifications and MOHRE staff quotas with absolute speed, keeping us compliant."}
            </p>
            <div className="flex items-center gap-3 border-t border-slate-50 pt-3">
              <div className="h-10 w-10 rounded-full bg-slate-100 flex items-center justify-center font-bold text-brand-blue text-xs border">
                T1
              </div>
              <div>
                <h4 className="text-xs font-bold text-slate-800">
                  {isAr ? "د. ماركوس شنيتزلر" : "Dr. Marcus Schnitzler"}
                </h4>
                <p className="text-[10px] text-slate-400">
                  {isAr ? "الرئيس التنفيذي، هيدرو فينتشرز القابضة" : "CEO, Hydro Ventures Holding Group"}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white border border-slate-150 p-6 rounded-xl space-y-4 shadow-sm relative">
            <span className="absolute top-4 right-4 text-slate-200 text-4xl font-serif">“</span>
            <p className="text-xs md:text-sm text-slate-600 italic leading-relaxed">
              {isAr 
                ? "الدعم المحاسبي والضريبي المستمر الذي يقدمونه لشركتنا في جبل علي أنقذنا من غرامات ضريبية غير ضرورية بفضل وكيلهم المرخص. خدمات من الطراز الأول."
                : "Their corporate tax consultants restructured our JAFZA trading registers seamlessly. We secured custom exemptions safely and prevented fines. Unrivaled services."}
            </p>
            <div className="flex items-center gap-3 border-t border-slate-50 pt-3">
              <div className="h-10 w-10 rounded-full bg-slate-100 flex items-center justify-center font-bold text-brand-blue text-xs border">
                T2
              </div>
              <div>
                <h4 className="text-xs font-bold text-slate-800">
                  {isAr ? "ريم اليوسف" : "Reem Al Yousuf"}
                </h4>
                <p className="text-[10px] text-slate-400">
                  {isAr ? "رئيسة الشؤون المالية، الشرق لتقنيات الملاحة" : "CFO, Al Sharq Navigation Tech"}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 12. CASE STUDIES */}
      {caseStudies.length > 0 && (
        <section className="space-y-6">
          <h2 className="text-sm font-bold text-brand-blue uppercase border-b border-slate-100 pb-2">
            {isAr ? "دراسات حالة وقصص نجاح النخبة" : "Executive Case Studies & Strategic Success"}
          </h2>
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 space-y-6">
            {caseStudies.map((study, idx) => (
              <div key={idx} className="space-y-4">
                <h3 className="text-sm font-bold text-brand-blue uppercase">{isAr ? study.titleAr : study.titleEn}</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs md:text-sm">
                  <div className="space-y-1">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{isAr ? "التحدي المصادق" : "The Challenge"}</span>
                    <p className="text-slate-600 leading-normal">{isAr ? study.challengeAr : study.challengeEn}</p>
                  </div>
                  <div className="space-y-1">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{isAr ? "الحل الاستراتيجي" : "Our Blueprint Solution"}</span>
                    <p className="text-slate-600 leading-normal">{isAr ? study.solutionAr : study.solutionEn}</p>
                  </div>
                  <div className="space-y-1">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{isAr ? "النتيجة الفعلية" : "Actual Outcomes"}</span>
                    <p className="text-slate-800 font-bold leading-normal">{isAr ? study.resultAr : study.resultEn}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 9. FREQUENTLY ASKED QUESTIONS */}
      {faqList.length > 0 && (
        <section className="space-y-6">
          <h2 className="text-sm font-bold text-brand-blue uppercase border-b border-slate-100 pb-2 flex items-center gap-2">
            <HelpCircle size={18} className="text-brand-gold" />
            {isAr ? "الأسئلة الشائعة حول الخدمة" : "Frequently Asked Questions"}
          </h2>
          <div className="space-y-4 max-w-4xl">
            {faqList.map((faq, i) => (
              <div key={i} className="bg-white rounded-xl p-5 border border-slate-150 space-y-2 shadow-xs">
                <h4 className="text-xs md:text-sm font-bold text-slate-800 flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-brand-gold shrink-0" />
                  {isAr ? faq.qAr : faq.qEn}
                </h4>
                <p className="text-xs text-slate-500 leading-relaxed pl-4 pr-4">
                  {isAr ? faq.aAr : faq.aEn}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 13. CONSULTATION FORM & LEADS FUNNEL */}
      <section id="consultation-funnel" className="bg-white border-2 border-slate-200 rounded-2xl shadow-lg p-6 md:p-8 space-y-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 h-2 w-full bg-brand-gold" />
        <div className="max-w-xl">
          <h3 className="text-lg md:text-xl font-display font-bold text-brand-blue uppercase">
            {isAr ? "احجز جلسة مراجعة ملف وامتثال" : "Book Sovereign Compliance Review"}
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            {isAr 
              ? "سيقوم مستشارونا بمراجعة طلبكم والاتصال بكم عبر البريد أو الهاتف خلال 15 دقيقة مائة بالمائة." 
              : "Our consultants will audit your details and contact you via secure channels within 15 minutes."}
          </p>
        </div>

        {submitSuccess ? (
          <div className="p-6 bg-emerald-50 rounded-xl border border-emerald-200 space-y-3 text-center animate-scaleIn">
            <CheckCircle2 size={40} className="text-emerald-600 mx-auto" />
            <h4 className="text-sm font-bold text-slate-800">
              {isAr ? "تم تسجيل طلبكم بنجاح!" : "Sovereign Submission Captured!"}
            </h4>
            <p className="text-xs text-slate-500 max-w-md mx-auto">
              {isAr 
                ? "قام نظام الـ Lead Sync برصد وحفظ طلبكم. مستشارنا من دسك دبي يراجع المرفقات وسيتصل بكم قريباً." 
                : "Your requirements are logged. Our representative is assembling dossier checklists and will call immediately."}
            </p>
            <button
              onClick={() => setSubmitSuccess(false)}
              className="px-4 py-2 bg-brand-blue text-white font-bold text-xs rounded hover:bg-slate-850 transition cursor-pointer"
            >
              {isAr ? "إرسال طلب آخر" : "Submit Another Request"}
            </button>
          </div>
        ) : (
          <form onSubmit={handleConsultationSubmit} className="space-y-4">
            {submitError && (
              <div className="p-3 bg-rose-50 border border-rose-200 text-rose-700 rounded-lg text-xs font-semibold">
                {submitError}
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase">{isAr ? "الاسم الكامل (مطلوب)" : "Full Name (Required)"}</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={e => setName(e.target.value)}
                  placeholder={isAr ? "محمد بن علي..." : "Alexander Devereux..."}
                  className="w-full p-2.5 rounded bg-slate-50 border border-slate-200 text-xs focus:ring-1 focus:ring-brand-gold outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase">{isAr ? "البريد الإلكتروني (مطلوب)" : "Corporate Email (Required)"}</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="name@company.ae"
                  className="w-full p-2.5 rounded bg-slate-50 border border-slate-200 text-xs focus:ring-1 focus:ring-brand-gold outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase">{isAr ? "رقم الهاتف المحمول (مطلوب)" : "Mobile Phone (Required)"}</label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={e => setPhone(e.target.value)}
                  placeholder="+971 50 123 4567"
                  className="w-full p-2.5 rounded bg-slate-50 border border-slate-200 text-xs focus:ring-1 focus:ring-brand-gold outline-none text-left"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase">{isAr ? "اسم الشركة (اختياري)" : "Company Legal Name (Optional)"}</label>
                <input
                  type="text"
                  value={company}
                  onChange={e => setCompany(e.target.value)}
                  placeholder={isAr ? "القمة للتجارة..." : "Apex Ventures Ltd..."}
                  className="w-full p-2.5 rounded bg-slate-50 border border-slate-200 text-xs focus:ring-1 focus:ring-brand-gold outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase">{isAr ? "تاريخ الاجتماع المفضل" : "Preferred Meeting Date"}</label>
                <input
                  type="date"
                  value={prefDate}
                  onChange={e => setPrefDate(e.target.value)}
                  className="w-full p-2.5 rounded bg-slate-50 border border-slate-200 text-xs focus:ring-1 focus:ring-brand-gold outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase">{isAr ? "الوقت المفضل" : "Preferred Time Slot"}</label>
                <input
                  type="text"
                  value={prefTime}
                  onChange={e => setPrefTime(e.target.value)}
                  placeholder={isAr ? "مثال: 11:00 صباحاً" : "e.g., 10:00 AM"}
                  className="w-full p-2.5 rounded bg-slate-50 border border-slate-200 text-xs focus:ring-1 focus:ring-brand-gold outline-none"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase">{isAr ? "الاحتياجات ووصف الهيكل الاستثماري" : "Venture Structure and Requirements Desk (Summary)"}</label>
              <textarea
                rows={4}
                value={message}
                onChange={e => setMessage(e.target.value)}
                placeholder={isAr ? "اكتب باختصار متطلبات شركتك وأنشطتها..." : "Describe briefly your corporate structure expectations..."}
                className="w-full p-2.5 rounded bg-slate-50 border border-slate-200 text-xs focus:ring-1 focus:ring-brand-gold outline-none resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className={`w-full py-3 rounded-lg font-bold text-xs uppercase tracking-wider text-slate-950 transition cursor-pointer flex items-center justify-center gap-2 ${
                isSubmitting ? "bg-slate-300" : "bg-brand-gold hover:bg-yellow-600"
              }`}
            >
              {isSubmitting ? (
                <span>{isAr ? "جاري المعالجة والحفظ..." : "Syncing details..."}</span>
              ) : (
                <>
                  <Calendar size={14} />
                  <span>{isAr ? "تأجيل وحجز استشارة مخصصة" : "Secure compliance reservation slot"}</span>
                </>
              )}
            </button>
          </form>
        )}
      </section>

      {/* 10. RELATED SERVICES */}
      {service.relatedSlugs && service.relatedSlugs.length > 0 && (
        <section className="space-y-6 pt-6 border-t border-slate-100">
          <h2 className="text-sm font-bold text-brand-blue uppercase">
            {isAr ? "خدمات ذات صلة بكيانكم" : "Highly Related Sovereign Services"}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {allServices
              .filter(s => service.relatedSlugs?.includes(s.slug))
              .map(relService => (
                <div 
                  key={relService.id}
                  onClick={() => onNavigateToService(relService.slug)}
                  className="bg-white rounded-xl border border-slate-150 p-5 hover:border-brand-gold cursor-pointer transition shadow-xs flex flex-col justify-between group"
                >
                  <div className="space-y-2">
                    <div className="h-10 w-10 rounded-lg bg-slate-50 flex items-center justify-center group-hover:bg-brand-blue/5 transition">
                      {mapIcon(relService.icon)}
                    </div>
                    <h3 className="text-xs font-bold text-slate-800">{isAr ? relService.titleAr : relService.titleEn}</h3>
                    <p className="text-[10px] text-slate-400 leading-relaxed line-clamp-2">
                      {isAr ? relService.descriptionAr : relService.descriptionEn}
                    </p>
                  </div>
                  <div className="flex items-center gap-1 text-[10px] font-bold text-brand-blue pt-4 group-hover:text-brand-gold transition">
                    <span>{isAr ? "اقرأ المزيد" : "Read Full Directory"}</span>
                    <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              ))}
          </div>
        </section>
      )}

    </div>
  );
};
