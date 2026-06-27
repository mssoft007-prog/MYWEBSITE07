import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { HelpCircle, FileText, Plus, Trash2, Edit2, PlayCircle, BookOpen } from "lucide-react";

interface Article {
  id: string;
  title: string;
  category: "Business Setup" | "Tax Compliance" | "Visas & PRO" | "Corporate Banking";
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  readTime: string;
  published: boolean;
  content: string;
}

const preseededArticles: Article[] = [
  { id: "art-1", title: "UAE Corporate Tax 9%: Thresholds and Exemptions Explained", category: "Tax Compliance", difficulty: "Advanced", readTime: "8 mins", published: true, content: "This guide details the landmark introduction of the 9% Federal Corporate Tax on company profits exceeding AED 375,000. It covers Free Zone exclusions under qualified interest income clauses..." },
  { id: "art-2", title: "Step-by-Step Mainland LLC Registration Guide 2026", category: "Business Setup", difficulty: "Beginner", readTime: "5 mins", published: true, content: "Starting a mainland business in Dubai has been simplified with 100% foreign ownership. Discover names reservation processes under Dubai Economy and Tourism protocols..." },
  { id: "art-3", title: "Golden Visa Dubai Investor Path Requirements", category: "Visas & PRO", difficulty: "Intermediate", readTime: "6 mins", published: false, content: "The premier 10-Year UAE Golden Visa is granted to foreign shareholders showing real estate equity of at least AED 2 Million, or accredited financial deposits..." }
];

export default function CmsAdminKnowledgeBase() {
  const [articles, setArticles] = useState<Article[]>(preseededArticles);
  const [selectedArticleId, setSelectedArticleId] = useState<string | null>(articles[0]?.id || null);
  
  // Custom inputs
  const [showAddArticle, setShowAddArticle] = useState(false);
  const [artTitle, setArtTitle] = useState("");
  const [artCat, setArtCat] = useState<Article["category"]>("Business Setup");
  const [artDiff, setArtDiff] = useState<Article["difficulty"]>("Beginner");
  const [artContent, setArtContent] = useState("");
  const [artRead, setArtRead] = useState("5 mins");

  const selectedArticle = articles.find(a => a.id === selectedArticleId);

  const handleCreateArticle = (e: React.FormEvent) => {
    e.preventDefault();
    if (!artTitle.trim()) return;

    const created: Article = {
      id: `art-${Date.now()}`,
      title: artTitle,
      category: artCat,
      difficulty: artDiff,
      readTime: artRead,
      published: true,
      content: artContent || "Draft content currently pending co-author verification."
    };

    setArticles([created, ...articles]);
    setSelectedArticleId(created.id);
    setShowAddArticle(false);

    // Reset
    setArtTitle("");
    setArtContent("");
  };

  const deleteArticle = (id: string) => {
    const filtered = articles.filter(a => a.id !== id);
    setArticles(filtered);
    if (filtered.length > 0) setSelectedArticleId(filtered[0].id);
    else setSelectedArticleId(null);
  };

  const togglePublish = (id: string) => {
    setArticles(articles.map(a => a.id === id ? { ...a, published: !a.published } : a));
  };

  return (
    <div id="knowledge_base_enterprise" className="space-y-6 text-slate-100 text-left">
      
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-800 pb-3">
        <div>
          <h3 className="text-sm font-extrabold uppercase text-white flex items-center gap-1.5 font-display tracking-wider">
            <BookOpen size={16} className="text-brand-gold" /> Knowledge Center Publisher
          </h3>
          <p className="text-xs text-slate-400">Author compliance guidelines, video walkthroughs, and knowledge documents for client self-service portals.</p>
        </div>

        <button
          id="btn_create_kb_article"
          onClick={() => setShowAddArticle(true)}
          className="bg-brand-gold hover:bg-brand-amber text-brand-blue font-bold text-xs uppercase font-mono tracking-widest px-4 py-2 rounded-lg transition"
        >
          Draft Resource Guide
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 text-xs font-sans">
        
        {/* LEFT COLUMN: Library Index (5 cols) */}
        <div className="lg:col-span-5 bg-slate-900 border border-slate-800 rounded-xl p-4 flex flex-col h-[520px] overflow-hidden">
          <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-slate-400 mb-3 border-b border-slate-800 pb-2">
            Enterprise Library Index ({articles.length})
          </h4>

          <div className="flex-1 overflow-y-auto space-y-2.5 pr-1">
            {articles.map(art => {
              const matchedSelected = art.id === selectedArticleId;
              let diffColor = "text-sky-400 bg-sky-500/10";
              if (art.difficulty === "Advanced") diffColor = "text-rose-400 bg-rose-500/10";
              else if (art.difficulty === "Intermediate") diffColor = "text-yellow-400 bg-yellow-400/10";

              return (
                <div
                  id={`kb_article_tab_${art.id}`}
                  key={art.id}
                  onClick={() => setSelectedArticleId(art.id)}
                  className={`p-3.5 rounded-lg border text-left cursor-pointer transition select-none space-y-2.5 ${
                    matchedSelected
                      ? "bg-slate-850 border-brand-gold"
                      : "bg-slate-950/40 border-slate-850 hover:bg-slate-850/40"
                  }`}
                >
                  <div className="flex justify-between items-start gap-2">
                    <strong className="text-xs text-white block font-display leading-tight">{art.title}</strong>
                    <span className="text-[10px] font-mono text-slate-400 flex-shrink-0 bg-slate-950 px-1.5 py-0.5 rounded border border-slate-800">
                      {art.readTime}
                    </span>
                  </div>

                  <div className="flex justify-between items-center text-[9px] font-mono whitespace-nowrap">
                    <div className="flex gap-1.5">
                      <span className="text-brand-gold">{art.category}</span>
                      <span className={`px-1.5 py-0.2 rounded-full ${diffColor}`}>
                        {art.difficulty}
                      </span>
                    </div>

                    <span className={art.published ? "text-emerald-400 font-bold" : "text-slate-500"}>
                      {art.published ? "Published" : "Cabinet Draft"}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* RIGHT COLUMN: Interactive Document viewing/editing scope (7 cols) */}
        <div className="lg:col-span-7 bg-slate-900 border border-slate-800 rounded-xl p-5 flex flex-col h-[520px] overflow-hidden">
          {selectedArticle ? (
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedArticle.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                tabIndex={0}
                className="flex flex-col h-full overflow-hidden text-left"
              >
                {/* Header title */}
                <div className="border-b border-slate-800 pb-3 flex justify-between items-start gap-3">
                  <div>
                    <h4 className="text-base font-extrabold text-white leading-snug">{selectedArticle.title}</h4>
                    <span className="text-brand-gold font-mono text-[10px] uppercase tracking-wider">{selectedArticle.category} • {selectedArticle.difficulty} difficulty</span>
                  </div>
                  
                  <button
                    id={`toggle_publish_kb_${selectedArticle.id}`}
                    onClick={() => togglePublish(selectedArticle.id)}
                    className={`px-3 py-1 rounded font-mono text-[9px] font-bold uppercase transition ${
                      selectedArticle.published 
                        ? "bg-emerald-500 text-slate-950 hover:bg-emerald-600" 
                        : "bg-slate-900 text-slate-400 hover:text-white"
                    }`}
                  >
                    {selectedArticle.published ? "Live Online" : "Draft (Hidden)"}
                  </button>
                </div>

                {/* Article body markdown */}
                <div className="flex-1 overflow-y-auto py-4 space-y-4">
                  <div className="text-xs bg-slate-950 p-4 rounded-xl border border-slate-850 text-slate-300 font-sans leading-relaxed text-justify space-y-3.5">
                    <p>{selectedArticle.content}</p>
                    <p className="border-t border-slate-850 pt-3 text-[10.5px] italic text-slate-500">
                      Advisory note: This material does not substitute formal cabinet-level legal counseling. Consult your assigned PRO direct liaison for complex entity cases.
                    </p>
                  </div>
                </div>

                {/* Footer and delete */}
                <div className="p-3 bg-slate-950 border-t border-slate-850 flex justify-between items-center text-[10px] text-slate-500 font-mono">
                  <span>Author: Elite Core Boardroom Content Directors</span>
                  
                  <button
                    id={`delete_kb_article_${selectedArticle.id}`}
                    onClick={() => deleteArticle(selectedArticle.id)}
                    className="text-red-400 hover:text-red-500 flex items-center gap-1 hover:bg-red-500/10 px-2 py-1 rounded"
                  >
                    <Trash2 size={12} /> Delete Resource
                  </button>
                </div>

              </motion.div>
            </AnimatePresence>
          ) : (
            <div className="m-auto text-center text-slate-500 text-xs italic">
              Select or draft a compliance document from the directory list.
            </div>
          )}
        </div>

      </div>

      {/* MODAL: Draft article */}
      {showAddArticle && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex justify-center items-center p-4 z-50">
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-slate-900 border border-brand-gold/40 p-6 rounded-2xl w-full max-w-lg space-y-4 text-xs"
          >
            <div className="flex justify-between items-center border-b border-slate-800 pb-2">
              <h3 className="font-mono font-bold uppercase tracking-wider text-brand-gold">
                Draft New Advisory Resource Guide
              </h3>
              <button onClick={() => setShowAddArticle(false)} className="text-slate-400 hover:text-white">✕</button>
            </div>

            <form onSubmit={handleCreateArticle} className="space-y-4 text-left font-sans">
              <div className="space-y-1">
                <label className="text-[10px] uppercase font-mono text-slate-400">Resource Title</label>
                <input
                  id="kb_title_input"
                  type="text"
                  required
                  placeholder="e.g. Navigating Dubai Chamber of Commerce Certificates"
                  value={artTitle}
                  onChange={e => setArtTitle(e.target.value)}
                  className="w-full bg-slate-950 p-2.5 rounded border border-slate-700 text-white outline-none"
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-mono text-slate-400">Category</label>
                  <select
                    id="kb_category_select"
                    value={artCat}
                    onChange={e => setArtCat(e.target.value as any)}
                    className="w-full bg-slate-950 p-2 text-slate-200 border border-slate-700 rounded"
                  >
                    <option value="Business Setup">Business Setup</option>
                    <option value="Tax Compliance">Tax Compliance</option>
                    <option value="Visas & PRO">Visas & PRO</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-mono text-slate-400">Difficulty Grade</label>
                  <select
                    id="kb_difficulty_select"
                    value={artDiff}
                    onChange={e => setArtDiff(e.target.value as any)}
                    className="w-full bg-slate-950 p-2 text-slate-200 border border-slate-700 rounded"
                  >
                    <option value="Beginner">Beginner Guide</option>
                    <option value="Intermediate">Intermediate Guide</option>
                    <option value="Advanced">Advanced Guide</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-mono text-slate-400">Estimated Reading Time</label>
                  <input
                    id="kb_read_time_input"
                    type="text"
                    required
                    value={artRead}
                    onChange={e => setArtRead(e.target.value)}
                    className="w-full bg-slate-950 p-2 border border-slate-700 text-white rounded font-mono"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] uppercase font-mono text-slate-400">Article Content Editorial Body (Plain Text / Markdown)</label>
                <textarea
                  id="kb_content_input"
                  rows={6}
                  required
                  placeholder="Draft deep regulatory details here..."
                  value={artContent}
                  onChange={e => setArtContent(e.target.value)}
                  className="w-full bg-slate-950 p-3 rounded border border-slate-700 text-slate-200 outline-none"
                />
              </div>

              <button
                id="btn_submit_kb_article"
                type="submit"
                className="w-full py-2.5 bg-brand-gold hover:bg-brand-amber text-brand-blue uppercase font-bold font-mono tracking-widest text-xs rounded transition shadow"
              >
                Publish Resource Live
              </button>
            </form>
          </motion.div>
        </div>
      )}

    </div>
  );
}
