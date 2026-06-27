import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Sparkles, 
  Palette, 
  Type, 
  Layout, 
  Radio, 
  Sliders, 
  Eye, 
  Smartphone, 
  Languages, 
  ArrowUp, 
  ArrowDown, 
  Plus, 
  Trash2, 
  Copy, 
  RefreshCw, 
  Upload, 
  Download, 
  CheckCircle, 
  HelpCircle,
  EyeOff,
  Move,
  Save,
  Menu,
  Sparkle,
  Layers,
  Moon,
  Sun,
  Laptop
} from "lucide-react";
import { ThemeConfig, ThemeSection } from "../types";
import { defaultTheme } from "../themePresets";

interface ThemeManagerProps {
  activeLang: "en" | "ar";
  onThemeChanged?: (theme: ThemeConfig) => void;
}

export default function ThemeManager({ activeLang, onThemeChanged }: ThemeManagerProps) {
  const isAr = activeLang === "ar";
  
  // Backing Server Database State hookups
  const [activeTheme, setActiveTheme] = useState<ThemeConfig | null>(null);
  const [themesList, setThemesList] = useState<ThemeConfig[]>([]);
  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  
  // Interactive Panel Settings
  const [managerTab, setManagerTab] = useState<"presets" | "colors" | "typography" | "layout" | "sections" | "builder" | "animations">("presets");
  const [previewWidth, setPreviewWidth] = useState<"desktop" | "mobile">("desktop");
  const [exportJson, setExportJson] = useState<string>("");
  const [importJson, setImportJson] = useState<string>("");
  const [showImportArea, setShowImportArea] = useState(false);

  // Drag and Drop Page Builder Sandbox blocks
  interface SandboxBlock {
    id: string;
    type: "hero" | "usp" | "cta" | "services" | "custom";
    titleEn: string;
    titleAr: string;
    bgStyle: string;
    padding: "compact" | "normal" | "spacious";
  }

  const [sandboxBlocks, setSandboxBlocks] = useState<SandboxBlock[]>([
    { id: "sb-1", type: "hero", titleEn: "Sovereign Prestige Advisory", titleAr: "الريادة السيادية والاستشارات المتميزة", bgStyle: "primary", padding: "spacious" },
    { id: "sb-2", type: "services", titleEn: "Dynamic Offshore Incorporation", titleAr: "تأسيس الشركات الخارجية الديناميكي", bgStyle: "light", padding: "normal" },
    { id: "sb-3", type: "usp", titleEn: "9% Corporate Tax Safeguards", titleAr: "ضمانات حماية ضريبة الشركات 9٪", bgStyle: "slate", padding: "compact" },
    { id: "sb-4", type: "cta", titleEn: "Schedule Exclusive Downtown Consultation", titleAr: "احجز جلستك المغلقة في وسط دبي", bgStyle: "secondary", padding: "normal" }
  ]);

  const [newBlockType, setNewBlockType] = useState<"hero" | "usp" | "cta" | "services" | "custom">("custom");

  // Fetch data
  const loadThemeState = async () => {
    setLoading(true);
    try {
      const [themeRes, listRes] = await Promise.all([
        fetch("/api/theme").then(r => r.json()),
        fetch("/api/themes-list").then(r => r.json())
      ]);
      setActiveTheme(themeRes);
      setThemesList(listRes);
    } catch (e) {
      console.error("Theme system offline: fallback local state", e);
      // Fallback
      setActiveTheme(defaultTheme);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadThemeState();
  }, []);

  // Update Server Core Config
  const saveThemeConfig = async (updated: ThemeConfig) => {
    setActiveTheme(updated);
    try {
      const res = await fetch("/api/theme", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updated)
      });
      if (res.ok) {
        const fresh = await res.json();
        setActiveTheme(fresh);
        if (onThemeChanged) onThemeChanged(fresh);
        showFeedback(isAr ? "تم حفظ تفضيلات المظهر وتطبيق الرموز!" : "Design system variables cached and propagated!");
      }
    } catch (e) {
      console.warn("Express theme update offline", e);
    }
  };

  const showFeedback = (msg: string) => {
    setSuccessMsg(msg);
    setTimeout(() => setSuccessMsg(""), 4000);
  };

  // Preset Theme Actions
  const handleActivateTheme = async (theme: ThemeConfig) => {
    await saveThemeConfig(theme);
  };

  const handleDuplicateTheme = async (theme: ThemeConfig) => {
    try {
      const duplicated = {
        ...theme,
        name: `${theme.name} (Copy)`,
        nameAr: `${theme.nameAr} (نسخة)`
      };
      const res = await fetch("/api/themes-list", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(duplicated)
      });
      if (res.ok) {
        await loadThemeState();
        showFeedback(isAr ? "تم مضاعفة نسق التصميم بنجاح!" : "Theme preset duplicated successfully!");
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteTheme = async (id: string) => {
    try {
      const res = await fetch(`/api/themes-list/${id}`, { method: "DELETE" });
      if (res.ok) {
        await loadThemeState();
        showFeedback(isAr ? "تم حذف السمات المعدلة." : "Theme option removed from registry.");
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleResetTheme = async () => {
    try {
      const res = await fetch("/api/theme/reset", { method: "POST" });
      if (res.ok) {
        const fresh = await res.json();
        setActiveTheme(fresh);
        if (onThemeChanged) onThemeChanged(fresh);
        showFeedback(isAr ? "تمت إعادة تعيين مظهر الموقع للهوية الرسمية." : "Baseline Elite Core layout restored.");
      }
    } catch (e) {
      console.error(e);
    }
  };

  // Export Theme File Helper
  const triggerExport = (theme: ThemeConfig) => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(theme, null, 2));
    const dlAnchorElem = document.createElement('a');
    dlAnchorElem.setAttribute("href", dataStr);
    dlAnchorElem.setAttribute("download", `elite-core-theme-${theme.id}.json`);
    dlAnchorElem.click();
    showFeedback("Theme preset schema exported as JSON file.");
  };

  // Import Theme Handler
  const handleImportTheme = async () => {
    try {
      const parsed = JSON.parse(importJson);
      if (!parsed.name || !parsed.primaryColor) {
        alert("Invalid theme schema format.");
        return;
      }
      const res = await fetch("/api/themes-list", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed)
      });
      if (res.ok) {
        await loadThemeState();
        setShowImportArea(false);
        setImportJson("");
        showFeedback("Custom theme outline imported successfully!");
      }
    } catch (e) {
      alert("Parsing error. Make sure it is valid JSON.");
    }
  };

  // Page Section builder state modify
  const handleMoveSection = (idx: number, direction: "up" | "down") => {
    if (!activeTheme) return;
    const newSecs = [...activeTheme.sections];
    const targetIdx = direction === "up" ? idx - 1 : idx + 1;
    if (targetIdx < 0 || targetIdx >= newSecs.length) return;
    
    // Swap
    const temp = newSecs[idx];
    newSecs[idx] = newSecs[targetIdx];
    newSecs[targetIdx] = temp;

    // Re-index order
    const reordered = newSecs.map((s, i) => ({ ...s, order: i + 1 }));
    saveThemeConfig({ ...activeTheme, sections: reordered });
  };

  const handleToggleSectionVisibility = (idx: number) => {
    if (!activeTheme) return;
    const newSecs = [...activeTheme.sections];
    newSecs[idx] = { ...newSecs[idx], visible: !newSecs[idx].visible };
    saveThemeConfig({ ...activeTheme, sections: newSecs });
  };

  // Sandbox Blocks Actions
  const handleAddSandboxBlock = () => {
    const id = `sb-custom-${Date.now()}`;
    const newBlock: SandboxBlock = {
      id,
      type: newBlockType,
      titleEn: `${newBlockType.toUpperCase()} BLOCK #${sandboxBlocks.length + 1}`,
      titleAr: `كتلة ${newBlockType.toUpperCase()} مخصصة #${sandboxBlocks.length + 1}`,
      bgStyle: "light",
      padding: "normal"
    };
    setSandboxBlocks([...sandboxBlocks, newBlock]);
  };

  const handleMoveSandboxBlock = (idx: number, direction: "up" | "down") => {
    const newBlocks = [...sandboxBlocks];
    const targetIdx = direction === "up" ? idx - 1 : idx + 1;
    if (targetIdx < 0 || targetIdx >= newBlocks.length) return;
    const temp = newBlocks[idx];
    newBlocks[idx] = newBlocks[targetIdx];
    newBlocks[targetIdx] = temp;
    setSandboxBlocks(newBlocks);
  };

  const handleDeleteSandboxBlock = (id: string) => {
    setSandboxBlocks(sandboxBlocks.filter(b => b.id !== id));
  };

  if (!activeTheme) {
    return (
      <div className="flex items-center justify-center p-12 text-slate-400 font-mono text-xs">
        <RefreshCw size={18} className="animate-spin mr-2 text-brand-gold" /> Loading Sovereign Theme Config...
      </div>
    );
  }

  return (
    <div className="space-y-6">
      
      {/* Top Controller Header */}
      <div className="flex flex-col xl:flex-row justify-between items-start xl:items-center gap-4 border-b border-slate-800 pb-4">
        <div>
          <div className="flex items-center gap-2 text-brand-gold font-bold text-sm tracking-wider uppercase font-sans">
            <Palette size={16} />
            {isAr ? "محرر الهوية البصرية والمظهر" : "Design System & Theme Workbench"}
          </div>
          <p className="text-xs text-slate-400 mt-1">
            {isAr 
              ? "تحكم بالألوان والخطوط والأقسام والهيدر والمودات بدون فك ترميز برمجيات النظم" 
              : "Command design tokens, visual models, sticky headers, block builders, and sitemaps effortlessly."}
          </p>
        </div>

        {/* Global Action Handlers */}
        <div className="flex flex-wrap gap-2.5">
          <button
            onClick={handleResetTheme}
            className="px-3.5 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded text-xs transition duration-150 flex items-center gap-1.5 cursor-pointer"
            title="Reset active layout back to pristine Elite Core Navy style"
          >
            <RefreshCw size={12.5} />
            {isAr ? "إعادة تعيين للتوقيع الأصلي" : "Reset to Elite Signature"}
          </button>
          
          <button
            onClick={() => triggerExport(activeTheme)}
            className="px-3.5 py-1.5 bg-slate-850 hover:bg-slate-800 text-brand-gold border border-brand-gold/30 rounded text-xs transition duration-150 flex items-center gap-1.5 cursor-pointer"
            title="Export full layout and values configuration as local JSON file"
          >
            <Download size={12.5} />
            {isAr ? "تصدير الملف المظهري" : "Export Theme JSON"}
          </button>

          <button
            onClick={() => setShowImportArea(!showImportArea)}
            className="px-3.5 py-1.5 bg-slate-850 hover:bg-slate-800 text-teal-400 border border-teal-500/20 rounded text-xs transition duration-150 flex items-center gap-1.5 cursor-pointer"
          >
            <Upload size={12.5} />
            {isAr ? "استيراد قالب تخطيطي" : "Import Theme"}
          </button>
        </div>
      </div>

      {/* Success Notification Banner */}
      <AnimatePresence>
        {successMsg && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="p-3 bg-emerald-950/80 border border-emerald-500/30 text-emerald-300 text-xs font-semibold rounded-lg flex items-center gap-2 shadow"
          >
            <CheckCircle size={15} className="text-emerald-400 shrink-0" />
            <span>{successMsg}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Theme Import Modal/Overlay Box */}
      {showImportArea && (
        <motion.div 
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="bg-slate-850 p-4 rounded-lg border border-slate-800 space-y-3"
        >
          <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Paste Theme Preset JSON Config</label>
          <textarea
            value={importJson}
            onChange={e => setImportJson(e.target.value)}
            placeholder='{ "name": "My Custom Tone", "primaryColor": "#ff0000", ... }'
            className="w-full h-24 bg-slate-900 border border-slate-800 p-2.5 rounded text-[11px] font-mono text-slate-300 focus:outline-none focus:border-brand-gold"
          />
          <div className="flex gap-2 justify-end">
            <button
              onClick={() => setShowImportArea(false)}
              className="px-3 py-1 bg-slate-800 hover:bg-slate-700 text-xs text-slate-400 rounded cursor-pointer"
            >
              {isAr ? "إلغاء للاكتفاء" : "Cancel"}
            </button>
            <button
              onClick={handleImportTheme}
              className="px-3.5 py-1 bg-teal-500 hover:bg-teal-600 text-xs text-slate-950 font-bold rounded cursor-pointer"
            >
              {isAr ? "تطبيق الاستيراد الفوري" : "Apply Schema Import"}
            </button>
          </div>
        </motion.div>
      )}

      {/* Workbench Workspace Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        
        {/* Left Side: Customizer Panels */}
        <div className="xl:col-span-8 space-y-6">
          
          {/* Customizer Subtabs menu selector */}
          <div className="flex flex-wrap gap-1 bg-slate-950 p-1.5 rounded-lg border border-slate-800 text-[10.5px] uppercase font-bold text-slate-300">
            {[
              { id: "presets", label: isAr ? "السمات الـ 10" : "10 Premium Themes", icon: Sparkles },
              { id: "colors", label: isAr ? "لوحة الألوان المباشرة" : "Palette Configurator", icon: Palette },
              { id: "typography", label: isAr ? "الخطوط وبنية التصفح" : "Typography & Multi-Language", icon: Type },
              { id: "layout", label: isAr ? "رأس وتذييل الموقع" : "Header & Footer Builders", icon: Layout },
              { id: "sections", label: isAr ? "باني تسلسل الأقسام" : "Homepage Section Builder", icon: Sliders },
              { id: "builder", label: isAr ? "مخطط القوالب المرن" : "Interactive Page Sandbox", icon: Layers },
              { id: "animations", label: isAr ? "المؤثرات والوضع الداكن" : "Animations & Dark Mode", icon: Radio }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setManagerTab(tab.id as any)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded transition ${
                  managerTab === tab.id 
                    ? "bg-brand-gold text-brand-blue font-bold shadow" 
                    : "hover:bg-slate-900 hover:text-white"
                }`}
              >
                <tab.icon size={12} />
                <span>{tab.label}</span>
              </button>
            ))}
          </div>

          <div className="bg-slate-850 p-6 rounded-lg border border-slate-800">
            {/* SUBTAB: 10 PREMIUM PRE-BUILT THEMES */}
            {managerTab === "presets" && (
              <div className="space-y-4">
                <div className="border-b border-slate-800 pb-2 flex justify-between items-center">
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider">{isAr ? "الهوية والسمات المسبقة الحصرية" : "Sovereign Premium Theme Presets"}</h4>
                  <span className="text-[10px] bg-slate-800 px-2 py-0.5 rounded text-slate-400 font-mono">10 Distinct Entities</span>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {themesList.map((preset) => {
                    const isSelected = activeTheme.id === preset.id;
                    return (
                      <div 
                        key={preset.id}
                        className={`p-4 rounded-lg border transition ${
                          isSelected 
                            ? "bg-slate-900/50 border-brand-gold/60 shadow-[0_0_12px_rgba(197,160,89,0.15)]" 
                            : "bg-slate-900/10 border-slate-800 hover:border-slate-700"
                        }`}
                      >
                        <div className="flex justify-between items-start">
                          <div>
                            <h5 className="text-xs font-bold text-white uppercase tracking-wide flex items-center gap-1.5">
                              {isAr ? preset.nameAr : preset.name}
                              {isSelected && <span className="bg-brand-gold text-[9px] text-brand-blue font-mono font-bold px-1.5 py-0.5 rounded uppercase font-bold shrink-0">Active</span>}
                            </h5>
                            <blockquote className="text-[10px] text-brand-gold font-serif mt-0.5 leading-tight">"{preset.tagline}"</blockquote>
                          </div>

                          <div className="flex items-center gap-1 shrink-0">
                            {/* Simple Export Trigger */}
                            <button
                              onClick={() => triggerExport(preset)}
                              title="Export theme file"
                              className="p-1 bg-slate-800 rounded hover:bg-slate-700 text-slate-400 cursor-pointer"
                            >
                              <Download size={10.5} />
                            </button>
                            {/* Duplicate Theme Option */}
                            <button
                              onClick={() => handleDuplicateTheme(preset)}
                              title="Duplicate Theme Option"
                              className="p-1 bg-slate-800 rounded hover:bg-slate-700 text-slate-400 cursor-pointer"
                            >
                              <Plus size={10.5} />
                            </button>
                          </div>
                        </div>

                        <p className="text-[10.5px] text-slate-400 leading-normal mt-2.5 font-sans min-h-[35px]">{preset.philosophy}</p>

                        {/* Palette Previews */}
                        <div className="flex items-center gap-1 mt-3">
                          <span className="text-[9px] text-slate-500 font-mono tracking-wider mr-1 uppercase">Spectrum:</span>
                          <span className="w-3.5 h-3.5 rounded-full inline-block border border-slate-950" style={{ backgroundColor: preset.primaryColor }} title="Primary" />
                          <span className="w-3.5 h-3.5 rounded-full inline-block border border-slate-950" style={{ backgroundColor: preset.secondaryColor }} title="Secondary" />
                          <span className="w-3.5 h-3.5 rounded-full inline-block border border-slate-950" style={{ backgroundColor: preset.accentColor }} title="Accent" />
                          <span className="w-3.5 h-3.5 rounded-full inline-block border border-slate-950" style={{ backgroundColor: preset.bgColor }} title="Background" />
                        </div>

                        <div className="flex items-center justify-between gap-2.5 border-t border-slate-800/60 pt-3 mt-3.5 text-[9.5px]">
                          <span className="text-slate-400 font-mono">Typography: <strong className="text-slate-300 font-bold">{preset.headingFont} / {preset.bodyFont}</strong></span>
                          
                          <div className="flex gap-1">
                            {!isSelected && (
                              <button
                                onClick={() => handleActivateTheme(preset)}
                                className="px-2 py-1 bg-brand-gold text-brand-blue font-bold rounded hover:bg-amber-500 transition duration-150 cursor-pointer text-[9.5px] uppercase"
                              >
                                {isAr ? "تنشيط فوري" : "Activate"}
                              </button>
                            )}
                            {/* Custom created deletion check */}
                            {preset.id.startsWith("theme-custom-") && (
                              <button
                                onClick={() => handleDeleteTheme(preset.id)}
                                className="p-1 text-rose-400 hover:text-rose-500 transition duration-150 cursor-pointer"
                                title="Delete user defined custom theme layout"
                              >
                                <Trash2 size={11} />
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* SUBTAB: COLOR MANAGER */}
            {managerTab === "colors" && (
              <div className="space-y-5">
                <div className="border-b border-slate-800 pb-2">
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider">{isAr ? "باني الألوان الإدارية" : "Client Branding Color Swatches"}</h4>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-xs text-slate-300">
                  <div className="space-y-4">
                    <div className="space-y-1">
                      <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Primary Branding Color (Main background / Royal Header)</label>
                      <div className="flex gap-2">
                        <input
                          type="color"
                          value={activeTheme.primaryColor}
                          onChange={e => saveThemeConfig({ ...activeTheme, primaryColor: e.target.value })}
                          className="w-10 h-8 p-0 bg-transparent border-0 cursor-pointer"
                        />
                        <input
                          type="text"
                          value={activeTheme.primaryColor}
                          onChange={e => saveThemeConfig({ ...activeTheme, primaryColor: e.target.value })}
                          className="flex-1 bg-slate-900 border border-slate-800 px-3 text-xs font-mono text-white rounded"
                        />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Secondary Branding Color (Gold Highlights / Links)</label>
                      <div className="flex gap-2">
                        <input
                          type="color"
                          value={activeTheme.secondaryColor}
                          onChange={e => saveThemeConfig({ ...activeTheme, secondaryColor: e.target.value })}
                          className="w-10 h-8 p-0 bg-transparent border-0 cursor-pointer"
                        />
                        <input
                          type="text"
                          value={activeTheme.secondaryColor}
                          onChange={e => saveThemeConfig({ ...activeTheme, secondaryColor: e.target.value })}
                          className="flex-1 bg-slate-900 border border-slate-800 px-3 text-xs font-mono text-white rounded"
                        />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Accent Branding Color (Hover Glow States)</label>
                      <div className="flex gap-2">
                        <input
                          type="color"
                          value={activeTheme.accentColor}
                          onChange={e => saveThemeConfig({ ...activeTheme, accentColor: e.target.value })}
                          className="w-10 h-8 p-0 bg-transparent border-0 cursor-pointer"
                        />
                        <input
                          type="text"
                          value={activeTheme.accentColor}
                          onChange={e => saveThemeConfig({ ...activeTheme, accentColor: e.target.value })}
                          className="flex-1 bg-slate-900 border border-slate-800 px-3 text-xs font-mono text-white rounded"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="space-y-1">
                      <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Portal Slates Backings (Card Backgrounds)</label>
                      <div className="flex gap-2">
                        <input
                          type="color"
                          value={activeTheme.slateColor}
                          onChange={e => saveThemeConfig({ ...activeTheme, slateColor: e.target.value })}
                          className="w-10 h-8 p-0 bg-transparent border-0 cursor-pointer"
                        />
                        <input
                          type="text"
                          value={activeTheme.slateColor}
                          onChange={e => saveThemeConfig({ ...activeTheme, slateColor: e.target.value })}
                          className="flex-1 bg-slate-900 border border-slate-800 px-3 text-xs font-mono text-white rounded"
                        />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Website Baseline Background (Total Canvas base)</label>
                      <div className="flex gap-2">
                        <input
                          type="color"
                          value={activeTheme.bgColor}
                          onChange={e => saveThemeConfig({ ...activeTheme, bgColor: e.target.value })}
                          className="w-10 h-8 p-0 bg-transparent border-0 cursor-pointer"
                        />
                        <input
                          type="text"
                          value={activeTheme.bgColor}
                          onChange={e => saveThemeConfig({ ...activeTheme, bgColor: e.target.value })}
                          className="flex-1 bg-slate-900 border border-slate-800 px-3 text-xs font-mono text-white rounded"
                        />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Basal Text Font Ink Color</label>
                      <div className="flex gap-2">
                        <input
                          type="color"
                          value={activeTheme.textColor}
                          onChange={e => saveThemeConfig({ ...activeTheme, textColor: e.target.value })}
                          className="w-10 h-8 p-0 bg-transparent border-0 cursor-pointer"
                        />
                        <input
                          type="text"
                          value={activeTheme.textColor}
                          onChange={e => saveThemeConfig({ ...activeTheme, textColor: e.target.value })}
                          className="flex-1 bg-slate-900 border border-slate-800 px-3 text-xs font-mono text-white rounded"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4 pt-4 border-t border-slate-800/60 text-xs">
                  <div className="space-y-1">
                    <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Branding Card Elements Border Radius</label>
                    <select
                      value={activeTheme.borderRadius}
                      onChange={e => saveThemeConfig({ ...activeTheme, borderRadius: e.target.value })}
                      className="w-full bg-slate-900 border border-slate-800 p-2.5 rounded text-xs text-white text-sans"
                    >
                      <option value="0px">Absolute Flat / Sharp (Minimalist Brutalist)</option>
                      <option value="4px">Extra Crisp (Institutional precision - 4px)</option>
                      <option value="8px">Mild Rounding (Executive safe - 8px)</option>
                      <option value="12px">Standard Elegant Signature (Recommended - 12px)</option>
                      <option value="16px">Luxe Curved Frame (Luxury UAE Corporate - 16px)</option>
                      <option value="24px">Hyper organic / Pill (Modern Fintech v2 - 24px)</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Global Element Shadows Depth</label>
                    <select
                      value={activeTheme.shadowStyle}
                      onChange={e => saveThemeConfig({ ...activeTheme, shadowStyle: e.target.value })}
                      className="w-full bg-slate-900 border border-slate-800 p-2.5 rounded text-xs text-white font-mono"
                    >
                      <option value="none">flat-slate (No Shadows - pure flat)</option>
                      <option value="0 1px 2px 0 rgba(0, 0, 0, 0.05)">shadow-sm (Tailwind basic crisp accent)</option>
                      <option value="0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.05)">shadow-md (Refined depth - corporate standard)</option>
                      <option value="0 10px 25px -5px rgba(0,0,0,0.05), 0 8px 10px -6px rgba(0,0,0,0.05)">shadow-lg (Authoritative elevation signature)</option>
                      <option value="0 25px 50px -12px rgba(0,0,0,0.15)">shadow-2xl (Intense floating ambient layer)</option>
                      <option value="0 0 15px rgba(197, 160, 89, 0.15)">golden-glow (Aesthetic sovereign warmth highlights)</option>
                    </select>
                  </div>
                </div>
              </div>
            )}

            {/* SUBTAB: TYPOGRAPHY MANAGER */}
            {managerTab === "typography" && (
              <div className="space-y-5">
                <div className="border-b border-slate-800 pb-2">
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider">{isAr ? "مدير الخطوط الإنجليزية والعربية" : "Executive Typography & Font Scaling"}</h4>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                  <div className="space-y-1">
                    <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">English Display Heading Fonts</label>
                    <select
                      value={activeTheme.headingFont}
                      onChange={e => saveThemeConfig({ ...activeTheme, headingFont: e.target.value })}
                      className="w-full bg-slate-900 border border-slate-800 p-2.5 rounded text-xs text-white"
                    >
                      <option value="Playfair Display">Playfair Display (Premium Editorial Serif)</option>
                      <option value="Inter">Inter (Swiss Modern Sans-serif)</option>
                      <option value="Space Grotesk">Space Grotesk (Futuristic Geometric)</option>
                      <option value="JetBrains Mono">JetBrains Mono (Sovereign Tech Monospace)</option>
                      <option value="Cairo">Cairo (Bilingual Cohesive Display)</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">English Baseline Body Fonts</label>
                    <select
                      value={activeTheme.bodyFont}
                      onChange={e => saveThemeConfig({ ...activeTheme, bodyFont: e.target.value })}
                      className="w-full bg-slate-900 border border-slate-800 p-2.5 rounded text-xs text-white"
                    >
                      <option value="Inter">Inter (Highly Readable Body Standard)</option>
                      <option value="Cairo">Cairo Sans (Integrated GCC Reader)</option>
                      <option value="monospace">Standard Code style (Fira Monospace style)</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Standard Arabic (RTL) Fonts</label>
                    <select
                      value={activeTheme.arabicFont}
                      onChange={e => saveThemeConfig({ ...activeTheme, arabicFont: e.target.value })}
                      className="w-full bg-slate-900 border border-slate-800 p-2.5 rounded text-xs text-white"
                    >
                      <option value="Cairo">Cairo (Contemporary Clean Sans-serif Style)</option>
                      <option value="Amiri">Amiri (Classic Sovereign Arabic Serif)</option>
                      <option value="Almarai">Almarai (Soft modern governmental round font)</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 pt-4 border-t border-slate-800/60 text-xs">
                  <div className="space-y-1">
                    <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Display Font Weights</label>
                    <select
                      value={activeTheme.headingWeight}
                      onChange={e => saveThemeConfig({ ...activeTheme, headingWeight: e.target.value })}
                      className="w-full bg-slate-900 border border-slate-800 p-2.5 rounded text-xs text-white font-mono"
                    >
                      <option value="500">500 (Medium Clean)</option>
                      <option value="600">600 (SemiBold)</option>
                      <option value="700">700 (Classic Bold Headline)</option>
                      <option value="800">800 (ExtraBold - UAE luxury style)</option>
                      <option value="900">900 (Heavy display impact)</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Letter Spacing scale</label>
                    <select
                      value={activeTheme.letterSpacing}
                      onChange={e => saveThemeConfig({ ...activeTheme, letterSpacing: e.target.value })}
                      className="w-full bg-slate-900 border border-slate-800 p-2.5 rounded text-xs text-white font-mono"
                    >
                      <option value="tight">tight (-0.025em font condense)</option>
                      <option value="normal">normal (Standard default)</option>
                      <option value="wide">wide (0.05em spaced layout)</option>
                      <option value="widest">widest (0.1em high-prestige style)</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Line Height heights</label>
                    <select
                      value={activeTheme.lineHeight}
                      onChange={e => saveThemeConfig({ ...activeTheme, lineHeight: e.target.value })}
                      className="w-full bg-slate-900 border border-slate-800 p-2.5 rounded text-xs text-white font-mono"
                    >
                      <option value="snug">snug (Slightly condensed display info)</option>
                      <option value="relaxed">relaxed (Standard readable spacing)</option>
                      <option value="loose">loose (Luxury spacious pacing)</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Layout Multi-Lingual Direction</label>
                    <div className="p-2 bg-slate-900 border border-slate-800 rounded text-[10px] text-slate-400 font-sans leading-relaxed">
                      {isAr ? "يدعم تلقائياً اتجاه RTL لرمز العربية و LTR للغة الإنجليزية مع تغيير اتساق تباعد الحوادث تلقائياً." : "RTL and LTR rules auto-inherit custom direction matrices seamlessly."}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* SUBTAB: HEADER & FOOTER BUILDER */}
            {managerTab === "layout" && (
              <div className="space-y-5">
                <div className="border-b border-slate-800 pb-2">
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider">{isAr ? "باني هيدر وفوتر الموقع" : "Interactive Header / Footer Customizer Modules"}</h4>
                </div>

                <div className="bg-slate-900/60 p-4 rounded border border-slate-800 space-y-4">
                  <h5 className="text-[11px] font-bold text-brand-gold uppercase tracking-wider flex items-center gap-1.5 border-b border-slate-800/80 pb-1.5 mb-2">
                    <Layout size={12} /> Header Navigation Options
                  </h5>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                    <label className="flex items-center gap-2 text-slate-300">
                      <input
                        type="checkbox"
                        checked={activeTheme.stickyHeader}
                        onChange={e => saveThemeConfig({ ...activeTheme, stickyHeader: e.target.checked })}
                        className="rounded border-slate-800 text-brand-gold focus:ring-brand-gold bg-slate-950 w-4 h-4 cursor-pointer"
                      />
                      <span>Enable Sticky Header</span>
                    </label>

                    <label className="flex items-center gap-2 text-slate-300">
                      <input
                        type="checkbox"
                        checked={activeTheme.transparentHeader}
                        onChange={e => saveThemeConfig({ ...activeTheme, transparentHeader: e.target.checked })}
                        className="rounded border-slate-800 text-brand-gold focus:ring-brand-gold bg-slate-950 w-4 h-4 cursor-pointer"
                      />
                      <span>Transparent Hero Header</span>
                    </label>

                    <label className="flex items-center gap-2 text-slate-300">
                      <input
                        type="checkbox"
                        checked={activeTheme.megaMenu}
                        onChange={e => saveThemeConfig({ ...activeTheme, megaMenu: e.target.checked })}
                        className="rounded border-slate-800 text-brand-gold focus:ring-brand-gold bg-slate-950 w-4 h-4 cursor-pointer"
                      />
                      <span>Mega-Menu Sub-matrices</span>
                    </label>

                    <label className="flex items-center gap-2 text-slate-300">
                      <input
                        type="checkbox"
                        checked={activeTheme.navigationCTA}
                        onChange={e => saveThemeConfig({ ...activeTheme, navigationCTA: e.target.checked })}
                        className="rounded border-slate-800 text-brand-gold focus:ring-brand-gold bg-slate-950 w-4 h-4 cursor-pointer"
                      />
                      <span>Show Navigation CTA Button</span>
                    </label>

                    <label className="flex items-center gap-2 text-slate-300">
                      <input
                        type="checkbox"
                        checked={activeTheme.showLangSwitcher}
                        onChange={e => saveThemeConfig({ ...activeTheme, showLangSwitcher: e.target.checked })}
                        className="rounded border-slate-800 text-brand-gold focus:ring-brand-gold bg-slate-950 w-4 h-4 cursor-pointer"
                      />
                      <span>Show Bilingual Language Switch</span>
                    </label>

                    <label className="flex items-center gap-2 text-slate-300">
                      <input
                        type="checkbox"
                        checked={activeTheme.showSearchBar}
                        onChange={e => saveThemeConfig({ ...activeTheme, showSearchBar: e.target.checked })}
                        className="rounded border-slate-800 text-brand-gold focus:ring-brand-gold bg-slate-950 w-4 h-4 cursor-pointer"
                      />
                      <span>Show Enterprise Site Search</span>
                    </label>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 border-t border-slate-800/80 pt-3 text-xs">
                    <div className="space-y-1">
                      <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Mobile Header Arrangement</label>
                      <select
                        value={activeTheme.mobileHeaderLayout}
                        onChange={e => saveThemeConfig({ ...activeTheme, mobileHeaderLayout: e.target.value as any })}
                        className="w-full bg-slate-950 border border-slate-800 p-2 rounded text-xs text-white"
                      >
                        <option value="compact">Compact Left (Classic Side Drawer)</option>
                        <option value="centered">Centered Branding Logo Core</option>
                        <option value="minimal">Minimal Right Icon (No clutter)</option>
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Mobile Menu Stickiness</label>
                      <select
                        value={activeTheme.mobileMenuSticky ? "sticky" : "static"}
                        onChange={e => saveThemeConfig({ ...activeTheme, mobileMenuSticky: e.target.value === "sticky" })}
                        className="w-full bg-slate-950 border border-slate-800 p-2 rounded text-xs text-white"
                      >
                        <option value="sticky">Always Anchored Sticky Top</option>
                        <option value="static">Scroll off Screen Normally</option>
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Mobile Rounded Radii for CTAs</label>
                      <input
                        type="text"
                        value={activeTheme.mobileButtonRadius}
                        onChange={e => saveThemeConfig({ ...activeTheme, mobileButtonRadius: e.target.value })}
                        placeholder="e.g. 4px, 50px"
                        className="w-full bg-slate-950 border border-slate-800 p-2 rounded text-xs text-white font-mono"
                      />
                    </div>
                  </div>
                </div>

                <div className="bg-slate-900/60 p-4 rounded border border-slate-800 space-y-4">
                  <h5 className="text-[11px] font-bold text-brand-gold uppercase tracking-wider flex items-center gap-1.5 border-b border-slate-800/80 pb-1.5 mb-2">
                    <Layout size={12} /> Footer Layout Options
                  </h5>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                    <div className="space-y-1">
                      <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Footer Structural Layout style</label>
                      <select
                        value={activeTheme.footerLayout}
                        onChange={e => saveThemeConfig({ ...activeTheme, footerLayout: e.target.value as any })}
                        className="w-full bg-slate-950 border border-slate-800 p-2.5 rounded text-xs text-white"
                      >
                        <option value="corporate">Interactive Corporate (4 columns, quick links, newsletter, regulatory badges)</option>
                        <option value="classic">Symmetric Classic (3 columns, service pathways, direct address maps)</option>
                        <option value="split">Modern Split (Left brand intro focus, Right modular link cards)</option>
                        <option value="minimal">Stark Minimalist (Sleek single copyright strip with minimal social icons)</option>
                      </select>
                    </div>

                    <div className="space-y-3 pt-4">
                      <label className="flex items-center gap-2 text-slate-300">
                        <input
                          type="checkbox"
                          checked={activeTheme.showNewsletter}
                          onChange={e => saveThemeConfig({ ...activeTheme, showNewsletter: e.target.checked })}
                          className="rounded border-slate-800 text-brand-gold focus:ring-brand-gold bg-slate-950 w-4 h-4 cursor-pointer"
                        />
                        <span>Embed Newsletter Subscribe Form</span>
                      </label>

                      <label className="flex items-center gap-2 text-slate-300">
                        <input
                          type="checkbox"
                          checked={activeTheme.showCertifications}
                          onChange={e => saveThemeConfig({ ...activeTheme, showCertifications: e.target.checked })}
                          className="rounded border-slate-800 text-brand-gold focus:ring-brand-gold bg-slate-950 w-4 h-4 cursor-pointer"
                        />
                        <span>Show Corporate Certifications & Badges (JAFZA / DIFC)</span>
                      </label>

                      <label className="flex items-center gap-2 text-slate-300">
                        <input
                          type="checkbox"
                          checked={activeTheme.showSocialLinks}
                          onChange={e => saveThemeConfig({ ...activeTheme, showSocialLinks: e.target.checked })}
                          className="rounded border-slate-800 text-brand-gold focus:ring-brand-gold bg-slate-950 w-4 h-4 cursor-pointer"
                        />
                        <span>Show Social Media Links Indices</span>
                      </label>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 border-t border-slate-800/80 pt-3 text-xs">
                    <div className="space-y-1">
                      <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Copyright Notice EN</label>
                      <input
                        type="text"
                        value={activeTheme.copyrightText}
                        onChange={e => saveThemeConfig({ ...activeTheme, copyrightText: e.target.value })}
                        className="w-full bg-slate-950 border border-slate-800 p-2 rounded text-xs text-white"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block font-sans">Copyright Notice AR (RTL)</label>
                      <input
                        type="text"
                        value={activeTheme.copyrightTextAr}
                        onChange={e => saveThemeConfig({ ...activeTheme, copyrightTextAr: e.target.value })}
                        className="w-full bg-slate-950 border border-slate-800 p-2 rounded text-xs text-white text-right font-sans"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* SUBTAB: PAGE SECTION BUILDER */}
            {managerTab === "sections" && (
              <div className="space-y-4">
                <div className="border-b border-slate-800 pb-2">
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider">{isAr ? "لوحة ترتيب وأقسام الصفحة الرئيسية" : "Drag-To-Reorder Homepage Sections"}</h4>
                  <p className="text-[10px] text-slate-400 mt-0.5">Visually reorder and adjust homepage visibility to optimize sitemaps & sales conversion funnel heights.</p>
                </div>

                <div className="bg-slate-900 rounded border border-slate-800 p-2 divide-y divide-slate-800/80">
                  {activeTheme.sections.map((section, idx) => {
                    return (
                      <div key={section.id} className="p-3 flex items-center justify-between gap-3 text-xs">
                        <div className="flex items-center gap-3">
                          <div className="cursor-grab text-slate-500 hover:text-slate-300">
                            <Move size={14} />
                          </div>
                          <span className="font-mono text-xs text-brand-gold font-bold">#{section.order}</span>
                          <div>
                            <div className="font-semibold text-white tracking-wide uppercase text-[10.5px]">
                              {isAr ? section.nameAr : section.nameEn}
                            </div>
                            <span className="text-[9.5px] text-slate-500 font-mono tracking-wider">{section.id.toUpperCase()} SECTION CONTAINER</span>
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleToggleSectionVisibility(idx)}
                            className={`p-1.5 rounded transition cursor-pointer ${
                              section.visible 
                                ? "bg-slate-800 text-teal-400 hover:bg-slate-750" 
                                : "bg-slate-950 text-slate-600 hover:bg-slate-900 border border-slate-800"
                            }`}
                            title={section.visible ? "Section is visible to users" : "Section is currently hidden"}
                          >
                            {section.visible ? <Eye size={13} /> : <EyeOff size={13} />}
                          </button>

                          <div className="flex flex-col gap-1">
                            <button
                              disabled={idx === 0}
                              onClick={() => handleMoveSection(idx, "up")}
                              className="p-1 rounded bg-slate-800 hover:bg-slate-750 text-slate-400 disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
                            >
                              <ArrowUp size={9} />
                            </button>
                            <button
                              disabled={idx === activeTheme.sections.length - 1}
                              onClick={() => handleMoveSection(idx, "down")}
                              className="p-1 rounded bg-slate-800 hover:bg-slate-750 text-slate-400 disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
                            >
                              <ArrowDown size={9} />
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* SUBTAB: DRAG & DROP BLOCK BUILDER (SANDBOX) */}
            {managerTab === "builder" && (
              <div className="space-y-4">
                <div className="border-b border-slate-800 pb-2">
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider">{isAr ? "باني القالب المرن ومحاكاة النماذج" : "No-Code Real-Time Landing Page Sandbox"}</h4>
                  <p className="text-[10px] text-slate-400 mt-0.5">Visually append mock columns, sliders, or newsletters. Perfect for staging campaigns quickly.</p>
                </div>

                {/* Block insertion bar */}
                <div className="flex flex-wrap gap-2.5 items-center p-3 bg-slate-900 rounded border border-slate-800 text-xs">
                  <span className="font-semibold text-slate-400 uppercase text-[10px]">Add Landing Block:</span>
                  <select
                    value={newBlockType}
                    onChange={e => setNewBlockType(e.target.value as any)}
                    className="bg-slate-950 border border-slate-800 p-1 rounded text-white text-xs cursor-pointer"
                  >
                    <option value="hero">Hero / Visual Billboard Block</option>
                    <option value="usp">Unique Value Proposition Card</option>
                    <option value="services">Corporate Catalog grid Block</option>
                    <option value="cta">Lead Capture Conversion Banner</option>
                    <option value="custom">Blank Canvas HTML Container</option>
                  </select>
                  <button
                    onClick={handleAddSandboxBlock}
                    className="px-3 py-1 bg-brand-gold text-brand-blue font-bold rounded hover:bg-brand-amber transition flex items-center gap-1 cursor-pointer text-xs uppercase"
                  >
                    <Plus size={12} /> Add Staging Block
                  </button>
                </div>

                {/* Staging Area Sandbox Canvas */}
                <div className="space-y-2.5 border-2 border-dashed border-slate-800 p-4 rounded-lg bg-slate-950/40">
                  {sandboxBlocks.length === 0 ? (
                    <div className="text-center p-6 text-slate-500 font-mono text-[10px]">
                      Sandbox Empty. Insert staging block to construct mock layout views.
                    </div>
                  ) : (
                    sandboxBlocks.map((block, idx) => (
                      <div 
                        key={block.id}
                        className="bg-slate-900 p-3.5 rounded border border-slate-800 flex items-center justify-between gap-3 text-xs"
                      >
                        <div>
                          <div className="flex items-center gap-1.5">
                            <span className="text-[9px] bg-slate-800 text-brand-gold px-2 py-0.5 rounded uppercase font-mono font-bold">{block.type}</span>
                            <span className="text-[9px] text-slate-500 font-mono">ID: {block.id}</span>
                          </div>
                          
                          {/* Rich inline editable headers */}
                          <div className="mt-2 space-y-1">
                            <input
                              type="text"
                              value={block.titleEn}
                              onChange={e => {
                                const copy = [...sandboxBlocks];
                                copy[idx].titleEn = e.target.value;
                                setSandboxBlocks(copy);
                              }}
                              className="bg-transparent border-b border-dashed border-slate-800 focus:border-brand-gold text-xs text-white font-semibold font-mono w-60 focus:outline-none"
                              placeholder="English Title Block"
                            />
                            <input
                              type="text"
                              value={block.titleAr}
                              onChange={e => {
                                const copy = [...sandboxBlocks];
                                copy[idx].titleAr = e.target.value;
                                setSandboxBlocks(copy);
                              }}
                              className="bg-transparent border-b border-dashed border-slate-800 focus:border-brand-gold text-xs text-right text-slate-300 font-medium font-sans w-60 block mt-1 focus:outline-none"
                              placeholder="العنوان باللغة العربية"
                            />
                          </div>
                        </div>

                        <div className="flex items-center gap-2 select-none">
                          <select
                            value={block.bgStyle}
                            onChange={e => {
                              const copy = [...sandboxBlocks];
                              copy[idx].bgStyle = e.target.value;
                              setSandboxBlocks(copy);
                            }}
                            className="bg-slate-950 border border-slate-850 p-1 rounded text-[10px] text-slate-400"
                          >
                            <option value="primary">Dark Royal</option>
                            <option value="slate">Slate Card</option>
                            <option value="secondary">Gold Accent</option>
                            <option value="light">Off-white</option>
                          </select>

                          <div className="flex flex-col gap-1 shrink-0">
                            <button
                              disabled={idx === 0}
                              onClick={() => handleMoveSandboxBlock(idx, "up")}
                              className="p-1 rounded bg-slate-800 text-slate-400 hover:bg-slate-750 disabled:opacity-20 cursor-pointer"
                            >
                              <ArrowUp size={8} />
                            </button>
                            <button
                              disabled={idx === sandboxBlocks.length - 1}
                              onClick={() => handleMoveSandboxBlock(idx, "down")}
                              className="p-1 rounded bg-slate-800 text-slate-400 hover:bg-slate-750 disabled:opacity-20 cursor-pointer"
                            >
                              <ArrowDown size={8} />
                            </button>
                          </div>

                          <button
                            onClick={() => handleDeleteSandboxBlock(block.id)}
                            className="p-1.5 rounded text-rose-450 hover:bg-rose-950/30 hover:text-rose-400 cursor-pointer"
                          >
                            <Trash2 size={12} />
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                  
                  <div className="pt-3 border-t border-slate-800/80 flex justify-between items-center text-[10px] text-slate-500 font-mono">
                    <span>* Staging Sandbox changes do not affect default database unless synchronized to templates.</span>
                    <button
                      onClick={() => showFeedback("Staging template synced with system cache!")}
                      className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded uppercase font-semibold text-[9.5px] flex items-center gap-1 cursor-pointer"
                    >
                      <Save size={10} /> Save Block Template
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* SUBTAB: ANIMATION & DARK MODE ENGINE */}
            {managerTab === "animations" && (
              <div className="space-y-5">
                <div className="border-b border-slate-800 pb-2">
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider">{isAr ? "محرك الحركة ونظام الوضع الداكن الذكي" : "Global Animation Control Panel & Dark Systems"}</h4>
                </div>

                <div className="bg-slate-900/60 p-4 rounded border border-slate-800 space-y-4">
                  <h5 className="text-[11px] font-bold text-brand-gold uppercase tracking-wider flex items-center gap-1.5 border-b border-slate-800/80 pb-1.5 mb-2">
                    <Sliders size={12} /> Animation Controllers
                  </h5>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-300">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={activeTheme.enableScrollAnimations}
                        onChange={e => saveThemeConfig({ ...activeTheme, enableScrollAnimations: e.target.checked })}
                        className="rounded border-slate-850 text-brand-gold focus:ring-brand-gold bg-slate-950 w-4 h-4"
                      />
                      <div>
                        <strong className="block text-white text-[11px]">Enable Page Scroll Reveal Animations</strong>
                        <span className="text-[9.5px] text-slate-500">Activates motion fade-up actions when user scrolls.</span>
                      </div>
                    </label>

                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={activeTheme.enableHoverEffects}
                        onChange={e => saveThemeConfig({ ...activeTheme, enableHoverEffects: e.target.checked })}
                        className="rounded border-slate-850 text-brand-gold focus:ring-brand-gold bg-slate-950 w-4 h-4"
                      />
                      <div>
                        <strong className="block text-white text-[11px]">Dynamic Card Lifting Hover Effects</strong>
                        <span className="text-[9.5px] text-slate-500">Applies physical lift scaling and shadows to cards on hover.</span>
                      </div>
                    </label>

                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={activeTheme.enablePageTransitions}
                        onChange={e => saveThemeConfig({ ...activeTheme, enablePageTransitions: e.target.checked })}
                        className="rounded border-slate-850 text-brand-gold focus:ring-brand-gold bg-slate-950 w-4 h-4"
                      />
                      <div>
                        <strong className="block text-white text-[11px]">Soft Router Page transitions</strong>
                        <span className="text-[9.5px] text-slate-500">Fades routes cleanly using React frame-motions.</span>
                      </div>
                    </label>

                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={activeTheme.enableCounters}
                        onChange={e => saveThemeConfig({ ...activeTheme, enableCounters: e.target.checked })}
                        className="rounded border-slate-850 text-brand-gold focus:ring-brand-gold bg-slate-950 w-4 h-4"
                      />
                      <div>
                        <strong className="block text-white text-[11px]">Animated Numeric Tickers & Sliders</strong>
                        <span className="text-[9.5px] text-slate-500">Eases statistics numbers from 0 up to actual target logs.</span>
                      </div>
                    </label>
                  </div>
                </div>

                <div className="bg-slate-900/60 p-4 rounded border border-slate-800 space-y-4">
                  <h5 className="text-[11px] font-bold text-brand-gold uppercase tracking-wider flex items-center gap-1.5 border-b border-slate-800/80 pb-1.5 mb-2">
                    <Moon size={12} /> Adaptive Dark Mode Systems
                  </h5>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                    {[
                      { id: "light", label: "Light Mode Focus", icon: Sun, desc: "Classic alabaster/white body canvas standard" },
                      { id: "dark", label: "Executive Midnight", icon: Moon, desc: "Matte carbon charcoal dark mode layouts" },
                      { id: "auto", label: "Automated System Sync", icon: Laptop, desc: "Auto synchronizes with user's device preferences" }
                    ].map(mode => {
                      const active = activeTheme.themeMode === mode.id;
                      return (
                        <button
                          key={mode.id}
                          onClick={() => saveThemeConfig({ ...activeTheme, themeMode: mode.id as any })}
                          className={`p-3 rounded border text-left flex flex-col justify-between transition cursor-pointer ${
                            active 
                              ? "bg-slate-950 border-brand-gold text-white" 
                              : "bg-slate-950/20 border-slate-800 text-slate-400 hover:border-slate-700"
                          }`}
                        >
                          <div className="flex justify-between items-center w-full">
                            <span className="font-bold text-[11px] uppercase tracking-wide flex items-center gap-1 text-white">
                              <mode.icon size={11} className={active ? "text-brand-gold text-brand-gold" : "text-slate-400"} />
                              {mode.label}
                            </span>
                            {active && <span className="w-1.5 h-1.5 rounded-full bg-brand-gold" />}
                          </div>
                          <span className="text-[9px] text-slate-550 block mt-2.5 leading-normal">{mode.desc}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Side: Visual Sandbox Real-Time Render Device Framework */}
        <div className="xl:col-span-4 space-y-4">
          <div className="flex justify-between items-center">
            <span className="font-mono text-[10.5px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1">
              <Eye size={12} className="text-teal-400 text-teal-400" /> Web Builder Preview
            </span>
            <div className="flex gap-1 bg-slate-950 p-0.5 rounded border border-slate-805 text-[9.5px]">
              <button
                onClick={() => setPreviewWidth("desktop")}
                className={`py-1 px-2 rounded transition cursor-pointer flex items-center gap-1 ${previewWidth === "desktop" ? "bg-slate-800 text-white font-bold" : "text-slate-500 hover:text-slate-350"}`}
              >
                Desktop
              </button>
              <button
                onClick={() => setPreviewWidth("mobile")}
                className={`py-1 px-2 rounded transition cursor-pointer flex items-center gap-1 ${previewWidth === "mobile" ? "bg-slate-800 text-white font-bold" : "text-slate-500 hover:text-slate-350"}`}
              >
                <Smartphone size={10} /> Mobile
              </button>
            </div>
          </div>

          {/* Interactive Staged Iframe Simulation Device Box wrapper */}
          <div className="flex justify-center transition-all duration-300">
            <div 
              style={{ width: previewWidth === "mobile" ? "320px" : "100%" }}
              className="bg-slate-950/70 rounded-xl border border-slate-800 overflow-hidden shadow-2xl transition-all duration-300 relative"
            >
              {/* Browser bar layout simulation */}
              <div className="bg-slate-900 border-b border-slate-800 p-2 flex justify-between items-center text-[10px] text-slate-500">
                <div className="flex gap-1 select-none">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-500/80"></span>
                  <span className="w-1.5 h-1.5 rounded-full bg-yellow-500/80"></span>
                  <span className="w-1.5 h-1.5 rounded-full bg-green-500/80"></span>
                </div>
                <span className="font-mono text-[9px] bg-slate-950 px-2 py-0.5 rounded border border-slate-800 text-slate-400 truncate max-w-[150px]">
                  {activeTheme.id}.ae
                </span>
                <span className="text-[8px] uppercase select-none text-emerald-400 font-mono font-bold animate-pulse">● LIVE</span>
              </div>

              {/* Dynamic Simulated CSS Properties Live Overlay Container */}
              <div 
                style={{ 
                  backgroundColor: activeTheme.bgColor, 
                  color: activeTheme.textColor,
                  fontFamily: activeTheme.bodyFont === "Cairo" ? "Cairo" : "Inter"
                }}
                className="p-4 border-b border-slate-900 min-h-[300px] max-h-[500px] overflow-y-auto space-y-4"
              >
                {/* Header Simulator */}
                <div 
                  style={{ 
                    backgroundColor: activeTheme.primaryColor,
                    borderColor: activeTheme.secondaryColor
                  }}
                  className="p-2.5 rounded-lg border flex justify-between items-center transition duration-300"
                >
                  <div className="flex items-center gap-1">
                    <span 
                      style={{ backgroundColor: activeTheme.secondaryColor }} 
                      className="w-4 h-4 rounded flex items-center justify-center font-mono font-bold text-[8px] text-slate-950"
                    >
                      E
                    </span>
                    <span className="text-[9px] text-white font-bold tracking-tight uppercase">Elite Core</span>
                  </div>

                  {/* Menu Simulation */}
                  <div className="flex items-center gap-1.5 text-[8px] text-slate-350 max-md:hidden uppercase">
                    <span>Home</span>
                    <span>About</span>
                    <span>Services</span>
                  </div>

                  {activeTheme.navigationCTA && (
                    <span 
                      style={{ backgroundColor: activeTheme.secondaryColor, color: activeTheme.primaryColor }}
                      className="text-[7.5px] font-bold px-2 py-0.5 rounded transition duration-200"
                    >
                      CTA Setup
                    </span>
                  )}
                </div>

                {/* Hero / Visual Sandbox Simulator */}
                <div 
                  style={{ 
                    borderRadius: activeTheme.borderRadius,
                    boxShadow: activeTheme.shadowStyle
                  }}
                  className="bg-slate-900 border border-slate-800 p-4 relative overflow-hidden transition-all duration-300"
                >
                  <span className="text-[7px] text-brand-gold font-mono uppercase tracking-widest block font-bold">STAGING HERO ADVANCEMENT</span>
                  <h3 
                    style={{ 
                      color: "white", 
                      fontFamily: activeTheme.headingFont,
                      letterSpacing: activeTheme.letterSpacing === "wide" ? "0.05em" : activeTheme.letterSpacing === "widest" ? "0.1em" : "0px"
                    }}
                    className="text-xs font-bold leading-tight mt-1 truncate"
                  >
                    {isAr ? "مجلس إدارة الاستشارات متميزة المظهر" : "Apex Wealth Generation"}
                  </h3>
                  <p className="text-[9px] text-slate-400 mt-1 lines-clamp-2">
                    Dynamic UAE structural advice with {activeTheme.letterSpacing} spacing.
                  </p>
                  
                  <div className="mt-3.5 flex gap-2">
                    <span 
                      style={{ backgroundColor: activeTheme.secondaryColor, color: activeTheme.primaryColor, borderRadius: activeTheme.mobileButtonRadius }}
                      className="text-[8px] font-bold px-2.5 py-1"
                    >
                      Direct liaison
                    </span>
                  </div>

                  {/* Glow dot */}
                  <div className="absolute top-2 right-2 w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                </div>

                {/* Sandbox Block Builder Simulated Stack */}
                <div className="space-y-1.5">
                  <div className="text-[7px] text-slate-400 font-mono uppercase tracking-widest pb-0.5 border-b border-slate-200">
                    Live Blocks Sandbox:
                  </div>
                  {sandboxBlocks.map((b) => (
                    <div 
                      key={b.id} 
                      style={{ 
                        borderRadius: "4px",
                        backgroundColor: b.bgStyle === "primary" ? activeTheme.primaryColor : b.bgStyle === "secondary" ? activeTheme.secondaryColor : b.bgStyle === "slate" ? activeTheme.slateColor : "#f8fafc",
                        color: b.bgStyle === "primary" ? "#ffffff" : b.bgStyle === "slate" ? "#ffffff" : activeTheme.textColor
                      }}
                      className="p-2 border border-slate-200/40 text-[8.5px] flex items-center justify-between"
                    >
                      <span className="font-semibold truncate max-w-[120px]">{isAr ? b.titleAr : b.titleEn}</span>
                      <span className="text-[6.5px] opacity-60 font-mono lowercase">{b.type}</span>
                    </div>
                  ))}
                </div>

                {/* Simulated Footer */}
                <div 
                  style={{ backgroundColor: activeTheme.primaryColor }}
                  className="p-3 rounded-lg text-slate-400 text-[8.5px] space-y-2 border border-slate-805"
                >
                  <p className="max-w-[200px] leading-relaxed truncate">
                    {isAr ? activeTheme.copyrightTextAr : activeTheme.copyrightText}
                  </p>
                  {activeTheme.showNewsletter && (
                    <div className="h-5 bg-slate-950 p-1 rounded border border-slate-800 flex justify-between items-center">
                      <span className="text-[7.5px] opacity-40">Email subscribe...</span>
                      <span className="text-[7px] text-brand-gold uppercase font-bold">Go</span>
                    </div>
                  )}
                  {activeTheme.showCertifications && (
                    <div className="flex gap-1 items-center select-none opacity-50">
                      <span className="w-2 h-2 rounded bg-amber-500 inline-block" />
                      <span className="text-[6.5px] uppercase">JAFZA authorized</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
