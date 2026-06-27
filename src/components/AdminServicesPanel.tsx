import React, { useState } from "react";
import { ExtendedService, ServiceFAQ, ServicePackage, ServiceTimelineStep, ServiceCaseStudy } from "../types";
import { 
  Save, 
  Plus, 
  Trash2, 
  Sparkles, 
  FileText, 
  Coins, 
  HelpCircle, 
  Award,
  Globe2,
  ListOrdered,
  Eye
} from "lucide-react";

interface AdminServicesPanelProps {
  services: ExtendedService[];
  isAr: boolean;
  onRefreshData?: () => void;
}

export const AdminServicesPanel: React.FC<AdminServicesPanelProps> = ({
  services = [],
  isAr,
  onRefreshData
}) => {
  const [selectedServiceId, setSelectedServiceId] = useState<string>(services[0]?.id || "");
  const [activeSubTab, setActiveSubTab] = useState<"seo" | "content" | "timeline" | "pricing" | "faqs" | "cases">("seo");
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [saveError, setSaveError] = useState("");

  const currentService = services.find(s => s.id === selectedServiceId);

  // Form states cloned on service switcher selection
  const [formData, setFormData] = React.useState<any>(null);

  React.useEffect(() => {
    if (currentService) {
      setFormData({
        heroTitleEn: currentService.heroTitleEn || "",
        heroTitleAr: currentService.heroTitleAr || "",
        heroSubtitleEn: currentService.heroSubtitleEn || "",
        heroSubtitleAr: currentService.heroSubtitleAr || "",
        overviewEn: currentService.overviewEn || "",
        overviewAr: currentService.overviewAr || "",
        benefitsEn: currentService.benefitsEn || [],
        benefitsAr: currentService.benefitsAr || [],
        whyChooseEn: currentService.whyChooseEn || [],
        whyChooseAr: currentService.whyChooseAr || [],
        requiredDocsEn: currentService.requiredDocsEn || [],
        requiredDocsAr: currentService.requiredDocsAr || [],
        industriesEn: currentService.industriesEn || [],
        industriesAr: currentService.industriesAr || [],
        priceEn: currentService.priceEn || "",
        priceAr: currentService.priceAr || "",
        
        // SEO specific
        metaTitle: currentService.seoData?.metaTitle || "",
        metaDescription: currentService.seoData?.metaDescription || "",
        canonicalUrl: currentService.seoData?.canonicalUrl || "",
        focusKeywords: currentService.seoData?.focusKeywords || [],
        breadcrumbs: currentService.seoData?.breadcrumbs || [],
        ogTitle: currentService.seoData?.ogTitle || "",
        ogDescription: currentService.seoData?.ogDescription || "",
        twitterTitle: currentService.seoData?.twitterTitle || "",
        twitterDescription: currentService.seoData?.twitterDescription || "",
        
        // Schemas
        breadcrumbSchema: currentService.seoData?.schemas?.breadcrumbSchema || "",
        serviceSchema: currentService.seoData?.schemas?.serviceSchema || "",
        faqSchema: currentService.seoData?.schemas?.faqSchema || "",
        localBusinessSchema: currentService.seoData?.schemas?.localBusinessSchema || "",

        // Arrays
        timeline: currentService.timeline || [],
        pricingPackages: currentService.pricingPackages || [],
        faqsList: currentService.faqsList || [],
        caseStudies: currentService.caseStudies || []
      });
      setSaveSuccess(false);
      setSaveError("");
    }
  }, [selectedServiceId, currentService]);

  if (!currentService || !formData) {
    return (
      <div className="p-8 text-center text-slate-400">
        No services available for administrative management. Please sync your dataset.
      </div>
    );
  }

  const handleSave = async () => {
    setIsSaving(true);
    setSaveError("");
    setSaveSuccess(false);

    const payload = {
      ...currentService,
      heroTitleEn: formData.heroTitleEn,
      heroTitleAr: formData.heroTitleAr,
      heroSubtitleEn: formData.heroSubtitleEn,
      heroSubtitleAr: formData.heroSubtitleAr,
      overviewEn: formData.overviewEn,
      overviewAr: formData.overviewAr,
      benefitsEn: formData.benefitsEn,
      benefitsAr: formData.benefitsAr,
      whyChooseEn: formData.whyChooseEn,
      whyChooseAr: formData.whyChooseAr,
      requiredDocsEn: formData.requiredDocsEn,
      requiredDocsAr: formData.requiredDocsAr,
      industriesEn: formData.industriesEn,
      industriesAr: formData.industriesAr,
      priceEn: formData.priceEn,
      priceAr: formData.priceAr,
      timeline: formData.timeline,
      pricingPackages: formData.pricingPackages,
      faqsList: formData.faqsList,
      caseStudies: formData.caseStudies,
      seoData: {
        focusKeywords: formData.focusKeywords,
        metaTitle: formData.metaTitle,
        metaDescription: formData.metaDescription,
        canonicalUrl: formData.canonicalUrl,
        breadcrumbs: formData.breadcrumbs,
        ogTitle: formData.ogTitle || formData.metaTitle,
        ogDescription: formData.ogDescription || formData.metaDescription,
        twitterTitle: formData.twitterTitle || formData.metaTitle,
        twitterDescription: formData.twitterDescription || formData.metaDescription,
        schemas: {
          breadcrumbSchema: formData.breadcrumbSchema,
          serviceSchema: formData.serviceSchema,
          faqSchema: formData.faqSchema,
          localBusinessSchema: formData.localBusinessSchema
        }
      }
    };

    try {
      const response = await fetch(`/api/services/${currentService.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        throw new Error("Failed to update in-memory storage on server.");
      }

      setSaveSuccess(true);
      if (onRefreshData) onRefreshData();
    } catch (err: any) {
      setSaveError(err.message || "An error occurred while saving metadata.");
    } finally {
      setIsSaving(false);
    }
  };

  // Helper Array Managers
  const addTimelineStep = () => {
    const steps = [...formData.timeline];
    steps.push({ titleEn: "New Step", titleAr: "خطوة جديدة", descEn: "", descAr: "", durationEn: "Day X" });
    setFormData({ ...formData, timeline: steps });
  };

  const removeTimelineStep = (idx: number) => {
    const steps = formData.timeline.filter((_: any, i: number) => i !== idx);
    setFormData({ ...formData, timeline: steps });
  };

  const addPricingPackage = () => {
    const pkgs = [...formData.pricingPackages];
    pkgs.push({ nameEn: "Standard Premium Package", nameAr: "باقة النخبة القياسية", priceEn: "AED X,XXX", priceAr: "X,XXX درهم", featuresEn: ["Feature 1"], featuresAr: ["ميزة 1"] });
    setFormData({ ...formData, pricingPackages: pkgs });
  };

  const removePricingPackage = (idx: number) => {
    const pkgs = formData.pricingPackages.filter((_: any, i: number) => i !== idx);
    setFormData({ ...formData, pricingPackages: pkgs });
  };

  const addFAQ = () => {
    const faqs = [...formData.faqsList];
    faqs.push({ qEn: "Question?", qAr: "سؤال جديد؟", aEn: "Answer text", aAr: "نص الإجابة" });
    setFormData({ ...formData, faqsList: faqs });
  };

  const removeFAQ = (idx: number) => {
    const faqs = formData.faqsList.filter((_: any, i: number) => i !== idx);
    setFormData({ ...formData, faqsList: faqs });
  };

  return (
    <div className="bg-slate-900 text-slate-100 rounded-xl border border-slate-800 p-6 space-y-6">
      
      {/* HEADER SECTION WITH SERVICE SELECTOR */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-800 pb-6">
        <div>
          <h2 className="text-lg font-bold flex items-center gap-2 text-brand-gold">
            <Sparkles size={20} />
            {isAr ? "إدارة وتعديل صفحات الـ SEO الفردية" : "Individual Service Pages & SEO Console"}
          </h2>
          <p className="text-xs text-slate-400">
            {isAr 
              ? "تحكم بشكل منفصل في الميتا داتا، الكلمات المفتاحية، المخططات الهيكلية ومحتوى كافة الخدمات الـ 17." 
              : "Direct management of custom meta values, FAQ arrays, custom packages, and XML structures."}
          </p>
        </div>

        <select
          value={selectedServiceId}
          onChange={e => setSelectedServiceId(e.target.value)}
          className="bg-slate-950 border border-slate-700 text-slate-100 text-xs rounded px-3 py-2 outline-none focus:ring-1 focus:ring-brand-gold max-w-xs"
        >
          {services.map(s => (
            <option key={s.id} value={s.id}>
              {isAr ? s.titleAr : s.titleEn}
            </option>
          ))}
        </select>
      </div>

      {/* CORE STATUS FEEDBACK */}
      {saveSuccess && (
        <div className="p-3 bg-emerald-950 text-emerald-300 rounded border border-emerald-800 text-xs font-semibold">
          {isAr ? "تم حفظ أصول الصفحة وربط المتغيرات بالخادم بنجاح!" : "Sovereign changes successfully persisted to memory database!"}
        </div>
      )}
      {saveError && (
        <div className="p-3 bg-rose-950 text-rose-300 rounded border border-rose-800 text-xs font-semibold">
          {saveError}
        </div>
      )}

      {/* TABS SELECTOR */}
      <div className="flex flex-wrap border-b border-slate-800 gap-1 pb-px">
        {[
          { id: "seo", label: "SEO & Keywords", icon: <Globe2 size={14} /> },
          { id: "content", label: "Page Core Content", icon: <FileText size={14} /> },
          { id: "timeline", label: "Process & Documents", icon: <ListOrdered size={14} /> },
          { id: "pricing", label: "Packages & Pricing", icon: <Coins size={14} /> },
          { id: "faqs", label: "Page Specific FAQs", icon: <HelpCircle size={14} /> }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => { setActiveSubTab(tab.id as any); setSaveSuccess(false); }}
            className={`flex items-center gap-1 px-4 py-2 text-xs font-bold transition rounded-t cursor-pointer ${
              activeSubTab === tab.id
                ? "bg-slate-950 text-brand-gold border-t border-r border-l border-slate-800"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            {tab.icon}
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* FORM SECTIONS */}
      <div className="space-y-6">

        {/* TAB 1: SEO MANAGER */}
        {activeSubTab === "seo" && (
          <div className="space-y-4 animate-fadeIn">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase">Focus Keywords (Comma Separated)</label>
                <input
                  type="text"
                  value={formData.focusKeywords.join(", ")}
                  onChange={e => setFormData({ ...formData, focusKeywords: e.target.value.split(",").map(k => k.trim()) })}
                  placeholder="e.g. business formation, dubai freezone, trade setup"
                  className="w-full bg-slate-950 border border-slate-800 rounded p-2.5 text-xs outline-none focus:ring-1 focus:ring-brand-gold"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase">Canonical URL Reference</label>
                <input
                  type="text"
                  value={formData.canonicalUrl}
                  onChange={e => setFormData({ ...formData, canonicalUrl: e.target.value })}
                  placeholder="https://elitecore.ae/services/..."
                  className="w-full bg-slate-950 border border-slate-800 rounded p-2.5 text-xs outline-none focus:ring-1 focus:ring-brand-gold"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase">SEO Title Page (Appears in Search Engines Tab)</label>
              <input
                type="text"
                value={formData.metaTitle}
                onChange={e => setFormData({ ...formData, metaTitle: e.target.value })}
                className="w-full bg-slate-950 border border-slate-800 rounded p-2.5 text-xs outline-none focus:ring-1 focus:ring-brand-gold"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase">SEO Meta Description</label>
              <textarea
                value={formData.metaDescription}
                rows={3}
                onChange={e => setFormData({ ...formData, metaDescription: e.target.value })}
                className="w-full bg-slate-950 border border-slate-800 rounded p-2.5 text-xs outline-none focus:ring-1 focus:ring-brand-gold"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase">Breadcrumb JSON-LD Structured Schema Script</label>
              <textarea
                value={formData.breadcrumbSchema}
                rows={3}
                placeholder='{"@context": "https://schema.org", ...}'
                onChange={e => setFormData({ ...formData, breadcrumbSchema: e.target.value })}
                className="w-full bg-slate-950 border border-slate-800 rounded p-2.5 text-[11px] font-mono outline-none focus:ring-1 focus:ring-brand-gold text-emerald-400"
              />
            </div>
            
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase">Service JSON-LD Structured Schema Script</label>
              <textarea
                value={formData.serviceSchema}
                rows={3}
                placeholder='{"@context": "https://schema.org", "@type": "Service", ...}'
                onChange={e => setFormData({ ...formData, serviceSchema: e.target.value })}
                className="w-full bg-slate-950 border border-slate-800 rounded p-2.5 text-[11px] font-mono outline-none focus:ring-1 focus:ring-brand-gold text-emerald-400"
              />
            </div>
          </div>
        )}

        {/* TAB 2: PAGE CORE CONTENT */}
        {activeSubTab === "content" && (
          <div className="space-y-4 animate-fadeIn">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2 border border-slate-800 p-4 rounded bg-slate-950">
                <span className="text-xs font-bold text-brand-gold">English Display Layout</span>
                <div className="space-y-1">
                  <label className="text-[9px] text-slate-400">Hero Main Title (English)</label>
                  <input
                    type="text"
                    value={formData.heroTitleEn}
                    onChange={e => setFormData({ ...formData, heroTitleEn: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-800 rounded p-2 text-xs outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[9px] text-slate-400">Hero Subtitle (English)</label>
                  <textarea
                    value={formData.heroSubtitleEn}
                    rows={2}
                    onChange={e => setFormData({ ...formData, heroSubtitleEn: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-800 rounded p-2 text-xs outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[9px] text-slate-400">Overview Text Block (English)</label>
                  <textarea
                    value={formData.overviewEn}
                    rows={4}
                    onChange={e => setFormData({ ...formData, overviewEn: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-800 rounded p-2 text-xs outline-none"
                  />
                </div>
              </div>

              <div className="space-y-2 border border-slate-800 p-4 rounded bg-slate-950 text-right" dir="rtl">
                <span className="text-xs font-bold text-brand-gold">الواجهة العربية المعتمدة</span>
                <div className="space-y-1">
                  <label className="text-[9px] text-slate-400">العنوان الرئيسي العريض (عربي)</label>
                  <input
                    type="text"
                    value={formData.heroTitleAr}
                    onChange={e => setFormData({ ...formData, heroTitleAr: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-800 rounded p-2 text-xs outline-none text-right"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[9px] text-slate-400">العنوان الفرعي الملحق (عربي)</label>
                  <textarea
                    value={formData.heroSubtitleAr}
                    rows={2}
                    onChange={e => setFormData({ ...formData, heroSubtitleAr: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-800 rounded p-2 text-xs outline-none text-right"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[9px] text-slate-400">نص الدليل ونبذة المعاملة (عربي)</label>
                  <textarea
                    value={formData.overviewAr}
                    rows={4}
                    onChange={e => setFormData({ ...formData, overviewAr: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-800 rounded p-2 text-xs outline-none text-right"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: TIMELINE AND DOCUMENTS */}
        {activeSubTab === "timeline" && (
          <div className="space-y-4 animate-fadeIn">
            <div className="flex justify-between items-center">
              <span className="text-xs font-bold text-brand-gold uppercase">Timeline Milestones</span>
              <button
                type="button"
                onClick={addTimelineStep}
                className="px-3 py-1 bg-brand-gold hover:bg-yellow-600 text-slate-950 font-bold text-[10px] uppercase rounded flex items-center gap-1 cursor-pointer"
              >
                <Plus size={12} /> Add step
              </button>
            </div>

            <div className="space-y-3">
              {formData.timeline.map((step: ServiceTimelineStep, idx: number) => (
                <div key={idx} className="border border-slate-800 p-3 rounded bg-slate-950 space-y-2 relative">
                  <button
                    type="button"
                    onClick={() => removeTimelineStep(idx)}
                    className="absolute top-2 right-2 text-slate-500 hover:text-rose-500 cursor-pointer"
                  >
                    <Trash2 size={14} />
                  </button>

                  <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                    <input
                      type="text"
                      value={step.titleEn}
                      placeholder="Step Title (En)"
                      onChange={e => {
                        const copy = [...formData.timeline];
                        copy[idx].titleEn = e.target.value;
                        setFormData({ ...formData, timeline: copy });
                      }}
                      className="bg-slate-900 border border-slate-800 rounded p-1.5 text-xs text-slate-100"
                    />
                    <input
                      type="text"
                      value={step.titleAr}
                      placeholder="العنوان (Ar)"
                      onChange={e => {
                        const copy = [...formData.timeline];
                        copy[idx].titleAr = e.target.value;
                        setFormData({ ...formData, timeline: copy });
                      }}
                      className="bg-slate-900 border border-slate-800 rounded p-1.5 text-xs text-slate-100 text-right animate-scaleIn"
                    />
                    <input
                      type="text"
                      value={step.durationEn || ""}
                      placeholder="Duration (e.g. Day 1)"
                      onChange={e => {
                        const copy = [...formData.timeline];
                        copy[idx].durationEn = e.target.value;
                        setFormData({ ...formData, timeline: copy });
                      }}
                      className="bg-slate-900 border border-slate-800 rounded p-1.5 text-xs text-slate-100"
                    />
                  </div>
                  <textarea
                    value={step.descEn}
                    placeholder="Short description..."
                    rows={1}
                    onChange={e => {
                      const copy = [...formData.timeline];
                      copy[idx].descEn = e.target.value;
                      setFormData({ ...formData, timeline: copy });
                    }}
                    className="w-full bg-slate-900 border border-slate-800 rounded p-1.5 text-xs text-slate-300"
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: PACKAGES & PRICING */}
        {activeSubTab === "pricing" && (
          <div className="space-y-4 animate-fadeIn">
            <div className="flex justify-between items-center">
              <span className="text-xs font-bold text-brand-gold uppercase">Service Packages Setup</span>
              <button
                type="button"
                onClick={addPricingPackage}
                className="px-3 py-1 bg-brand-gold hover:bg-yellow-600 text-slate-950 font-bold text-[10px] uppercase rounded flex items-center gap-1 cursor-pointer"
              >
                <Plus size={12} /> Add Package
              </button>
            </div>

            <div className="space-y-4">
              {formData.pricingPackages.map((pkg: ServicePackage, idx: number) => (
                <div key={idx} className="border border-slate-800 p-4 rounded bg-slate-950 space-y-3 relative">
                  <button
                    type="button"
                    onClick={() => removePricingPackage(idx)}
                    className="absolute top-2 right-2 text-slate-500 hover:text-rose-500 cursor-pointer"
                  >
                    <Trash2 size={16} />
                  </button>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                    <input
                      type="text"
                      value={pkg.nameEn}
                      placeholder="Package Name (En)"
                      onChange={e => {
                        const copy = [...formData.pricingPackages];
                        copy[idx].nameEn = e.target.value;
                        setFormData({ ...formData, pricingPackages: copy });
                      }}
                      className="bg-slate-900 border border-slate-800 rounded p-1.5 text-xs text-slate-100 col-span-2"
                    />
                    <input
                      type="text"
                      value={pkg.priceEn}
                      placeholder="Price En (e.g. AED 5,000)"
                      onChange={e => {
                        const copy = [...formData.pricingPackages];
                        copy[idx].priceEn = e.target.value;
                        setFormData({ ...formData, pricingPackages: copy });
                      }}
                      className="bg-slate-900 border border-slate-800 rounded p-1.5 text-xs text-slate-100"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 5: FAQs LIST */}
        {activeSubTab === "faqs" && (
          <div className="space-y-4 animate-fadeIn">
            <div className="flex justify-between items-center">
              <span className="text-xs font-bold text-brand-gold uppercase">Custom Service-Level FAQs</span>
              <button
                type="button"
                onClick={addFAQ}
                className="px-3 py-1 bg-brand-gold hover:bg-yellow-600 text-slate-950 font-bold text-[10px] uppercase rounded flex items-center gap-1 cursor-pointer"
              >
                <Plus size={12} /> Add FAQ
              </button>
            </div>

            <div className="space-y-3">
              {formData.faqsList.map((faq: ServiceFAQ, idx: number) => (
                <div key={idx} className="border border-slate-800 p-3 rounded bg-slate-150-custom bg-slate-950 space-y-2 relative">
                  <button
                    type="button"
                    onClick={() => removeFAQ(idx)}
                    className="absolute top-2 right-2 text-slate-500 hover:text-rose-500 cursor-pointer"
                  >
                    <Trash2 size={14} />
                  </button>

                  <div className="space-y-2">
                    <input
                      type="text"
                      value={faq.qEn}
                      placeholder="Question (English)"
                      onChange={e => {
                        const copy = [...formData.faqsList];
                        copy[idx].qEn = e.target.value;
                        setFormData({ ...formData, faqsList: copy });
                      }}
                      className="w-full bg-slate-900 border border-slate-800 rounded p-2 text-xs text-slate-100"
                    />
                    <textarea
                      value={faq.aEn}
                      placeholder="Answer (English)"
                      rows={1}
                      onChange={e => {
                        const copy = [...formData.faqsList];
                        copy[idx].aEn = e.target.value;
                        setFormData({ ...formData, faqsList: copy });
                      }}
                      className="w-full bg-slate-900 border border-slate-800 rounded p-2 text-xs text-slate-300"
                    />
                    <input
                      type="text"
                      value={faq.qAr}
                      placeholder="السؤال بالعربية..."
                      onChange={e => {
                        const copy = [...formData.faqsList];
                        copy[idx].qAr = e.target.value;
                        setFormData({ ...formData, faqsList: copy });
                      }}
                      className="w-full bg-slate-900 border border-slate-800 rounded p-2 text-xs text-slate-150-text text-right"
                      dir="rtl"
                    />
                    <textarea
                      value={faq.aAr}
                      placeholder="الإجابة بالعربية..."
                      rows={1}
                      onChange={e => {
                        const copy = [...formData.faqsList];
                        copy[idx].aAr = e.target.value;
                        setFormData({ ...formData, faqsList: copy });
                      }}
                      className="w-full bg-slate-900 border border-slate-800 rounded p-2 text-xs text-slate-150-text text-right"
                      dir="rtl"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>

      {/* FOOTER SAVE BUTTON */}
      <div className="flex justify-end gap-3 pt-6 border-t border-slate-800">
        <button
          type="button"
          disabled={isSaving}
          onClick={handleSave}
          className={`px-6 py-2.5 rounded text-xs font-bold uppercase tracking-wider text-slate-950 transition cursor-pointer flex items-center gap-1.5 ${
            isSaving ? "bg-slate-500 pointer-events-none" : "bg-brand-gold hover:bg-yellow-600"
          }`}
        >
          <Save size={16} />
          {isSaving ? "Saving changes..." : "Persist Service Page Config"}
        </button>
      </div>

    </div>
  );
};
