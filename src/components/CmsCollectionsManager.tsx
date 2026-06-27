import React, { useState } from "react";
import { 
  Database, RefreshCw, Plus, Edit3, Trash2, Search, CheckCircle2, Sliders, Table, Check, AlertCircle 
} from "lucide-react";
import { CollectionItem } from "../types/cms_extension";

type CollectionType = "testimonials" | "faqs" | "partners" | "services";

const preseededCollections: CollectionItem[] = [
  {
    id: "col-test-1",
    collectionType: "testimonials",
    titleEn: "Mohammad Al Maktoum Logistics",
    titleAr: "مكتوم اللوجستية للشرق الأوسط",
    descriptionEn: "Elite Core simplified our corporate holding operations in Downtown Dubai flawlessly. Highly recommended for executive advisory scopes.",
    descriptionAr: "سهل مستشارو شركة إيليت كور هيكلة أعمالنا اللوجستية في وسط دبي بكفاءة فائقة. نوصي بهم لتأسيس الكيانات السيادية.",
    category: "Logistic Services",
    metadata: { rating: 5, year: 2026 }
  },
  {
    id: "col-faq-1",
    collectionType: "faqs",
    titleEn: "Under what conditions is a Freezone entity exempt from the 9% UAE corporate tax?",
    titleAr: "ما هي شروط إعفاء شركات المناطق الحرة من ضريبة الشركات البالغة ٩٪؟",
    descriptionEn: "A Freezone entity is exempt if it is a 'Qualifying Free Zone Person', maintaining adequate substance in the UAE and generating purely 'Qualifying Income' as defined by Ministerial decisions.",
    descriptionAr: "تعفى شركة المنطقة الحرة إذا كانت 'شخصًا مؤهلاً في منطقة حرة'، وتحافظ على تواجد حقيقي ومادي كافٍ في الدولة، وتحقق 'دخلاً مؤهلاً' وفقاً للوائح والقرارات الوزارية الصادرة.",
    category: "Tax Compliance",
    metadata: { legislativeRef: "Cabinet Decision No. 55" }
  },
  {
    id: "col-part-1",
    collectionType: "partners",
    titleEn: "Sarah Jenkins",
    titleAr: "سارة جينكينز",
    descriptionEn: "Senior Director of Sovereign Structuring and JAFZA authorized company formation legal counsel.",
    descriptionAr: "المديرة التنفيذية للاستشارات السيادية والمستشارة القانونية المرخصة لتأسيس شركات جبل علي الحرة.",
    category: "Corporate Setup",
    metadata: { accreditation: "Dubai Legal Department" }
  }
];

export default function CmsCollectionsManager() {
  const [items, setItems] = useState<CollectionItem[]>(preseededCollections);
  const [activeTab, setActiveTab] = useState<CollectionType>("testimonials");
  const [search, setSearch] = useState("");
  const [showAddForm, setShowAddForm] = useState(false);

  // New item state
  const [newItem, setNewItem] = useState({
    titleEn: "",
    titleAr: "",
    descriptionEn: "",
    descriptionAr: "",
    category: "General Advisory"
  });

  const handleAddItem = () => {
    if (!newItem.titleEn || !newItem.descriptionEn) {
      alert("Please fill out Title and Description in English.");
      return;
    }
    const created: CollectionItem = {
      id: `col-item-${Date.now()}`,
      collectionType: activeTab,
      titleEn: newItem.titleEn,
      titleAr: newItem.titleAr || newItem.titleEn,
      descriptionEn: newItem.descriptionEn,
      descriptionAr: newItem.descriptionAr || newItem.descriptionEn,
      category: newItem.category
    };

    setItems(prev => [created, ...prev]);
    setShowAddForm(false);
    setNewItem({
      titleEn: "",
      titleAr: "",
      descriptionEn: "",
      descriptionAr: "",
      category: "General Advisory"
    });
  };

  const getCollectionTitle = (type: CollectionType) => {
    switch (type) {
      case "testimonials": return "Partner Testimonials Collections";
      case "faqs": return "Bilingual Compliance FAQs";
      case "partners": return "Senior Executive Board Partners";
      case "services": return "VIP Sovereign Service Offerings";
    }
  };

  const filteredItems = items
    .filter(item => item.collectionType === activeTab)
    .filter(item => 
      item.titleEn.toLowerCase().includes(search.toLowerCase()) || 
      item.descriptionEn.toLowerCase().includes(search.toLowerCase())
    );

  return (
    <div id="cms_collections_panel" className="bg-slate-900/40 p-6 md:p-8 text-left space-y-6 flex-1">
      
      {/* Title block */}
      <div className="flex justify-between items-center border-b border-slate-850 pb-3">
        <div className="space-y-1 block">
          <h3 className="text-sm font-display font-black uppercase text-white tracking-widest flex items-center gap-1.5">
            <Database size={16} className="text-brand-gold animate-pulse" />
            <span>Centralized Database CMS Collections</span>
          </h3>
          <p className="text-[11px] text-slate-400">
            Define content structures once and propagate them dynamically across multiple campaigns or main landing grids automatically.
          </p>
        </div>

        <span className="text-xs bg-slate-800 px-3 py-1 rounded text-slate-300 font-mono">
          SQL & Row Bindings Active
        </span>
      </div>

      {/* Database tab filters */}
      <div className="flex gap-2">
        {(["testimonials", "faqs", "partners", "services"] as const).map(tab => (
          <button
            key={tab}
            onClick={() => {
              setActiveTab(tab);
              setShowAddForm(false);
            }}
            className={`px-3.5 py-2 text-xs uppercase font-mono font-bold rounded-lg border transition ${
              activeTab === tab 
                ? "bg-brand-gold/15 border-brand-gold text-brand-gold shadow-lg shadow-brand-gold/5" 
                : "bg-slate-950/40 border-slate-850 text-slate-500 hover:text-slate-300"
            }`}
          >
            {tab === "testimonials" && "🌟 Testimonials"}
            {tab === "faqs" && "⚖️ Legal FAQs"}
            {tab === "partners" && "💼 Advisors/Staff"}
            {tab === "services" && "💼 Services Hub"}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left column list */}
        <div className="lg:col-span-2 bg-slate-950 p-5 rounded-xl border border-slate-850 space-y-4">
          <div className="flex justify-between items-center">
            <h4 className="text-[11px] uppercase font-mono font-bold text-slate-400">
              {getCollectionTitle(activeTab)} ({filteredItems.length})
            </h4>
            
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Search collection records..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="bg-slate-900 border border-slate-800 text-slate-300 rounded p-1.5 px-3 text-[10px] w-48 focus:outline-none"
              />
              <button
                onClick={() => setShowAddForm(!showAddForm)}
                className="px-2.5 py-1.5 bg-brand-gold hover:bg-brand-amber text-brand-blue font-bold uppercase rounded text-[9px]"
              >
                + Add Record
              </button>
            </div>
          </div>

          {/* Form pop-down */}
          {showAddForm && (
            <div className="bg-slate-900 p-4 rounded-lg border border-slate-800 space-y-3 font-sans text-xs">
              <span className="block font-bold text-brand-gold uppercase text-[9px] font-mono">Create Database Row</span>
              
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <span className="block font-bold text-slate-400 font-mono text-[9px]">Title/Company En</span>
                  <input
                    type="text"
                    value={newItem.titleEn}
                    onChange={(e) => setNewItem(prev => ({ ...prev, titleEn: e.target.value }))}
                    className="w-full bg-slate-950 border border-slate-800 p-2 rounded text-white"
                  />
                </div>
                <div className="space-y-1">
                  <span className="block font-bold text-slate-400 font-mono text-[9px]">Title/Company Ar</span>
                  <input
                    type="text"
                    value={newItem.titleAr}
                    onChange={(e) => setNewItem(prev => ({ ...prev, titleAr: e.target.value }))}
                    className="w-full bg-slate-950 border border-slate-800 p-2 rounded text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <span className="block font-bold text-slate-400 font-mono text-[9px]">Description/Paragraph En</span>
                  <textarea
                    value={newItem.descriptionEn}
                    onChange={(e) => setNewItem(prev => ({ ...prev, descriptionEn: e.target.value }))}
                    className="w-full bg-slate-950 border border-slate-800 p-2 rounded text-white h-16"
                  />
                </div>
                <div className="space-y-1">
                  <span className="block font-bold text-slate-400 font-mono text-[9px]">Description/Paragraph Ar</span>
                  <textarea
                    value={newItem.descriptionAr}
                    onChange={(e) => setNewItem(prev => ({ ...prev, descriptionAr: e.target.value }))}
                    className="w-full bg-slate-950 border border-slate-800 p-2 rounded text-white h-16"
                  />
                </div>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={handleAddItem}
                  className="px-4 py-2 bg-brand-gold text-brand-blue font-bold uppercase rounded text-[10px]"
                >
                  Confirm SQL Seeding
                </button>
                <button
                  onClick={() => setShowAddForm(false)}
                  className="px-4 py-2 bg-slate-800 text-slate-400 font-bold uppercase rounded text-[10px]"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}

          {/* Records loop */}
          <div className="space-y-2 max-h-[46vh] overflow-y-auto pr-1">
            {filteredItems.map(item => (
              <div
                key={item.id}
                className="bg-slate-900/40 p-4 rounded-xl border border-slate-850 flex justify-between items-start gap-4 hover:border-slate-800 transition"
              >
                <div className="space-y-2 block text-left">
                  <div className="flex items-center gap-2">
                    <strong className="text-white text-xs">{item.titleEn}</strong>
                    <span className="text-[10px] text-brand-gold font-bold">/ {item.titleAr}</span>
                  </div>

                  <p className="text-[11px] text-slate-400 leading-relaxed font-sans">{item.descriptionEn}</p>
                  <p dir="rtl" className="text-[11px] text-slate-500 leading-relaxed font-sans text-right">{item.descriptionAr}</p>

                  <div className="flex gap-2 text-[9px] font-mono text-slate-500 pt-1 border-t border-slate-850/40">
                    <span>Category: {item.category}</span>
                    <span>•</span>
                    <span>ID: {item.id}</span>
                  </div>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => {
                      setItems(prev => prev.filter(i => i.id !== item.id));
                    }}
                    className="p-1 text-slate-500 hover:text-red-400 transition"
                  >
                    <Trash2 size={13} />
                  </button>
                </div>
              </div>
            ))}

            {filteredItems.length === 0 && (
              <div className="py-12 text-center text-slate-500 text-xs">No records present in this dynamic database collection.</div>
            )}
          </div>
        </div>

        {/* Right column details */}
        <div className="bg-slate-950 p-5 rounded-xl border border-slate-850 space-y-4 h-fit text-left text-xs text-slate-300">
          <span className="text-xs uppercase font-mono text-slate-400 font-bold tracking-widest block">
            Automatic Binding Sync
          </span>

          <div className="space-y-3 font-sans leading-relaxed text-slate-400 text-[11px]">
            <p>
              By adding or editing rows inside these databases, any <strong>"Dynamic Grid Layout"</strong> sections placed on your layout customizer will instantly update in real-time.
            </p>
            <p>
              This bypasses manual page-by-page replication. Updates to tax legislations or advisor credentials sync globally across 15+ bilingual landing pages cleanly.
            </p>
            
            <div className="bg-slate-900 p-3 rounded-lg border border-slate-805 flex items-start gap-2 text-brand-gold">
              <AlertCircle size={14} className="mt-0.5 shrink-0" />
              <div>
                <strong>Global Sync Action:</strong>
                <p className="text-[10px] text-slate-400 mt-0.5">
                  Any testimonials updated here automatically refresh in sitemap routes linked to central sitemaps.xml files.
                </p>
              </div>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
