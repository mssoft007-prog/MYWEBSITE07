import React, { useState } from "react";
import { ExtendedService, Language } from "../types";
import { Search, ChevronRight, Briefcase, Calculator, ShieldCheck, Cpu, ArrowRight } from "lucide-react";
import { mapIcon } from "./ServicePage";

interface ServicesHubProps {
  services: ExtendedService[];
  isAr: boolean;
  onNavigateToService: (slug: string) => void;
  onBookImmediateMeeting?: () => void;
}

export const ServicesHub: React.FC<ServicesHubProps> = ({
  services,
  isAr,
  onNavigateToService,
  onBookImmediateMeeting
}) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const categories = ["All", "CSP", "Tax & Finance", "Logistics", "IT & Marketing", "Government & PRO"];

  const categoryTranslations: Record<string, string> = {
    "All": "الكل",
    "CSP": "تأسيس وهيكلة شركات",
    "Tax & Finance": "الضرائب والمالية",
    "Logistics": "الدعم اللوجستي والجمارك",
    "IT & Marketing": "أنظمة الحوسبة والتسويق",
    "Government & PRO": "العلاقات والتعقيب الحكومي"
  };

  const filteredServices = services.filter(service => {
    const title = isAr ? service.titleAr : service.titleEn;
    const desc = isAr ? service.descriptionAr : service.descriptionEn;
    const isMatchedSearch = 
      title.toLowerCase().includes(searchTerm.toLowerCase()) || 
      desc.toLowerCase().includes(searchTerm.toLowerCase());

    const isMatchedCategory = selectedCategory === "All" || service.category === selectedCategory;

    return isMatchedSearch && isMatchedCategory;
  });

  return (
    <div className={`space-y-12 animate-fadeIn ${isAr ? "text-right" : "text-left"}`} dir={isAr ? "rtl" : "ltr"}>
      
      {/* Search Header Hero banner */}
      <section className="bg-slate-900 text-white rounded-2xl p-8 md:p-12 text-center relative overflow-hidden border border-slate-800 shadow-lg">
        <div className="absolute inset-0 bg-radial-gradient from-brand-blue/35 via-transparent to-transparent opacity-50" />
        <div className="relative z-10 max-w-2xl mx-auto space-y-6">
          <h1 className="text-3xl md:text-4xl font-display font-medium tracking-tight">
            {isAr ? "دليل ومحفظة الخدمات المؤسسية" : "Unified Corporate Directory"}
          </h1>
          <p className="text-xs md:text-sm text-slate-300 leading-relaxed">
            {isAr 
              ? "تفقد الـ 17 خدمة الأساسية والنخبوية المصممة لتمكين وتسهيل عمل المنشآت والشركات القابضة بدولة الإمارات." 
              : "Discover the 17 elite, fully compliant standard and bespoke services designed to empower multi-national corporate ventures and holding groups."}
          </p>

          <div className="relative max-w-lg mx-auto">
            <span className={`absolute inset-y-0 ${isAr ? "right-3" : "left-3"} flex items-center text-slate-400 pointer-events-none`}>
              <Search size={16} />
            </span>
            <input
              type="text"
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              placeholder={isAr ? "ابحث عن خدمة مخصصة (مثال: ضريبة، رخصة)..." : "Search files and compliance directories..."}
              className={`w-full py-3 ${isAr ? "pr-10 pl-4" : "pl-10 pr-4"} bg-white/10 dark:bg-black/20 hover:bg-white/15 dark:hover:bg-black/30 border border-slate-700 rounded-lg text-xs md:text-sm text-white focus:outline-none focus:ring-1 focus:ring-brand-gold outline-none`}
            />
          </div>
        </div>
      </section>

      {/* Categories select layout */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 text-xs font-semibold rounded-lg transition-all border cursor-pointer ${
              selectedCategory === cat
                ? "bg-brand-blue text-white border-brand-blue shadow-xs"
                : "bg-white text-slate-600 border-slate-200 hover:border-slate-350 hover:bg-slate-50"
            }`}
          >
            {isAr ? categoryTranslations[cat] : cat}
          </button>
        ))}
      </div>

      {/* Grid containing services */}
      {filteredServices.length === 0 ? (
        <div className="bg-slate-50 text-center py-16 rounded-xl border border-dashed border-slate-300">
          <p className="text-sm text-slate-500 font-medium">
            {isAr ? "عذراً، لم نجد خدمات تطابق المصطلحات المدخلة." : "No conforming services found matching your filters."}
          </p>
          <button
            onClick={() => { setSearchTerm(""); setSelectedCategory("All"); }}
            className="text-xs font-bold text-brand-blue uppercase underline mt-2 inline-block hover:text-brand-gold cursor-pointer"
          >
            {isAr ? "إعادة فحص كافة الفئات" : "Reset active searches"}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {filteredServices.map(service => (
            <div
              key={service.id}
              onClick={() => onNavigateToService(service.slug)}
              className="bg-white border border-slate-150 rounded-xl p-6 hover:border-brand-gold cursor-pointer transition shadow-xs flex flex-col justify-between group h-full relative overflow-hidden"
            >
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <div className="h-10 w-10 rounded-lg bg-slate-50 flex items-center justify-center border group-hover:bg-brand-blue/5 transition">
                    {mapIcon(service.icon)}
                  </div>
                  <span className="font-mono text-[9px] text-slate-400 bg-slate-50 px-2 py-0.5 rounded uppercase font-bold border border-slate-100">
                    {isAr ? service.category : service.category}
                  </span>
                </div>

                <div className="space-y-2">
                  <h3 className="text-sm md:text-base font-display font-bold text-slate-900 group-hover:text-brand-blue transition">
                    {isAr ? service.titleAr : service.titleEn}
                  </h3>
                  <p className="text-xs text-slate-500 leading-relaxed line-clamp-3">
                    {isAr ? service.descriptionAr : service.descriptionEn}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-slate-50 pt-4 mt-6">
                <span className="text-[10px] font-mono font-medium text-brand-gold bg-slate-50 border px-2 py-1 rounded">
                  {isAr ? service.priceAr || "استشارة مخصصة" : service.priceEn || "By Consultation"}
                </span>
                <span className="text-[10px] font-bold text-brand-blue group-hover:text-brand-gold transition flex items-center gap-1">
                  <span>{isAr ? "اقرأ وتصفح الدليل" : "Navigate Directory"}</span>
                  <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* QUICK CONVERSION FOUNTAIN */}
      <section className="bg-gradient-to-br from-slate-50 to-brand-blue/5 border border-slate-200/60 rounded-xl p-6 md:p-8 text-center space-y-4 max-w-3xl mx-auto">
        <h4 className="text-xs font-bold text-brand-blue uppercase tracking-widest">
          {isAr ? "متردد حول الهياكل اللازمة لأعمالك؟" : "Unsure about local regulatory substance?"}
        </h4>
        <p className="text-xs text-slate-500 max-w-lg mx-auto leading-relaxed">
          {isAr 
            ? "تواصل بنخبة خبراء إيليت كور رويال واستلم دراسة امتثال وخطة الرخص الضرورية لمشروعك مجاناً." 
            : "Describe your multi-tier expectations and receive comprehensive legislative assessment sheets free of charge."}
        </p>
        <button
          onClick={onBookImmediateMeeting}
          className="px-6 py-2.5 rounded bg-brand-blue hover:bg-slate-800 text-white text-xs font-bold uppercase tracking-wider transition cursor-pointer"
        >
          {isAr ? "طلب استشارة فورية شاملة" : "Contact Chief Consultant Desk"}
        </button>
      </section>

    </div>
  );
};
