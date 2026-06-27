import React, { useState, useEffect } from "react";
import { LocationSEOPage } from "../types";
import { Calendar, MessageSquare, Phone, MapPin, CheckCircle2, ChevronRight } from "lucide-react";

interface LocationPageProps {
  page: LocationSEOPage;
  isAr: boolean;
  onNavigateToHub: () => void;
  settings?: any;
}

export const LocationPage: React.FC<LocationPageProps> = ({ page, isAr, onNavigateToHub, settings }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const heroTitle = isAr ? page.heroTitleAr : page.heroTitleEn;
  const heroSubtitle = isAr ? page.heroSubtitleAr : page.heroSubtitleEn;
  const content = isAr ? page.contentAr : page.contentEn;
  const faqs = isAr ? page.faqAr : page.faqEn;

  // Real-time metadata and Schema injection
  useEffect(() => {
    // Inject custom JSON-LD schemas
    const scriptLocal = document.createElement("script");
    scriptLocal.type = "application/ld+json";
    scriptLocal.text = page.schemas.localBusinessSchema || "{}";
    document.head.appendChild(scriptLocal);

    const scriptBread = document.createElement("script");
    scriptBread.type = "application/ld+json";
    scriptBread.text = page.schemas.breadcrumbSchema || "{}";
    document.head.appendChild(scriptBread);

    // Sync tab title
    const originalTitle = document.title;
    document.title = isAr ? page.metaTitleAr : page.metaTitleEn;

    // Sync description meta tag
    let metaDesc = document.querySelector('meta[name="description"]');
    let originalDesc = "";
    if (metaDesc) {
      originalDesc = metaDesc.getAttribute("content") || "";
      metaDesc.setAttribute("content", isAr ? page.metaDescriptionAr : page.metaDescriptionEn);
    }

    return () => {
      document.head.removeChild(scriptLocal);
      document.head.removeChild(scriptBread);
      document.title = originalTitle;
      if (metaDesc && originalDesc) {
        metaDesc.setAttribute("content", originalDesc);
      }
    };
  }, [page, isAr]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !phone) {
      setSubmitError(isAr ? "الرجاء تعبئة الاسم الكامل، البريد الإلكتروني والهاتف." : "Please fill in all mandatory fields: Name, Email, and Phone.");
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
          serviceId: `location-${page.slug}`,
          serviceName: `Geographical Setup: ${page.titleEn}`,
          message: message || "Interested in targeted localized setup services.",
          source: `SEO Landing Page: ${page.slug}`
        })
      });

      if (!response.ok) {
        throw new Error("Landed prospect registration failed.");
      }

      setSubmitSuccess(true);
      setName("");
      setEmail("");
      setPhone("");
      setCompany("");
      setMessage("");
    } catch (err) {
      setSubmitError(isAr ? "حدث خطأ أثناء الاتصال بالخادم. يرجى المحاولة ثانية." : "A communication error occurred. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className={`space-y-16 animate-fadeIn ${isAr ? "text-right" : "text-left"}`} dir={isAr ? "rtl" : "ltr"}>
      
      {/* Visual Breadcrumb / Back Navigation */}
      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-4 font-medium px-1">
        <button 
          onClick={onNavigateToHub}
          className="hover:text-brand-gold transition-colors flex items-center gap-1 cursor-pointer"
        >
          {isAr ? "الرئيسية" : "Home"}
        </button>
        <ChevronRight size={12} className={isAr ? "rotate-180 text-slate-400 shrink-0" : "text-slate-400 shrink-0"} />
        <button 
          onClick={onNavigateToHub}
          className="hover:text-brand-gold transition-colors flex items-center gap-1 cursor-pointer"
        >
          {isAr ? "دليل الخدمات" : "Services Hub"}
        </button>
        <ChevronRight size={12} className={isAr ? "rotate-180 text-slate-400 shrink-0" : "text-slate-400 shrink-0"} />
        <span className="text-slate-800 font-semibold">{isAr ? page?.titleAr : page?.titleEn}</span>
      </div>
      
      {/* LOCAL HERO Banner */}
      <section className="relative bg-gradient-to-r from-slate-900 via-brand-blue to-slate-950 text-white rounded-2xl p-8 md:p-12 lg:p-16 overflow-hidden shadow-xl">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,_var(--tw-gradient-stops))] from-yellow-500/10 via-transparent to-transparent pointer-events-none" />
        <div className="relative z-10 max-w-4xl space-y-6">
          <div className="flex items-center gap-2 text-xs font-mono text-brand-gold tracking-widest uppercase">
            <MapPin size={14} />
            <span>{isAr ? "دليل التموضع الإقليمي المعتمد" : "Sovereign Territorial Guide"}</span>
            <span className="h-1 w-8 bg-brand-gold rounded" />
            <span>{isAr ? page.titleAr : page.titleEn}</span>
          </div>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-display font-medium tracking-tight leading-tight">
            {heroTitle}
          </h1>
          <p className="text-sm md:text-base text-slate-300 max-w-2xl leading-relaxed">
            {heroSubtitle}
          </p>

          <div className="flex flex-wrap gap-4 pt-4">
            <button
              onClick={() => {
                const form = document.getElementById("location-lead-funnel");
                if (form) form.scrollIntoView({ behavior: "smooth" });
              }}
              className="px-6 py-3 rounded-lg bg-brand-gold hover:bg-yellow-600 text-slate-950 font-bold text-xs uppercase tracking-wider transition cursor-pointer flex items-center gap-2"
            >
              <Calendar size={16} />
              {isAr ? "حجز استشارة فورية بالإقليم" : "Secure localized session"}
            </button>
            <a
              href={`https://wa.me/${(settings?.whatsappNumber || "971505018899").replace(/\+/g, "")}?text=Hi+Elite+Core+I+need+custom+support+for+${encodeURIComponent(page.titleEn)}`}
              target="_blank"
              rel="noreferrer"
              className="px-6 py-3 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs uppercase tracking-wider transition cursor-pointer flex items-center gap-2"
            >
              <MessageSquare size={16} />
              {isAr ? "راسل منسق الإمارة" : "Contact Regional Desk"}
            </a>
          </div>
        </div>
      </section>

      {/* FOCUS KEYWORDS BADGES */}
      <div className="flex flex-wrap items-center gap-3 bg-slate-50 p-4 rounded-xl border border-slate-150">
        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider font-mono">
          {isAr ? "مؤشرات المطابقة وجوجل المتتبعة /" : "Active Focus Keywords:"}
        </span>
        {page.focusKeywords.map((kw, idx) => (
          <span key={idx} className="bg-white text-slate-600 px-3 py-1 rounded-full text-xs border border-slate-200 font-medium">
            #{kw}
          </span>
        ))}
      </div>

      {/* 1500+ WORDS DETAILED GUIDE CONTENT */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 space-y-6">
          <h2 className="text-sm font-bold text-brand-blue uppercase border-b border-slate-100 pb-2">
            {isAr ? "دليل التأسيس والالتزام بالضريبة والجمارك" : "Legislative Structure & Territorial Analysis"}
          </h2>
          <div className="bg-white border border-slate-150 p-6 rounded-xl shadow-xs text-slate-600 text-sm md:text-base leading-relaxed space-y-6 whitespace-pre-line">
            {content}
          </div>
        </div>

        {/* SIDE BAR LOCAL FAQ */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-slate-950 text-white p-6 rounded-xl space-y-4 border border-slate-800 shadow-md">
            <h3 className="text-xs font-bold text-brand-gold uppercase tracking-wider">
              {isAr ? "الأسئلة الأكثر أهمية بالإمارة" : "Regional Critical FAQ"}
            </h3>
            <div className="space-y-4">
              {faqs.map((faq, i) => (
                <div key={i} className="space-y-1">
                  <h4 className="text-xs font-bold text-slate-200">{faq.q}</h4>
                  <p className="text-[11px] text-slate-400 leading-normal">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white border border-slate-150 p-6 rounded-xl space-y-4">
            <h3 className="text-xs font-bold text-brand-blue uppercase">
              {isAr ? "ضمانات حوكمة الاستحواذ" : "Elite Core Performance Pledge"}
            </h3>
            <ul className="space-y-3">
              {[
                isAr ? "دراسة الوعاء مسبقاً وتجنب الرفض المالي." : "Pre-audit verification preventing rejections.",
                isAr ? "وكيل ضريبي وممثل قانوني ذو سوابق عريقة." : "Authorized FTA tax representation.",
                isAr ? "نظام حماية وسرية للملفات متوافق 100٪." : "100% compliant data confidentiality."
              ].map((pledge, i) => (
                <li key={i} className="flex items-start gap-2 text-xs text-slate-700">
                  <CheckCircle2 size={14} className="text-emerald-600 shrink-0 mt-0.5" />
                  <span>{pledge}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* REGIONAL CONTACT FORM */}
      <section id="location-lead-funnel" className="bg-white border-2 border-slate-200 rounded-2xl shadow-md p-6 md:p-8 space-y-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 h-2 w-full bg-brand-gold" />
        <div className="max-w-xl">
          <h3 className="text-lg md:text-xl font-display font-bold text-brand-blue uppercase">
            {isAr ? `تواصل بفرعنا المخصص لـ ${page.titleAr}` : `Inquire about ${page.titleEn} Solutions`}
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            {isAr 
              ? "سجل أطروحاتك اليوم وتلق تفتيش وعرض مالي متكامل لخطتك ببر دبي والمناطق." 
              : "Register your request and receive localized tax assessments and corporate structured fee schedules."}
          </p>
        </div>

        {submitSuccess ? (
          <div className="p-6 bg-emerald-50 rounded-xl border border-emerald-200 text-center space-y-3">
            <CheckCircle2 size={40} className="text-emerald-600 mx-auto" />
            <h4 className="text-sm font-bold text-slate-800">
              {isAr ? "تم إرسال وقبول استمارتكم بنجاح!" : "Local Consultation Scheduled!"}
            </h4>
            <p className="text-xs text-slate-500">
              {isAr 
                ? "سيقوم مستشار دبي الإقليمي بالرد هاتفياً خلال دقائق محدودة وإبداء الرأي والحلول." 
                : "A regional corporate specialist of the respective Emirate is auditing your file and will respond shortly."}
            </p>
            <button
              onClick={() => setSubmitSuccess(false)}
              className="px-4 py-2 bg-brand-blue text-white font-bold text-xs rounded hover:bg-slate-800 transition"
            >
              {isAr ? "تحرير طلب جديد" : "Submit Another Enquiry"}
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            {submitError && (
              <div className="p-3 bg-rose-50 border border-rose-200 text-rose-700 rounded text-xs font-semibold">
                {submitError}
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="text"
                required
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder={isAr ? "الاسم الكريم الكامل..." : "Full Contact Name..."}
                className="w-full p-2.5 rounded bg-slate-50 border border-slate-200 text-xs focus:ring-1 focus:ring-brand-gold outline-none"
              />
              <input
                type="email"
                required
                value={email}
                placeholder="corporate@email.ae"
                onChange={e => setEmail(e.target.value)}
                className="w-full p-2.5 rounded bg-slate-50 border border-slate-200 text-xs focus:ring-1 focus:ring-brand-gold outline-none"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="tel"
                required
                value={phone}
                placeholder="+971 50..."
                onChange={e => setPhone(e.target.value)}
                className="w-full p-2.5 rounded bg-slate-50 border border-slate-200 text-xs focus:ring-1 focus:ring-brand-gold outline-none text-left"
              />
              <input
                type="text"
                value={company}
                placeholder={isAr ? "اسم المؤسسة والشركة..." : "Legal trading brand..."}
                onChange={e => setCompany(e.target.value)}
                className="w-full p-2.5 rounded bg-slate-50 border border-slate-200 text-xs focus:ring-1 focus:ring-brand-gold outline-none"
              />
            </div>

            <textarea
              rows={4}
              value={message}
              placeholder={isAr ? "ما هي الأنشطة التي تود الترخيص لها بالإقليم والأسئلة الخاصة بها..." : "Enter additional requirements or target timeline specifications..."}
              onChange={e => setMessage(e.target.value)}
              className="w-full p-2.5 rounded bg-slate-50 border border-slate-200 text-xs focus:ring-1 focus:ring-brand-gold outline-none resize-none"
            />

            <button
              type="submit"
              disabled={isSubmitting}
              className={`w-full py-3 rounded-lg text-slate-950 font-bold text-xs uppercase tracking-wider transition ${
                isSubmitting ? "bg-slate-300 pointer-events-none" : "bg-brand-gold hover:bg-yellow-600"
              }`}
            >
              {isSubmitting ? (
                <span>{isAr ? "جاري الإرسال للتسجيل بـ CRM..." : "Syncing lead..."}</span>
              ) : (
                <span>{isAr ? "إرسال وتوكيل ممثل الإقليم" : "Submit & Secure Localized Consultation"}</span>
              )}
            </button>
          </form>
        )}
      </section>

    </div>
  );
};
