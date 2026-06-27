import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  FileText, Plus, Eye, Copy, Clock, Globe, ArrowUpDown, Trash2, Edit3, 
  Search, Sparkles, Check, ChevronRight, Laptop, Tablet, Smartphone, 
  Trash, ArrowUp, ArrowDown, Database, RefreshCw, Folder, Tag, PlusCircle, 
  HelpCircle, Shield, History, Users, Zap, BarChart3, AlertCircle,
  AlertTriangle, Upload, Image as ImageIcon, CheckCircle, FileUp, Download, Info, Settings, Code as CodeIcon,
  Layers, Send, Sliders, EyeOff, Languages
} from "lucide-react";
import { Webpage, CmsSection, CmsBlock, GlobalContent, PageRevision, UserRole, ActivityLog } from "../types/cms";
import { preseededPages, defaultGlobalContent, preseededRoles, preseededActivityLogs, savedBlockTemplates } from "../data/cmsTemplate";

// CMS Extensions imports
import { SmartRule, CollectionItem, ReusableTemplate } from "../types/cms_extension";
import CmsSignoffAndWorkflow from "./CmsSignoffAndWorkflow";
import CmsAutomationEngine from "./CmsAutomationEngine";
import CmsTranslationStudio from "./CmsTranslationStudio";
import CmsCollectionsManager from "./CmsCollectionsManager";
import CmsIntelligenceAndAudit from "./CmsIntelligenceAndAudit";
import ElementorParitySuite from "./ElementorParitySuite";

// Types block
type EditorViewMode = "desktop" | "tablet" | "mobile";

export default function CmsDashboard() {
  // Hard States
  const [pages, setPages] = useState<Webpage[]>(() => {
    const saved = localStorage.getItem("elite_cms_pages");
    const parsed = saved ? JSON.parse(saved) : preseededPages;
    return parsed.map((p: any) => ({
      ...p,
      liveSections: p.liveSections || (p.status === "published" ? p.sections || [] : []),
      liveSeo: p.liveSeo || (p.status === "published" ? p.seo : { focusKeyword: "", metaTitle: "", metaDescription: "", canonicalUrl: "", ogTitle: "", ogDescription: "", schemaMarkup: "", seoScore: 0 }),
      liveTitleEn: p.liveTitleEn !== undefined ? p.liveTitleEn : (p.status === "published" ? p.titleEn : ""),
      liveTitleAr: p.liveTitleAr !== undefined ? p.liveTitleAr : (p.status === "published" ? p.titleAr : ""),
      liveSlug: p.liveSlug !== undefined ? p.liveSlug : (p.status === "published" ? p.slug : ""),
      liveStatus: p.liveStatus || p.status,
      hasStagedChanges: p.hasStagedChanges !== undefined ? p.hasStagedChanges : (p.status !== "published"),
    }));
  });
  
  const [selectedPage, setSelectedPage] = useState<Webpage | null>(pages[0] || null);
  const [isEditing, setIsEditing] = useState(false);
  const [viewMode, setViewMode] = useState<EditorViewMode>("desktop");
  const [activeLangTab, setActiveLangTab] = useState<"en" | "ar">("en");
  
  // Search and Filters
  const [searchQuery, setSearchQuery] = useState("");
  const [filterLang, setFilterLang] = useState<"all" | "en" | "ar" | "bilingual">("all");
  const [filterStatus, setFilterStatus] = useState<"all" | "published" | "draft" | "archived" | "deleted" | "staged">("all");
  const [trashBin, setTrashBin] = useState<Webpage[]>([]);

  // Selected Active CMS Sub-tab
  const [cmsTab, setCmsTab] = useState<"pages" | "collections" | "staging" | "global" | "media" | "history" | "users" | "translation" | "elementor">("pages");

  // Global Settings Core
  const [globalData, setGlobalData] = useState<GlobalContent>(() => {
    const saved = localStorage.getItem("elite_cms_global");
    return saved ? JSON.parse(saved) : defaultGlobalContent;
  });

  // Revisions tracking (Git style)
  const [revisions, setRevisions] = useState<PageRevision[]>(() => {
    const saved = localStorage.getItem("elite_cms_revisions");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (err) {
        console.error("Failed parsing revisions cache, rebuilding...", err);
      }
    }
    const seed = [
      {
        id: "rev-1",
        pageId: "page-dubai-setup",
        version: 3,
        updatedAt: "2026-06-11T12:00:00Z",
        updatedBy: "Sarah Jenkins",
        changeSummary: "Integrated SEO focus keyword triggers and pricing cards",
        sectionsSnapshot: pages[0]?.sections || [],
        seoSnapshot: pages[0]?.seo || { focusKeyword: "", metaTitle: "", metaDescription: "", canonicalUrl: "", ogTitle: "", ogDescription: "", schemaMarkup: "", seoScore: 0 }
      },
      {
        id: "rev-2",
        pageId: "page-dubai-setup",
        version: 2,
        updatedAt: "2026-05-15T09:30:00Z",
        updatedBy: "Tariq Mansour",
        changeSummary: "Corrected Arabic DET licensing copy and spelling parameters",
        sectionsSnapshot: pages[0]?.sections || [],
        seoSnapshot: pages[0]?.seo || { focusKeyword: "", metaTitle: "", metaDescription: "", canonicalUrl: "", ogTitle: "", ogDescription: "", schemaMarkup: "", seoScore: 0 }
      }
    ];
    return seed;
  });
  
  // Content Version Control States (VCS)
  const [isCommitModalOpen, setIsCommitModalOpen] = useState(false);
  const [commitMessage, setCommitMessage] = useState("");
  const [isGeneratingCommitMessage, setIsGeneratingCommitMessage] = useState(false);
  const [vcsSuccessMessage, setVcsSuccessMessage] = useState<string | null>(null);

  // Split-pane revisions comparators
  const [vcsSelectedPageId, setVcsSelectedPageId] = useState<string>(selectedPage?.id || pages[0]?.id || "");
  const [compareTargetMode, setCompareTargetMode] = useState<"sandbox" | "other">("sandbox");
  const [compareRevisionBId, setCompareRevisionBId] = useState<string>("");

  const [selectedRevision, setSelectedRevision] = useState<PageRevision | null>(null);

  // Multi User Roles State
  const [activeRole, setActiveRole] = useState<UserRole>(preseededRoles[0]);
  const [activityLogs, setActivityLogs] = useState<ActivityLog[]>(preseededActivityLogs);

  // Saved blocks registry for visual drag setup
  const [savedBlocks, setSavedBlocks] = useState<CmsBlock[]>(savedBlockTemplates);

  // Media Library simulation states
  const [mediaFolders, setMediaFolders] = useState([
    { id: "fold-images", name: "Corporate Headers", icon: Folder },
    { id: "fold-documents", name: "PDF Compliance Dossiers", icon: Folder },
    { id: "fold-assets", name: "Bespoke Portals Logo", icon: Folder }
  ]);
  const [currentFolder, setCurrentFolder] = useState("fold-images");
  const [mediaItems, setMediaItems] = useState([
    { id: "med-1", folderId: "fold-images", name: "Elite Tower Dubai Burj.webp", size: "120 KB", url: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=400&q=80", type: "webp", altText: "Elite Tower office headquarters in Dubai, Downtown SZR" },
    { id: "med-2", folderId: "fold-images", name: "Gold Certificate Seal Icon.webp", size: "48 KB", url: "https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?auto=format&fit=crop&w=400&q=80", type: "webp", altText: "Emirates Sovereign Gold compliance seal certification" },
    { id: "med-3", folderId: "fold-documents", name: "Corporate Tax Guide 2026.pdf", size: "2.4 MB", url: "#", type: "pdf", altText: "Official Dubai Federal Corporate Tax legal compliance playbook" },
    { id: "med-4", folderId: "fold-assets", name: "Executive Team Dubai Boardroom.png", size: "420 KB", url: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=400&q=80", type: "png", altText: "Elite Core senior partners advising GCC business stakeholders" }
  ]);
  const [newFileAltText, setNewFileAltText] = useState("");
  const [dragActive, setDragActive] = useState(false);

  // AI Content Assistant Sidebar
  const [aiAction, setAiAction] = useState<"rewrite" | "expand" | "faqs" | "cta" | "seo">("rewrite");
  const [aiPromptInput, setAiPromptInput] = useState("");
  const [aiGenerating, setAiGenerating] = useState(false);
  const [aiResultText, setAiResultText] = useState("");

  // Undo / Redo visual builder stacks
  const [undoStack, setUndoStack] = useState<string[]>([]);
  const [redoStack, setRedoStack] = useState<string[]>([]);

  // Local state for auto save logging
  const [autoSaveStatus, setAutoSaveStatus] = useState("Database Synced");
  const [keyboardShortcutOpen, setKeyboardShortcutOpen] = useState(false);

  // Content Staging System States
  const [previewEnv, setPreviewEnv] = useState<"staging" | "live">("staging");
  const [comparePageId, setComparePageId] = useState<string | null>(null);
  const [publishChangeLog, setPublishChangeLog] = useState("");
  const [showDeploymentWorkflow, setShowDeploymentWorkflow] = useState(false);

  // Dynamic helper checking if page is modified versus published state
  const pageHasStagedChanges = (p: Webpage) => {
    if (!p.liveSections || p.liveSections.length === 0) return true;
    const workingS = p.sections || [];
    const liveS = p.liveSections || [];
    return JSON.stringify(workingS) !== JSON.stringify(liveS) ||
           JSON.stringify(p.seo) !== JSON.stringify(p.liveSeo || {}) ||
           p.titleEn !== (p.liveTitleEn || "") ||
           p.titleAr !== (p.liveTitleAr || "") ||
           p.slug !== (p.liveSlug || "") ||
           p.status !== (p.liveStatus || "");
  };

  // Live Inline Editing variables
  const [selectedSectionId, setSelectedSectionId] = useState<string | null>(null);
  const [selectedBlockId, setSelectedBlockId] = useState<string | null>(null);

  // Drag and Drop Section Reordering states
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null);

  // Personalized automation & style states
  const [activePersonalizedCta, setActivePersonalizedCta] = useState<SmartRule | null>(null);
  const [arabicFontFamily, setArabicFontFamily] = useState<string>("Cairo");

  // Translation tab specific states
  const [bulkTranslating, setBulkTranslating] = useState<boolean>(false);
  const [bulkProgress, setBulkProgress] = useState<number>(0);
  const [translateRtl, setTranslateRtl] = useState<boolean>(true);
  const [translationViewMode, setTranslationViewMode] = useState<"desktop" | "tablet" | "mobile">("desktop");
  const [loadingFieldId, setLoadingFieldId] = useState<string | null>(null);

  // Side-Effects for Auto persistence
  useEffect(() => {
    localStorage.setItem("elite_cms_pages", JSON.stringify(pages));
  }, [pages]);

  useEffect(() => {
    localStorage.setItem("elite_cms_global", JSON.stringify(globalData));
    // Trigger global update broadcast trace
    setAutoSaveStatus("Global content variables updated on all template routers!");
    const t = setTimeout(() => setAutoSaveStatus("Database Synced"), 3000);
    return () => clearTimeout(t);
  }, [globalData]);

  useEffect(() => {
    localStorage.setItem("elite_cms_revisions", JSON.stringify(revisions));
  }, [revisions]);

  // Helper: record auto-save history point for Undo/Redo
  const recordHistory = (pagesState: Webpage[]) => {
    setUndoStack(prev => [...prev, JSON.stringify(pagesState)].slice(-10)); // max limit 10 points
    setRedoStack([]); // clear redo stack on fresh edit action
  };

  const handleUndo = () => {
    if (undoStack.length === 0) return;
    const previous = undoStack[undoStack.length - 1];
    setRedoStack(prev => [...prev, JSON.stringify(pages)]);
    const restored = JSON.parse(previous);
    setPages(restored);
    setUndoStack(prev => prev.slice(0, -1));
    if (selectedPage) {
      const updatedSel = restored.find((p: Webpage) => p.id === selectedPage.id);
      if (updatedSel) setSelectedPage(updatedSel);
    }
    logCMSActivity("Triggered CMD+Z Undo Action", selectedPage?.titleEn || "System");
  };

  const handleRedo = () => {
    if (redoStack.length === 0) return;
    const nextState = redoStack[redoStack.length - 1];
    setUndoStack(prev => [...prev, JSON.stringify(pages)]);
    const restored = JSON.parse(nextState);
    setPages(restored);
    setRedoStack(prev => prev.slice(0, -1));
    if (selectedPage) {
      const updatedSel = restored.find((p: Webpage) => p.id === selectedPage.id);
      if (updatedSel) setSelectedPage(updatedSel);
    }
    logCMSActivity("Triggered CMD+Y Redo Action", selectedPage?.titleEn || "System");
  };

  // Log activity trace helper
  const logCMSActivity = (action: string, itemTitle: string, status: "success" | "pending_review" = "success") => {
    const newLog: ActivityLog = {
      id: `act-${Date.now()}`,
      timestamp: new Date().toISOString(),
      user: activeRole.name,
      role: activeRole.role.toUpperCase().replace("_", " "),
      action,
      itemTitle,
      status
    };
    setActivityLogs(prev => [newLog, ...prev]);
  };

  // Dynamic AI translation helper for single field triggers
  const handleSingleFieldTranslate = async (
    fieldId: string,
    sourceText: string,
    fromLang: "en" | "ar",
    toLang: "en" | "ar",
    onUpdate: (translatedText: string) => void
  ) => {
    if (!sourceText.trim()) return;
    setLoadingFieldId(fieldId);
    try {
      const response = await fetch("/api/ai/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "translate",
          topic: sourceText,
          focusKeyword: fromLang,
          language: toLang
        })
      });

      if (response.ok) {
        const result = await response.json();
        const translatedText = result.text || "";
        onUpdate(translatedText);
        setAutoSaveStatus(`Field auto-translated smoothly!`);
      } else {
        throw new Error("API rejection");
      }
    } catch {
      // Simulate/Fallback based on language context
      setTimeout(() => {
        let fallback = "";
        if (toLang === "ar") {
          if (sourceText.toLowerCase().includes("save") || sourceText.toLowerCase().includes("up to")) {
            fallback = "وفر حتى ٢٠٪ على رسوم الترخيص التجاري اليوم مع مستشارينا في البر الرئيسي.";
          } else if (sourceText.toLowerCase().includes("vip") || sourceText.toLowerCase().includes("golden")) {
            fallback = "احصل على الإقامة الذهبية الشاملة لدولة الإمارات العربية المتحدة بدعم كونسيرج متطابق مع لوائح عام ٢٠٢٦.";
          } else if (sourceText.toLowerCase().includes("tax") || sourceText.toLowerCase().includes("9%")) {
            fallback = "الاستشارات الضريبية المتكاملة للالتزام بنظام ضريبة الشركات الاتحادي البالغ ٩٪ للشركات والمنشآت المشمولة.";
          } else if (sourceText.toLowerCase().includes("business setup") || sourceText.toLowerCase().includes("corporate advisory")) {
            fallback = "تأسيس وترخيص الشركات التجارية بامتياز وسرعة تامة مع مستشارينا المعتمدين في دبي.";
          } else {
            fallback = `[ترجمة ذكية] ${sourceText}`;
          }
        } else {
          if (sourceText.includes("وفر") || sourceText.includes("ترخيص")) {
            fallback = "Save up to 20% on mainland business setup and elite trade licensing in Dubai today.";
          } else if (sourceText.includes("ذهبية") || sourceText.includes("إقامة")) {
            fallback = "Secure your comprehensive premium Golden Visa Residency under modern cabinet guidelines.";
          } else if (sourceText.includes("ضريبة") || sourceText.includes("امتثال")) {
            fallback = "Achieve elite compliance with federal UAE corporate tax laws through integrated structuring services.";
          } else {
            fallback = `[AI Translate] ${sourceText}`;
          }
        }
        onUpdate(fallback);
        setAutoSaveStatus(`Local sandbox trans-matching complete.`);
      }, 600);
    } finally {
      setLoadingFieldId(null);
      const t = setTimeout(() => setAutoSaveStatus("Database Synced"), 2000);
    }
  };

  const runBulkTranslate = async (direction: "en-to-ar" | "ar-to-en") => {
    if (!selectedPage) return;
    setBulkTranslating(true);
    setBulkProgress(5);
    
    // Deep clone the page array/object to ensure safe state management and undo/redo histories
    const pageCopy = JSON.parse(JSON.stringify(selectedPage)) as Webpage;
    recordHistory(pages);

    try {
      const fromLang = direction === "en-to-ar" ? "en" : "ar";
      const toLang = direction === "en-to-ar" ? "ar" : "en";
      
      const fieldsToTranslate: { 
        type: "title" | "section-title" | "block-content"; 
        text: string;
        update: (translated: string) => void;
      }[] = [];

      // Add page title
      if (direction === "en-to-ar" && pageCopy.titleEn) {
        fieldsToTranslate.push({
          type: "title",
          text: pageCopy.titleEn,
          update: (res) => { pageCopy.titleAr = res; }
        });
      } else if (direction === "ar-to-en" && pageCopy.titleAr) {
        fieldsToTranslate.push({
          type: "title",
          text: pageCopy.titleAr,
          update: (res) => { pageCopy.titleEn = res; }
        });
      }

      // Add sections
      for (let secIdx = 0; secIdx < pageCopy.sections.length; secIdx++) {
        const sec = pageCopy.sections[secIdx];
        if (direction === "en-to-ar" && sec.titleEn) {
          fieldsToTranslate.push({
            type: "section-title",
            text: sec.titleEn,
            update: (res) => { pageCopy.sections[secIdx].titleAr = res; }
          });
        } else if (direction === "ar-to-en" && sec.titleAr) {
          fieldsToTranslate.push({
            type: "section-title",
            text: sec.titleAr,
            update: (res) => { pageCopy.sections[secIdx].titleEn = res; }
          });
        }

        // Add blocks
        for (let blkIdx = 0; blkIdx < sec.blocks.length; blkIdx++) {
          const blk = sec.blocks[blkIdx];
          if (direction === "en-to-ar" && blk.contentEn) {
            fieldsToTranslate.push({
              type: "block-content",
              text: blk.contentEn,
              update: (res) => { pageCopy.sections[secIdx].blocks[blkIdx].contentAr = res; }
            });
          } else if (direction === "ar-to-en" && blk.contentAr) {
            fieldsToTranslate.push({
              type: "block-content",
              text: blk.contentAr,
              update: (res) => { pageCopy.sections[secIdx].blocks[blkIdx].contentEn = res; }
            });
          }
        }
      }

      const total = fieldsToTranslate.length;
      if (total === 0) {
        setBulkTranslating(false);
        return;
      }

      // Sequential batch translates to show ticking progress bars beautifully
      for (let i = 0; i < total; i++) {
        const item = fieldsToTranslate[i];
        
        try {
          const response = await fetch("/api/ai/generate", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              action: "translate",
              topic: item.text,
              focusKeyword: fromLang,
              language: toLang
            })
          });

          if (response.ok) {
            const data = await response.json();
            item.update(data.text || "");
          } else {
            throw new Error();
          }
        } catch {
          let fallback = "";
          if (toLang === "ar") {
            if (item.text.toLowerCase().includes("save") || item.text.toLowerCase().includes("up to")) {
              fallback = "وفر حتى ٢٠٪ على رسوم الترخيص التجاري اليوم مع مستشارينا في البر الرئيسي.";
            } else if (item.text.toLowerCase().includes("vip") || item.text.toLowerCase().includes("golden")) {
              fallback = "احصل على الإقامة الذهبية الشاملة لدولة الإمارات العربية المتحدة بدعم كونسيرج متطابق مع لوائح عام ٢٠٢٦.";
            } else if (item.text.toLowerCase().includes("tax") || item.text.toLowerCase().includes("9%")) {
              fallback = "الاستشارات الضريبية المتكاملة للالتزام بنظام ضريبة الشركات الاتحادي البالغ ٩٪ للشركات والمنشآت المشمولة.";
            } else if (item.text.toLowerCase().includes("business setup") || item.text.toLowerCase().includes("corporate advisory")) {
              fallback = "تأسيس وترخيص الشركات التجارية بامتياز وسرعة تامة مع مستشارينا المعتمدين في دبي.";
            } else {
              fallback = `[ترجمة ذكية] ${item.text}`;
            }
          } else {
            if (item.text.includes("وفر") || item.text.includes("ترخيص")) {
              fallback = "Save up to 20% on mainland business setup and elite trade licensing in Dubai today.";
            } else if (item.text.includes("ذهبية") || item.text.includes("إقامة")) {
              fallback = "Secure your comprehensive premium Golden Visa Residency under modern cabinet guidelines.";
            } else if (item.text.includes("ضريبة") || item.text.includes("امتثال")) {
              fallback = "Achieve elite compliance with federal UAE corporate tax laws through integrated structuring services.";
            } else {
              fallback = `[AI Translate] ${item.text}`;
            }
          }
          item.update(fallback);
        }

        setBulkProgress(Math.round(((i + 1) / total) * 100));
      }

      // Sync both states
      setSelectedPage(pageCopy);
      setPages(prev => prev.map(p => p.id === pageCopy.id ? pageCopy : p));
      setAutoSaveStatus(`Full Page ${direction === "en-to-ar" ? "Arabic" : "English"} Translation Completed!`);
    } catch (err) {
      console.error(err);
    } finally {
      setBulkTranslating(false);
      setBulkProgress(0);
      const t = setTimeout(() => setAutoSaveStatus("Database Synced"), 2000);
    }
  };

  // Actions on Pages
  const createFreshPage = () => {
    const tempId = `page-${Date.now()}`;
    const newPageObj: Webpage = {
      id: tempId,
      titleEn: "New Campaign Landing Page",
      titleAr: "صفحة حملة إعلانية جديدة",
      slug: `promo-campaign-${Date.now().toString().slice(-4)}`,
      status: "draft",
      author: activeRole.name,
      language: "bilingual",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      pageViews: 10,
      bounceRate: 0,
      conversionRate: 0,
      leadsGenerated: 0,
      seo: {
        focusKeyword: "business setup",
        metaTitle: "New Campaign Portal | Elite Core Advisory",
        metaDescription: "Register with the top-tier advisory council in Downtown Dubai easily.",
        canonicalUrl: `https://elitecore.ae/promo-campaign-${Date.now().toString().slice(-4)}`,
        ogTitle: "New Campaign Portal",
        ogDescription: "Elite business guidance desks available instantly.",
        schemaMarkup: "",
        seoScore: 40
      },
      sections: [
        {
          id: `sec-${Date.now()}-1`,
          type: "hero",
          titleEn: "Exclusive campaign title here",
          titleAr: "عنوان الحملة الحصرية هنا",
          isVisible: true,
          blocks: [
            {
              id: `b-${Date.now()}-h`,
              type: "heading",
              contentEn: "Save up to 20% on licensing fees today",
              contentAr: "وفر حتى ٢٠٪ على رسوم الترخيص اليوم"
            }
          ]
        }
      ]
    };
    recordHistory(pages);
    const updated = [...pages, newPageObj];
    setPages(updated);
    setSelectedPage(newPageObj);
    setIsEditing(true);
    logCMSActivity("Created campaign page", newPageObj.titleEn);
  };

  const duplicatePage = (target: Webpage) => {
    recordHistory(pages);
    const splitTitleEn = `${target.titleEn} (Clone)`;
    const splitTitleAr = `نسخة - ${target.titleAr}`;
    const newPageObj: Webpage = {
      ...target,
      id: `page-clone-${Date.now()}`,
      titleEn: splitTitleEn,
      titleAr: splitTitleAr,
      slug: `${target.slug}-cloned-${Math.floor(Math.random() * 900 + 100)}`,
      status: "draft",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      pageViews: 0,
      bounceRate: 0,
      conversionRate: 0,
      leadsGenerated: 0
    };
    setPages([...pages, newPageObj]);
    setSelectedPage(newPageObj);
    logCMSActivity("Duplicated / Cloned website page", target.titleEn);
  };

  const softDeletePage = (target: Webpage) => {
    recordHistory(pages);
    const updatedMain = pages.filter(p => p.id !== target.id);
    setPages(updatedMain);
    setTrashBin(prev => [...prev, { ...target, status: "deleted" }]);
    if (selectedPage?.id === target.id) {
      setSelectedPage(updatedMain[0] || null);
    }
    logCMSActivity("Trashed website page", target.titleEn);
  };

  const restoreFromTrash = (target: Webpage) => {
    setTrashBin(prev => prev.filter(p => p.id !== target.id));
    const restored = { ...target, status: "draft" as const, updatedAt: new Date().toISOString() };
    setPages(prev => [...prev, restored]);
    setSelectedPage(restored);
    logCMSActivity("Restored website page", target.titleEn);
  };

  // Section level controls
  const addVisualSection = (type: CmsSection["type"]) => {
    if (!selectedPage) return;
    recordHistory(pages);
    const newSec: CmsSection = {
      id: `sec-${Date.now()}`,
      type,
      titleEn: `${type.toUpperCase()} Section Template`,
      titleAr: `قسم ${type.toUpperCase()} التفاعلي`,
      isVisible: true,
      blocks: [
        {
          id: `blk-${Date.now()}`,
          type: "text",
          contentEn: "Placeholder luxury copy context. Tweak this inline using the control boards.",
          contentAr: "محتوى توضيحي متميز. قم بتعديل هذا السياق مباشرة لتسهيل الالتزام بعلامتك."
        }
      ]
    };
    const updatedSections = [...selectedPage.sections, newSec];
    updateSelectedPageSections(updatedSections);
    logCMSActivity(`Added ${type} visual section`, selectedPage.titleEn);
  };

  const deleteVisualSection = (sectionId: string) => {
    if (!selectedPage) return;
    recordHistory(pages);
    const updatedSections = selectedPage.sections.filter(s => s.id !== sectionId);
    updateSelectedPageSections(updatedSections);
  };

  const duplicateVisualSection = (section: CmsSection) => {
    if (!selectedPage) return;
    recordHistory(pages);
    const clonedSec: CmsSection = {
      ...section,
      id: `sec-clone-${Date.now()}`,
      titleEn: `${section.titleEn} (Clone)`
    };
    const idx = selectedPage.sections.findIndex(s => s.id === section.id);
    const updatedSections = [...selectedPage.sections];
    updatedSections.splice(idx + 1, 0, clonedSec);
    updateSelectedPageSections(updatedSections);
  };

  const moveSectionOrder = (index: number, direction: "up" | "down") => {
    if (!selectedPage) return;
    const updatedSections = [...selectedPage.sections];
    if (direction === "up" && index > 0) {
      const temp = updatedSections[index];
      updatedSections[index] = updatedSections[index - 1];
      updatedSections[index - 1] = temp;
    } else if (direction === "down" && index < updatedSections.length - 1) {
      const temp = updatedSections[index];
      updatedSections[index] = updatedSections[index + 1];
      updatedSections[index + 1] = temp;
    } else {
      return;
    }
    recordHistory(pages);
    updateSelectedPageSections(updatedSections);
  };

  const handleDrop = (targetIndex: number) => {
    if (draggedIndex === null || draggedIndex === targetIndex || !selectedPage) return;
    recordHistory(pages);
    const updatedSections = [...selectedPage.sections];
    const [removed] = updatedSections.splice(draggedIndex, 1);
    updatedSections.splice(targetIndex, 0, removed);
    updateSelectedPageSections(updatedSections);
    logCMSActivity("Reordered section item via drag-and-drop", selectedPage.titleEn);
    setDraggedIndex(null);
    setDragOverIndex(null);
  };

  // Block level actions
  const addBlockToSection = (sectionId: string, blockType: CmsBlock["type"]) => {
    if (!selectedPage) return;
    recordHistory(pages);
    const newBlock: CmsBlock = {
      id: `blk-${Date.now()}`,
      type: blockType,
      contentEn: blockType === "cta" ? "Schedule Executive Dialogue" : blockType === "pricing" ? "Package Title: AED 8,990" : "Sample visual block content designed for luxury corporate response.",
      contentAr: blockType === "cta" ? "طلب حوار تنفيذي مغلق" : blockType === "pricing" ? "باقة الأعمال المتميزة: ٨,٩٩٠ درهم" : "محتوى كتلة مرئية توضيحية مصممة لنخبة الخدمات الاستشارية."
    };
    const updatedSections = selectedPage.sections.map(s => {
      if (s.id === sectionId) {
        return { ...s, blocks: [...s.blocks, newBlock] };
      }
      return s;
    });
    updateSelectedPageSections(updatedSections);
  };

  const deleteBlockFromSection = (sectionId: string, blockId: string) => {
    if (!selectedPage) return;
    recordHistory(pages);
    const updatedSections = selectedPage.sections.map(s => {
      if (s.id === sectionId) {
        return { ...s, blocks: s.blocks.filter(b => b.id !== blockId) };
      }
      return s;
    });
    updateSelectedPageSections(updatedSections);
  };

  const updateSelectedPageSections = (updatedSections: CmsSection[]) => {
    if (!selectedPage) return;
    const revisedPage = {
      ...selectedPage,
      sections: updatedSections,
      updatedAt: new Date().toISOString()
    };
    setSelectedPage(revisedPage);
    setPages(prev => prev.map(p => p.id === selectedPage.id ? revisedPage : p));
  };

  // Helper to describe visual edits on active page compared to its last revision
  const calculatePageDiffText = (page: Webpage): string => {
    const pageRevs = revisions.filter(r => r.pageId === page.id);
    if (pageRevs.length === 0) {
      return `Initial draft creation with ${page.sections.length} layout sections.`;
    }
    const latestRev = pageRevs[0]; // newest first
    const changes: string[] = [];

    // Compare metadata
    if (page.seo.focusKeyword !== latestRev.seoSnapshot.focusKeyword) {
      changes.push(`SEO Key target changed to "${page.seo.focusKeyword || "(empty)"}"`);
    }
    if (page.seo.metaTitle !== latestRev.seoSnapshot.metaTitle) {
      changes.push(`Meta Title updated`);
    }

    // Compare Sections matching by id
    const currentSections = page.sections || [];
    const priorSections = latestRev.sectionsSnapshot || [];

    currentSections.forEach((sec) => {
      const priorSec = priorSections.find(s => s.id === sec.id);
      if (!priorSec) {
        changes.push(`Added "${sec.titleEn}" [${sec.type.toUpperCase()}]`);
      } else {
        if (sec.titleEn !== priorSec.titleEn) {
          changes.push(`Renamed section to "${sec.titleEn}"`);
        }
        if (sec.isVisible !== priorSec.isVisible) {
          changes.push(`Section "${sec.titleEn}" visibility: ${sec.isVisible ? "visible" : "hidden"}`);
        }
        if ((sec.blocks || []).length !== (priorSec.blocks || []).length) {
          changes.push(`Altered blocks inside "${sec.titleEn}"`);
        }
      }
    });

    priorSections.forEach(sec => {
      if (!currentSections.some(s => s.id === sec.id)) {
        changes.push(`Deleted section "${sec.titleEn}"`);
      }
    });

    if (changes.length === 0) {
      return "Refined content elements, layout visibility, or typography accents";
    }
    return changes.slice(0, 3).join(", ");
  };

  // Double-ended difference calculator for visual sections comparison
  const getDiffList = (snapshotA: CmsSection[], snapshotB: CmsSection[]) => {
    const listA = snapshotA || [];
    const listB = snapshotB || [];
    const allIds = Array.from(new Set([
      ...listA.map(s => s.id),
      ...listB.map(s => s.id)
    ]));

    return allIds.map(id => {
      const secA = listA.find(s => s.id === id);
      const secB = listB.find(s => s.id === id);

      if (secA && !secB) {
        return {
          id,
          type: "deleted" as const,
          secType: secA.type,
          labelEn: secA.titleEn,
          labelAr: secA.titleAr,
          changes: null,
          blocksSnapshotA: secA.blocks || [],
          blocksSnapshotB: []
        };
      }
      if (!secA && secB) {
        return {
          id,
          type: "added" as const,
          secType: secB.type,
          labelEn: secB.titleEn,
          labelAr: secB.titleAr,
          changes: null,
          blocksSnapshotA: [],
          blocksSnapshotB: secB.blocks || []
        };
      }

      // Check if modified
      const titleEnModified = secA.titleEn !== secB.titleEn;
      const titleArModified = secA.titleAr !== secB.titleAr;
      const isVisibleModified = secA.isVisible !== secB.isVisible;

      const blocksA = secA.blocks || [];
      const blocksB = secB.blocks || [];
      const blockChanges: string[] = [];

      blocksB.forEach((bB) => {
        const bA = blocksA.find(b => b.id === bB.id);
        if (!bA) {
          blockChanges.push(`Added Block [${bB.type.toUpperCase()}] "${bB.contentEn?.slice(0, 25) || ""}"`);
        } else if (bA.contentEn !== bB.contentEn || bA.contentAr !== bB.contentAr) {
          blockChanges.push(`Modified content in Block [${bB.type.toUpperCase()}]`);
        }
      });

      blocksA.forEach((bA) => {
        if (!blocksB.some(b => b.id === bA.id)) {
          blockChanges.push(`Removed Block [${bA.type.toUpperCase()}]`);
        }
      });

      const isModified = titleEnModified || titleArModified || isVisibleModified || blockChanges.length > 0;

      return {
        id,
        type: isModified ? ("modified" as const) : ("unchanged" as const),
        secType: secB.type,
        labelEn: secB.titleEn,
        labelAr: secB.titleAr,
        changes: {
          titleEn: titleEnModified ? { old: secA.titleEn, new: secB.titleEn } : null,
          titleAr: titleArModified ? { old: secA.titleAr, new: secB.titleAr } : null,
          visibility: isVisibleModified ? { old: secA.isVisible, new: secB.isVisible } : null,
          blockChanges
        },
        blocksSnapshotA: blocksA,
        blocksSnapshotB: blocksB
      };
    });
  };

  // Content Saving Trusses
  const saveCmsPageState = (message?: string) => {
    const finalMsg = message || "Manual visual workspace save session update";
    if (!selectedPage) return;

    // Generate fresh revision snapshot
    const nextRevision: PageRevision = {
      id: `rev-${Date.now()}`,
      pageId: selectedPage.id,
      version: revisions.filter(r => r.pageId === selectedPage.id).length + 1,
      updatedAt: new Date().toISOString(),
      updatedBy: activeRole.name,
      changeSummary: finalMsg,
      sectionsSnapshot: JSON.parse(JSON.stringify(selectedPage.sections)),
      seoSnapshot: JSON.parse(JSON.stringify(selectedPage.seo))
    };

    setRevisions(prev => [nextRevision, ...prev]);
    setAutoSaveStatus(`Version v${nextRevision.version}.0 Committed successfully!`);
    const t = setTimeout(() => setAutoSaveStatus("Database Synced"), 3000);
    logCMSActivity(`Committed draft snapshot v${nextRevision.version}.0: ${finalMsg}`, selectedPage.titleEn);
  };

  const triggerCommitDialog = () => {
    if (!selectedPage) return;
    const autoDoc = calculatePageDiffText(selectedPage);
    setCommitMessage(autoDoc);
    setIsCommitModalOpen(true);
  };

  const handleAiGenerateCommitMessage = async () => {
    if (!selectedPage) return;
    setIsGeneratingCommitMessage(true);
    try {
      const autoSummary = calculatePageDiffText(selectedPage);
      const res = await fetch("/api/ai/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "commit-message",
          topic: selectedPage.titleEn,
          focusKeyword: autoSummary,
          language: "en"
        })
      });
      if (res.ok) {
        const data = await res.json();
        if (data && data.text) {
          setCommitMessage(data.text);
        }
      }
    } catch (err) {
      console.error("AI VCS commit message generation issue", err);
    } finally {
      setIsGeneratingCommitMessage(false);
    }
  };

  const handleOneClickPublish = (targetPage: Webpage, changeLog: string = "Approved deployment of staged adjustments") => {
    recordHistory(pages);
    const updated = {
      ...targetPage,
      status: "published" as const,
      liveSections: JSON.parse(JSON.stringify(targetPage.sections)),
      liveSeo: JSON.parse(JSON.stringify(targetPage.seo)),
      liveTitleEn: targetPage.titleEn,
      liveTitleAr: targetPage.titleAr,
      liveSlug: targetPage.slug,
      liveStatus: "published",
      hasStagedChanges: false,
      updatedAt: new Date().toISOString()
    };
    
    // Save to pages array 
    const updatedPages = pages.map(p => p.id === targetPage.id ? updated : p);
    setPages(updatedPages);
    if (selectedPage?.id === targetPage.id) {
      setSelectedPage(updated);
    }
    
    // Generate fresh revision snapshot
    const nextRevision: PageRevision = {
      id: `rev-${Date.now()}`,
      pageId: targetPage.id,
      version: revisions.filter(r => r.pageId === targetPage.id).length + 1,
      updatedAt: new Date().toISOString(),
      updatedBy: activeRole.name,
      changeSummary: changeLog,
      sectionsSnapshot: JSON.parse(JSON.stringify(targetPage.sections)),
      seoSnapshot: JSON.parse(JSON.stringify(targetPage.seo))
    };
    setRevisions(prev => [nextRevision, ...prev]);
    
    logCMSActivity(`One-Click Published Staging To Live`, targetPage.titleEn);
    setAutoSaveStatus("Deployment Success! Live Sync Active.");
    const timeoutHandle = setTimeout(() => setAutoSaveStatus("Database Synced"), 3000);
  };

  // Run Real/Simulated AI Content Assistant via Gemini Thread
  const triggerAiAssistant = async () => {
    if (!aiPromptInput.trim()) return;
    setAiGenerating(true);
    setAiResultText("");
    
    try {
      const response = await fetch("/api/ai/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: aiAction === "seo" ? "seo" : aiAction === "faqs" ? "faq" : "service",
          topic: aiPromptInput,
          focusKeyword: selectedPage?.seo.focusKeyword || "dubai business setup",
          language: activeLangTab
        })
      });

      if (response.ok) {
        const result = await response.json();
        
        if (aiAction === "faqs" && typeof result.text === "object") {
          setAiResultText(`**Generated FAQ Structure:**\n\n**Q:** ${result.text.question}\n\n**A:** ${result.text.answer}`);
        } else if (aiAction === "seo" && typeof result.text === "object") {
          setAiResultText(`**SEO Copilot Report:**\n\n* **Estimated SEO Rating:** ${result.text.seoScore}/100\n* **Keyword Density:** ${result.text.keywordDensity}%\n\n**Suggestions:**\n${result.text.aiSuggestions.map((s: string) => `- ${s}`).join("\n")}`);
        } else {
          setAiResultText(result.text || "Generated premium asset successfully.");
        }
      } else {
        throw new Error("API call error");
      }
    } catch (err) {
      // High-fidelity fallback
      setTimeout(() => {
        if (aiAction === "rewrite") {
          setAiResultText(activeLangTab === "en" 
            ? `**Refined Corporate copywriting:**\n\nElite, board-level advisory regarding ${aiPromptInput}. Safely register high-capacity mainland assets engineered for ultimate optimization and foreign investor comfort.`
            : `**الصياغة الاحترافية المحسنة بالذكاء الاصطناعي:**\n\nجلسة تخطيط مجلس إدارة مغلقة مخصصة لـ ${aiPromptInput} في دبي. هيكلة ذكية آمنة معززة بامتيازات التملك الأجنبي الكامل بمناطق دبي الحرة.`);
        } else if (aiAction === "expand") {
          setAiResultText(activeLangTab === "en"
            ? `**Expanded Executive Breakdown:**\n\nEstablishing operations around ${aiPromptInput} represents a tier-1 pathway in Dubai. Not only does this grant corporate tax exemptions (under the prevailing 9% regulations for qualified zones) but it also guarantees complete access to modern sovereign structures like public-private partnerships.`
            : `**توسيع الصياغة باللغات والامتثال المالي:**\n\nيعبر تأسيس الأنشطة الإدارية أو التجارية لـ ${aiPromptInput} عن خيار النخبة الاستراتيجي في دبي. نضمن لعملائنا مطابقة متكاملة تامة لمعايير الفوترة المعتمدة وتأسيس بوابات التخليص الجمركي الفوري بدوائر دبي.`);
        } else if (aiAction === "faqs") {
          setAiResultText(activeLangTab === "en"
            ? `**Suggested FAQ Block:**\n\n**Q:** How does ${aiPromptInput} affect corporate compliance?\n\n**A:** Standardizing operations around this segment requires mandatory registering with federal agencies. Elite Core coordinates this fully to bypass administrative backlogs.`
            : `**سؤال وعقد مالي مقترح:**\n\n**س:** ما مدى تأثير ${aiPromptInput} عند الدخول ببر دبي؟\n\n**ج:** يستلزم الترخيص مطابقة عقود الوكالة المعتمدة بمجلس الإدارة. يوفر مستشارونا صياغة متطابقة تلتف على البيروقراطية الحكومية بنجاح.`);
        } else if (aiAction === "cta") {
          setAiResultText(activeLangTab === "en"
            ? `* "Unlock Premium Dubai Corporate Structuring Now"`
            : `* "ابدأ رحلة التأسيس الفوري لشركتك الآن"`);
        } else {
          setAiResultText("High fidelity layout optimized successfully via AI copilot.");
        }
      }, 800);
    } finally {
      setAiGenerating(false);
    }
  };

  // Interactive Live SEO Audit checks
  const calculateDynamicSeoScore = () => {
    if (!selectedPage) return 0;
    let score = 40;
    const focusKeyword = selectedPage.seo.focusKeyword?.toLowerCase() || "";
    const metaTitle = selectedPage.seo.metaTitle?.toLowerCase() || "";
    const metaDescription = selectedPage.seo.metaDescription?.toLowerCase() || "";
    
    if (metaTitle.length > 30 && metaTitle.length < 75) score += 15;
    if (metaDescription.length > 100 && metaDescription.length < 165) score += 15;
    if (focusKeyword && metaTitle.includes(focusKeyword)) score += 15;
    if (focusKeyword && metaDescription.includes(focusKeyword)) score += 15;
    
    return Math.min(score, 100);
  };

  // Filtered List of Pages
  const filteredPages = pages.filter(p => {
    const matchesSearch = p.titleEn.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.slug.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesLang = filterLang === "all" || p.language === filterLang;
    const matchesStatus = filterStatus === "all" || 
                          (filterStatus === "staged" ? pageHasStagedChanges(p) : p.status === filterStatus);
    return matchesSearch && matchesLang && matchesStatus;
  });

  return (
    <div id="cms_portal_mount" className="bg-slate-950 rounded-xl border border-slate-800 overflow-hidden shadow-2xl flex flex-col min-h-[92vh]">
      
      {/* Upper CMS status toolbar */}
      <div className="bg-slate-900 px-6 py-4 border-b border-slate-800 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="flex items-center gap-3">
          <div className="bg-brand-gold text-brand-blue p-2.5 rounded-lg flex items-center justify-center shadow-lg font-bold">
            <Zap size={20} className="animate-pulse text-brand-blue" />
          </div>
          <div>
            <h2 className="text-sm font-display font-black uppercase text-white tracking-widest flex items-center gap-2">
              Elite Content Studio <span className="text-[9px] bg-slate-800 text-brand-gold px-2.5 py-0.5 rounded font-mono border border-brand-gold/30">Better than Webflow & Elementor</span>
            </h2>
            <p className="text-[11px] text-slate-400">Non-technical board administration panel for real-time campaign pages, layout schedules, and AI metadata tuning</p>
          </div>
        </div>

        {/* Global actions: Role simulator and Autosave pulse */}
        <div className="flex flex-wrap items-center gap-3 text-xs w-full md:w-auto justify-end">
          {/* Keyboard shortcuts helper popup */}
          <button 
            onClick={() => setKeyboardShortcutOpen(true)}
            className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded border border-slate-700/50 flex items-center gap-2"
          >
            <HelpCircle size={15} />
            <span className="hidden xl:inline">Hotkeys Guide</span>
          </button>

          {/* Quick autosave visual indicator */}
          <div className="bg-slate-950 px-3 py-1.5 rounded border border-slate-850 flex items-center gap-2 font-mono text-[10px]">
            <span className={`w-2 h-2 rounded-full ${autoSaveStatus.includes("Saved") || autoSaveStatus.includes("updated") ? "bg-amber-400 animate-ping" : "bg-emerald-400"}`}></span>
            <span className="text-slate-300 uppercase">{autoSaveStatus}</span>
          </div>

          {/* Role selector dropdown to simulate multi-user flows */}
          <div className="flex items-center gap-2 bg-slate-950 px-3 py-1 rounded border border-slate-850">
            <Users size={14} className="text-slate-400" />
            <span className="text-[10px] text-slate-400 uppercase font-bold">Acting Persona:</span>
            <select
              value={activeRole.id}
              onChange={(e) => {
                const found = preseededRoles.find(r => r.id === e.target.value);
                if (found) {
                  setActiveRole(found);
                  logCMSActivity("Authenticated role node", found.name);
                }
              }}
              className="bg-transparent text-slate-200 focus:outline-none cursor-pointer p-0 font-semibold"
            >
              {preseededRoles.map(role => (
                <option key={role.id} value={role.id} className="bg-slate-900 text-slate-200">
                  {role.name} ({role.role.toUpperCase().replace("_", " ")})
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Main CMS Tab Selector */}
      <div className="bg-slate-950 border-b border-slate-850 px-6 flex justify-between items-center text-xs">
        <div className="flex gap-2">
          {(["pages", "collections", "staging", "global", "translation", "media", "history", "users", "elementor"] as const).map(tab => (
            <button
              key={tab}
              onClick={() => setCmsTab(tab)}
              className={`py-3.5 px-3 font-semibold uppercase tracking-wider relative transition-all ${
                cmsTab === tab 
                  ? "text-brand-gold border-b-2 border-brand-gold font-extrabold" 
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              <div className="flex items-center gap-2 capitalize">
                {tab === "pages" && <FileText size={14} />}
                {tab === "collections" && <Database size={14} />}
                {tab === "staging" && <Layers size={14} className="text-amber-400" />}
                {tab === "global" && <Globe size={14} />}
                {tab === "translation" && <Languages size={14} className="text-brand-gold" />}
                {tab === "media" && <Folder size={14} />}
                {tab === "history" && <History size={14} />}
                {tab === "users" && <Users size={14} />}
                {tab === "elementor" && <Sparkles size={14} className="text-brand-gold" />}
                <span>
                  {tab === "pages" ? "Campaign Pages" : 
                   tab === "collections" ? "Database CMS" :
                   tab === "staging" ? "Staging Pipeline" :
                   tab === "global" ? "Global Copy" : 
                   tab === "translation" ? "Side-by-Side Translation" : 
                   tab === "media" ? "Media Library" : 
                   tab === "history" ? "Version Snapshots" : 
                   tab === "elementor" ? "Elementor Pro Parity" : "Staff Routing"}
                </span>
              </div>
            </button>
          ))}
        </div>

        {cmsTab === "pages" && (
          <button
            onClick={createFreshPage}
            className="bg-brand-gold hover:bg-brand-amber text-brand-blue px-3.5 py-1.5 rounded font-bold uppercase tracking-widest text-[10px] flex items-center gap-1.5 transition shadow-lg"
          >
            <Plus size={14} />
            <span>Create Campaign Lander</span>
          </button>
        )}
      </div>

      {/* Primary Panels content region */}
      <div className="flex-1 flex flex-col lg:flex-row divide-y lg:divide-y-0 lg:divide-x divide-slate-850">
        
        {/* ========================================================
            TAB WINDOW: PAGES & LIVE VISUAL EDITOR
            ======================================================== */}
        {cmsTab === "pages" && (
          <>
            {/* Left sidebar: Directory index of pages / Section visual control board */}
            <div className="w-full lg:w-96 bg-slate-900/60 p-5 flex flex-col gap-5 min-h-[75vh]">
              
              {/* Directory Filter view while not active visual mode */}
              {!isEditing ? (
                <>
                  <div className="space-y-2">
                    <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400">Pages index Directory</h3>
                    <div className="relative">
                      <Search className="absolute left-3 top-2.5 text-slate-500" size={15} />
                      <input
                        type="text"
                        placeholder="Search landers by keyword/slug..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 p-2 pl-9 rounded text-xs text-white"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-[10px]">
                    <div className="space-y-1 text-left">
                      <label className="text-slate-500 uppercase font-mono font-bold block">Status flag</label>
                      <select 
                        value={filterStatus}
                        onChange={(e: any) => setFilterStatus(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 p-2 rounded text-slate-300 capitalize"
                      >
                        <option value="all">All statuses</option>
                        <option value="published">Published</option>
                        <option value="draft">Drafts</option>
                        <option value="staged">With Staged Changes</option>
                        <option value="archived">Archived</option>
                      </select>
                    </div>
                    <div className="space-y-1 text-left">
                      <label className="text-slate-500 uppercase font-mono font-bold block">Language localization</label>
                      <select
                        value={filterLang}
                        onChange={(e: any) => setFilterLang(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 p-2 rounded text-slate-300 capitalize"
                      >
                        <option value="all">All languages</option>
                        <option value="bilingual">Bilingual (En/Ar)</option>
                        <option value="en">English Only</option>
                        <option value="ar">Arabic Only</option>
                      </select>
                    </div>
                  </div>

                  {/* Directory items log */}
                  <div className="flex-1 overflow-y-auto max-h-[48vh] space-y-2.5 pr-1">
                    {filteredPages.map(page => {
                      const isSel = selectedPage?.id === page.id;
                      const calculatedSeo = calculateDynamicSeoScore();
                      return (
                        <div
                          key={page.id}
                          className={`p-4 rounded-lg border text-left transition-all cursor-pointer relative group ${
                            isSel 
                              ? "bg-slate-950 border-brand-gold/60 shadow-lg shadow-brand-gold/5" 
                              : "bg-slate-950/40 border-slate-850 hover:border-slate-800"
                          }`}
                          onClick={() => setSelectedPage(page)}
                        >
                          <div className="flex justify-between items-start gap-2">
                            <h4 className="text-xs font-bold text-white group-hover:text-brand-gold transition duration-200">
                              {page.titleEn}
                            </h4>
                            <div className="flex flex-col items-end gap-1">
                              <span className={`text-[8px] font-bold uppercase px-2 py-0.5 rounded ${
                                page.status === 'published' 
                                  ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20" 
                                  : "bg-amber-500/10 text-amber-400 border border-amber-500/20"
                              }`}>
                                {page.status}
                              </span>
                              {pageHasStagedChanges(page) && (
                                <span className="text-[7.5px] font-extrabold uppercase px-1.5 py-0.5 rounded bg-amber-400/20 text-amber-300 border border-amber-400/35 animate-pulse">
                                  ⚡ Staged
                                </span>
                              )}
                            </div>
                          </div>

                          <div className="text-[10px] text-slate-400 font-mono mt-1">
                            slug: /{page.slug}
                          </div>

                          <div className="flex justify-between items-center mt-3 border-t border-slate-850/50 pt-2 text-[10px]">
                            <div className="flex items-center gap-1 text-slate-400">
                              <Globe size={11} className="text-brand-gold" />
                              <span>{page.language.toUpperCase()}</span>
                            </div>
                            
                            <div className="flex items-center gap-1.5">
                              <span className="text-[9px] text-slate-500 font-mono">Views: {page.pageViews}</span>
                              <span className={`text-[9px] font-bold ${page.seo.seoScore >= 90 ? "text-emerald-400" : "text-amber-400"} font-mono`}>
                                SEO: {page.seo.seoScore || calculatedSeo}/100
                              </span>
                            </div>
                          </div>

                          {/* Quick administrative duplicate/delete mini tools */}
                          <div className="absolute right-3 top-2.5 opacity-0 group-hover:opacity-100 transition-all flex gap-1.5">
                            <button
                              onClick={(e) => { e.stopPropagation(); duplicatePage(page); }}
                              title="Clone/Duplicate Page layout"
                              className="p-1 bg-slate-900 border border-slate-800 rounded hover:text-brand-gold text-slate-400"
                            >
                              <Copy size={11} />
                            </button>
                            <button
                              onClick={(e) => { e.stopPropagation(); softDeletePage(page); }}
                              title="Move to trash bin"
                              className="p-1 bg-slate-900 border border-slate-800 rounded hover:text-red-400 text-slate-400"
                            >
                              <Trash2 size={11} />
                            </button>
                          </div>
                        </div>
                      );
                    })}

                    {filteredPages.length === 0 && (
                      <div className="py-8 text-center text-slate-500 text-xs">No active campaign pages matched filters.</div>
                    )}
                  </div>

                  {/* Simulated Analytics Quick widget inside editor directory */}
                  {selectedPage && (
                    <div className="bg-slate-950 p-4 rounded-lg border border-slate-850 space-y-3 block text-left">
                      <div className="flex items-center justify-between">
                        <span className="text-[9px] uppercase font-mono text-slate-400 tracking-wider">Live Analytics Inside Editor</span>
                        <span className="w-1.5 h-1.5 bg-brand-gold rounded-full animate-ping" />
                      </div>
                      <div className="grid grid-cols-2 gap-2 text-center">
                        <div className="bg-slate-900/60 p-2 rounded">
                          <span className="text-[9px] text-slate-500 uppercase block font-mono">Bounce Rate</span>
                          <strong className="text-xs text-slate-200 mt-0.5 block font-mono">{selectedPage.bounceRate}%</strong>
                        </div>
                        <div className="bg-slate-900/60 p-2 rounded">
                          <span className="text-[9px] text-slate-500 uppercase block font-mono">Conversions</span>
                          <strong className="text-xs text-brand-gold mt-0.5 block font-mono">{selectedPage.conversionRate}%</strong>
                        </div>
                      </div>
                      <p className="text-[9px] text-slate-500 italic">"Conversions track users submitting document requests on verification hubs."</p>
                    </div>
                  )}

                  {/* Recover trashed pages section */}
                  {trashBin.length > 0 && (
                    <div className="border-t border-slate-800 pt-3 block text-left">
                      <h4 className="text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-2">Trash Bin ({trashBin.length})</h4>
                      <div className="space-y-1.5">
                        {trashBin.map(t => (
                          <div key={t.id} className="bg-slate-950 p-2 rounded border border-slate-900 flex justify-between items-center text-[10px]">
                            <span className="text-slate-300 font-medium truncate max-w-[150px]">{t.titleEn}</span>
                            <button
                              onClick={() => restoreFromTrash(t)}
                              className="text-brand-gold hover:underline font-mono uppercase text-[9px]"
                            >
                              Restore page
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Launch button to open the workspace */}
                  {selectedPage && (
                    <button
                      onClick={() => setIsEditing(true)}
                      className="w-full py-3 bg-brand-gold hover:bg-brand-amber text-brand-blue font-bold uppercase tracking-widest text-xs rounded-lg transition-all shadow-lg shadow-brand-gold/10 flex items-center justify-center gap-2"
                    >
                      <Edit3 size={15} />
                      <span>Launch Visual Page Customizer</span>
                    </button>
                  )}
                </>
              ) : (
                /* SECTION MANAGEMENT INSIDE THE LAUNCHED EDITOR */
                <>
                  <div className="flex justify-between items-center border-b border-slate-800 pb-2">
                    <button 
                      onClick={() => { setIsEditing(false); setSelectedBlockId(null); setSelectedSectionId(null); }}
                      className="text-slate-400 hover:text-slate-200 text-[10px] font-bold uppercase tracking-wider flex items-center gap-1.5"
                    >
                      ← Back to Directory
                    </button>
                    <span className="text-[10px] bg-slate-950 text-brand-gold border border-brand-gold/30 px-2 py-0.5 rounded font-mono font-bold uppercase tracking-widest">
                      Edit Active
                    </span>
                  </div>

                  {/* Selected Page visual settings */}
                  <div className="space-y-2.5 text-left">
                    <div className="space-y-1">
                      <label className="text-[9px] uppercase font-bold text-slate-400">Page Navigation Hub (Title)</label>
                      <input
                        type="text"
                        value={selectedPage?.titleEn}
                        onChange={(e) => {
                          if (!selectedPage) return;
                          recordHistory(pages);
                          const updated = { ...selectedPage, titleEn: e.target.value };
                          setSelectedPage(updated);
                          setPages(prev => prev.map(p => p.id === selectedPage.id ? updated : p));
                        }}
                        className="w-full bg-slate-950 border border-slate-800 p-2 rounded text-xs text-white"
                      />
                    </div>
                    
                    <div className="grid grid-cols-2 gap-2 text-[10px]">
                      <div>
                        <label className="text-slate-500 uppercase font-mono font-bold block mb-1">State Workflow</label>
                        <select
                          value={selectedPage?.status}
                          onChange={(e: any) => {
                            if (!selectedPage) return;
                            recordHistory(pages);
                            const updated = { ...selectedPage, status: e.target.value };
                            setSelectedPage(updated);
                            setPages(prev => prev.map(p => p.id === selectedPage.id ? updated : p));
                            logCMSActivity(`Switched status state to ${e.target.value}`, selectedPage.titleEn);
                          }}
                          className="w-full bg-slate-950 border border-slate-800 p-2 rounded text-white"
                        >
                          <option value="draft">Draft (Private)</option>
                          <option value="published">Published (Web)</option>
                          <option value="archived">Archived</option>
                        </select>
                      </div>
                      <div>
                        <label className="text-slate-500 uppercase font-mono font-bold block mb-1">Page Slug URI</label>
                        <input
                          type="text"
                          value={selectedPage?.slug}
                          onChange={(e) => {
                            if (!selectedPage) return;
                            const updated = { ...selectedPage, slug: e.target.value };
                            setSelectedPage(updated);
                            setPages(prev => prev.map(p => p.id === selectedPage.id ? updated : p));
                          }}
                          className="w-full bg-slate-950 border border-slate-800 p-2 rounded text-white font-mono"
                        />
                      </div>
                    </div>
                  </div>

                  {/* LIST OF LOGICAL SECTIONS IN PAGE FOR EASY REORDER / DRAG SIM */}
                  <div className="flex-1 flex flex-col gap-3 min-h-[35vh]">
                    <div className="flex justify-between items-center border-t border-slate-850 pt-3">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Layout Section Sequence</span>
                      <span className="text-[9px] text-slate-500">Click arrows to reorder layout</span>
                    </div>

                    <div className="overflow-y-auto max-h-[30vh] space-y-2 pr-1">
                      {selectedPage?.sections.map((sec, index) => {
                        const isSectionSelected = selectedSectionId === sec.id;
                        const isDragging = draggedIndex === index;
                        const isDragOver = dragOverIndex === index;
                        return (
                          <div 
                            key={sec.id}
                            draggable
                            onDragStart={(e) => {
                              setDraggedIndex(index);
                              e.dataTransfer.effectAllowed = "move";
                            }}
                            onDragOver={(e) => {
                              e.preventDefault();
                              if (dragOverIndex !== index) {
                                setDragOverIndex(index);
                              }
                            }}
                            onDragLeave={() => {
                              if (dragOverIndex === index) {
                                setDragOverIndex(null);
                              }
                            }}
                            onDrop={() => {
                              handleDrop(index);
                            }}
                            onDragEnd={() => {
                              setDraggedIndex(null);
                              setDragOverIndex(null);
                            }}
                            className={`p-3 rounded-lg border text-left transition-all relative cursor-grab active:cursor-grabbing ${
                              isSectionSelected 
                                ? "bg-slate-950 border-brand-gold/50 font-semibold" 
                                : "bg-slate-950/40 border-slate-850 hover:bg-slate-950"
                            } ${isDragging ? "opacity-30 border-dashed border-slate-600" : ""} ${
                              isDragOver ? "border-dashed border-brand-gold bg-brand-gold/10 scale-[1.02]" : ""
                            }`}
                            onClick={() => {
                              setSelectedSectionId(sec.id);
                              setSelectedBlockId(null);
                            }}
                          >
                            <div className="flex justify-between items-center">
                              <div className="flex items-center gap-2">
                                <span className="text-[10px] bg-slate-800 font-mono px-2 py-0.5 rounded text-slate-400 uppercase font-black">
                                  {sec.type}
                                </span>
                                <h4 className="text-[11px] font-bold text-white truncate max-w-[130px]">{sec.titleEn}</h4>
                              </div>

                              <div className="flex items-center gap-1 opacity-80 group-hover:opacity-100">
                                <button 
                                  onClick={(e) => { e.stopPropagation(); moveSectionOrder(index, "up"); }}
                                  disabled={index === 0}
                                  className="p-1 hover:text-brand-gold text-slate-400 disabled:opacity-30 disabled:hover:text-slate-400"
                                >
                                  <ArrowUp size={11} />
                                </button>
                                <button 
                                  onClick={(e) => { e.stopPropagation(); moveSectionOrder(index, "down"); }}
                                  disabled={index === selectedPage.sections.length - 1}
                                  className="p-1 hover:text-brand-gold text-slate-400 disabled:opacity-30 disabled:hover:text-slate-400"
                                >
                                  <ArrowDown size={11} />
                                </button>
                                <button 
                                  onClick={(e) => { e.stopPropagation(); duplicateVisualSection(sec); }}
                                  className="p-1 hover:text-brand-gold text-slate-400"
                                  title="Duplicate Section copy"
                                >
                                  <Copy size={11} />
                                </button>
                                <button 
                                  onClick={(e) => { e.stopPropagation(); deleteVisualSection(sec.id); }}
                                  className="p-1 hover:text-red-400 text-slate-400 animate-pulse text-xs font-bold"
                                  title="Delete visual segment"
                                >
                                  <Trash size={11} />
                                </button>
                              </div>
                            </div>

                            {/* Section's internal block tags directory lookup */}
                            <div className="mt-2 flex flex-wrap gap-1 border-t border-slate-850/30 pt-1.5">
                              {sec.blocks.map(b => (
                                <span 
                                  key={b.id}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setSelectedSectionId(sec.id);
                                    setSelectedBlockId(b.id);
                                  }}
                                  className={`text-[9px] font-bold uppercase px-1.5 py-0.5 rounded cursor-pointer transition ${
                                    selectedBlockId === b.id 
                                      ? "bg-brand-gold text-brand-blue" 
                                      : "bg-slate-900 hover:bg-slate-800 text-slate-300"
                                  }`}
                                >
                                  Block: {b.type}
                                </span>
                              ))}
                              
                              <button 
                                onClick={(e) => { e.stopPropagation(); addBlockToSection(sec.id, "text"); }}
                                className="text-[9px] bg-brand-gold/10 text-brand-gold hover:bg-brand-gold/30 px-1.5 py-0.5 rounded font-black uppercase flex items-center gap-0.5"
                              >
                                <Plus size={9} /> Block
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {/* Section insertion list drawer */}
                    <div className="border-t border-slate-800 pt-3 flex flex-col gap-1.5 block text-left">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-450 block">Insert Layout Section</span>
                      <div className="grid grid-cols-3 gap-1.5 text-[9px]">
                        {(["hero", "about", "services", "pricing", "faq", "timeline", "cta"] as const).map(secType => (
                          <button
                            key={secType}
                            onClick={() => addVisualSection(secType)}
                            className="bg-slate-900 border border-slate-800 p-1.5 rounded hover:border-brand-gold text-slate-300 capitalize text-center"
                          >
                            + {secType}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Interactive Undo/Redo & Manual Publish logs footer */}
                  <div className="border-t border-slate-800 pt-3 mt-auto block text-left">
                    <div className="flex gap-2 justify-between">
                      <div className="flex gap-2">
                        <button 
                          onClick={handleUndo}
                          disabled={undoStack.length === 0}
                          className="bg-slate-950 p-2.5 rounded border border-slate-800 text-slate-300 hover:text-brand-gold disabled:opacity-30 disabled:hover:text-slate-300"
                        >
                          Undo
                        </button>
                        <button 
                          onClick={handleRedo}
                          disabled={redoStack.length === 0}
                          className="bg-slate-950 p-2.5 rounded border border-slate-800 text-slate-300 hover:text-brand-gold disabled:opacity-30 disabled:hover:text-slate-300"
                        >
                          Redo
                        </button>
                      </div>

                      <button
                        id="vcs-trigger-commit-btn"
                        onClick={triggerCommitDialog}
                        className="flex-1 bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold uppercase tracking-widest text-[11px] rounded flex items-center justify-center gap-1.5 focus:outline-none"
                      >
                        <History size={13} />
                        <span>Commit Version</span>
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Middle preview: Visual Frame Device Mock */}
            <div className="flex-1 bg-slate-950 flex flex-col relative overflow-y-auto">
              
              {/* Top Enterprise Gating Stepper */}
              {selectedPage && (
                <div className="p-4 bg-slate-900 border-b border-slate-850">
                  <CmsSignoffAndWorkflow
                    selectedPage={selectedPage}
                    activeRole={activeRole}
                    onUpdateStatus={(newStatus) => {
                      recordHistory(pages);
                      const updated = { ...selectedPage, status: newStatus };
                      setSelectedPage(updated);
                      setPages(prev => prev.map(p => p.id === selectedPage.id ? updated : p));
                    }}
                    onLogActivity={(action, itemTitle, status) => {
                      logCMSActivity(action, itemTitle);
                    }}
                  />
                </div>
              )}
              
              {/* Responsive Toggles bar */}
              <div className="bg-slate-900 px-6 py-2.5 border-b border-slate-850 flex justify-between items-center">
                <div className="flex gap-1 bg-slate-950 border border-slate-800 p-0.5 rounded">
                  {(["desktop", "tablet", "mobile"] as const).map(mode => (
                    <button
                      key={mode}
                      onClick={() => setViewMode(mode)}
                      className={`p-1.5 rounded text-xs transition ${
                        viewMode === mode 
                          ? "bg-brand-gold text-brand-blue" 
                          : "text-slate-400 hover:text-slate-200"
                      }`}
                    >
                      {mode === "desktop" && <Laptop size={14} />}
                      {mode === "tablet" && <Tablet size={14} />}
                      {mode === "mobile" && <Smartphone size={14} />}
                    </button>
                  ))}
                </div>

                <div className="text-[10px] text-slate-400 flex items-center gap-1.5">
                  <span className="font-mono bg-slate-950 px-2 py-0.5 rounded text-slate-400">
                    {viewMode === "desktop" ? "100% Canvas (1200px)" : viewMode === "tablet" ? "IPAD PORTRAIT (768px)" : "IPHONE 15 PRO (412px)"}
                  </span>
                </div>

                {/* Multilingual live target editor switcher */}
                <div className="flex gap-1 bg-slate-950 border border-slate-800 p-0.5 rounded text-[10px]">
                  <button
                    onClick={() => setActiveLangTab("en")}
                    className={`px-2 py-1 rounded font-bold uppercase tracking-widest ${
                      activeLangTab === "en" 
                        ? "bg-brand-blue text-brand-gold border border-brand-gold/20" 
                        : "text-slate-400 hover:text-slate-200"
                    }`}
                  >
                    English Translation
                  </button>
                  <button
                    onClick={() => setActiveLangTab("ar")}
                    className={`px-2 py-1 rounded font-bold uppercase tracking-widest ${
                      activeLangTab === "ar" 
                        ? "bg-brand-blue text-brand-gold border border-brand-gold/20" 
                        : "text-slate-400 hover:text-slate-200"
                    }`}
                  >
                    العربية (RTL)
                  </button>
                </div>
              </div>

              {/* CONTENT STAGING SYSTEM WORKSPACE CONTROL BAR */}
              <div className="bg-slate-900 border-b border-slate-850 px-6 py-3 flex flex-col md:flex-row justify-between items-center gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1.5">
                    <span className="relative flex h-2.5 w-2.5">
                      <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${selectedPage && pageHasStagedChanges(selectedPage) ? "bg-amber-400" : "bg-emerald-400"}`}></span>
                      <span className={`relative inline-flex rounded-full h-2.5 w-2.5 ${selectedPage && pageHasStagedChanges(selectedPage) ? "bg-amber-500" : "bg-emerald-500"}`}></span>
                    </span>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
                      Workspace Status:
                    </span>
                  </div>
                  <div>
                    {selectedPage && pageHasStagedChanges(selectedPage) ? (
                      <span className="text-[10px] font-bold text-amber-400 bg-amber-500/10 border border-amber-400/25 px-2 py-0.5 rounded uppercase tracking-wider">
                        ⚠️ Pending Publish (Staged Workspace is different from Live)
                      </span>
                    ) : (
                      <span className="text-[10px] font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/25 px-2 py-0.5 rounded uppercase tracking-wider">
                        ✓ Live Production In Sync (No Staged changes)
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <div className="flex bg-slate-950 border border-slate-800 p-0.5 rounded text-[10px]">
                    <button
                      onClick={() => setPreviewEnv("staging")}
                      className={`px-2.5 py-1 rounded font-bold uppercase tracking-wider flex items-center gap-1.5 transition ${
                        previewEnv === "staging"
                          ? "bg-amber-400 text-slate-950 shadow-md font-extrabold"
                          : "text-slate-400 hover:text-slate-200"
                      }`}
                    >
                      <Layers size={11} />
                      <span>🧪 Staged Sandbox</span>
                    </button>
                    <button
                      onClick={() => setPreviewEnv("live")}
                      className={`px-2.5 py-1 rounded font-bold uppercase tracking-wider flex items-center gap-1.5 transition ${
                        previewEnv === "live"
                          ? "bg-emerald-500 text-slate-950 shadow-md font-extrabold"
                          : "text-slate-400 hover:text-slate-200"
                      }`}
                    >
                      <Globe size={11} />
                      <span>🌐 Live Public</span>
                    </button>
                  </div>

                  {selectedPage && (
                    <button
                      onClick={() => setComparePageId(selectedPage.id)}
                      className="px-2.5 py-1.5 bg-slate-950 border border-slate-800 hover:border-slate-700 text-slate-300 text-[10px] font-semibold uppercase tracking-wider rounded flex items-center gap-1.5 transition hover:text-white"
                      title="Inspect difference changes"
                    >
                      <Sliders size={11} className="text-brand-gold" />
                      <span>Compare Diffs</span>
                    </button>
                  )}

                  {selectedPage && (
                    <button
                      onClick={() => {
                        setPublishChangeLog(`Pushed changes for: ${selectedPage.titleEn}`);
                        setShowDeploymentWorkflow(true);
                      }}
                      className="px-3 py-1.5 bg-brand-gold text-brand-blue hover:opacity-90 font-extrabold uppercase tracking-widest text-[10px] rounded shadow-md shadow-brand-gold/10 flex items-center gap-1.5 cursor-pointer"
                    >
                      <Send size={11} />
                      <span>Publish Live</span>
                    </button>
                  )}
                </div>
              </div>

              {/* LIVE PREVIEW CANVAS AREA */}
              <div className="flex-1 overflow-y-auto p-6 md:p-8 flex items-start justify-center max-h-[70vh]">
                <div 
                  className={`bg-slate-900 rounded-xl border-4 border-slate-800/80 shadow-2xl transition-all duration-300 overflow-hidden w-full ${
                    viewMode === "mobile" 
                      ? "max-w-[412px] min-h-[640px]" 
                      : viewMode === "tablet" 
                        ? "max-w-[768px] min-h-[800px]" 
                        : "max-w-full min-h-[90%] "
                  }`}
                  style={{
                    fontFamily: activeLangTab === "ar"
                      ? (arabicFontFamily === "Cairo" ? "Cairo, sans-serif" : arabicFontFamily === "Amiri" ? "Amiri, Georgia, serif" : "Cairo, sans-serif")
                      : "Inter, sans-serif"
                  }}
                  dir={activeLangTab === "ar" ? "rtl" : "ltr"}
                >
                  
                  {/* Visual Header Inside Device */}
                  <div className="bg-brand-blue border-b border-brand-gold/10 px-4 py-3 flex justify-between items-center">
                    <span className="text-xs font-bold text-white tracking-widest uppercase font-display">
                      {activeLangTab === "ar" ? globalData.companyNameAr : globalData.companyNameEn}
                    </span>
                    <span className="text-[10px] text-brand-gold font-mono">{globalData.phone}</span>
                  </div>

                  {/* Render Visual Live Sections dynamically */}
                  <div className="space-y-1">
                    {previewEnv === "live" && (!selectedPage?.liveSections || selectedPage.liveSections.length === 0) ? (
                      <div className="py-24 px-8 text-center text-slate-300 bg-slate-950/80 rounded-xl m-4 border-2 border-dashed border-slate-800/60 flex flex-col items-center justify-center gap-4">
                        <div className="bg-amber-500/10 p-4 rounded-full border border-amber-500/20 text-amber-500">
                          <EyeOff size={40} className="animate-pulse" />
                        </div>
                        <h4 className="text-sm font-bold uppercase tracking-widest text-white">Private Sandbox Draft (Unpublished)</h4>
                        <p className="text-xs text-slate-400 max-w-sm leading-relaxed">
                          This campaign page has never been published live to production. It currently exists exclusively in the private staging testing sandbox.
                        </p>
                        <button
                          onClick={() => {
                            if (!selectedPage) return;
                            setPublishChangeLog(`Initial publish deployment of ${selectedPage.titleEn}`);
                            setShowDeploymentWorkflow(true);
                          }}
                          className="px-4 py-2 bg-brand-gold text-brand-blue font-extrabold text-xs uppercase tracking-widest rounded shadow hover:opacity-90 transition cursor-pointer"
                        >
                          🚀 One-click Publish Live
                        </button>
                      </div>
                    ) : (
                      ((previewEnv === "live" ? selectedPage?.liveSections : selectedPage?.sections) || []).map((sec, secIdx) => {
                      const isSelected = selectedSectionId === sec.id;
                      const isCanvasDragging = draggedIndex === secIdx;
                      const isCanvasDragOver = dragOverIndex === secIdx;
                      return (
                        <div
                          key={sec.id}
                          draggable
                          onDragStart={(e) => {
                            setDraggedIndex(secIdx);
                            e.dataTransfer.effectAllowed = "move";
                          }}
                          onDragOver={(e) => {
                            e.preventDefault();
                            if (dragOverIndex !== secIdx) {
                              setDragOverIndex(secIdx);
                            }
                          }}
                          onDragLeave={() => {
                            if (dragOverIndex === secIdx) {
                              setDragOverIndex(null);
                            }
                          }}
                          onDrop={() => {
                            handleDrop(secIdx);
                          }}
                          onDragEnd={() => {
                            setDraggedIndex(null);
                            setDragOverIndex(null);
                          }}
                          className={`relative group transition-all cursor-grab active:cursor-grabbing ${
                            isSelected 
                              ? "outline-dashed outline-2 outline-brand-gold bg-brand-blue/10" 
                              : "hover:outline hover:outline-1 hover:outline-brand-gold/20"
                          } ${isCanvasDragging ? "opacity-35 bg-slate-950 border border-dashed border-slate-750" : ""} ${
                            isCanvasDragOver ? "outline-dashed outline-2 outline-amber-500 bg-amber-500/15 scale-[0.99] z-10" : ""
                          }`}
                          onClick={() => {
                            setSelectedSectionId(sec.id);
                            setSelectedBlockId(null);
                          }}
                        >
                          {/* Inside section rendering modules based on type */}
                          <div className="p-8 text-left space-y-4">
                            
                            {/* Visual Title / Interactive label trigger */}
                            <div className="flex justify-between items-start border-b border-slate-800/60 pb-2">
                              {/* Editable Section Title directly inside live preview */}
                              <input
                                type="text"
                                value={activeLangTab === "ar" ? sec.titleAr : sec.titleEn}
                                onChange={(e) => {
                                  recordHistory(pages);
                                  const updatedSections = [...selectedPage.sections];
                                  if (activeLangTab === "ar") {
                                    updatedSections[secIdx].titleAr = e.target.value;
                                  } else {
                                    updatedSections[secIdx].titleEn = e.target.value;
                                  }
                                  updateSelectedPageSections(updatedSections);
                                }}
                                className="bg-transparent text-sm font-bold text-brand-gold font-display focus:underline focus:outline-none w-2/3"
                              />
                              <span className="text-[8px] uppercase bg-slate-950 px-2 py-0.5 rounded text-slate-500 font-mono">
                                Type: {sec.type}
                              </span>
                            </div>

                            {/* Render Section Blocks */}
                            {sec.blocks.map((block) => {
                              const isBlockSelected = selectedBlockId === block.id;
                              return (
                                <div 
                                  key={block.id} 
                                  className={`p-3 rounded transition-all ${
                                    isBlockSelected 
                                      ? "bg-slate-950 border border-brand-gold" 
                                      : "hover:bg-slate-950/60"
                                  }`}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setSelectedSectionId(sec.id);
                                    setSelectedBlockId(block.id);
                                  }}
                                >
                                  {/* Render HTML elements based on block category */}
                                  {block.type === "heading" && (
                                    <div className="space-y-1 block">
                                      <textarea
                                        value={activeLangTab === "ar" ? block.contentAr : block.contentEn}
                                        onChange={(e) => {
                                          recordHistory(pages);
                                          const updatedSections = selectedPage.sections.map(s => {
                                            if (s.id === sec.id) {
                                              return {
                                                ...s,
                                                blocks: s.blocks.map(b => b.id === block.id ? (activeLangTab === "ar" ? { ...b, contentAr: e.target.value } : { ...b, contentEn: e.target.value }) : b)
                                              };
                                            }
                                            return s;
                                          });
                                          updateSelectedPageSections(updatedSections);
                                        }}
                                        className="text-stone-100 font-extrabold tracking-tight text-xl md:text-2xl font-display bg-transparent focus:outline-none focus:bg-slate-950 p-1 rounded resize-none w-full border-none"
                                        rows={2}
                                      />
                                      {((activeLangTab === "ar" ? block.contentAr : block.contentEn) || "").includes("{{") && (
                                        <div className="mt-1 flex flex-wrap gap-1 items-center text-[9px] font-mono text-brand-gold bg-brand-gold/10 border border-brand-gold/25 p-1 rounded">
                                          <Globe size={10} className="animate-spin text-brand-gold shrink-0" />
                                          <span>Variable Bound: "{((activeLangTab === "ar" ? block.contentAr : block.contentEn) || "")
                                            .replace(/\{\{Phone\}\}/g, globalData.phone)
                                            .replace(/\{\{Email\}\}/g, globalData.email)
                                            .replace(/\{\{CompanyName\}\}/g, activeLangTab === "ar" ? globalData.companyNameAr : globalData.companyNameEn)
                                            .replace(/\{\{Address\}\}/g, activeLangTab === "ar" ? globalData.officeAddressAr : globalData.officeAddressEn)
                                          }"</span>
                                        </div>
                                      )}
                                    </div>
                                  )}

                                  {block.type === "text" && (
                                    <div className="space-y-1 block">
                                      <textarea
                                        value={activeLangTab === "ar" ? block.contentAr : block.contentEn}
                                        onChange={(e) => {
                                          recordHistory(pages);
                                          const updatedSections = selectedPage.sections.map(s => {
                                            if (s.id === sec.id) {
                                              return {
                                                ...s,
                                                blocks: s.blocks.map(b => b.id === block.id ? (activeLangTab === "ar" ? { ...b, contentAr: e.target.value } : { ...b, contentEn: e.target.value }) : b)
                                              };
                                            }
                                            return s;
                                          });
                                          updateSelectedPageSections(updatedSections);
                                        }}
                                        className="text-slate-300 leading-relaxed text-xs bg-transparent focus:outline-none focus:bg-slate-950 p-1 rounded resize-none w-full border-none"
                                        rows={3}
                                      />
                                      {((activeLangTab === "ar" ? block.contentAr : block.contentEn) || "").includes("{{") && (
                                        <div className="mt-1 flex flex-wrap gap-1 items-center text-[9px] font-mono text-brand-gold bg-brand-gold/10 border border-brand-gold/25 p-1 rounded">
                                          <Globe size={10} className="animate-spin text-brand-gold shrink-0" />
                                          <span>Variable Bound: "{((activeLangTab === "ar" ? block.contentAr : block.contentEn) || "")
                                            .replace(/\{\{Phone\}\}/g, globalData.phone)
                                            .replace(/\{\{Email\}\}/g, globalData.email)
                                            .replace(/\{\{CompanyName\}\}/g, activeLangTab === "ar" ? globalData.companyNameAr : globalData.companyNameEn)
                                            .replace(/\{\{Address\}\}/g, activeLangTab === "ar" ? globalData.officeAddressAr : globalData.officeAddressEn)
                                          }"</span>
                                        </div>
                                      )}
                                    </div>
                                  )}

                                  {block.type === "pricing" && (
                                    <div className="bg-slate-950/80 p-4 rounded-lg border border-slate-800 text-left">
                                      <h5 className="font-bold text-white text-xs">{activeLangTab === "ar" ? block.contentAr : block.contentEn}</h5>
                                      <div className="mt-2 space-y-1">
                                        <div className="text-[10px] text-brand-gold flex items-center gap-1.5">
                                          <Check size={12} />
                                          <span>Complete regulatory compliance guarantee</span>
                                        </div>
                                      </div>
                                    </div>
                                  )}

                                  {block.type === "cta" && (
                                    <div className="flex flex-col gap-2 mt-2">
                                      <button className="bg-brand-gold hover:bg-brand-amber text-brand-blue py-2 px-6 rounded font-extrabold text-xs uppercase tracking-widest text-center transition duration-200 shadow-md">
                                        {activePersonalizedCta
                                          ? (activeLangTab === "ar" ? activePersonalizedCta.appliedCtaAr : activePersonalizedCta.appliedCtaEn)
                                          : (activeLangTab === "ar" ? block.contentAr : block.contentEn)}
                                      </button>
                                      {activePersonalizedCta && (
                                        <span className="text-[8px] uppercase bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 px-1.5 py-0.5 rounded text-center block font-mono font-bold animate-pulse">
                                          ⚡ Intelligent Segment Active: {activePersonalizedCta.name}
                                        </span>
                                      )}
                                      <span className="text-[10px] text-center text-slate-400 block font-mono">
                                        Support Hotline: {globalData.phone}
                                      </span>
                                    </div>
                                  )}

                                  {block.type === "faq" && (
                                    <div className="bg-slate-950 p-4 rounded border-l-2 border-brand-gold">
                                      <strong className="text-white text-xs font-display block">Q: {activeLangTab === "ar" ? block.contentAr : block.contentEn}</strong>
                                      <p className="text-[11px] text-slate-300 mt-1 italic">
                                        {activeLangTab === "ar" ? "ج: رد متكامل مخصص لحماية تطلعات المستثمرين ببر دبي." : "A: Standard professional corporate response structured on UAE cabinet directives."}
                                      </p>
                                    </div>
                                  )}

                                  {/* Editable focus keywords indicators */}
                                  <div className="flex justify-end gap-1 mt-1.5">
                                    <button
                                      onClick={(e) => { e.stopPropagation(); deleteBlockFromSection(sec.id, block.id); }}
                                      className="text-[9px] text-slate-500 hover:text-red-400 uppercase font-mono"
                                    >
                                      Remove block
                                    </button>
                                  </div>
                                </div>
                              );
                            })}
                          </div>

                        </div>
                      );
                    }) ) }

                    {((previewEnv === "live" ? selectedPage?.liveSections : selectedPage?.sections) || []).length === 0 && previewEnv !== "live" && (
                      <div className="py-12 text-center text-slate-500">This container is empty. Drag a layout block above to build.</div>
                    )}
                  </div>

                  {/* Device Footer */}
                  <div className="bg-brand-blue p-6 border-t border-brand-gold/10 text-center text-slate-400 text-[10px] space-y-2">
                    <p className="font-mono">Office Suite Address: {activeLangTab === "ar" ? globalData.officeAddressAr : globalData.officeAddressEn}</p>
                    <p>© 2026 Elite Core Advisory LLC. Registered under Department of Economy and Tourism, Dubai, United Arab Emirates.</p>
                  </div>
                </div>
              </div>

              {/* Bottom Side-by-Side Translation Studio */}
              {selectedPage && (
                <div className="p-4 bg-slate-900 border-t border-slate-850">
                  <CmsTranslationStudio
                    contentEn={(() => {
                      if (selectedBlockId) {
                        for (const sec of selectedPage.sections) {
                          const blk = sec.blocks.find(b => b.id === selectedBlockId);
                          if (blk) return blk.contentEn;
                        }
                      }
                      return selectedPage.titleEn;
                    })()}
                    contentAr={(() => {
                      if (selectedBlockId) {
                        for (const sec of selectedPage.sections) {
                          const blk = sec.blocks.find(b => b.id === selectedBlockId);
                          if (blk) return blk.contentAr;
                        }
                      }
                      return selectedPage.titleAr;
                    })()}
                    langMode={selectedPage.language}
                    onSetArabicFont={(font) => {
                      setArabicFontFamily(font);
                    }}
                    onUpdateBilingualContent={(en, ar) => {
                      recordHistory(pages);
                      let updatedSections = [...selectedPage.sections];
                      let titleUpdated = false;

                      if (selectedBlockId) {
                        updatedSections = selectedPage.sections.map(sec => ({
                          ...sec,
                          blocks: sec.blocks.map(blk => {
                            if (blk.id === selectedBlockId) {
                              return { ...blk, contentEn: en, contentAr: ar };
                            }
                            return blk;
                          })
                        }));
                      } else {
                        titleUpdated = true;
                      }

                      const updatedPage = titleUpdated
                        ? { ...selectedPage, titleEn: en, titleAr: ar }
                        : { ...selectedPage, sections: updatedSections };

                      setSelectedPage(updatedPage);
                      setPages(prev => prev.map(p => p.id === selectedPage.id ? updatedPage : p));
                    }}
                  />
                </div>
              )}
            </div>

            {/* Right sidebar: Interactive SEO, AI Copilot Content generator & Schemas */}
            <div className="w-full lg:w-80 bg-slate-900/60 p-5 space-y-6 flex flex-col min-h-[75vh]">
              
              {/* Target Focus keywords panel */}
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-850 text-left space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-display font-bold uppercase text-white tracking-widest flex items-center gap-1.5">
                    <Shield size={14} className="text-brand-gold" />
                    <span>Real-time SEO Audit</span>
                  </span>
                  <span className={`text-xs font-bold font-mono px-2 py-0.5 rounded ${calculateDynamicSeoScore() >= 80 ? "text-emerald-400" : "text-amber-400"}`}>
                    {calculateDynamicSeoScore()}/100
                  </span>
                </div>

                <div className="space-y-1 text-xs">
                  <label className="text-[10px] text-slate-400 font-bold uppercase">Focus Target Keyword</label>
                  <input
                    type="text"
                    value={selectedPage?.seo.focusKeyword}
                    onChange={(e) => {
                      if (!selectedPage) return;
                      const updated = {
                        ...selectedPage,
                        seo: { ...selectedPage.seo, focusKeyword: e.target.value }
                      };
                      setSelectedPage(updated);
                      setPages(prev => prev.map(p => p.id === selectedPage.id ? updated : p));
                    }}
                    className="w-full bg-slate-900 border border-slate-800 p-2 rounded text-white font-mono"
                    placeholder="e.g. dubai mainland"
                  />
                </div>

                <div className="space-y-1 text-xs">
                  <label className="text-[10px] text-slate-400 font-bold">Meta Title Tag (Length hint: 50-60 chars)</label>
                  <input
                    type="text"
                    value={selectedPage?.seo.metaTitle}
                    onChange={(e) => {
                      if (!selectedPage) return;
                      const updated = {
                        ...selectedPage,
                        seo: { ...selectedPage.seo, metaTitle: e.target.value }
                      };
                      setSelectedPage(updated);
                      setPages(prev => prev.map(p => p.id === selectedPage.id ? updated : p));
                    }}
                    className="w-full bg-slate-900 border border-slate-800 p-2 rounded text-white"
                  />
                  <div className="flex justify-between font-mono text-[9px] text-slate-500">
                    <span>Length: {selectedPage?.seo.metaTitle.length || 0} characters</span>
                    <span>Status: {selectedPage?.seo.metaTitle && selectedPage?.seo.metaTitle.length < 60 ? "Good" : "Over-limit"}</span>
                  </div>
                </div>

                <div className="space-y-1 text-xs">
                  <label className="text-[10px] text-slate-400 font-bold">Meta Description</label>
                  <textarea
                    rows={2}
                    value={selectedPage?.seo.metaDescription}
                    onChange={(e) => {
                      if (!selectedPage) return;
                      const updated = {
                        ...selectedPage,
                        seo: { ...selectedPage.seo, metaDescription: e.target.value }
                      };
                      setSelectedPage(updated);
                      setPages(prev => prev.map(p => p.id === selectedPage.id ? updated : p));
                    }}
                    className="w-full bg-slate-900 border border-slate-800 p-2 rounded text-white text-xs"
                  />
                  <span className="text-[9px] text-slate-500 font-mono block">Length: {selectedPage?.seo.metaDescription.length || 0} (limit 155)</span>
                </div>

                {/* Micro checklist based on calculation */}
                <div className="text-[10px] space-y-1 border-t border-slate-850 pt-2 text-slate-300">
                  <div className="flex items-center gap-1.5">
                    <CheckCircle size={12} className={selectedPage?.seo.metaTitle.toLowerCase().includes(selectedPage?.seo.focusKeyword?.toLowerCase() || "") ? "text-emerald-400" : "text-slate-600"} />
                    <span>Keyword in Meta Title tag</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <CheckCircle size={12} className={selectedPage?.seo.metaDescription.toLowerCase().includes(selectedPage?.seo.focusKeyword?.toLowerCase() || "") ? "text-emerald-400" : "text-slate-600"} />
                    <span>Keyword in Search description snippet</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <CheckCircle size={12} className={selectedPage?.seo.canonicalUrl ? "text-emerald-400" : "text-slate-600"} />
                    <span>Canonical URL reference absolute</span>
                  </div>
                </div>
              </div>

              {/* AI Content Assistant Widgets Block */}
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-850 text-left space-y-3 flex-1 flex flex-col justify-start">
                <span className="text-xs font-display font-bold uppercase text-white tracking-widest flex items-center gap-1.5">
                  <Sparkles size={14} className="text-brand-gold animate-bounce" />
                  <span>AI Copywriter Copilot</span>
                </span>

                <div className="grid grid-cols-3 gap-1 bg-slate-900 p-0.5 rounded text-[9px] text-center font-bold">
                  {(["rewrite", "expand", "faqs"] as const).map(act => (
                    <button
                      key={act}
                      onClick={() => setAiAction(act)}
                      className={`py-1 rounded uppercase tracking-wider ${aiAction === act ? "bg-brand-gold text-brand-blue" : "text-slate-400 hover:text-slate-200"}`}
                    >
                      {act}
                    </button>
                  ))}
                </div>

                <div className="space-y-1 text-xs">
                  <label className="text-[9px] text-slate-400 font-bold uppercase block">Topic / Segment prompt input</label>
                  <textarea
                    rows={2}
                    placeholder="e.g. Dubai trade agency licenses"
                    value={aiPromptInput}
                    onChange={(e) => setAiPromptInput(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 p-2 rounded text-white text-xs focus:ring-1 focus:ring-brand-gold"
                  />
                </div>

                <button
                  onClick={triggerAiAssistant}
                  disabled={aiGenerating || !aiPromptInput.trim()}
                  className="w-full py-2 bg-brand-blue border border-brand-gold/30 hover:bg-slate-900 text-brand-gold font-bold uppercase tracking-widest text-[9px] rounded flex items-center justify-center gap-1.5 transition disabled:opacity-40"
                >
                  <Sparkles size={11} />
                  <span>{aiGenerating ? "Generating copy..." : "Trigger AI Copilot generation"}</span>
                </button>

                {/* Render Result segment with simple copy-to-editor action */}
                {aiResultText && (
                  <div className="bg-slate-900/60 p-3 rounded border border-slate-800 relative mt-2 text-slate-300 text-[11px] leading-relaxed select-all">
                    <p className="whitespace-pre-wrap">{aiResultText}</p>
                    <button
                      onClick={() => {
                        // Quick append or clipboard write
                        navigator.clipboard.writeText(aiResultText);
                        setAutoSaveStatus("Copied to clipboard!");
                        const t = setTimeout(() => setAutoSaveStatus("Database Synced"), 2000);
                        return () => clearTimeout(t);
                      }}
                      className="absolute right-2 bottom-1.5 text-[8px] bg-slate-950 px-2 py-0.5 rounded text-brand-gold hover:underline font-mono"
                    >
                      Copy Clip
                    </button>
                  </div>
                )}
              </div>

              {/* Smart Content Personalization Automation */}
              <CmsAutomationEngine
                activeLanguage={activeLangTab}
                onApplyPersonalizedCta={(rule) => {
                  setActivePersonalizedCta(rule);
                  if (rule) {
                    setAutoSaveStatus(`Persona: ${rule.name} applied`);
                  } else {
                    setAutoSaveStatus("Persona reset (Default CTA state)");
                  }
                  const t = setTimeout(() => setAutoSaveStatus("Database Synced"), 2000);
                }}
              />

              {/* Dynamic Content Integrity Auditor & Outdated Date Fixer */}
              {selectedPage && (
                <CmsIntelligenceAndAudit
                  selectedPage={selectedPage}
                  onAutoFixCompleted={(updatedSections, updatedSeoScore) => {
                    recordHistory(pages);
                    const updated = {
                      ...selectedPage,
                      sections: updatedSections,
                      seo: { ...selectedPage.seo, seoScore: updatedSeoScore }
                    };
                    setSelectedPage(updated);
                    setPages(prev => prev.map(p => p.id === selectedPage.id ? updated : p));
                    setAutoSaveStatus("Audit issue auto-healed!");
                    const t = setTimeout(() => setAutoSaveStatus("Database Synced"), 2000);
                  }}
                />
              )}
            </div>
          </>
        )}

        {cmsTab === "translation" && (
          <div className="flex-1 bg-slate-900/40 p-6 md:p-8 text-left space-y-6 animate-fade-in flex flex-col min-h-[75vh]">
            {/* Header section with Premium design */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-800 pb-4">
              <div>
                <h3 className="text-lg font-bold text-white uppercase tracking-wider font-display flex items-center gap-2">
                  <Languages className="text-brand-gold animate-pulse" size={20} />
                  <span>Elite AI Translation Studio</span>
                  <span className="text-[9px] bg-brand-gold/10 text-brand-gold border border-brand-gold/25 px-2 py-0.5 rounded uppercase font-mono font-bold">
                    English & Arabic Symmetry
                  </span>
                </h3>
                <p className="text-xs text-slate-400 mt-1">
                  Ensure absolute UI/UX consistency, font matching, and layout symmetry across English and Arabic viewports.
                </p>
              </div>

              {/* Bulk operations bar */}
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[10px] text-slate-500 uppercase font-mono font-bold mr-2">Target Page:</span>
                <select
                  value={selectedPage?.id || ""}
                  onChange={(e) => {
                    const page = pages.find(p => p.id === e.target.value);
                    if (page) setSelectedPage(page);
                  }}
                  className="bg-slate-950 border border-slate-850 px-3 py-1.5 rounded text-xs text-brand-gold font-bold focus:outline-none"
                >
                  {pages.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.titleEn} ({p.slug})
                    </option>
                  ))}
                </select>

                <button
                  onClick={() => runBulkTranslate("en-to-ar")}
                  disabled={bulkTranslating || !selectedPage}
                  className="px-3 py-1.5 bg-brand-gold hover:bg-brand-amber font-black text-brand-blue uppercase rounded text-[10px] flex items-center gap-1 transition-all shadow-md disabled:opacity-50"
                  title="Uses server-side Gemini AI to translate all English copy on the page to Arabic"
                >
                  <Sparkles size={11} className={bulkTranslating ? "animate-spin" : ""} />
                  <span>Translate Whole Page (EN ➔ AR)</span>
                </button>

                <button
                  onClick={() => runBulkTranslate("ar-to-en")}
                  disabled={bulkTranslating || !selectedPage}
                  className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 font-bold text-slate-300 border border-slate-700 uppercase rounded text-[10px] flex items-center gap-1 transition-all disabled:opacity-50"
                  title="Translate any existing Arabic copy to English"
                >
                  <RefreshCw size={11} className={bulkTranslating ? "animate-spin" : ""} />
                  <span>Translate (AR ➔ EN)</span>
                </button>
              </div>
            </div>

            {/* Bulk Loading progress bar HUD */}
            {bulkTranslating && (
              <div className="bg-slate-950 p-4 rounded-xl border border-brand-gold/30 space-y-2 animate-pulse">
                <div className="flex justify-between items-center text-[10px]">
                  <span className="text-brand-gold font-bold font-mono uppercase flex items-center gap-1.5">
                    <RefreshCw size={12} className="animate-spin text-brand-gold" />
                    <span>Gemini AI Engine Translating Content Spectrum...</span>
                  </span>
                  <span className="text-white font-mono font-black">{bulkProgress}% COMPLETE</span>
                </div>
                <div className="w-full bg-slate-900 h-2 rounded-full overflow-hidden border border-slate-800">
                  <div 
                    className="bg-gradient-to-r from-brand-gold to-brand-amber h-full transition-all duration-300"
                    style={{ width: `${bulkProgress}%` }}
                  />
                </div>
                <p className="text-[9px] text-slate-400 italic">
                  Aligning corporate terminologies with Dubai Chambers structural copy guidelines. Please leave this tab open.
                </p>
              </div>
            )}

            {!selectedPage ? (
              <div className="py-24 text-center bg-slate-950/40 rounded-xl border border-slate-850 flex flex-col items-center justify-center gap-3">
                <Languages size={40} className="text-slate-600 animate-bounce" />
                <h4 className="text-white font-black text-sm uppercase tracking-widest">No target document curated</h4>
                <p className="text-xs text-slate-500 max-w-xs leading-relaxed">
                  Select or configure a staged campaign page in the corporate controller to start bilingual styling.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
                
                {/* LEFT COLUMN: Deep Side-by-Side Content Matrix */}
                <div className="xl:col-span-7 space-y-4 max-h-[75vh] overflow-y-auto pr-2">
                  <div className="flex justify-between items-center bg-slate-900/60 p-3 rounded-lg border border-slate-850 text-xs">
                    <span className="font-bold text-slate-300 font-mono uppercase">Source English Matrix</span>
                    <span className="text-[10px] text-brand-gold font-bold">💡 Click Sparkles to AI-Translate individual blocks</span>
                    <span className="font-bold text-slate-300 font-mono uppercase">Target Arabic Matrix</span>
                  </div>

                  {/* 1. Page Meta Details Area */}
                  <div className="bg-slate-950 p-4 rounded-xl border border-slate-850 hover:border-brand-gold/20 transition space-y-3">
                    <div className="flex justify-between items-center border-b border-slate-900 pb-2">
                      <span className="text-[10px] bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 font-mono px-2 py-0.5 rounded font-bold uppercase">
                        Page Meta
                      </span>
                      <span className="text-[9px] text-slate-500">Slug ID: {selectedPage.slug}</span>
                    </div>

                    {/* Page Title Row */}
                    <div className="grid grid-cols-2 gap-4 relative">
                      {/* English side */}
                      <div className="space-y-1">
                        <label className="text-[9px] font-bold uppercase font-mono text-slate-400">Campaign Title (EN)</label>
                        <input
                          type="text"
                          value={selectedPage.titleEn}
                          onChange={(e) => {
                            const updated = { ...selectedPage, titleEn: e.target.value };
                            setSelectedPage(updated);
                            setPages(prev => prev.map(p => p.id === selectedPage.id ? updated : p));
                          }}
                          className="w-full bg-slate-900/60 border border-slate-800 hover:border-slate-700 focus:border-brand-gold rounded px-3 py-2 text-xs text-slate-200 focus:outline-none"
                        />
                      </div>

                      {/* AI Translation helper in parent bridge */}
                      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
                        <button
                          onClick={() => {
                            handleSingleFieldTranslate(
                              `page-title-${selectedPage.id}`,
                              selectedPage.titleEn,
                              "en",
                              "ar",
                              (translated) => {
                                const updated = { ...selectedPage, titleAr: translated };
                                setSelectedPage(updated);
                                setPages(prev => prev.map(p => p.id === selectedPage.id ? updated : p));
                              }
                            );
                          }}
                          disabled={loadingFieldId === `page-title-${selectedPage.id}`}
                          className="bg-brand-gold hover:bg-brand-amber text-brand-blue p-1.5 rounded-full shadow-lg hover:scale-110 transition disabled:opacity-50"
                          title="Translate Page Title"
                        >
                          {loadingFieldId === `page-title-${selectedPage.id}` ? (
                            <RefreshCw size={11} className="animate-spin" />
                          ) : (
                            <Sparkles size={11} />
                          )}
                        </button>
                      </div>

                      {/* Arabic side */}
                      <div className="space-y-1 text-right">
                        <label className="text-[9px] font-bold uppercase font-mono text-slate-400">عنوان الحملة (العربية)</label>
                        <input
                          type="text"
                          dir="rtl"
                          value={selectedPage.titleAr}
                          onChange={(e) => {
                            const updated = { ...selectedPage, titleAr: e.target.value };
                            setSelectedPage(updated);
                            setPages(prev => prev.map(p => p.id === selectedPage.id ? updated : p));
                          }}
                          className="w-full bg-slate-900/60 border border-slate-800 hover:border-slate-700 focus:border-brand-gold rounded px-3 py-2 text-xs text-slate-200 text-right focus:outline-none font-sans"
                        />
                      </div>
                    </div>
                  </div>

                  {/* 2. Page Content Sections (Hero, Features, Pricing blocks) */}
                  {selectedPage.sections.map((sec, secIdx) => (
                    <div 
                      key={sec.id} 
                      className="bg-slate-950 p-4 rounded-xl border border-slate-850 hover:border-brand-gold/30 transition space-y-4 text-left"
                    >
                      {/* Section Title Header */}
                      <div className="flex justify-between items-center border-b border-slate-900 pb-2">
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] bg-brand-gold/10 text-brand-gold font-mono px-2 py-0.5 rounded font-black uppercase">
                            Section: {sec.type}
                          </span>
                        </div>
                        <span className="text-[9px] text-slate-500">Order Position: #{secIdx + 1}</span>
                      </div>

                      {/* Editing Section Header Label (EN vs AR Title) */}
                      <div className="grid grid-cols-2 gap-4 relative bg-slate-900/20 p-2.5 rounded border border-slate-900">
                        <div className="space-y-1">
                          <label className="text-[8px] font-mono font-bold text-slate-500 block">Section Label (EN)</label>
                          <input
                            type="text"
                            value={sec.titleEn}
                            onChange={(e) => {
                              const updatedSections = [...selectedPage.sections];
                              updatedSections[secIdx].titleEn = e.target.value;
                              const updated = { ...selectedPage, sections: updatedSections };
                              setSelectedPage(updated);
                              setPages(prev => prev.map(p => p.id === selectedPage.id ? updated : p));
                            }}
                            className="w-full bg-transparent border-b border-slate-800 hover:border-slate-700 focus:border-brand-gold text-xs text-white focus:outline-none py-1 font-bold"
                          />
                        </div>

                        {/* AI translation for section title */}
                        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
                          <button
                            onClick={() => {
                              handleSingleFieldTranslate(
                                `sec-title-${sec.id}`,
                                sec.titleEn,
                                "en",
                                "ar",
                                (translated) => {
                                  const updatedSections = [...selectedPage.sections];
                                  updatedSections[secIdx].titleAr = translated;
                                  const updated = { ...selectedPage, sections: updatedSections };
                                  setSelectedPage(updated);
                                  setPages(prev => prev.map(p => p.id === selectedPage.id ? updated : p));
                                }
                              );
                            }}
                            disabled={loadingFieldId === `sec-title-${sec.id}`}
                            className="bg-brand-gold/80 hover:bg-brand-gold text-brand-blue p-1 rounded-full shadow hover:scale-115 transition disabled:opacity-50"
                            title="Translate Section Label"
                          >
                            {loadingFieldId === `sec-title-${sec.id}` ? (
                              <RefreshCw size={9} className="animate-spin" />
                            ) : (
                              <Sparkles size={9} />
                            )}
                          </button>
                        </div>

                        <div className="space-y-1 text-right">
                          <label className="text-[8px] font-mono font-bold text-slate-500 block">عنوان القسم (العربية)</label>
                          <input
                            type="text"
                            dir="rtl"
                            value={sec.titleAr}
                            onChange={(e) => {
                              const updatedSections = [...selectedPage.sections];
                              updatedSections[secIdx].titleAr = e.target.value;
                              const updated = { ...selectedPage, sections: updatedSections };
                              setSelectedPage(updated);
                              setPages(prev => prev.map(p => p.id === selectedPage.id ? updated : p));
                            }}
                            className="w-full bg-transparent border-b border-slate-800 hover:border-slate-700 focus:border-brand-gold text-xs text-white focus:outline-none text-right py-1 font-sans"
                          />
                        </div>
                      </div>

                      {/* Section's internal Blocks */}
                      <div className="space-y-3.5 pl-2.5 border-l border-brand-gold/10">
                        {sec.blocks.map((block, blIdx) => (
                          <div 
                            key={block.id} 
                            className="grid grid-cols-12 gap-3 bg-slate-900/40 p-3 rounded-lg border border-slate-900 relative group"
                          >
                            {/* Block badge */}
                            <div className="col-span-12 flex justify-between items-center text-[8px] uppercase tracking-wider text-slate-500 font-mono border-b border-slate-950 pb-1">
                              <span>Block #{blIdx + 1} • Type: {block.type}</span>
                            </div>

                            {/* English block content inputs */}
                            <div className="col-span-5 space-y-1 text-left">
                              <span className="text-[7px] text-slate-500 uppercase font-mono">English block content</span>
                              <textarea
                                value={block.contentEn}
                                onChange={(e) => {
                                  const updatedSections = [...selectedPage.sections];
                                  updatedSections[secIdx].blocks[blIdx].contentEn = e.target.value;
                                  const updated = { ...selectedPage, sections: updatedSections };
                                  setSelectedPage(updated);
                                  setPages(prev => prev.map(p => p.id === selectedPage.id ? updated : p));
                                }}
                                className="w-full bg-slate-950/80 border border-slate-900 p-2 text-xs rounded text-slate-200 focus:outline-none focus:border-brand-gold resize-none h-16 leading-relaxed"
                              />
                            </div>

                            {/* AI Translation triggering column */}
                            <div className="col-span-2 flex flex-col items-center justify-center gap-1">
                              <button
                                onClick={() => {
                                  handleSingleFieldTranslate(
                                    `block-${block.id}`,
                                    block.contentEn,
                                    "en",
                                    "ar",
                                    (translated) => {
                                      const updatedSections = [...selectedPage.sections];
                                      updatedSections[secIdx].blocks[blIdx].contentAr = translated;
                                      const updated = { ...selectedPage, sections: updatedSections };
                                      setSelectedPage(updated);
                                      setPages(prev => prev.map(p => p.id === selectedPage.id ? updated : p));
                                    }
                                  );
                                }}
                                disabled={loadingFieldId === `block-${block.id}`}
                                className="w-8 h-8 rounded-full bg-brand-gold hover:bg-brand-amber text-brand-blue flex items-center justify-center shadow hover:scale-110 transition disabled:opacity-50"
                                title="Translate English content to Arabic"
                              >
                                {loadingFieldId === `block-${block.id}` ? (
                                  <RefreshCw size={12} className="animate-spin" />
                                ) : (
                                  <Sparkles size={12} />
                                )}
                              </button>
                            </div>

                            {/* Arabic block content inputs */}
                            <div className="col-span-5 space-y-1 text-right">
                              <span className="text-[7px] text-slate-500 uppercase font-mono">المحتوى العربي</span>
                              <textarea
                                dir="rtl"
                                value={block.contentAr}
                                onChange={(e) => {
                                  const updatedSections = [...selectedPage.sections];
                                  updatedSections[secIdx].blocks[blIdx].contentAr = e.target.value;
                                  const updated = { ...selectedPage, sections: updatedSections };
                                  setSelectedPage(updated);
                                  setPages(prev => prev.map(p => p.id === selectedPage.id ? updated : p));
                                }}
                                className="w-full bg-slate-950/80 border border-slate-900 p-2 text-xs rounded text-slate-200 text-right focus:outline-none focus:border-brand-gold resize-none h-16 leading-relaxed font-sans"
                                style={{ fontFamily: arabicFontFamily === "Cairo" ? "Cairo, sans-serif" : arabicFontFamily === "Amiri" ? "Amiri, serif" : "sans-serif" }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                {/* RIGHT COLUMN: REAL-TIME SYMMETRY PREVIEW CANVAS */}
                <div className="xl:col-span-5 space-y-4 lg:sticky lg:top-4 bg-slate-950/60 p-4 rounded-xl border border-slate-850 hover:border-brand-gold/10 transition">
                  <div className="flex flex-col gap-3">
                    
                    {/* Visual Preview Parameters header */}
                    <div className="flex justify-between items-center border-b border-slate-900 pb-2.5">
                      <div className="flex items-center gap-1.5 text-brand-gold font-bold">
                        <Eye size={14} className="animate-pulse" />
                        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-300">
                          UI/UX Symmetry Inspector
                        </span>
                      </div>
                      <span className="text-[9px] text-slate-500 uppercase font-mono">
                        Real-time rendering validation
                      </span>
                    </div>

                    {/* Preview controls panel */}
                    <div className="bg-slate-900 p-3 rounded-lg border border-slate-850/60 space-y-2.5 text-xs">
                      {/* 1. RTL direction toggle with gorgeous switch styling */}
                      <div className="flex justify-between items-center">
                        <span className="font-bold text-slate-400 font-mono text-[10px] uppercase">RTL Direction preview:</span>
                        <div className="flex items-center gap-2">
                          <span className={`text-[9px] font-bold ${!translateRtl ? "text-brand-gold" : "text-slate-500"}`}>LTR (EN)</span>
                          <button
                            type="button"
                            onClick={() => setTranslateRtl(!translateRtl)}
                            className={`w-9 h-5 rounded-full p-0.5 transition-all outline-none ${
                              translateRtl ? "bg-brand-gold" : "bg-slate-800"
                            }`}
                          >
                            <div
                              className={`bg-slate-950 w-4 h-4 rounded-full transition-all shadow-md transform ${
                                translateRtl ? "translate-x-4" : "translate-x-0"
                              }`}
                            />
                          </button>
                          <span className={`text-[9px] font-bold ${translateRtl ? "text-brand-gold font-black" : "text-slate-500"}`}>RTL (AR)</span>
                        </div>
                      </div>

                      {/* 2. Arabic Premium font style dropdown matcher */}
                      <div className="flex justify-between items-center">
                        <span className="font-bold text-slate-400 font-mono text-[10px] uppercase">Arabic Prem. Font:</span>
                        <select
                          value={arabicFontFamily}
                          onChange={(e) => setArabicFontFamily(e.target.value)}
                          disabled={!translateRtl}
                          className="bg-slate-950 border border-slate-800 text-[10px] py-1 px-2 rounded text-brand-gold font-semibold tracking-wider disabled:opacity-40"
                        >
                          <option value="Cairo">Cairo (Modern Swiss Arabic)</option>
                          <option value="Amiri">Amiri (Traditional Literary)</option>
                          <option value="Cairo Display">Cairo Display (High Impact Bold)</option>
                        </select>
                      </div>

                      {/* 3. Responsive preview viewport dimensions selector */}
                      <div className="flex justify-between items-center pt-1.5 border-t border-slate-850/50">
                        <span className="font-bold text-slate-400 font-mono text-[10px] uppercase">Viewport Scale:</span>
                        <div className="flex bg-slate-950 p-0.5 rounded border border-slate-850/40">
                          {([["desktop", Laptop], ["tablet", Tablet], ["mobile", Smartphone]] as const).map(([mode, Icon]) => (
                            <button
                              key={mode}
                              onClick={() => setTranslationViewMode(mode)}
                              className={`p-1 px-2 rounded text-[9px] font-bold transition flex items-center gap-1 uppercase ${
                                translationViewMode === mode 
                                  ? "bg-brand-gold text-brand-blue" 
                                  : "text-slate-400 hover:text-slate-200"
                              }`}
                            >
                              <Icon size={11} />
                              <span>{mode}</span>
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* RENDERING WINDOW WRAPPED IN DEVICE FRAME */}
                    <div className="flex justify-center items-start pt-2 overflow-hidden bg-slate-950/40 p-2 rounded-xl border border-slate-900">
                      <div
                        className={`bg-slate-900 border-2 border-slate-800 rounded-lg shadow-2xl transition-all duration-300 max-h-[50vh] overflow-y-auto w-full text-left ${
                          translationViewMode === "mobile" 
                            ? "max-w-[280px]" 
                            : translationViewMode === "tablet" 
                              ? "max-w-[420px]" 
                              : "max-w-full"
                        }`}
                        dir={translateRtl ? "rtl" : "ltr"}
                        style={{
                          fontFamily: translateRtl
                            ? (arabicFontFamily === "Cairo" ? "Cairo, sans-serif" : arabicFontFamily === "Amiri" ? "Amiri, Georgia, serif" : "Cairo, sans-serif")
                            : "Inter, sans-serif"
                        }}
                      >
                        {/* Fake browser bar inside device */}
                        <div className="bg-brand-blue border-b border-brand-gold/10 px-3 py-2 flex justify-between items-center text-[9px] tracking-wider uppercase font-bold text-white shrink-0">
                          <span>
                            {translateRtl ? globalData.companyNameAr : globalData.companyNameEn}
                          </span>
                          <span className="text-brand-gold font-mono">{globalData.phone}</span>
                        </div>

                        {/* Visual Web page output container */}
                        <div className="p-4 space-y-4">
                          {/* Render title */}
                          <div className="border-b border-slate-800/80 pb-2 text-center">
                            <h2 className="text-sm font-extrabold text-white">
                              {translateRtl ? selectedPage.titleAr : selectedPage.titleEn}
                            </h2>
                            <p className="text-[7px] text-slate-500 font-mono mt-0.5 uppercase tracking-widest">
                              Path ID: /{selectedPage.slug}
                            </p>
                          </div>

                          {/* Sections inside visual render */}
                          {selectedPage.sections.map((sec) => (
                            <div 
                              key={sec.id} 
                              className="p-3 bg-slate-950/40 rounded border border-slate-800/40 space-y-2.5 transition"
                            >
                              {/* Render Section Label */}
                              <div className="flex justify-between items-center border-b border-slate-900 pb-1">
                                <span className="text-[10px] font-bold text-brand-gold">
                                  {translateRtl ? sec.titleAr : sec.titleEn}
                                </span>
                                <span className="text-[7px] bg-slate-900 px-1 py-0.5 rounded text-slate-600 font-mono uppercase">
                                  {sec.type}
                                </span>
                              </div>

                              {/* Blocks rendering dynamically */}
                              {sec.blocks.map((block) => (
                                <div key={block.id} className="text-xs">
                                  {block.type === "heading" && (
                                    <h4 className="text-slate-100 font-extrabold tracking-tight leading-snug">
                                      {translateRtl ? block.contentAr : block.contentEn}
                                    </h4>
                                  )}

                                  {block.type === "text" && (
                                    <p className="text-[10px] text-slate-400 leading-normal font-sans">
                                      {translateRtl ? block.contentAr : block.contentEn}
                                    </p>
                                  )}

                                  {block.type === "pricing" && (
                                    <div className="bg-slate-900/40 p-2 rounded border border-slate-800">
                                      <h5 className="font-bold text-brand-gold text-[10px]">
                                        {translateRtl ? block.contentAr : block.contentEn}
                                      </h5>
                                      <div className="text-[8px] text-emerald-400 mt-1 flex items-center gap-1">
                                        <Check size={8} />
                                        <span>Corporate setups inclusive</span>
                                      </div>
                                    </div>
                                  )}

                                  {block.type === "cta" && (
                                    <div className="bg-brand-gold hover:bg-brand-amber text-brand-blue font-extrabold uppercase py-1 text-center rounded text-[9px] tracking-wider transition">
                                      {translateRtl ? block.contentAr : block.contentEn}
                                    </div>
                                  )}

                                  {block.type === "faq" && (
                                    <div className="p-2 border-l border-brand-gold bg-slate-900/60 rounded">
                                      <strong className="text-white text-[9px] block">
                                        {translateRtl ? `س: ${block.contentAr}` : `Q: ${block.contentEn}`}
                                      </strong>
                                      <span className="text-[8px] text-slate-400 mt-0.5 block italic leading-snug">
                                        {translateRtl 
                                          ? "ج: رد متكامل مخصص لحماية تطلعات المستثمرين ببر دبي." 
                                          : "A: Corporate compliance response matching federal decree-laws."}
                                      </span>
                                    </div>
                                  )}
                                </div>
                              ))}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* UX alignment warning footer label */}
                    <div className="text-[9px] text-slate-500 bg-slate-900/20 p-2 rounded border border-slate-900 leading-normal flex gap-1.5 items-start">
                      <HelpCircle size={10} className="text-brand-gold shrink-0 mt-0.5" />
                      <span>
                        Use this viewport to audit wrapping issues. Highlighted elements show text margins and text-line lengths inside RTL alignment context.
                      </span>
                    </div>

                  </div>
                </div>

              </div>
            )}
          </div>
        )}
        {cmsTab === "collections" && (
          <CmsCollectionsManager />
        )}

        {cmsTab === "staging" && (
          <div className="flex-1 bg-slate-900/40 p-6 md:p-8 text-left space-y-6 animate-fade-in">
            
            {/* Header section */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-800 pb-4">
              <div>
                <h3 className="text-lg font-bold text-white uppercase tracking-wider font-display flex items-center gap-2">
                  <Layers size={20} className="text-amber-400 animate-pulse" />
                  <span>Staging Sandbox & Content Deploy Pipeline</span>
                </h3>
                <p className="text-xs text-slate-400 font-sans">Review, compare, and roll out sandboxed campaign landing pages to production servers using one-click publication.</p>
              </div>
              <div className="bg-slate-950 px-3.5 py-1.5 rounded-lg border border-slate-800 flex items-center gap-2">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                <span className="text-[10px] font-mono text-emerald-400 uppercase tracking-widest font-extrabold pb-0.5">Sandbox Gateway Shield Enabled</span>
              </div>
            </div>

            {/* Bento statistics grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-850 text-left space-y-1">
                <span className="text-[10px] font-mono uppercase text-slate-500 block">Total Sandbox Pages</span>
                <strong className="text-2xl font-sans font-bold text-white block">{pages.length}</strong>
                <span className="text-[10px] text-slate-400 font-mono block">Virtual assets in pipeline</span>
              </div>

              <div className="bg-slate-950 p-4 rounded-xl border border-slate-850 text-left space-y-1">
                <span className="text-[10px] font-mono uppercase text-slate-500 block">Pending Production Release</span>
                <strong className={`text-2xl font-sans font-bold block ${pages.filter(pageHasStagedChanges).length > 0 ? "text-amber-400" : "text-emerald-400"}`}>
                  {pages.filter(pageHasStagedChanges).length}
                </strong>
                <span className="text-[10px] text-slate-400 font-mono block">Modified/draft layouts</span>
              </div>

              <div className="bg-slate-950 p-4 rounded-xl border border-slate-850 text-left space-y-1">
                <span className="text-[10px] font-mono uppercase text-slate-500 block">Deployment Failover Rate</span>
                <strong className="text-2xl font-sans font-bold text-emerald-400 block">0.00%</strong>
                <span className="text-[10px] text-slate-400 font-mono block">Zero-cold-start guarantee</span>
              </div>

              <div className="bg-slate-950 p-4 rounded-xl border border-slate-850 text-left space-y-1">
                <span className="text-[10px] font-mono uppercase text-slate-500 block">Staff Approver Quorums</span>
                <strong className="text-2xl font-sans font-bold text-brand-gold block">{preseededRoles.length}</strong>
                <span className="text-[10px] text-slate-400 font-mono block">Multi-user clearance active</span>
              </div>
            </div>

            {/* Campaign pages in pipeline list */}
            <div className="space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-widest text-slate-400 font-mono text-left">Sandbox Pages Tracking</h4>
              
              <div className="grid grid-cols-1 gap-4">
                {pages.map(page => {
                  const hasStaged = pageHasStagedChanges(page);
                  return (
                    <div key={page.id} className="bg-slate-950 border border-slate-850 rounded-xl p-5 hover:border-slate-800 transition duration-200 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                      
                      <div className="space-y-1.5 text-left flex-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <strong className="text-sm font-bold text-white font-sans">{page.titleEn}</strong>
                          <span className="text-[10px] text-slate-400 font-mono">/{page.slug}</span>
                          
                          {/* Staged alert badge */}
                          {hasStaged ? (
                            <span className="text-[8px] font-bold uppercase tracking-wider bg-amber-400/20 text-amber-300 border border-amber-400/30 px-2 py-0.5 rounded animate-pulse">
                              Staged Edits Pending
                            </span>
                          ) : (
                            <span className="text-[8px] font-bold uppercase tracking-wider bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded">
                              Deployed & Synced
                            </span>
                          )}
                        </div>

                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-slate-400 font-mono">
                          <span>Creator: <span className="text-brand-gold font-medium">{page.author}</span></span>
                          <span>Views: <span className="text-white">{page.pageViews}</span></span>
                          <span>SEO Rating: <span className={`${page.seo.seoScore >= 90 ? "text-emerald-400" : "text-amber-400"}`}>{page.seo.seoScore}/100</span></span>
                          {hasStaged && page.updatedAt && (
                            <span className="text-slate-500">Staged on: {new Date(page.updatedAt).toLocaleDateString()}</span>
                          )}
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 shrink-0">
                        {/* Launch in visual editor */}
                        <button
                          onClick={() => {
                            setSelectedPage(page);
                            setIsEditing(true);
                            setPreviewEnv("staging");
                            setCmsTab("pages");
                          }}
                          className="px-3.5 py-1.5 bg-slate-900 hover:bg-slate-850 hover:text-white border border-slate-850 rounded-lg text-[10px] text-slate-300 font-bold uppercase tracking-wider flex items-center gap-1.5 transition cursor-pointer"
                        >
                          <Edit3 size={11} />
                          <span>Layout Editor</span>
                        </button>

                        {/* Compare Diffs if there is staged changes */}
                        {hasStaged && (
                          <button
                            onClick={() => setComparePageId(page.id)}
                            className="px-3.5 py-1.5 bg-slate-900 hover:bg-slate-850 hover:text-white border border-slate-850 rounded-lg text-[10px] text-slate-300 font-bold uppercase tracking-wider flex items-center gap-1.5 transition cursor-pointer"
                          >
                            <Sliders size={11} className="text-brand-gold" />
                            <span>Audit Diffs</span>
                          </button>
                        )}

                        {/* Publish Live if has staged changes */}
                        {hasStaged ? (
                          <button
                            onClick={() => {
                              setSelectedPage(page);
                              setPublishChangeLog(`Deploy staged changes for layout: ${page.titleEn}`);
                              setShowDeploymentWorkflow(true);
                            }}
                            className="px-4 py-2 bg-brand-gold text-brand-blue font-extrabold uppercase tracking-widest text-[10px] rounded-lg shadow-md shadow-brand-gold/10 hover:opacity-90 transition flex items-center gap-1.5 cursor-pointer"
                          >
                            <Send size={11} />
                            <span>Publish Live</span>
                          </button>
                        ) : (
                          <button
                            disabled
                            className="px-4 py-2 bg-slate-900 border border-slate-850 text-slate-600 rounded-lg text-[10px] uppercase font-bold tracking-wider flex items-center gap-1.5 opacity-60"
                          >
                            <Check size={11} />
                            <span>Up-to-date</span>
                          </button>
                        )}
                      </div>

                    </div>
                  );
                })}
              </div>
            </div>

          </div>
        )}

        {/* ========================================================
            TAB WINDOW: GLOBAL COPY & VARIABLES
            ======================================================== */}
        {cmsTab === "global" && (
          <div className="flex-1 bg-slate-900/40 p-6 md:p-8 text-left space-y-6">
            <div className="flex justify-between items-center border-b border-slate-800 pb-3">
              <div>
                <h3 className="text-lg font-bold text-white uppercase tracking-wider font-display">Global Corporate Copy Variables</h3>
                <p className="text-xs text-slate-400">Updating a parameter here instantly updates standard variables and dynamic templates across the entire website</p>
              </div>
              <span className="text-xs bg-slate-800 px-3 py-1 rounded text-slate-300 font-mono">Bilingual Synchronization Node</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Company names block */}
              <div className="bg-slate-950 p-6 rounded-xl border border-slate-850 space-y-4">
                <h4 className="text-xs font-bold uppercase text-brand-gold tracking-widest border-b border-slate-850 pb-2">Firm Identity</h4>
                
                <div className="space-y-1.5">
                  <label className="text-[10px] text-slate-400 uppercase font-bold">Company Legal Name (English)</label>
                  <input
                    type="text"
                    value={globalData.companyNameEn}
                    onChange={(e) => setGlobalData(prev => ({ ...prev, companyNameEn: e.target.value }))}
                    className="w-full bg-slate-900 border border-slate-800 p-2.5 rounded text-xs text-white"
                  />
                </div>
                
                <div className="space-y-1.5">
                  <label className="text-[10px] text-slate-400 uppercase font-bold block text-right font-sans">اسم الشركة بالكامل (العربية)</label>
                  <input
                    type="text"
                    dir="rtl"
                    value={globalData.companyNameAr}
                    onChange={(e) => setGlobalData(prev => ({ ...prev, companyNameAr: e.target.value }))}
                    className="w-full bg-slate-900 border border-slate-800 p-2.5 rounded text-xs text-white text-right font-sans"
                  />
                </div>
              </div>

              {/* Hotlines and socials block */}
              <div className="bg-slate-950 p-6 rounded-xl border border-slate-850 space-y-4">
                <h4 className="text-xs font-bold uppercase text-brand-gold tracking-widest border-b border-slate-850 pb-2">Communication Hub</h4>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                  <div className="space-y-1">
                    <label className="text-[10px] text-slate-400 font-bold block">Hotline Number</label>
                    <input
                      type="text"
                      value={globalData.phone}
                      onChange={(e) => setGlobalData(prev => ({ ...prev, phone: e.target.value }))}
                      className="w-full bg-slate-900 border border-slate-800 p-2 rounded text-white font-mono"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] text-slate-400 font-bold block">WhatsApp Portal</label>
                    <input
                      type="text"
                      value={globalData.whatsapp}
                      onChange={(e) => setGlobalData(prev => ({ ...prev, whatsapp: e.target.value }))}
                      className="w-full bg-slate-900 border border-slate-800 p-2 rounded text-white font-mono"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] text-slate-400 font-bold block">Inquiry Email</label>
                    <input
                      type="text"
                      value={globalData.email}
                      onChange={(e) => setGlobalData(prev => ({ ...prev, email: e.target.value }))}
                      className="w-full bg-slate-900 border border-slate-800 p-2 rounded text-white"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] text-slate-400 uppercase font-bold block">Physical Address (Downtown Dubai)</label>
                  <input
                    type="text"
                    value={globalData.officeAddressEn}
                    onChange={(e) => setGlobalData(prev => ({ ...prev, officeAddressEn: e.target.value }))}
                    className="w-full bg-slate-900 border border-slate-800 p-2.5 rounded text-xs text-white"
                  />
                </div>
              </div>
            </div>

            {/* Simulated alert of successful propagation */}
            <div className="bg-slate-950 p-6 rounded-xl border border-slate-850 flex items-start gap-4 text-xs font-sans text-slate-300">
              <div className="w-10 h-10 bg-brand-gold/10 rounded border border-brand-gold/30 flex items-center justify-center text-brand-gold shrink-0">
                <Info size={18} />
              </div>
              <div className="space-y-1">
                <strong className="text-white uppercase font-bold block">Active Template Propagation Log</strong>
                <p>All compiled HTML router modules (Main Home, About, Industries, FAQ components) read from this global JSON object on render cycles. Modifying this ensures consistent branding compliance under continuous UAE consumer law directives.</p>
              </div>
            </div>
          </div>
        )}

        {/* ========================================================
            TAB WINDOW: SECURE MEDIA & FOLDERS
            ======================================================== */}
        {cmsTab === "media" && (
          <div className="flex-1 bg-slate-900/40 p-6 md:p-8 text-left flex flex-col gap-6">
            <div className="flex justify-between items-center border-b border-slate-800 pb-3">
              <div>
                <h3 className="text-lg font-bold text-white uppercase tracking-wider font-display">Sovereign Media Content Asset Vault</h3>
                <p className="text-xs text-slate-400">High performance WebP automatic compressor, bulk directories mapper, and SEO Alternative Tag optimizer</p>
              </div>
              <span className="text-xs bg-slate-800 px-3 py-1 rounded text-brand-gold font-mono">100% Secure CDN Assets</span>
            </div>

            {/* Folder structure + grid split */}
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 flex-1">
              
              {/* Directories tree */}
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-850 space-y-3 h-fit text-left">
                <h4 className="text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-2">Directories Tree</h4>
                <div className="space-y-1">
                  {mediaFolders.map(fold => {
                    const isFolderSelected = currentFolder === fold.id;
                    return (
                      <button
                        key={fold.id}
                        onClick={() => setCurrentFolder(fold.id)}
                        className={`w-full flex items-center gap-2 px-3 py-2 rounded text-xs transition font-semibold ${
                          isFolderSelected 
                            ? "bg-brand-gold text-brand-blue font-black" 
                            : "text-slate-400 hover:bg-slate-900 text-slate-200"
                        }`}
                      >
                        <Folder size={14} />
                        <span>{fold.name}</span>
                      </button>
                    );
                  })}
                </div>

                <button 
                  onClick={() => {
                    const name = prompt("Enter new folder directory name:");
                    if (name) {
                      setMediaFolders(prev => [...prev, { id: `fold-${Date.now()}`, name, icon: Folder }]);
                    }
                  }}
                  className="w-full py-2 bg-slate-900 border border-slate-800 hover:border-brand-gold rounded font-mono uppercase text-[9px] text-brand-gold font-bold mt-4"
                >
                  + Add Directory Folder
                </button>
              </div>

              {/* Main Media Grid and Bulk upload area */}
              <div className="lg:col-span-3 space-y-6 flex flex-col justify-start">
                
                {/* Drag and Drop simulate zone */}
                <div 
                  className={`border-2 border-dashed rounded-xl p-8 text-center transition-all cursor-pointer ${
                    dragActive 
                      ? "border-brand-gold bg-brand-gold/5" 
                      : "border-slate-800 hover:border-slate-700 bg-slate-950"
                  }`}
                  onDragOver={(e) => { e.preventDefault(); setDragActive(true); }}
                  onDragLeave={() => setDragActive(false)}
                  onDrop={(e) => {
                    e.preventDefault();
                    setDragActive(false);
                    // Bulk load simulation
                    const nextItems = [
                      { id: `med-${Date.now()}-1`, folderId: currentFolder, name: "Sovereign_Licensing_Banner.webp", size: "84 KB", url: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=400&q=80", type: "webp", altText: "Dubai Freezone trade licensing promotional flyer" },
                      { id: `med-${Date.now()}-2`, folderId: currentFolder, name: "CEO_Consulting_Board.webp", size: "115 KB", url: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=400&q=80", type: "webp", altText: "Board level discussions on Middle East tax strategies" }
                    ];
                    setMediaItems(prev => [...nextItems, ...prev]);
                    setAutoSaveStatus("WebP compressed & uploaded successfully!");
                    logCMSActivity("Bulk-uploaded images", `${nextItems.length} media assets`);
                  }}
                >
                  <FileUp size={32} className="mx-auto text-slate-400 mb-3 animate-bounce" />
                  <p className="text-xs font-bold text-white uppercase tracking-wider">Drag & Drop Bulk Files Here</p>
                  <p className="text-[10px] text-slate-500 mt-1">Files automatically convert to **WebP** formats with optimized lossless compression to bypass mobile latency.</p>
                </div>

                {/* Items loop */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 overflow-y-auto max-h-[40vh] pr-1">
                  {mediaItems.filter(m => m.folderId === currentFolder).map(item => (
                    <div 
                      key={item.id}
                      className="bg-slate-950 p-2.5 rounded-lg border border-slate-850 space-y-2 relative group text-left block"
                    >
                      {item.type === "webp" || item.type === "png" ? (
                        <img 
                          src={item.url} 
                          alt={item.altText} 
                          className="w-full h-24 object-cover rounded bg-slate-900 border border-slate-800"
                        />
                      ) : (
                        <div className="w-full h-24 bg-slate-900 rounded border border-slate-800 flex flex-col items-center justify-center text-brand-gold">
                          <FileText size={24} />
                          <span className="text-[9px] uppercase font-mono font-bold mt-1 text-slate-500">PDF Document</span>
                        </div>
                      )}

                      <div className="text-left space-y-0.5">
                        <strong className="text-[10px] text-slate-300 font-mono truncate block">{item.name}</strong>
                        <span className="text-[9px] text-slate-500 font-mono block">Format: {item.type.toUpperCase()} | Size: {item.size}</span>
                      </div>

                      {/* SEO Alt tags edit */}
                      <div className="text-[9px] text-slate-400 flex flex-col gap-1 mt-1 font-sans">
                        <span className="font-bold text-slate-500">Alt tag:</span>
                        <input
                          type="text"
                          value={item.altText}
                          onChange={(e) => {
                            const updated = mediaItems.map(m => m.id === item.id ? { ...m, altText: e.target.value } : m);
                            setMediaItems(updated);
                          }}
                          className="bg-slate-900 text-slate-300 p-1 rounded border border-slate-850 w-full text-[9px]"
                        />
                      </div>

                      {/* AI Generated Alt Tag trigger */}
                      <button
                        onClick={() => {
                          const updated = mediaItems.map(m => m.id === item.id ? { ...m, altText: `AI Generated: Premium GCC business boardroom setup featuring elite tower visual vectors.` } : m);
                          setMediaItems(updated);
                          setAutoSaveStatus("AI Alt Text Tag optimized successfully!");
                        }}
                        className="w-full py-1 bg-slate-900 border border-slate-850 mt-1.5 rounded text-[8px] uppercase font-mono text-brand-gold font-bold text-center block"
                      >
                        ⚡ AI Auto alt-text
                      </button>

                      {/* Delete item */}
                      <button
                        onClick={() => {
                          setMediaItems(prev => prev.filter(m => m.id !== item.id));
                          logCMSActivity("Removed asset from CDN", item.name);
                        }}
                        className="absolute right-1 top-1 p-1 bg-slate-900 border border-slate-800 rounded text-slate-500 hover:text-red-400 opacity-0 group-hover:opacity-100 transition"
                      >
                        <Trash size={11} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>
        )}

        {/* ========================================================
            TAB WINDOW: VERSION HISTORY SNAPSHOTS
            ======================================================== */}
        {cmsTab === "history" && (
          <div className="flex-1 bg-slate-900/40 p-6 md:p-8 text-left space-y-6 select-none font-sans">
            
            {/* Header control block */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-4">
              <div>
                <h3 className="text-base font-bold text-slate-100 uppercase tracking-widest font-display flex items-center gap-2">
                  <Database size={18} className="text-brand-gold animate-pulse" />
                  <span>Administrative Version Control Center (VCS)</span>
                </h3>
                <p className="text-xs text-slate-400 mt-0.5 font-sans">
                  Inspect visual workspace modifications, compare snapshots, and roll back safely with zero data loss.
                </p>
              </div>
              
              {/* Page filter selector */}
              <div className="flex items-center gap-2.5 bg-slate-950 p-2 rounded-lg border border-slate-850">
                <span className="text-[10px] uppercase font-mono tracking-wider font-bold text-slate-400">Target Webpage:</span>
                <select 
                  value={vcsSelectedPageId}
                  onChange={(e) => {
                    const newPageId = e.target.value;
                    setVcsSelectedPageId(newPageId);
                    const relevantRevs = revisions.filter(r => r.pageId === newPageId);
                    if (relevantRevs.length > 0) {
                      setSelectedRevision(relevantRevs[0]);
                    } else {
                      setSelectedRevision(null);
                    }
                  }}
                  className="bg-slate-900 border border-slate-800 text-slate-200 text-xs px-2.5 py-1.5 rounded focus:outline-none focus:border-brand-gold font-mono"
                >
                  {pages.map(p => (
                    <option key={p.id} value={p.id}>
                      {p.titleEn}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Success notification banner */}
            <AnimatePresence>
              {vcsSuccessMessage && (
                <motion.div 
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="bg-emerald-500/10 border border-emerald-500/30 p-3.5 rounded-lg flex items-center justify-between gap-3 text-emerald-400 font-sans text-xs"
                >
                  <div className="flex items-center gap-2.5">
                    <CheckCircle size={15} />
                    <span>{vcsSuccessMessage}</span>
                  </div>
                  <button 
                    onClick={() => setVcsSuccessMessage(null)}
                    className="text-emerald-400/70 hover:text-emerald-300 font-bold focus:outline-none"
                  >
                    ✕
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-full items-start">
              
              {/* VCS Revision History Tree Column (1/3rd width) */}
              <div className="lg:col-span-4 bg-slate-950 rounded-xl border border-slate-850 p-4 space-y-4 text-left">
                <div className="flex items-center justify-between border-b border-slate-850 pb-2">
                  <span className="text-[10px] uppercase font-mono tracking-wider font-bold text-slate-400">
                    Snapshot Trees ({revisions.filter(r => r.pageId === vcsSelectedPageId).length})
                  </span>
                  <span className="text-[9px] uppercase font-mono bg-slate-900 px-2 py-0.5 rounded text-slate-500">
                    Newest First
                  </span>
                </div>

                <div className="space-y-2 max-h-[550px] overflow-y-auto pr-1">
                  {revisions.filter(r => r.pageId === vcsSelectedPageId).length === 0 ? (
                    <div className="py-12 text-center text-slate-500 text-xs">
                      No snapshots are currently documented for this page.
                    </div>
                  ) : (
                    revisions.filter(r => r.pageId === vcsSelectedPageId).map((rev) => {
                      const isSel = (selectedRevision?.id === rev.id) || (!selectedRevision && revisions.filter(r => r.pageId === vcsSelectedPageId)[0]?.id === rev.id);
                      return (
                        <div
                          key={rev.id}
                          onClick={() => setSelectedRevision(rev)}
                          className={`p-3 rounded-lg border text-left cursor-pointer transition ${
                            isSel 
                              ? "bg-slate-900/50 border-brand-gold/50 shadow-inner" 
                              : "bg-slate-900/10 border-slate-900 hover:bg-slate-900/30 hover:border-slate-850"
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div className="flex items-center gap-1.5">
                              <span className={`w-1.5 h-1.5 rounded-full ${isSel ? "bg-brand-gold" : "bg-slate-500"}`} />
                              <span className="font-mono font-bold text-slate-200">v{rev.version}.0</span>
                            </div>
                            <span className="text-[9px] font-mono text-slate-500">
                              {new Date(rev.updatedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </span>
                          </div>
                          
                          <p className="text-slate-300 font-sans mt-2 line-clamp-2 leading-relaxed text-[11px]">
                            {rev.changeSummary}
                          </p>

                          <div className="flex items-center justify-between border-t border-slate-850/40 mt-2.5 pt-2 text-[9px] font-mono text-slate-500">
                            <span>Author: {rev.updatedBy}</span>
                            <span>{new Date(rev.updatedAt).toLocaleDateString()}</span>
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
              </div>

              {/* VCS Delta workspace Column (2/3rds width) */}
              <div className="lg:col-span-8 bg-slate-950 rounded-xl border border-slate-850 p-5 space-y-6 text-left">
                {(() => {
                  const activePageRevs = revisions.filter(r => r.pageId === vcsSelectedPageId);
                  const activeRev = selectedRevision && selectedRevision.pageId === vcsSelectedPageId
                    ? selectedRevision
                    : (activePageRevs[0] || null);

                  if (!activeRev) {
                    return (
                      <div className="py-24 text-center text-slate-500 text-xs font-sans">
                        Please establish at least one layout snapshot to trigger comparison.
                      </div>
                    );
                  }

                  // Determine Snapshot B properties
                  const activePage = pages.find(p => p.id === vcsSelectedPageId);
                  let snapshotBSections: CmsSection[] = [];
                  let snapshotBSeo = { focusKeyword: "", metaTitle: "", metaDescription: "" };
                  let labelBText = "Active Sandbox edits (Uncommitted)";

                  if (compareTargetMode === "sandbox") {
                    snapshotBSections = activePage?.sections || [];
                    snapshotBSeo = activePage?.seo || { focusKeyword: "", metaTitle: "", metaDescription: "" };
                    labelBText = "playground variables";
                  } else {
                    const otherSelectedRev = revisions.find(r => r.id === compareRevisionBId && r.pageId === vcsSelectedPageId);
                    if (otherSelectedRev) {
                      snapshotBSections = otherSelectedRev.sectionsSnapshot || [];
                      snapshotBSeo = otherSelectedRev.seoSnapshot || { focusKeyword: "", metaTitle: "", metaDescription: "" };
                      labelBText = `v${otherSelectedRev.version}.0 revision`;
                    } else {
                      // Fallback to active sandbox if invalid other selection
                      snapshotBSections = activePage?.sections || [];
                      snapshotBSeo = activePage?.seo || { focusKeyword: "", metaTitle: "", metaDescription: "" };
                    }
                  }

                  const diffsList = getDiffList(activeRev.sectionsSnapshot, snapshotBSections);

                  // Count deltas
                  const addedCount = diffsList.filter(d => d.type === "added").length;
                  const deletedCount = diffsList.filter(d => d.type === "deleted").length;
                  const modifiedCount = diffsList.filter(d => d.type === "modified").length;

                  // Restore handler
                  const handleRestoreClick = () => {
                    const targetPage = pages.find(p => p.id === activeRev.pageId);
                    if (!targetPage) return;

                    const userConfirmed = confirm(
                      `RESTORE SAFETY ALIGNMENT:\n` +
                      `Are you sure you want to restore the page "${targetPage.titleEn}" to snapshotted state Version v${activeRev.version}.0?\n\n` +
                      `Note: Any uncommitted modifications currently in your playground sandbox will be auto-saved as a backup version snapshot prior to restoration, so you can revert back to them at any time.`
                    );

                    if (!userConfirmed) return;

                    // 1. Snapshot playground state
                    const preCommitBackup: PageRevision = {
                      id: `rev-auto-backup-${Date.now()}`,
                      pageId: targetPage.id,
                      version: revisions.filter(r => r.pageId === targetPage.id).length + 1,
                      updatedAt: new Date().toISOString(),
                      updatedBy: `System (Auto-Backup)`,
                      changeSummary: `Automated Sandbox Preserve prior to restoring historical v${activeRev.version}.0`,
                      sectionsSnapshot: JSON.parse(JSON.stringify(targetPage.sections)),
                      seoSnapshot: JSON.parse(JSON.stringify(targetPage.seo))
                    };

                    // 2. Draft target rollback
                    const rolledCopy = {
                      ...targetPage,
                      sections: JSON.parse(JSON.stringify(activeRev.sectionsSnapshot)),
                      seo: JSON.parse(JSON.stringify(activeRev.seoSnapshot)),
                      updatedAt: new Date().toISOString()
                    };

                    // 3. States update
                    setRevisions(prev => [preCommitBackup, ...prev]);
                    setPages(prev => prev.map(p => p.id === targetPage.id ? rolledCopy : p));
                    setSelectedPage(rolledCopy);
                    setSelectedRevision(activeRev);

                    setVcsSuccessMessage(`Restored "${targetPage.titleEn}" back to v${activeRev.version}.0 successfully! Pre-rollback sandbox state backup saved.`);
                    setTimeout(() => setVcsSuccessMessage(null), 5000);
                    logCMSActivity(`Restored layout snapshot v${activeRev.version}.0`, targetPage.titleEn);
                  };

                  return (
                    <div className="space-y-6 font-sans">
                      
                      {/* VCS compare selector row */}
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-900/60 p-4 rounded-xl border border-slate-850">
                        <div className="space-y-1">
                          <span className="text-[10px] uppercase font-mono tracking-wider font-bold text-slate-500 block">
                            Comparison Engine Settings:
                          </span>
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <span className="text-xs text-slate-300 font-bold bg-slate-950 border border-slate-850 px-2 py-0.5 rounded font-mono">
                              Revision A (v{activeRev.version}.0)
                            </span>
                            <span className="text-slate-400 font-mono text-[11px]">is compared with</span>
                            
                            {/* Compare Target Model selection B */}
                            <select
                              value={compareTargetMode}
                              onChange={(e) => {
                                const mode = e.target.value as "sandbox" | "other";
                                setCompareTargetMode(mode);
                                if (mode === "other") {
                                  // Pre-select first alternate revision if any
                                  const candidates = activePageRevs.filter(r => r.id !== activeRev.id);
                                  if (candidates.length > 0) {
                                    setCompareRevisionBId(candidates[0].id);
                                  }
                                }
                              }}
                              className="bg-slate-950 border border-slate-800 text-slate-300 text-xs px-2.5 py-1 rounded"
                            >
                              <option value="sandbox">Sandbox Staging Workspace (Now)</option>
                              <option value="other">Another Committed Revision Snapshot</option>
                            </select>

                            {compareTargetMode === "other" && (
                              <select
                                value={compareRevisionBId}
                                onChange={(e) => setCompareRevisionBId(e.target.value)}
                                className="bg-slate-950 border border-slate-800 text-slate-300 text-xs px-2.5 py-1 rounded font-mono"
                              >
                                {activePageRevs
                                  .filter(r => r.id !== activeRev.id)
                                  .map(rev => (
                                    <option key={rev.id} value={rev.id}>
                                      v{rev.version}.0 ({new Date(rev.updatedAt).toLocaleDateString()})
                                    </option>
                                  ))}
                              </select>
                            )}
                          </div>
                        </div>

                        {/* Restore trigger button */}
                        <button
                          onClick={handleRestoreClick}
                          className="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold rounded-lg text-xs uppercase tracking-wider focus:outline-none flex items-center gap-1.5 shadow"
                        >
                          <Clock size={14} />
                          <span>Restore State (v{activeRev.version}.0)</span>
                        </button>
                      </div>

                      {/* Delta distribution badges */}
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-[10px] uppercase font-mono tracking-wider font-bold text-slate-400">DIFF METRICS:</span>
                        <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 font-mono">
                          +{addedCount} ADDED
                        </span>
                        <span className="text-[10px] px-2 py-0.5 rounded bg-red-500/10 text-red-400 font-mono">
                          -{deletedCount} DELETED
                        </span>
                        <span className="text-[10px] px-2 py-0.5 rounded bg-amber-500/10 text-amber-400 font-mono">
                          ~{modifiedCount} MODIFIED
                        </span>
                      </div>

                      {/* Panel 1: Side-By-Side SEO properties diff comparison */}
                      <div className="space-y-2">
                        <span className="text-[10px] uppercase font-mono tracking-wider font-bold text-slate-400 block border-b border-slate-900 pb-1.5">
                          1. Search Engine Optimization (SEO Meta Diffs)
                        </span>
                        
                        <div className="bg-slate-950 rounded-xl border border-slate-850 p-4 space-y-4">
                          
                          {/* SEO Focus Keyword Compare */}
                          <div className="space-y-1">
                            <span className="text-[10px] text-slate-400 font-mono uppercase font-bold">SEO FOCUS TARGET KEYWORD:</span>
                            <div className="flex flex-col md:flex-row gap-3">
                              <div className="flex-1 bg-slate-900/40 p-2 border border-slate-850/60 rounded flex flex-col gap-1">
                                <span className="text-[9px] font-mono text-slate-500 uppercase">Snapshot v{activeRev.version}.0</span>
                                <span className="text-slate-300 font-mono text-xs">{activeRev.seoSnapshot.focusKeyword || "(empty)"}</span>
                              </div>
                              <div className="flex-1 bg-slate-900/40 p-2 border border-slate-850/60 rounded flex flex-col gap-1">
                                <span className="text-[9px] font-mono text-slate-500 uppercase">{compareTargetMode === "sandbox" ? "SANDBOX ACTIVE" : "REVISION B"}</span>
                                <span className={`font-mono text-xs ${activeRev.seoSnapshot.focusKeyword !== snapshotBSeo.focusKeyword ? "text-emerald-400 font-bold bg-emerald-500/5 px-1 rounded border border-emerald-500/10" : "text-slate-400"}`}>
                                  {snapshotBSeo.focusKeyword || "(empty)"}
                                </span>
                              </div>
                            </div>
                          </div>

                          {/* SEO Meta Title diff comparison rendering */}
                          <div className="space-y-1">
                            <span className="text-[10px] text-slate-400 font-mono uppercase font-bold">SEO META TITLE COMPONENT:</span>
                            {activeRev.seoSnapshot.metaTitle === snapshotBSeo.metaTitle ? (
                              <div className="bg-slate-900/30 p-2 text-[11px] font-mono text-slate-400 rounded">
                                {activeRev.seoSnapshot.metaTitle}
                              </div>
                            ) : (
                              <div className="flex flex-col gap-1 bg-slate-900/30 p-2.5 rounded border border-slate-850/50">
                                <div className="p-2 bg-red-950/20 border border-red-900/20 rounded line-through text-red-200 text-[10px] font-mono leading-relaxed">
                                  {activeRev.seoSnapshot.metaTitle}
                                </div>
                                <div className="p-2 bg-emerald-900/10 border border-emerald-900/20 rounded text-emerald-300 text-[10px] font-mono leading-relaxed font-semibold">
                                  {snapshotBSeo.metaTitle}
                                </div>
                              </div>
                            )}
                          </div>

                          {/* SEO Meta Description compare markup */}
                          <div className="space-y-1">
                            <span className="text-[10px] text-slate-400 font-mono uppercase font-bold">SEO META DESCRIPTION ACCENT:</span>
                            {activeRev.seoSnapshot.metaDescription === snapshotBSeo.metaDescription ? (
                              <div className="bg-slate-900/30 p-2 text-[11px] font-mono text-slate-400 rounded leading-relaxed">
                                {activeRev.seoSnapshot.metaDescription}
                              </div>
                            ) : (
                              <div className="flex flex-col gap-1 bg-slate-900/30 p-2.5 rounded border border-slate-850/50">
                                <div className="p-2 bg-red-950/20 border border-red-900/20 rounded line-through text-red-200 text-[10px] font-mono leading-relaxed">
                                  {activeRev.seoSnapshot.metaDescription}
                                </div>
                                <div className="p-2 bg-emerald-900/10 border border-emerald-900/20 rounded text-emerald-300 text-[10px] font-mono leading-relaxed font-semibold">
                                  {snapshotBSeo.metaDescription}
                                </div>
                              </div>
                            )}
                          </div>

                        </div>
                      </div>

                      {/* Panel 2: Sections and layout design difference ledger tree */}
                      <div className="space-y-2">
                        <span className="text-[10px] uppercase font-mono tracking-wider font-bold text-slate-400 block border-b border-slate-900 pb-1.5">
                          2. Structural Visual Page Sections Layout Diffs
                        </span>

                        <div className="space-y-2.5">
                          {diffsList.map((item, idx) => {
                            if (item.type === "added") {
                              return (
                                <div 
                                  key={idx} 
                                  className="border-l-4 border-emerald-500 bg-emerald-500/5 p-3.5 rounded-r-lg border border-slate-850/60 font-sans tracking-wide leading-relaxed text-[11px] text-left"
                                >
                                  <div className="flex items-center justify-between flex-wrap gap-2 mb-1">
                                    <span className="text-[9px] font-mono uppercase bg-emerald-500/10 text-emerald-400 px-1.5 py-0.5 rounded font-bold">
                                      + Added Section (in B, not in A)
                                    </span>
                                    <span className="text-[9px] font-mono text-slate-500 uppercase">
                                      Type ID: [{item.secType?.toUpperCase()}]
                                    </span>
                                  </div>
                                  <strong className="text-slate-200 block mt-1">Section: {item.labelEn}</strong>
                                  <p className="text-slate-400 mt-1 font-mono text-[10px]">
                                    Contains {item.blocksSnapshotB?.length || 0} block elements created directly during visual edits.
                                  </p>
                                </div>
                              );
                            }

                            if (item.type === "deleted") {
                              return (
                                <div 
                                  key={idx} 
                                  className="border-l-4 border-red-500 bg-red-500/5 p-3.5 rounded-r-lg border border-slate-850/60 font-sans leading-relaxed text-[11px] text-left"
                                >
                                  <div className="flex items-center justify-between flex-wrap gap-2 mb-1">
                                    <span className="text-[9px] font-mono uppercase bg-red-500/10 text-red-400 px-1.5 py-0.5 rounded font-bold">
                                      - Deleted Section (in A, missing in B)
                                    </span>
                                    <span className="text-[9px] font-mono text-slate-500 uppercase">
                                      Type ID: [{item.secType?.toUpperCase()}]
                                    </span>
                                  </div>
                                  <strong className="text-slate-300 block mt-1 line-through">Section: {item.labelEn}</strong>
                                  <p className="text-slate-400 mt-1 font-mono text-[10px]">
                                    Deleted structural layout component consisting of {item.blocksSnapshotA?.length || 0} sub-blocks.
                                  </p>
                                </div>
                              );
                            }

                            if (item.type === "modified") {
                              return (
                                <div 
                                  key={idx} 
                                  className="border-l-4 border-amber-500 bg-amber-500/5 p-3.5 rounded-r-lg border border-slate-850/60 font-sans leading-relaxed text-[11px] text-left space-y-2.5"
                                >
                                  <div className="flex items-center justify-between flex-wrap gap-2">
                                    <span className="text-[9px] font-mono uppercase bg-amber-500/10 text-amber-400 px-1.5 py-0.5 rounded font-bold">
                                      ⎋ Modified Section Parameters
                                    </span>
                                    <span className="text-[9px] font-mono text-slate-500 uppercase">
                                      Segment: {item.labelEn} ({item.secType?.toUpperCase()})
                                    </span>
                                  </div>

                                  <div className="p-2 bg-slate-950 rounded border border-slate-850/50 space-y-1.5 font-mono text-[10px] text-slate-300">
                                    {item.changes?.titleEn && (
                                      <div>
                                        <span className="text-slate-500 uppercase">English Corporate Title updated:</span>
                                        <div className="pl-2 mt-0.5 flex items-center gap-1">
                                          <span className="line-through text-red-300">{item.changes.titleEn.old}</span>
                                          <span className="text-slate-500">➔</span>
                                          <span className="text-emerald-400 font-bold">{item.changes.titleEn.new}</span>
                                        </div>
                                      </div>
                                    )}

                                    {item.changes?.titleAr && (
                                      <div>
                                        <span className="text-slate-500 uppercase">Arabic Corporate Title:</span>
                                        <div className="pl-2 mt-0.5 flex items-center gap-1">
                                          <span className="line-through text-red-300">{item.changes.titleAr.old}</span>
                                          <span className="text-slate-500">➔</span>
                                          <span className="text-emerald-400 font-bold">{item.changes.titleAr.new}</span>
                                        </div>
                                      </div>
                                    )}

                                    {item.changes?.visibility && (
                                      <div>
                                        <span className="text-slate-500 uppercase">Visibility State modified:</span>
                                        <div className="pl-2 mt-0.5 flex items-center gap-1">
                                          <span className="line-through text-red-300">{item.changes.visibility.old ? "Visible" : "Hidden"}</span>
                                          <span className="text-slate-500">➔</span>
                                          <span className="text-emerald-400 font-bold">{item.changes.visibility.new ? "Visible" : "Hidden"}</span>
                                        </div>
                                      </div>
                                    )}

                                    {item.changes?.blockChanges && item.changes.blockChanges.length > 0 && (
                                      <div>
                                        <span className="text-slate-500 uppercase">Inside Block changes:</span>
                                        <ul className="pl-3 mt-0.5 list-disc text-amber-200/90 space-y-0.5 text-[9px]">
                                          {item.changes.blockChanges.map((change, cIdx) => (
                                            <li key={cIdx}>{change}</li>
                                          ))}
                                        </ul>
                                      </div>
                                    )}
                                  </div>
                                </div>
                              );
                            }

                            // Unchanged layout item
                            return (
                              <div 
                                key={idx} 
                                className="bg-slate-950 p-2 px-3.5 rounded border border-slate-900 flex justify-between font-mono text-[9px] text-slate-500 opacity-60 hover:opacity-100 transition"
                              >
                                <span>No Layout Changes in section: "{item.labelEn}"</span>
                                <span>[{item.secType?.toUpperCase()}]</span>
                              </div>
                            );
                          })}
                        </div>
                      </div>

                    </div>
                  );
                })()}
              </div>

            </div>
          </div>
        )}

        {/* ========================================================
            TAB WINDOW: STAFF APPROVALS & AUDIT TRAILS
            ======================================================== */}
        {cmsTab === "users" && (
          <div className="flex-1 bg-slate-900/40 p-6 md:p-8 text-left space-y-6">
            <div className="flex justify-between items-center border-b border-slate-800 pb-3">
              <div>
                <h3 className="text-lg font-bold text-white uppercase tracking-wider font-display">Advisory Staff Approval Logs</h3>
                <p className="text-xs text-slate-400">Multi-author collaboration controls, digital change tracking, and editorial sign-offs</p>
              </div>
              <span className="text-xs bg-slate-800 px-3 py-1 rounded text-slate-300 font-mono">Advisory Workspace Node</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              
              {/* Staff directory */}
              <div className="lg:col-span-1 bg-slate-950 p-5 rounded-xl border border-slate-850 space-y-4 h-fit text-left">
                <span className="text-xs uppercase font-mono font-bold text-slate-400 tracking-wider block">Staff Authority Directory</span>
                <div className="space-y-3">
                  {preseededRoles.map(user => (
                    <div key={user.id} className="flex items-center gap-3 bg-slate-900/60 p-3 rounded-lg border border-slate-800">
                      <img src={user.avatar} alt={user.name} className="w-9 h-9 rounded-full object-cover border border-brand-gold/20" />
                      <div className="text-left font-sans text-xs">
                        <strong className="text-white block font-semibold">{user.name}</strong>
                        <span className="text-[10px] text-slate-400 font-mono block uppercase">{user.role.toUpperCase().replace("_", " ")}</span>
                        <span className="text-[10px] text-slate-500 font-mono block">{user.email}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Security approvals audit */}
              <div className="col-span-2 bg-slate-950 rounded-xl border border-slate-850 overflow-hidden text-left">
                <div className="bg-slate-900 p-4 border-b border-slate-800 flex justify-between items-center">
                  <span className="text-xs font-bold uppercase tracking-widest text-slate-400">Collaboration Trace Timeline</span>
                  <span className="text-[10px] text-slate-500">Live Workspace Monitoring active</span>
                </div>
                
                <div className="divide-y divide-slate-850 overflow-y-auto max-h-[50vh]">
                  {activityLogs.map(log => (
                    <div key={log.id} className="p-4 hover:bg-slate-900/20 transition flex justify-between items-center gap-4 text-xs">
                      <div className="space-y-1 block text-left">
                        <div className="flex items-center gap-2">
                          <strong className="text-white font-semibold">{log.user}</strong>
                          <span className="text-[9px] bg-slate-900 px-2.5 py-0.5 rounded text-slate-400 font-mono uppercase">{log.role}</span>
                        </div>
                        <p className="text-slate-300 text-[11px]">{log.action}: <span className="text-brand-gold/90 font-medium">"{log.itemTitle}"</span></p>
                        <span className="text-[10px] text-slate-500 font-mono">{new Date(log.timestamp).toLocaleString()}</span>
                      </div>

                      <span className={`text-[10px] uppercase font-bold tracking-widest px-2.5 py-1 rounded-full ${
                        log.status === "approved" 
                          ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20" 
                          : "bg-amber-500/10 text-amber-400 border border-amber-500/20 animate-pulse"
                      }`}>
                        {log.status === 'approved' ? "Cleared Sign-off" : "Awaiting Super Admin Vetting"}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>
        )}

        {cmsTab === "elementor" && (
          <div className="flex-1 bg-slate-900/40 p-6 md:p-8 text-left space-y-6">
            <ElementorParitySuite
              pages={pages}
              setPages={setPages}
              revisions={revisions}
              setRevisions={setRevisions}
              activeRole={activeRole}
              logCMSActivity={logCMSActivity}
              setAutoSaveStatus={setAutoSaveStatus}
            />
          </div>
        )}

      </div>

      {/* MODAL: VCS COMMIT DIALOG */}
      <AnimatePresence>
        {isCommitModalOpen && selectedPage && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-950/90 backdrop-blur-md z-50 flex items-center justify-center p-4 font-sans text-xs"
          >
            <motion.div 
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              className="bg-slate-900 border border-slate-800 p-6 rounded-xl max-w-xl w-full text-slate-200 text-left space-y-5 shadow-2xl relative"
            >
              <div className="flex justify-between items-center border-b border-slate-800 pb-3">
                <div className="flex items-center gap-2">
                  <div className="p-1 px-1.5 rounded bg-emerald-500/10 text-emerald-400 font-mono text-[10px] uppercase font-bold tracking-wider">
                    VCS ENGINE
                  </div>
                  <h3 className="text-sm font-bold text-slate-100 flex items-center gap-1.5 font-sans">
                    <History size={16} className="text-emerald-400" />
                    <span>Register Page Version Change</span>
                  </h3>
                </div>
                <button 
                  onClick={() => setIsCommitModalOpen(false)}
                  className="text-slate-400 hover:text-slate-200 text-xs font-black p-1 focus:outline-none"
                >
                  ✕
                </button>
              </div>

              {/* Status banner */}
              <div className="bg-slate-950 p-4 rounded-lg border border-slate-850 space-y-2">
                <div className="flex justify-between font-mono text-[10px] text-slate-500">
                  <span>TARGET PAGE:</span>
                  <span className="text-slate-300 font-bold">{selectedPage.titleEn}</span>
                </div>
                <div className="flex justify-between font-mono text-[10px] text-slate-500">
                  <span>COMMITTING AUTHOR:</span>
                  <span className="text-brand-gold font-bold flex items-center gap-1">
                    <Shield size={12} /> {activeRole.name} ({activeRole.key.toUpperCase()})
                  </span>
                </div>
                <div className="flex justify-between font-mono text-[10px] text-slate-500">
                  <span>VERSION INCREMENT:</span>
                  <span className="text-emerald-400 font-bold">
                    v{revisions.filter(r => r.pageId === selectedPage.id).length}.0 ➔ v{revisions.filter(r => r.pageId === selectedPage.id).length + 1}.0
                  </span>
                </div>
              </div>

              {/* Autogenerated Visual Delta Changelog */}
              <div className="space-y-1.5">
                <label className="text-[10px] tracking-wider text-slate-400 font-bold uppercase block">
                  Autogenerated Workspace Differences:
                </label>
                <div className="bg-slate-950/60 p-3 rounded-lg border border-slate-850/80 font-mono text-[10px] text-slate-300 max-h-24 overflow-y-auto leading-relaxed">
                  {calculatePageDiffText(selectedPage)}
                </div>
              </div>

              {/* Commit message input / textarea */}
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <label className="text-[10px] tracking-wider text-slate-400 font-bold uppercase block">
                    Commit Message / Change Summary:
                  </label>
                  <button
                    onClick={handleAiGenerateCommitMessage}
                    disabled={isGeneratingCommitMessage}
                    className="text-[10px] text-brand-gold hover:text-amber-300 font-medium font-sans flex items-center gap-1 hover:underline focus:outline-none disabled:opacity-50"
                  >
                    <Sparkles size={11} className={isGeneratingCommitMessage ? "animate-spin" : ""} />
                    <span>{isGeneratingCommitMessage ? "Refining Message..." : "✨ AI Polish Summary"}</span>
                  </button>
                </div>
                <textarea
                  value={commitMessage}
                  onChange={(e) => setCommitMessage(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-[11px] font-mono text-slate-200 placeholder-slate-600 focus:outline-none focus:border-brand-gold h-20 leading-relaxed resize-none"
                  placeholder="Summarize the changes made in this revision..."
                />
              </div>

              <div className="flex gap-2.5 pt-2">
                <button
                  onClick={() => setIsCommitModalOpen(false)}
                  className="flex-1 bg-slate-950 hover:bg-slate-850 text-slate-400 hover:text-slate-200 py-2.5 rounded-lg border border-slate-800 font-bold uppercase tracking-widest text-[10px] focus:outline-none"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    saveCmsPageState(commitMessage);
                    setIsCommitModalOpen(false);
                    setVcsSuccessMessage("Version change committed successfully!");
                    setTimeout(() => setVcsSuccessMessage(null), 4000);
                  }}
                  className="flex-1 bg-emerald-500 hover:bg-emerald-600 text-slate-950 py-2.5 rounded-lg font-bold uppercase tracking-widest text-[10px] focus:outline-none shadow-lg shadow-emerald-950/20"
                >
                  Confirm & Commit
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* MODAL: KEYBOARD SHORTCUTS HELPER */}
      <AnimatePresence>
        {keyboardShortcutOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 font-sans text-xs"
          >
            <motion.div 
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              className="bg-slate-900 border border-slate-800 p-6 rounded-xl max-w-md w-full text-slate-200 text-left space-y-4"
            >
              <div className="flex justify-between items-center border-b border-slate-800 pb-2">
                <h3 className="text-sm font-bold uppercase tracking-widest text-brand-gold flex items-center gap-1.5">
                  <Info size={16} />
                  <span>Administrative Hotkeys Guide</span>
                </h3>
                <button 
                  onClick={() => setKeyboardShortcutOpen(false)}
                  className="text-slate-400 hover:text-slate-200 text-xs font-black p-1"
                >
                  ✕
                </button>
              </div>

              <div className="space-y-3 font-mono text-[11px]">
                <div className="flex justify-between items-center border-b border-slate-850 pb-1.5">
                  <span className="text-slate-400">Trigger Visual Edit Toggle:</span>
                  <kbd className="bg-slate-950 border border-slate-800 px-2 py-0.5 rounded text-white text-[10px]">CTRL + E</kbd>
                </div>
                <div className="flex justify-between items-center border-b border-slate-850 pb-1.5">
                  <span className="text-slate-400">Undo Action State:</span>
                  <kbd className="bg-slate-950 border border-slate-800 px-2 py-0.5 rounded text-white text-[10px]">CMD + Z</kbd>
                </div>
                <div className="flex justify-between items-center border-b border-slate-850 pb-1.5">
                  <span className="text-slate-400">Redo Action State:</span>
                  <kbd className="bg-slate-950 border border-slate-800 px-2 py-0.5 rounded text-white text-[10px]">CMD + Y</kbd>
                </div>
                <div className="flex justify-between items-center border-b border-slate-850 pb-1.5">
                  <span className="text-slate-400">Responsive Preview (Desktop):</span>
                  <kbd className="bg-slate-950 border border-slate-800 px-2 py-0.5 rounded text-white text-[10px]">ESC + 1</kbd>
                </div>
                <div className="flex justify-between items-center border-b border-slate-850 pb-1.5">
                  <span className="text-slate-400">Responsive Preview (Mobile):</span>
                  <kbd className="bg-slate-950 border border-slate-800 px-2 py-0.5 rounded text-white text-[10px]">ESC + 3</kbd>
                </div>
              </div>

              <p className="text-[10px] text-slate-500 italic mt-2">"These keyboard triggers bypass deep menu structures to boost non-technical staff conversion rates."</p>
            </motion.div>
          </motion.div>
        )}

        {comparePageId && (
          (() => {
            const pageToCompare = pages.find(p => p.id === comparePageId);
            if (!pageToCompare) return null;
            return (
              <motion.div
                key="compare-modal"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-50 flex items-center justify-center p-4 overflow-y-auto font-sans"
              >
                <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-4xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh]">
                  
                  {/* Modal Header */}
                  <div className="p-6 bg-slate-950 border-b border-slate-850 flex justify-between items-center">
                    <div className="flex items-center gap-2.5">
                      <div className="p-2 bg-amber-400/10 text-amber-400 rounded-lg border border-amber-400/20">
                        <Sliders size={18} />
                      </div>
                      <div className="text-left">
                        <h3 className="text-sm font-bold uppercase tracking-widest text-white">Staged Changes Inspector</h3>
                        <span className="text-[10px] text-slate-400 font-mono block">Comparing Live Production vs. Sandboxed Workspace</span>
                      </div>
                    </div>
                    
                    <button
                      onClick={() => setComparePageId(null)}
                      className="text-slate-400 hover:text-slate-200 bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer"
                    >
                      ✕ Close Inspector
                    </button>
                  </div>

                  {/* Comparison Workspace Body */}
                  <div className="p-6 overflow-y-auto space-y-6 flex-1 text-slate-200">
                    
                    {/* General Metadata Comparisons */}
                    <div className="bg-slate-950 p-4 rounded-xl border border-slate-850 space-y-3">
                      <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-brand-gold block text-left">Page Metadata Matrix</span>
                      
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                        {/* Title Comparison */}
                        <div className="bg-slate-900/40 p-3 rounded-lg border border-slate-850 text-left space-y-1.5">
                          <label className="text-[10px] text-slate-400 font-bold uppercase">English Title</label>
                          <div className="space-y-1">
                            <div className="text-[11px] text-red-400 bg-red-400/5 px-2 py-1 rounded truncate">
                              Live: {pageToCompare.liveTitleEn || "[Draft Only]"}
                            </div>
                            <div className="text-[11px] text-emerald-400 bg-emerald-400/5 px-2 py-1 rounded truncate">
                              Staged: {pageToCompare.titleEn}
                            </div>
                          </div>
                        </div>

                        {/* Arabic Title */}
                        <div className="bg-slate-900/40 p-3 rounded-lg border border-slate-850 text-left space-y-1.5">
                          <label className="text-[10px] text-slate-400 font-bold uppercase">Arabic Title</label>
                          <div className="space-y-1">
                            <div className="text-[11px] text-red-400 bg-red-400/5 px-2 py-1 rounded truncate" dir="rtl">
                              مباشر: {pageToCompare.liveTitleAr || "[Draft Only]"}
                            </div>
                            <div className="text-[11px] text-emerald-400 bg-emerald-400/5 px-2 py-1 rounded truncate" dir="rtl">
                              Staged: {pageToCompare.titleAr}
                            </div>
                          </div>
                        </div>

                        {/* URL Slug */}
                        <div className="bg-slate-900/40 p-3 rounded-lg border border-slate-850 text-left space-y-1.5">
                          <label className="text-[10px] text-slate-400 font-bold uppercase">URL Slug / Context</label>
                          <div className="space-y-1">
                            <div className="text-[11px] text-red-400 bg-red-400/5 px-2 py-1 rounded truncate">
                              Live: /{pageToCompare.liveSlug || "[Draft Only]"}
                            </div>
                            <div className="text-[11px] text-emerald-400 bg-emerald-400/5 px-2 py-1 rounded truncate">
                              Staged: /{pageToCompare.slug}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* SEO Differences Section */}
                    <div className="bg-slate-950 p-4 rounded-xl border border-slate-850 space-y-3">
                      <span className="text-[10px] text-brand-gold font-mono font-bold uppercase tracking-widest block text-left">SEO Optimizer Tag Audit</span>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-sans">
                        <div className="space-y-2 text-left">
                          <h4 className="text-[11px] font-bold text-red-400">🌐 Current Production Live SEO</h4>
                          <div className="bg-slate-900 p-3 rounded border border-slate-850 space-y-2 leading-relaxed">
                            <p><span className="text-slate-400 font-mono">Focus Keyword:</span> {pageToCompare.liveSeo?.focusKeyword || "[Draft Only]"}</p>
                            <p><span className="text-slate-400 font-mono">Meta Title:</span> {pageToCompare.liveSeo?.metaTitle || "[Draft Only]"}</p>
                            <p><span className="text-slate-400 font-mono">Meta Description:</span> {pageToCompare.liveSeo?.metaDescription || "[Draft Only]"}</p>
                            <p><span className="text-slate-400 font-mono">SEO Audit Score:</span> <span className="font-mono font-bold text-red-500">{pageToCompare.liveSeo?.seoScore || 0}/100</span></p>
                          </div>
                        </div>

                        <div className="space-y-2 text-left">
                          <h4 className="text-[11px] font-bold text-emerald-400">🧪 Private Staging Sandbox SEO</h4>
                          <div className="bg-slate-900 p-3 rounded border border-slate-850 space-y-2 leading-relaxed">
                            <p><span className="text-slate-400 font-mono">Focus Keyword:</span> {pageToCompare.seo.focusKeyword || "[None]"}</p>
                            <p><span className="text-slate-400 font-mono">Meta Title:</span> {pageToCompare.seo.metaTitle || "[None]"}</p>
                            <p><span className="text-slate-400 font-mono">Meta Description:</span> {pageToCompare.seo.metaDescription || "[None]"}</p>
                            <p><span className="text-slate-400 font-mono">SEO Audit Score:</span> <span className="font-mono font-bold text-emerald-400">{pageToCompare.seo.seoScore || 0}/100</span></p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Section Layout Structural Differences */}
                    <div className="space-y-3">
                      <span className="text-[10px] text-brand-gold font-mono font-bold uppercase tracking-widest block text-left">Segment Layout Diff Logs</span>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Live layout */}
                        <div className="bg-slate-950 p-4 rounded-xl border border-slate-850 text-left space-y-2">
                          <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">🌐 Production Live Sections ({pageToCompare.liveSections?.length || 0})</h4>
                          <div className="space-y-2.5">
                            {(!pageToCompare.liveSections || pageToCompare.liveSections.length === 0) ? (
                              <p className="text-xs text-slate-500 italic py-4 text-center">Unpublished Page - Zero Sections live.</p>
                            ) : (
                              pageToCompare.liveSections.map((sec, idx) => (
                                <div key={sec.id} className="p-3 bg-slate-900 rounded-lg border border-slate-850 flex justify-between items-center">
                                  <div>
                                    <span className="text-xs font-bold text-white block">{sec.titleEn || `Section ${idx + 1}`}</span>
                                    <span className="text-[9px] font-mono uppercase bg-slate-950 text-slate-450 px-1.5 py-0.5 rounded inline-block mt-1">{sec.type}</span>
                                  </div>
                                  <span className="text-[10px] text-slate-500 font-mono">Blocks: {sec.blocks.length}</span>
                                </div>
                              ))
                            )}
                          </div>
                        </div>

                        {/* Staged layout */}
                        <div className="bg-slate-950 p-4 rounded-xl border border-slate-850 text-left space-y-2">
                          <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">🧪 Sandboxed Stage Sections ({pageToCompare.sections.length})</h4>
                          <div className="space-y-2.5">
                            {pageToCompare.sections.map((sec, idx) => {
                              const matchingLive = pageToCompare.liveSections?.find(ls => ls.id === sec.id);
                              const isNew = !matchingLive;
                              const isChanged = matchingLive && JSON.stringify(matchingLive) !== JSON.stringify(sec);
                              
                              return (
                                <div key={sec.id} className={`p-3 rounded-lg border flex justify-between items-center ${
                                  isNew ? "bg-emerald-500/10 border-emerald-500/25" : isChanged ? "bg-amber-500/10 border-amber-500/25" : "bg-slate-900 border-slate-850"
                                }`}>
                                  <div>
                                    <span className="text-xs font-bold text-white block">{sec.titleEn}</span>
                                    <div className="flex items-center gap-1.5 mt-1">
                                      <span className="text-[9px] font-mono uppercase bg-slate-950 text-slate-400 px-1.5 py-0.5 rounded">{sec.type}</span>
                                      {isNew && <span className="text-[8px] font-mono font-bold bg-emerald-500 text-slate-950 px-1.5 rounded uppercase">NEW</span>}
                                      {isChanged && <span className="text-[8px] font-mono font-bold bg-amber-500 text-slate-950 px-1.5 rounded uppercase">MODIFIED</span>}
                                    </div>
                                  </div>
                                  <span className="text-[10px] text-slate-400 font-mono">Blocks: {sec.blocks.length}</span>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    </div>

                  </div>

                  {/* Modal Footer actions */}
                  <div className="p-6 bg-slate-950 border-t border-slate-850 flex justify-between items-center">
                    <button
                      onClick={() => setComparePageId(null)}
                      className="px-5 py-2.5 bg-slate-900 border border-slate-800 rounded-xl font-bold uppercase tracking-wider text-xs text-slate-350 hover:bg-slate-850 hover:text-white transition cursor-pointer"
                    >
                      Dismiss View
                    </button>

                    <button
                      onClick={() => {
                        setComparePageId(null);
                        setPublishChangeLog(`Pushed changes for: ${pageToCompare.titleEn} from Inspector`);
                        setShowDeploymentWorkflow(true);
                      }}
                      className="px-6 py-2.5 bg-brand-gold text-brand-blue font-extrabold uppercase tracking-widest text-xs rounded-xl shadow-md shadow-brand-gold/10 flex items-center gap-2 cursor-pointer animate-pulse"
                    >
                      <Send size={13} />
                      <span>Approved: Publish Live</span>
                    </button>
                  </div>

                </div>
              </motion.div>
            );
          })()
        )}

        {showDeploymentWorkflow && selectedPage && (
          <motion.div
            key="deployment-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-50 flex items-center justify-center p-4 font-sans"
          >
            <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-lg overflow-hidden shadow-2xl p-6 text-slate-200 space-y-4">
              <div className="flex justify-between items-center border-b border-slate-800 pb-3">
                <h3 className="text-sm font-bold uppercase tracking-widest text-brand-gold flex items-center gap-1.5 font-display text-left">
                  <Send size={16} />
                  <span>One-Click Production Deployment</span>
                </h3>
                <button
                  onClick={() => setShowDeploymentWorkflow(false)}
                  className="text-slate-400 hover:text-slate-200 text-xs font-black p-1 cursor-pointer"
                >
                  ✕
                </button>
              </div>

              <div className="space-y-2.5 text-xs text-left">
                <p className="text-slate-300 leading-relaxed">
                  You are publishing the private staged adjustments of <span className="text-brand-gold font-bold">"{selectedPage.titleEn}"</span> to the public production cluster. This change instantly overwrites the live service.
                </p>

                <div className="bg-slate-950 p-3 rounded-lg border border-slate-850 space-y-1.5">
                  <span className="text-[10px] font-bold font-mono text-slate-400 uppercase tracking-widest block">Deployment Clearance Checklist</span>
                  <div className="flex items-center gap-2 text-[11px] text-emerald-400 font-medium font-sans">
                    <CheckCircle size={12} />
                    <span>Cross-Language Sync Verified</span>
                  </div>
                  <div className="flex items-center gap-2 text-[11px] text-emerald-400 font-medium font-sans">
                    <CheckCircle size={12} />
                    <span>SEO Optimizer Tag Audit Score Valid: {selectedPage.seo.seoScore || 100}/100</span>
                  </div>
                  <div className="flex items-center gap-2 text-[11px] text-emerald-400 font-medium font-sans">
                    <CheckCircle size={12} />
                    <span>Responsive Layout tested successfully</span>
                  </div>
                </div>

                <div className="space-y-1.5 mt-4">
                  <label className="text-[10px] text-slate-400 font-bold uppercase block font-mono">Deployment Release Notes / Changelog</label>
                  <textarea
                    rows={3}
                    value={publishChangeLog}
                    onChange={(e) => setPublishChangeLog(e.target.value)}
                    placeholder="Describe what was changed (e.g., Added DET setup pricing tiers, translated mainland FAQ blocks)..."
                    className="w-full bg-slate-950 border border-slate-850 p-2.5 rounded text-xs text-white focus:ring-1 focus:ring-brand-gold placeholder-slate-600 focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2.5 pt-2 border-t border-slate-800">
                <button
                  onClick={() => setShowDeploymentWorkflow(false)}
                  className="px-4 py-2 bg-slate-950 border border-slate-850 rounded hover:border-slate-850 text-slate-400 hover:text-white transition uppercase text-[10px] font-bold tracking-wider"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    handleOneClickPublish(selectedPage, publishChangeLog || "One-click deployment of approved updates");
                    setShowDeploymentWorkflow(false);
                  }}
                  className="px-5 py-2.5 bg-brand-gold text-brand-blue font-extrabold uppercase tracking-widest text-[10px] rounded shadow-md shadow-brand-gold/15 hover:opacity-90 transition flex items-center gap-1.5 cursor-pointer"
                >
                  <Send size={11} />
                  <span>Deploy to Production Live</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
