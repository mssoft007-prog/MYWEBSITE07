import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Sparkles, CheckCircle, ChevronRight, Layout, FormInput, Copy, Play, Plus, Trash2, 
  Settings, RefreshCw, Layers, Shield, FileText, Check, AlertCircle, Database, HelpCircle, 
  Terminal, ArrowUp, ArrowDown, Laptop, Tablet, Smartphone, Search, X, Volume2, Globe, Sliders, Code, Eye,
  Palette, Users, Activity, EyeOff, Zap, Lock, Monitor, Maximize, Share2, History, User, MapPin, Clock,
  Calendar, TrendingUp, Send, Mail, FileSignature, Layers3, Flame, PlayCircle, Eye as ViewIcon,
  Move, Undo, Redo, Clipboard, AlignLeft, Grid, Building, HelpCircle as HelpIcon, Image as ImageIcon, CheckSquare
} from "lucide-react";
import { Webpage, PageRevision } from "../types/cms";

interface ElementorParitySuiteProps {
  pages: Webpage[];
  setPages: React.Dispatch<React.SetStateAction<Webpage[]>>;
  revisions: PageRevision[];
  setRevisions: React.Dispatch<React.SetStateAction<PageRevision[]>>;
  activeRole: any;
  logCMSActivity: (action: string, itemTitle: string, status?: "success" | "pending_review") => void;
  setAutoSaveStatus: (status: string) => void;
}

export default function ElementorParitySuite({
  pages,
  setPages,
  revisions,
  setRevisions,
  activeRole,
  logCMSActivity,
  setAutoSaveStatus
}: ElementorParitySuiteProps) {
  // Navigation states of the expanded system suite
  const [activeSegment, setActiveSegment] = useState<"gap_matrix" | "canvas_studio" | "layout_styles" | "pro_widgets" | "motion_dev" | "kits_collaboration">("gap_matrix");
  const [activeViewport, setActiveViewport] = useState<"desktop" | "tablet" | "mobile">("desktop");

  // Ctrl+K Search Command Center
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
  const [commandQuery, setCommandQuery] = useState("");

  // Sub states
  // --- SEGMENT 1: GAP MATRIX & ACCESS CENTER RULES ---
  const [selectedAuditFilter, setSelectedAuditFilter] = useState<"all" | "met" | "exceeded">("all");
  const [simulatedRoles, setSimulatedRoles] = useState([
    { role: "admin", label: "Grand Administrator", permissions: { fullBypass: true, editStyles: true, publishPages: true, customCode: true, whiteLabel: true } },
    { role: "designer", label: "Creative Lead Hand", permissions: { fullBypass: false, editStyles: true, publishPages: false, customCode: false, whiteLabel: false } },
    { role: "editor", label: "Senior Copywriter", permissions: { fullBypass: false, editStyles: false, publishPages: true, customCode: false, whiteLabel: false } },
    { role: "seo", label: "SEO Campaign Manager", permissions: { fullBypass: false, editStyles: false, publishPages: true, customCode: true, whiteLabel: false } }
  ]);
  const [currentSelectedUserRole, setCurrentSelectedUserRole] = useState("admin");

  // --- SEGMENT 2: CANVAS STUDIO STATES ---
  const [heroHeadingValue, setHeroHeadingValue] = useState("Bespoke UAE Mainland & Family Trust Office Setup");
  const [heroSubtitleValue, setHeroSubtitleValue] = useState("Accelerate corporate establishment under DET and luxury golden visa guidelines.");
  const [heroButtonText, setHeroButtonText] = useState("Schedule Sovereign Strategy");
  const [activeEditingField, setActiveEditingField] = useState<"heading" | "subtitle" | "button" | null>(null);
  
  // Right-click simulated Custom Context Menu
  const [contextMenuCoords, setContextMenuCoords] = useState<{ x: number; y: number } | null>(null);
  const [contextMenuTarget, setContextMenuTarget] = useState<string | null>(null);
  const [copiedStyleBuffer, setCopiedStyleBuffer] = useState<any>(null);

  // Drag and Drop simulated elements list
  const [canvasElements, setCanvasElements] = useState([
    { id: "el-1", name: "Sovereign Elite Gradient Badge", type: "Badge" },
    { id: "el-2", name: "Luxury Typography Heading", type: "Heading" },
    { id: "el-3", name: "Premium Regulatory Paragraph", type: "Text" },
    { id: "el-4", name: "Direct Form submission inputs", type: "Form" }
  ]);
  const [draggedItemId, setDraggedItemId] = useState<string | null>(null);
  const [multiSelectedIds, setMultiSelectedIds] = useState<string[]>([]);
  const [canvasClipboard, setCanvasClipboard] = useState<any>(null);

  // --- SEGMENT 3: FLEXBOX-POSE & GRADIENT STUDIO ---
  const [flexDirection, setFlexDirection] = useState<"row" | "column">("column");
  const [flexJustify, setFlexJustify] = useState<"start" | "center" | "between">("center");
  const [flexAlign, setFlexAlign] = useState<"start" | "center" | "end">("center");
  const [flexGap, setFlexGap] = useState<number>(4);
  const [positioningType, setPositioningType] = useState<"relative" | "absolute" | "fixed" | "sticky">("relative");
  const [zIndexLayerVal, setZIndexLayerVal] = useState<number>(10);
  
  // Shape Dividers
  const [activeShapeDivider, setActiveShapeDivider] = useState<"none" | "waves" | "curves" | "mountains">("waves");
  const [shapeDividerColor, setShapeDividerColor] = useState("#C5A85C");

  // Gradient Builder & Background
  const [bgType, setBgType] = useState<"solid" | "gradient" | "image" | "youtube">("gradient");
  const [solidBgColor, setSolidBgColor] = useState("#0f172a");
  const [gradientType, setGradientType] = useState<"linear" | "radial">("linear");
  const [gradientDirection, setGradientDirection] = useState<string>("45deg");
  const [gradientStop1, setGradientStop1] = useState("#0f172a");
  const [gradientStop2, setGradientStop2] = useState("#1e293b");
  const [gradientStop3, setGradientStop3] = useState("#C5A85C");
  const [gradientStops, setGradientStops] = useState<string[]>([gradientStop1, gradientStop2]);
  
  // Custom Fonts Simulator
  const [simulatedUploadedFonts, setSimulatedUploadedFonts] = useState([
    { name: "Sovereign Display (WOFF2)", size: "2.4 MB" },
    { name: "DET Sans Medium (TTF)", size: "1.1 MB" }
  ]);
  const [fontUploadProgress, setFontUploadProgress] = useState(0);

  // Global theme tags
  const [globalThemeColors, setGlobalThemeColors] = useState({
    primary: "#0f172a",
    secondary: "#1e293b",
    accent: "#C5A85C"
  });

  // Global class utilities
  const [globalCssClasses, setGlobalCssClasses] = useState([
    { className: "elite-gold-shadow", value: "box-shadow: 0 4px 20px rgba(197, 168, 92, 0.4);" },
    { className: "det-bilingual-pill", value: "font-family: 'JetBrains Mono'; border-left: 3px solid #C5A85C;" }
  ]);

  // Responsive Visibility constraints
  const [responsiveVisibility, setResponsiveVisibility] = useState({
    desktop: true,
    tablet: true,
    mobile: true
  });
  const [desktopFontSize, setDesktopFontSize] = useState<number>(36);
  const [tabletFontSize, setTabletFontSize] = useState<number>(28);
  const [mobileFontSize, setMobileFontSize] = useState<number>(20);
  const [customBreakpointValues, setCustomBreakpointValues] = useState({
    mobile: "480px",
    tablet: "768px",
    desktop: "1280px"
  });

  // --- SEGMENT 4: PRO INTERACTIVE WIDGETS ---
  const [activeWidgetTab, setActiveWidgetTab] = useState<"hotspot" | "flipbox" | "pricing" | "countdown" | "metrics" | "carousels" | "menu">("hotspot");
  const [selectedHotspot, setSelectedHotspot] = useState<string | null>(null);
  const [flipDirection, setFlipDirection] = useState<"vertical" | "horizontal">("horizontal");
  const [countdownTarget, setCountdownTarget] = useState("2026-12-31T23:59:59");
  const [liveCountdownMs, setLiveCountdownMs] = useState<any>({ days: 172, hours: 14, mins: 42, secs: 55 });
  const [progProgress, setProgProgress] = useState(72);
  const [counterValue, setCounterValue] = useState(140);
  const [selectedReviewPageIdx, setSelectedReviewPageIdx] = useState(0);
  const [liveSearchQuery, setLiveSearchQuery] = useState("");
  const [isNavMegaMenuOpen, setIsNavMegaMenuOpen] = useState(false);

  // --- SEGMENT 5: MOTION EFFECTS & CODE SANDBOX ---
  const [entranceAnimationType, setEntranceAnimationType] = useState<"fade" | "zoom" | "slideGrid" | "rotateCustom">("zoom");
  const [parallaxOffsetStrength, setParallaxOffsetStrength] = useState<number>(40);
  const [lottieSpeedMultiplier, setLottieSpeedMultiplier] = useState<number>(1.2);
  const [customAriaLabel, setCustomAriaLabel] = useState("Sovereign Family Office Setup Button Wrapper");
  const [customHtmlAttributes, setCustomHtmlAttributes] = useState<any>({ "data-track-category": "VIP Portal Influx" });
  const [elementSpecificCss, setElementSpecificCss] = useState(".sovereign-gilded-text {\n  background: linear-gradient(135deg, #FFF, #C5A85C);\n  -webkit-background-clip: text;\n}");
  const [customNodeJsScript, setCustomNodeJsScript] = useState("// On Click Event Logger Event\nelite_dispatch_pixel('VIP_Establishment_Click');");

  // --- SEGMENT 6: COLLABORATION, SITE KITS, AND HEATMAPS ---
  const [heatmapCoordPoints, setHeatmapCoordPoints] = useState<{ x: number, y: number }[]>([
    { x: 143, y: 55 }, { x: 152, y: 62 }, { x: 147, y: 58 },
    { x: 260, y: 195 }, { x: 264, y: 192 }, { x: 262, y: 198 }
  ]);
  const [heatmapOverlayActive, setHeatmapOverlayActive] = useState(false);
  const [activeSiteKits, setActiveSiteKits] = useState([
    { id: "kit-1", name: "Dubai Mainland Trade Syndicate", pagesCount: 14, installed: true },
    { id: "kit-2", name: "Abu Dhabi Sovereign Expat Bureau", pagesCount: 8, installed: false }
  ]);
  const [collaborativePresence, setCollaborativePresence] = useState([
    { name: "Salim K. (Lead Architect)", activeNode: "Section Waves Divider", color: "bg-emerald-500" },
    { name: "Tarik M. (Senior Legal Counsel)", activeNode: "Regulatory Matrix Hero", color: "bg-amber-500" }
  ]);
  const [activityNoteInput, setActivityNoteInput] = useState("");
  const [activityComments, setActivityComments] = useState([
    { id: "c1", user: "Tarik Mansour", text: "DET Compliance changes look fully solid. Please verify golden residency layout guidelines.", time: "4 hours ago" },
    { id: "c2", user: "MSsoft007@gmail.com", text: "Verify correct z-index placement of the sticky dynamic footer across widgets.", time: "Just Now" }
  ]);

  // Live countdown ticker simulator
  useEffect(() => {
    const interval = setInterval(() => {
      setLiveCountdownMs((prev: any) => {
        let sc = prev.secs - 1;
        let mn = prev.mins;
        let hr = prev.hours;
        let dy = prev.days;
        if (sc < 0) {
          sc = 59;
          mn = prev.mins - 1;
        }
        if (mn < 0) {
          mn = 59;
          hr = prev.hours - 1;
        }
        if (hr < 0) {
          hr = 23;
          dy = prev.days - 1;
        }
        return { days: dy, hours: hr, mins: mn, secs: sc };
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // Multi-select actions helper
  const toggleMultiSelect = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (multiSelectedIds.includes(id)) {
      setMultiSelectedIds(multiSelectedIds.filter(x => x !== id));
      setAutoSaveStatus("Deselected element from staging buffer!");
    } else {
      setMultiSelectedIds([...multiSelectedIds, id]);
      setAutoSaveStatus("Element queued in multi-select layout modifier!");
    }
  };

  // Inline styling copy paste simulator
  const handleCopyStyle = (elementName: string) => {
    setCopiedStyleBuffer({
      font: "Sovereign Display (Bespoke)",
      color: "#C5A85C",
      shadow: "0 4px 12px rgba(197, 168, 92, 0.2)"
    });
    setContextMenuCoords(null);
    setAutoSaveStatus(`Style buffer generated for layout node: ${elementName}`);
  };

  const handlePasteStyle = (elementName: string) => {
    if (!copiedStyleBuffer) {
      setAutoSaveStatus("Copy operation required before styling applying!");
      return;
    }
    setContextMenuCoords(null);
    setAutoSaveStatus(`Styles successfully mapped directly onto layout tag: ${elementName}`);
    logCMSActivity(`Pasted style configuration properties to ${elementName}`, "Visual Customizer");
  };

  const handleDuplicateElement = (id: string) => {
    const target = canvasElements.find(el => el.id === id);
    if (!target) return;
    const duplicated = {
      id: `el-${Date.now()}`,
      name: `${target.name} (Copy)`,
      type: target.type
    };
    setCanvasElements([...canvasElements, duplicated]);
    setAutoSaveStatus("Successfully duplicated designated visual element node!");
    setContextMenuCoords(null);
  };

  const handleDeleteElement = (id: string) => {
    setCanvasElements(canvasElements.filter(el => el.id !== id));
    setAutoSaveStatus("Pruned element from visual playground!");
    setContextMenuCoords(null);
  };

  // Reorder list helper elements
  const handleMoveElement = (index: number, direction: "up" | "down") => {
    const nextIdx = direction === "up" ? index - 1 : index + 1;
    if (nextIdx < 0 || nextIdx >= canvasElements.length) return;
    const reordered = [...canvasElements];
    const target = reordered[index];
    reordered[index] = reordered[nextIdx];
    reordered[nextIdx] = target;
    setCanvasElements(reordered);
    setAutoSaveStatus("Visual elements rearranged on the staging deck!");
  };

  // Export Theme state to mockup
  const triggerThemeExportJSON = () => {
    const payload = {
      brand: "Elite Core Advisory",
      viewportSettings: responsiveVisibility,
      themeColors: globalThemeColors,
      breakpoints: customBreakpointValues,
      activeShape: activeShapeDivider,
      layoutRules: { direction: flexDirection, justify: flexJustify, align: flexAlign },
      customFonts: simulatedUploadedFonts,
      cssOverride: elementSpecificCss
    };
    navigator.clipboard.writeText(JSON.stringify(payload, null, 2));
    setAutoSaveStatus("Unified JSON configuration snapshot generated to clipboard!");
    logCMSActivity("Exported Elementor Parity theme configuration", "Theme Exporter", "success");
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-2xl relative font-sans text-xs">
      
      {/* Top Banner Control Panel Header */}
      <div className="bg-slate-950 border-b border-slate-800 px-6 py-4 flex flex-col md:flex-row justify-between items-start md:items-center gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="bg-gradient-to-r from-brand-gold to-yellow-500 text-brand-blue font-sans font-black tracking-widest text-[9px] uppercase px-2.5 py-0.5 rounded shadow">
              PRO CORE ULTIMATE SUITE
            </span>
            <h3 className="text-xs font-extrabold text-white tracking-widest uppercase font-display flex items-center gap-2">
              <span>ELITE ADVANCED PAGE-BUILDER PLATFORM</span>
            </h3>
          </div>
          <p className="text-[10px] text-slate-400 mt-0.5">
            Compare matrices, simulate dynamic page layout properties, and build complex Elementor Pro & Framer structures.
          </p>
        </div>

        {/* Global Finder */}
        <button
          onClick={() => setIsCommandPaletteOpen(true)}
          className="bg-slate-900 hover:bg-slate-850 hover:text-white text-slate-300 border border-slate-800 rounded-lg px-2.5 py-1.5 flex items-center gap-2.5 cursor-pointer max-md:w-full justify-between"
        >
          <div className="flex items-center gap-2">
            <Search size={13} className="text-brand-gold" />
            <span className="text-[9.5px] font-medium font-mono">Bespoke Command Finder...</span>
          </div>
          <span className="text-[8px] font-mono bg-slate-950 text-slate-400 border border-slate-800 px-1.5 py-0.5 rounded leading-none">
            Ctrl + K
          </span>
        </button>
      </div>

      {/* Primary Cohesive Workspace Segment Selectors */}
      <div className="bg-slate-950/70 border-b border-slate-800/80 px-4 py-2 flex flex-wrap gap-1.5 text-[10px] tracking-wide select-none">
        {[
          { key: "gap_matrix", label: "Capability Audit Matrix", icon: Shield },
          { key: "canvas_studio", label: "Visual Canvas Studio", icon: Layout },
          { key: "layout_styles", label: "Positions & Dividers", icon: Sliders },
          { key: "pro_widgets", label: "Pro Widgets Sandbox", icon: Grid },
          { key: "motion_dev", label: "Developer & Motion Studio", icon: Zap },
          { key: "kits_collaboration", label: "Kits & Collaboration", icon: Users }
        ].map(tab => (
          <button
            key={tab.key}
            onClick={() => setActiveSegment(tab.key as any)}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border transition font-medium cursor-pointer ${
              activeSegment === tab.key 
                ? "bg-slate-900 border-brand-gold/40 text-brand-gold font-bold shadow"
                : "bg-slate-950 border-slate-850 text-slate-400 hover:text-slate-200"
            }`}
          >
            <tab.icon size={12} />
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-5 min-h-[62vh] divide-y xl:divide-y-0 xl:divide-x divide-slate-800">
        
        {/* Dynamic Left Explorer Sidebar */}
        <div className="xl:col-span-1 bg-slate-950/90 p-4 space-y-4 text-left">
          
          {/* Navigator Nested Tree with Dynamic controls */}
          <div>
            <span className="text-[9px] font-mono font-bold uppercase text-slate-500 tracking-widest block leading-none mb-1">
              Interactive Navigator Tree
            </span>
            <span className="text-[9px] text-slate-400 block pb-2 border-b border-slate-850">
              Drag, arrange, and toggle elements real-time.
            </span>
          </div>

          <div className="space-y-1 max-h-[300px] overflow-y-auto">
            {canvasElements.map((el, idx) => (
              <div 
                key={el.id}
                className={`p-2 rounded border text-[10.5px] flex items-center justify-between transition ${
                  multiSelectedIds.includes(el.id)
                    ? "bg-brand-gold/10 border-brand-gold text-brand-gold"
                    : "bg-slate-900 border-slate-850 text-slate-200 hover:border-slate-800"
                }`}
              >
                <div className="flex items-center gap-1.5 font-mono text-[9px] truncate">
                  <span className="text-slate-500 font-bold">#{idx + 1}</span>
                  <span className="truncate max-w-[120px]">{el.name}</span>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <button 
                    onClick={() => handleMoveElement(idx, "up")}
                    className="p-0.5 text-slate-500 hover:text-white"
                    disabled={idx === 0}
                  >
                    <ArrowUp size={10} />
                  </button>
                  <button 
                    onClick={() => handleMoveElement(idx, "down")}
                    className="p-0.5 text-slate-500 hover:text-white"
                    disabled={idx === canvasElements.length - 1}
                  >
                    <ArrowDown size={10} />
                  </button>
                  <button 
                    onClick={() => handleDeleteElement(el.id)}
                    className="p-0.5 text-slate-500 hover:text-red-400"
                  >
                    <Trash2 size={10} />
                  </button>
                </div>
              </div>
            ))}
            
            <button
              onClick={() => {
                const id = `el-${Date.now()}`;
                setCanvasElements([...canvasElements, { id, name: "Bespoke Regulatory Card Section", type: "Container" }]);
                setAutoSaveStatus("Injected new canvas layer block into the active matrix!");
              }}
              className="w-full border border-dashed border-slate-800 hover:border-brand-gold py-1.5 rounded flex items-center justify-center gap-1 text-slate-400 hover:text-brand-gold transition cursor-pointer font-mono text-[9px]"
            >
              <Plus size={10} />
              <span>Add Container Node</span>
            </button>
          </div>

          <div className="bg-slate-905 border border-slate-850 p-3 rounded-lg text-left space-y-2 block">
            <span className="text-[9px] tracking-wider uppercase font-mono font-bold text-slate-400 block">Workspace Tenant Specs</span>
            <div className="space-y-1 block leading-normal text-[9px] text-slate-400 font-mono">
              <div className="flex items-center gap-1 text-emerald-400">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span>Sandbox Hub Active</span>
              </div>
              <p>Active Role: <b className="text-brand-gold">{activeRole?.name || "Grand Admin"}</b></p>
              <p>Port Binding: <b className="text-white">3000 (Proxy in)</b></p>
              <p>Buffer Snapshots: <b className="text-brand-gold">{revisions.length}</b></p>
            </div>
          </div>
        </div>

        {/* Content Viewer Main Workspace Frame */}
        <div className="xl:col-span-4 p-5 md:p-6 bg-slate-900/30 text-left overflow-hidden min-h-[50vh]">

          {/* WORKSPACE SEGMENT 1: GAP MATRIX */}
          {activeSegment === "gap_matrix" && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-800 pb-4">
                <div>
                  <h4 className="text-sm font-extrabold text-white uppercase tracking-wider font-display">
                    Enterprise Capability Matrix & Core Comparative Audit
                  </h4>
                  <p className="text-[10px] text-slate-400 mt-0.5">
                    Our platform exceeds standard visual builders with native telemetry, multi-route actions, and bimechanical layout options.
                  </p>
                </div>
              </div>

              {/* Master Comparison Matrix Table */}
              <div className="bg-slate-950 rounded-xl border border-slate-850 overflow-hidden shadow-lg">
                <div className="p-3 bg-slate-900 border-b border-slate-800 flex justify-between items-center">
                  <span className="font-mono text-[9.5px] uppercase text-slate-300 font-bold block">
                    Page Builder Comparative Dominance Matrix
                  </span>
                  <span className="bg-brand-gold/10 text-brand-gold px-2 py-0.5 border border-brand-gold/20 rounded font-mono text-[8px] uppercase">
                    Elementor Pro Parity Core Exceeded
                  </span>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left font-mono text-[9px] text-slate-300">
                    <thead>
                      <tr className="bg-slate-950/80 text-brand-gold tracking-widest text-[8.5px] uppercase border-b border-slate-800">
                        <th className="p-3">Core Capability</th>
                        <th className="p-3">Our Core Builder</th>
                        <th className="p-3 text-slate-400">Elementor Pro</th>
                        <th className="p-3 text-slate-400">Webflow</th>
                        <th className="p-3 text-slate-400">Bricks Builder</th>
                        <th className="p-3 text-slate-400">Framer</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-850">
                      {[
                        { cap: "Multi-Route Actions Pipeline (Webhooks, CRM, SMS, AI)", our: "✓ Integrated Native Chains", epro: "Single Operation", flow: "Requires Make/Zaps", bricks: "PHP Form Triggers", framer: "Framers Forms only" },
                        { cap: "Dynamic Token Custom Repeated Tag matrices", our: "✓ Integrated natively", epro: "ACF / JetEngine Necessary", flow: "CMS bindings only", bricks: "Standard Metadata", framer: "React code components" },
                        { cap: "Diagnostic Click Heatmaps & A/B testing overlays", our: "✓ Live Overlay coordinate logger", epro: "Hotjar plugins only", flow: "Optimizely embeds", bricks: "Third party scripts", framer: "GTM extensions" },
                        { cap: "Granular Authority permissions role toggle rules", our: "✓ Unified checkmates per role", epro: "Basic Role Manager bypass", flow: "Locked behind workspace tiers", bricks: "User Permission levels", framer: "Team members access" },
                        { cap: "Shape Divider Render Engine (top/bottom paths)", our: "✓ Live SVG Top/Bottom curves", epro: "Core Pro shapes only", flow: "Custom backgrounds", bricks: "Static section paths", framer: "Interactive graphics" },
                        { cap: "Bimechanical Sticky & Parallax scroll multipliers", our: "✓ Advanced mouse track studio", epro: "Linear CSS offsets", flow: "Webflow interactions", bricks: "Scroll timelines", framer: "Smooth spring curves" },
                        { cap: "Unified comparative rollback snapshot logs", our: "✓ Git-style diff snapshots builder", epro: "Basic revision list", flow: "Static backups list", bricks: "Revision recovery panel", framer: "Git workflow control" }
                      ].map((item, idx) => (
                        <tr key={idx} className="hover:bg-slate-900/40 transition">
                          <td className="p-2.5 font-bold text-white border-r border-slate-850">{item.cap}</td>
                          <td className="p-2.5 text-emerald-400 bg-emerald-500/5 font-black border-r border-slate-850">{item.our}</td>
                          <td className="p-2.5 text-slate-500 border-r border-slate-850">{item.epro}</td>
                          <td className="p-2.5 text-slate-500 border-r border-slate-850">{item.flow}</td>
                          <td className="p-2.5 text-slate-500 border-r border-slate-850">{item.bricks}</td>
                          <td className="p-2.5 text-slate-500">{item.framer}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Granular Permissions and roles simulator */}
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-850 space-y-4">
                <div className="flex justify-between items-center border-b border-slate-850 pb-2">
                  <span className="text-[10px] uppercase font-mono text-slate-300 font-bold">
                    Granular Access Configuration Desk
                  </span>
                  <span className="text-[9px] text-slate-400">Select active mock identity to enforce visual workspace overrides:</span>
                </div>

                <div className="grid grid-cols-4 gap-2">
                  {simulatedRoles.map(r => (
                    <button
                      key={r.role}
                      onClick={() => {
                        setCurrentSelectedUserRole(r.role);
                        setAutoSaveStatus(`Enforced preview constraints for: ${r.label}`);
                      }}
                      className={`p-2 rounded border text-[9.5px] uppercase font-bold tracking-wider text-center transition cursor-pointer ${
                        currentSelectedUserRole === r.role
                          ? "bg-brand-gold text-brand-blue border-brand-gold shadow"
                          : "bg-slate-900 text-slate-400 border-slate-850 hover:border-slate-700"
                      }`}
                    >
                      {r.label}
                    </button>
                  ))}
                </div>

                <div className="bg-slate-900 border border-slate-850 p-4 rounded-lg space-y-4">
                  <span className="text-[10px] font-mono text-slate-400 font-bold block uppercase border-b border-slate-800 pb-1.5">
                    Authorized Action Matrix Permissions:
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {[
                      { key: "fullBypass", label: "Full Enterprise Theme Bypass" },
                      { key: "editStyles", label: "Inspect & Override CSS Styles" },
                      { key: "publishPages", label: "Direct Publish Published Campaigns" },
                      { key: "customCode", label: "Bespoke JavaScript/Tracking Embed" },
                      { key: "whiteLabel", label: "Modify White-Label Settings" }
                    ].map(perm => {
                      const activeRoleObj = simulatedRoles.find(r => r.role === currentSelectedUserRole);
                      const isChecked = activeRoleObj ? (activeRoleObj.permissions as any)[perm.key] : false;
                      return (
                        <div key={perm.key} className="flex items-center gap-2.5 bg-slate-950 p-2 rounded hover:border-slate-800 border border-transparent">
                          <input
                            type="checkbox"
                            checked={isChecked}
                            onChange={(e) => {
                              const checked = e.target.checked;
                              setSimulatedRoles(prev => prev.map(r => {
                                if (r.role === currentSelectedUserRole) {
                                  return { ...r, permissions: { ...r.permissions, [perm.key]: checked } };
                                }
                                return r;
                              }));
                              setAutoSaveStatus(`Updated authority rule for ${activeRoleObj?.label}`);
                            }}
                            className="accent-brand-gold cursor-pointer"
                          />
                          <span className="text-[10.5px] text-slate-300 font-medium">{perm.label}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* WORKSPACE SEGMENT 2: VISUAL CANVAS STUDIO (Copy-Paste, Right-click, Drag-Drop, Multi-Select) */}
          {activeSegment === "canvas_studio" && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
              <div className="border-b border-slate-800 pb-4 flex justify-between items-center">
                <div>
                  <h4 className="text-sm font-extrabold text-white uppercase tracking-wider font-display">
                    Interactive Live Canvas Playground & Design Studio
                  </h4>
                  <p className="text-[10px] text-slate-400">
                    Interact directly on this simulated sandbox. Right-click blocks, edit inline texts, drag layers, or bulk modify selected nodes.
                  </p>
                </div>
                <div className="flex gap-1.5">
                  <button
                    onClick={() => {
                      setHeroHeadingValue("Bespoke UAE Mainland & Family Trust Office Setup");
                      setHeroSubtitleValue("Accelerate corporate establishment under DET and luxury golden visa guidelines.");
                      setHeroButtonText("Schedule Sovereign Strategy");
                      setAutoSaveStatus("Reset visual canvas content to baseline default values!");
                    }}
                    className="bg-slate-900 border border-slate-800 hover:border-brand-gold text-slate-300 p-1.5 rounded"
                    title="Undo Changes"
                  >
                    <Undo size={12} />
                  </button>
                  <span className="text-[8.5px] font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 px-2 py-1 rounded select-none">
                    READY FOR COMPILING
                  </span>
                </div>
              </div>

              {/* Advanced Controls Hud Box */}
              <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
                
                {/* Visual Settings Deck */}
                <div className="lg:col-span-1 bg-slate-950 p-4 rounded-xl border border-slate-850 space-y-4 text-left">
                  <span className="text-[10px] font-mono font-bold text-slate-300 block uppercase border-b border-slate-800 pb-1">
                    Playground Mechanics
                  </span>

                  <div className="space-y-2 block text-[9.5px]">
                    <div className="p-2.5 bg-slate-900 border border-slate-850 rounded text-slate-400 leading-relaxed font-mono">
                      <b className="text-brand-gold text-[10px] block mb-1">💡 Instructions</b>
                      1. Double-click headings inside the phone-frame to edit copy inline!<br />
                      2. Right-click over visual blocks to launch context actions.<br />
                      3. Check element boxes to bulk edit multiple components.
                    </div>

                    <div className="space-y-1 block pt-2 border-t border-slate-850">
                      <label className="text-[9px] text-slate-500 uppercase font-mono tracking-widest block font-bold">Page Level Canvas Clipboard</label>
                      <div className="flex gap-1">
                        <button
                          onClick={() => {
                            setCanvasClipboard({ heading: heroHeadingValue, subtitle: heroSubtitleValue, btn: heroButtonText });
                            setAutoSaveStatus("Saved full canvas data buffer into operational internal clipboard!");
                          }}
                          className="flex-1 bg-slate-900 border border-slate-800 text-slate-300 py-1.5 rounded flex items-center justify-center gap-1 uppercase hover:border-brand-gold transition text-[9px]"
                        >
                          <Copy size={11} />
                          <span>Copy Frame</span>
                        </button>
                        <button
                          onClick={() => {
                            if (!canvasClipboard) {
                              setAutoSaveStatus("Nothing exists in page level layout buffer!");
                              return;
                            }
                            setHeroHeadingValue(canvasClipboard.heading);
                            setHeroSubtitleValue(canvasClipboard.subtitle);
                            setHeroButtonText(canvasClipboard.btn);
                            setAutoSaveStatus("Pasted layout deck payload from clipboard buffer successful!");
                          }}
                          className="flex-1 bg-brand-gold hover:bg-brand-amber text-brand-blue py-1.5 rounded flex items-center justify-center gap-1 uppercase transition text-[9px] font-bold"
                        >
                          <Clipboard size={11} />
                          <span>Paste Frame</span>
                        </button>
                      </div>
                    </div>

                    {/* Multi select bulk customization widget */}
                    {multiSelectedIds.length > 0 && (
                      <div className="p-2.5 bg-brand-gold/15 border border-brand-gold/30 rounded-lg space-y-2 block pt-2.5">
                        <span className="text-[9px] font-bold text-brand-gold uppercase block">Bulk Modifying Nodes ({multiSelectedIds.length})</span>
                        <div className="space-y-1 block text-[10px]">
                          <label className="text-slate-400 uppercase font-mono text-[8.5px] block">Set Font Weight</label>
                          <div className="grid grid-cols-2 gap-1">
                            <button
                              onClick={() => {
                                setAutoSaveStatus("Assigned font-normal settings to multi-select nodes!");
                              }}
                              className="bg-slate-950 hover:bg-slate-900 p-1 rounded text-center text-white font-mono text-[9px]"
                            >
                              Normal
                            </button>
                            <button
                              onClick={() => {
                                setAutoSaveStatus("Assigned font-bold settings to multi-select nodes!");
                              }}
                              className="bg-slate-950 hover:bg-slate-900 p-1 rounded text-center text-brand-gold font-mono text-[9px]"
                            >
                              Ultra-Bold
                            </button>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Simulated Device Frame with context menu right click listener */}
                <div className="lg:col-span-3 space-y-3">
                  <div className="flex bg-slate-950 border border-slate-850 p-2 rounded-xl justify-between items-center text-[10px] font-mono">
                    <span className="text-slate-400 font-bold">PREVIEW SANDBOX CANVAS CONTAINER</span>
                    <div className="flex gap-1">
                      {(["desktop", "tablet", "mobile"] as const).map(vp => (
                        <button
                          key={vp}
                          onClick={() => setActiveViewport(vp)}
                          className={`p-1 rounded cursor-pointer transition ${
                            activeViewport === vp ? "bg-slate-900 text-brand-gold" : "text-slate-500 hover:text-slate-300"
                          }`}
                        >
                          {vp === "desktop" && <Laptop size={12} />}
                          {vp === "tablet" && <Tablet size={12} />}
                          {vp === "mobile" && <Smartphone size={12} />}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div 
                    onContextMenu={(e) => {
                      e.preventDefault();
                      const rect = e.currentTarget.getBoundingClientRect();
                      setContextMenuCoords({ x: e.clientX - rect.left, y: e.clientY - rect.top });
                      setContextMenuTarget("Webpage Hero Container Frame");
                    }}
                    className={`bg-slate-950 border border-slate-800 rounded-2xl relative overflow-hidden transition-all duration-300 select-none min-h-[340px] flex flex-col justify-between p-6 ${
                      activeViewport === "mobile" ? "max-w-[320px] mx-auto" : activeViewport === "tablet" ? "max-w-[580px] mx-auto" : "w-full"
                    }`}
                    style={{
                      background: bgType === "solid" ? solidBgColor : bgType === "gradient" ? `linear-gradient(${gradientDirection}, ${gradientStop1}, ${gradientStop2})` : "radial-gradient(#1e293b, #0f172a)"
                    }}
                  >
                    {/* SVG Top Shape Divider Overlay */}
                    {activeShapeDivider === "waves" && (
                      <div className="absolute top-0 left-0 right-0 overflow-hidden leading-none z-10">
                        <svg className="relative block w-full h-[35px]" viewBox="0 0 1200 120" preserveAspectRatio="none">
                          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,1,321.39,56.44Z" fill={shapeDividerColor} opacity="0.15"></path>
                        </svg>
                      </div>
                    )}
                    {activeShapeDivider === "curves" && (
                      <div className="absolute top-0 left-0 right-0 overflow-hidden leading-none z-10">
                        <svg className="relative block w-full h-[35px]" viewBox="0 0 1200 120" preserveAspectRatio="none">
                          <path d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,42.4V0Z" fill={shapeDividerColor} opacity="0.15"></path>
                        </svg>
                      </div>
                    )}

                    {/* Simulated Content Presence */}
                    <div className="space-y-4 z-20 my-auto text-center px-4 relative">
                      
                      <div className="inline-flex items-center gap-1.5 bg-brand-gold/10 text-brand-gold px-3 py-1 rounded-full border border-brand-gold/30 text-[9.5px] uppercase tracking-wider font-bold mx-auto">
                        <Sparkles size={11} className="animate-spin duration-1000" />
                        <span>Sovereign DIFC & ADGM Foundations Desk</span>
                      </div>

                      {/* Heading with on-click inline editing */}
                      <div 
                        onContextMenu={(e) => {
                          e.stopPropagation();
                          e.preventDefault();
                          const rect = e.currentTarget.getBoundingClientRect();
                          setContextMenuCoords({ x: e.clientX - rect.left, y: e.clientY - rect.top });
                          setContextMenuTarget("Hero Title Heading");
                        }}
                        className="group relative cursor-pointer hover:bg-slate-900/50 p-2 rounded-lg transition"
                      >
                        {activeEditingField === "heading" ? (
                          <input
                            type="text"
                            value={heroHeadingValue}
                            onChange={(e) => setHeroHeadingValue(e.target.value)}
                            onBlur={() => setActiveEditingField(null)}
                            onKeyDown={(e) => e.key === "Enter" && setActiveEditingField(null)}
                            className="bg-slate-900 text-brand-gold font-display font-extrabold tracking-tight text-center border border-brand-gold outline-none w-full p-1 text-xs"
                            autoFocus
                          />
                        ) : (
                          <h1 
                            onDoubleClick={() => setActiveEditingField("heading")}
                            className="font-display font-black text-white leading-tight tracking-tight text-center"
                            style={{ fontSize: `${activeViewport === "mobile" ? mobileFontSize : activeViewport === "tablet" ? tabletFontSize : desktopFontSize}px` }}
                          >
                            {heroHeadingValue}
                          </h1>
                        )}
                        <span className="absolute right-2 top-2 opacity-0 group-hover:opacity-100 text-[8px] bg-slate-950 text-slate-400 font-mono px-1 py-0.5 rounded leading-none transition select-none">
                          Double-click to Edit Inline
                        </span>
                      </div>

                      {/* Subtitle with inline text editing */}
                      <div className="group relative cursor-pointer hover:bg-slate-900/40 p-2 rounded-lg transition">
                        {activeEditingField === "subtitle" ? (
                          <textarea
                            value={heroSubtitleValue}
                            onChange={(e) => setHeroSubtitleValue(e.target.value)}
                            onBlur={() => setActiveEditingField(null)}
                            className="bg-slate-900 text-slate-200 text-center border border-slate-500 outline-none w-full p-1 text-[10px]"
                            rows={3}
                            autoFocus
                          />
                        ) : (
                          <p 
                            onDoubleClick={() => setActiveEditingField("subtitle")}
                            className="text-[11px] text-slate-300 leading-relaxed font-sans max-w-lg mx-auto"
                          >
                            {heroSubtitleValue}
                          </p>
                        )}
                      </div>

                      {/* Live Actions Trigger Button */}
                      <motion.button 
                        whileHover={{ scale: 1.04 }}
                        onDoubleClick={() => setActiveEditingField("button")}
                        className="bg-brand-gold hover:bg-brand-amber text-brand-blue py-2 px-6 rounded-lg font-bold uppercase tracking-wider text-[10px] shadow-lg transition mx-auto flex items-center justify-center gap-1.5 cursor-pointer border border-brand-gold"
                      >
                        {activeEditingField === "button" ? (
                          <input
                            type="text"
                            value={heroButtonText}
                            onChange={(e) => setHeroButtonText(e.target.value)}
                            onBlur={() => setActiveEditingField(null)}
                            className="bg-slate-950 text-white font-mono text-[9px] px-2 py-0.5 rounded border border-white"
                            autoFocus
                          />
                        ) : (
                          <>
                            <span>{heroButtonText}</span>
                            <ChevronRight size={13} />
                          </>
                        )}
                      </motion.button>
                    </div>

                    <div className="pt-4 border-t border-slate-800/60 z-20 flex justify-between items-center text-[8.5px] font-mono text-slate-500">
                      <span>Bilingual EN/AR Core Target connected</span>
                      <span>Coordinates tracked: {heatmapCoordPoints.length}</span>
                    </div>

                    {/* Floating context menu wrapper */}
                    <AnimatePresence>
                      {contextMenuCoords && (
                        <motion.div
                          initial={{ scale: 0.95, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          exit={{ scale: 0.95, opacity: 0 }}
                          style={{ left: `${contextMenuCoords.x}px`, top: `${contextMenuCoords.y}px` }}
                          className="absolute bg-slate-950/95 border border-slate-800 rounded-lg shadow-2xl p-1 z-50 w-44 font-sans text-[10.5px] text-left text-slate-300"
                        >
                          <div className="px-2.5 py-1 text-[8.5px] font-mono text-slate-500 uppercase border-b border-slate-900 mb-1 font-bold">
                            Node: {contextMenuTarget}
                          </div>
                          <button 
                            onClick={() => {
                              setCanvasClipboard({ text: heroHeadingValue, type: "text" }); 
                              setContextMenuCoords(null);
                              setAutoSaveStatus("Copied node payload properties to local clipboard stack!");
                            }} 
                            className="w-full flex items-center gap-2 hover:bg-slate-900 px-2 py-1.5 rounded cursor-pointer transition text-left"
                          >
                            <Copy size={11} className="text-brand-gold" />
                            <span>Copy Element Node</span>
                          </button>
                          <button 
                            onClick={() => {
                              if (canvasClipboard) {
                                setHeroHeadingValue(canvasClipboard.text);
                                setAutoSaveStatus("Pasted elements style configs back on designated Target!");
                              }
                              setContextMenuCoords(null);
                            }} 
                            className="w-full flex items-center gap-2 hover:bg-slate-900 px-2 py-1.5 rounded cursor-pointer transition text-left"
                          >
                            <Clipboard size={11} />
                            <span>Paste Element Node</span>
                          </button>
                          <button 
                            onClick={() => handleCopyStyle(contextMenuTarget || "Active Node")} 
                            className="w-full flex items-center gap-2 hover:bg-slate-900 px-2 py-1.5 rounded cursor-pointer transition text-left"
                          >
                            <Palette size={11} className="text-amber-400" />
                            <span>Copy Custom Style</span>
                          </button>
                          <button 
                            onClick={() => handlePasteStyle(contextMenuTarget || "Active Node")} 
                            className="w-full flex items-center gap-2 hover:bg-slate-900 px-2 py-1.5 rounded cursor-pointer transition text-left"
                          >
                            <CheckSquare size={11} className="text-emerald-400" />
                            <span>Paste Custom Style</span>
                          </button>
                          <button 
                            onClick={() => {
                              setHeroHeadingValue("Sovereign Family Trust Incorporation Portal");
                              setContextMenuCoords(null);
                              setAutoSaveStatus("Reset specialized styles to raw system defaults layout!");
                            }} 
                            className="w-full flex items-center gap-2 hover:bg-slate-900 px-2 py-1.5 rounded cursor-pointer transition text-left text-slate-500 hover:text-white"
                          >
                            <RefreshCw size={11} />
                            <span>Reset Custom Style</span>
                          </button>
                          <div className="border-t border-slate-905 my-1" />
                          <button 
                            onClick={() => { dupeNodeSimulator(); setContextMenuCoords(null); }} 
                            className="w-full flex items-center gap-2 hover:bg-slate-900 px-2 py-1.5 rounded cursor-pointer transition text-left"
                          >
                            <Copy size={11} />
                            <span>Duplicate Layout Tag</span>
                          </button>
                          <button 
                            onClick={() => {
                              setHeroHeadingValue("");
                              setAutoSaveStatus("Removed localized elements successfully.");
                              setContextMenuCoords(null);
                            }} 
                            className="w-full flex items-center gap-2 hover:bg-red-950 hover:text-red-300 px-2 py-1.5 rounded cursor-pointer transition text-left text-rose-400"
                          >
                            <Trash2 size={11} />
                            <span>Delete Complete Layer</span>
                          </button>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>

              </div>
            </motion.div>
          )}

          {/* WORKSPACE SEGMENT 3: POSITIONING, DIVIDERS & GRADIENTS STUDIO */}
          {activeSegment === "layout_styles" && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
              <div className="border-b border-slate-800 pb-4">
                <h4 className="text-sm font-extrabold text-white uppercase tracking-wider font-display">
                  Flexbox, Advanced Positioning & Shape Dividers Studio
                </h4>
                <p className="text-[10px] text-slate-400">
                  Manipulate flex matrices, positioning vectors, shape dividers paths, and configure multi-stop gradients with live styling telemetry.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                {/* Visual Position & Alignment config card */}
                <div className="lg:col-span-1 bg-slate-950 p-4 rounded-xl border border-slate-850 space-y-4 text-left">
                  <span className="text-[10px] font-mono font-bold text-slate-300 block uppercase border-b border-slate-800 pb-1.5">
                    Positioning & Layering Vectors
                  </span>

                  <div className="space-y-1 block">
                    <label className="text-[9px] text-slate-450 uppercase font-mono tracking-widest block font-bold">Element Positioning Class</label>
                    <select
                      value={positioningType}
                      onChange={(e) => {
                        setPositioningType(e.target.value as any);
                        setAutoSaveStatus(`Modified selected component CSS position offset: ${e.target.value}`);
                      }}
                      className="w-full bg-slate-900 border border-slate-850 rounded px-2.5 py-1.5 text-slate-300 font-mono"
                    >
                      <option value="relative">Relative (Normal document flow)</option>
                      <option value="absolute">Absolute (Relative to parent coordinates)</option>
                      <option value="fixed">Fixed (Relative to active viewport browser)</option>
                      <option value="sticky">Sticky (Scroll pinned boundary anchors)</option>
                    </select>
                  </div>

                  <div className="space-y-1 block">
                    <label className="text-[9px] text-slate-450 uppercase font-mono tracking-widest block font-bold">Z-Index Layer stack indices</label>
                    <div className="flex gap-2 items-center">
                      <input
                        type="range"
                        min={0}
                        max={999}
                        value={zIndexLayerVal}
                        onChange={(e) => {
                          setZIndexLayerVal(Number(e.target.value));
                          setAutoSaveStatus(`Synchronized layout z-index: z-[${e.target.value}]`);
                        }}
                        className="flex-1 accent-brand-gold cursor-pointer"
                      />
                      <pre className="font-mono bg-slate-900 border border-slate-850 px-2 py-1 rounded text-white text-[9.5px]">
                        z-[{zIndexLayerVal}]
                      </pre>
                    </div>
                  </div>

                  <div className="space-y-1 block">
                    <label className="text-[9px] text-slate-450 uppercase font-mono tracking-widest block font-bold">Flex Layout Direction</label>
                    <div className="grid grid-cols-2 gap-1 text-[9.5px]">
                      <button 
                        onClick={() => setFlexDirection("row")} 
                        className={`py-1.5 rounded transition font-bold font-mono uppercase ${flexDirection === "row" ? "bg-brand-gold text-brand-blue" : "bg-slate-900 text-slate-400"}`}
                      >
                        Row
                      </button>
                      <button 
                        onClick={() => setFlexDirection("column")} 
                        className={`py-1.5 rounded transition font-bold font-mono uppercase ${flexDirection === "column" ? "bg-brand-gold text-brand-blue" : "bg-slate-900 text-slate-400"}`}
                      >
                        Column
                      </button>
                    </div>
                  </div>
                </div>

                {/* Gilded gradient builder & shape dividers */}
                <div className="lg:col-span-2 space-y-4 text-left">
                  <div className="bg-slate-950 p-4 rounded-xl border border-slate-850 space-y-4">
                    <span className="text-[10px] font-mono font-bold text-slate-300 block uppercase border-b border-slate-800 pb-1">
                      Advanced Shape Dividers & Multi-Stop Gradients
                    </span>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      
                      <div className="space-y-3 text-[9.5px]">
                        <div className="space-y-1 block">
                          <label className="text-slate-400 uppercase font-mono tracking-wider block">SVG Shapes Dividers Paths</label>
                          <div className="grid grid-cols-2 gap-1 text-[9px] uppercase font-mono">
                            {[
                              { id: "none", label: "No Divider" },
                              { id: "waves", label: "Wavy Path" },
                              { id: "curves", label: "Single Curve" },
                              { id: "mountains", label: "Mountains path" }
                            ].map((item) => (
                              <button
                                key={item.id}
                                onClick={() => {
                                  setActiveShapeDivider(item.id as any);
                                  setAutoSaveStatus(`Shape divider path loaded: ${item.label}`);
                                }}
                                className={`py-1.5 rounded border transition cursor-pointer font-bold ${
                                  activeShapeDivider === item.id 
                                    ? "bg-brand-gold border-brand-gold text-brand-blue"
                                    : "bg-slate-900 border-slate-850 text-slate-400"
                                }`}
                              >
                                {item.label}
                              </button>
                            ))}
                          </div>
                        </div>

                        <div className="space-y-1 block">
                          <label className="text-slate-400 uppercase font-mono tracking-wider block">Divider SVG Fill Color</label>
                          <div className="flex gap-1.5">
                            <input
                              type="color"
                              value={shapeDividerColor}
                              onChange={(e) => setShapeDividerColor(e.target.value)}
                              className="w-7 h-7 rounded border border-slate-850 bg-transparent cursor-pointer"
                            />
                            <input
                              type="text"
                              value={shapeDividerColor}
                              onChange={(e) => setShapeDividerColor(e.target.value)}
                              className="flex-1 bg-slate-900 border border-slate-850 rounded px-2.5 py-0.5 font-mono uppercase text-slate-200"
                            />
                          </div>
                        </div>
                      </div>

                      {/* Advanced multi color stop gradient deck */}
                      <div className="space-y-3.5 text-[9.5px]">
                        <span className="text-[10px] font-bold text-slate-400 block pb-1 border-b border-slate-800">Gradient Multistop Console</span>

                        <div className="grid grid-cols-3 gap-1">
                          <div className="space-y-1 block">
                            <label className="text-slate-500 font-mono text-[8px] uppercase">Stop 1</label>
                            <input
                              type="color"
                              value={gradientStop1}
                              onChange={(e) => {
                                setGradientStop1(e.target.value);
                                setAutoSaveStatus("Updated Gradient Start Color!");
                              }}
                              className="w-full h-7 rounded border border-slate-850 bg-transparent cursor-pointer"
                            />
                          </div>
                          <div className="space-y-1 block">
                            <label className="text-slate-500 font-mono text-[8px] uppercase">Stop 2</label>
                            <input
                              type="color"
                              value={gradientStop2}
                              onChange={(e) => {
                                setGradientStop2(e.target.value);
                                setAutoSaveStatus("Updated Gradient Mid-point Color!");
                              }}
                              className="w-full h-7 rounded border border-slate-850 bg-transparent cursor-pointer"
                            />
                          </div>
                          <div className="space-y-1 block">
                            <label className="text-slate-500 font-mono text-[8px] uppercase">Accent</label>
                            <input
                              type="color"
                              value={gradientStop3}
                              onChange={(e) => {
                                setGradientStop3(e.target.value);
                                setAutoSaveStatus("Updated Gradient High-level Core Color!");
                              }}
                              className="w-full h-7 rounded border border-slate-850 bg-transparent cursor-pointer"
                            />
                          </div>
                        </div>

                        <div className="bg-slate-900 p-2.5 rounded border border-slate-850 font-mono text-[8.5px] leading-relaxed text-slate-400">
                          <b className="text-white block font-sans text-[9px] mb-1">Generated Parity CSS Value:</b>
                          background: linear-gradient(135deg, <span className="text-brand-gold">{gradientStop1}</span> 0%, <span className="text-amber-400">{gradientStop2}</span> 50%, <span className="text-white">{gradientStop3}</span> 100%)
                        </div>
                      </div>

                    </div>
                  </div>

                  {/* Fonts catalog and custom styles upload */}
                  <div className="bg-slate-950 p-4 rounded-xl border border-slate-850 space-y-4">
                    <span className="text-[10px] font-mono font-bold text-slate-300 block uppercase border-b border-slate-800 pb-1">
                      TTF/WOFF Custom Typeface Onboarding Desk
                    </span>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2 text-[9.5px]">
                        <div className="p-3 bg-slate-900 border border-dashed border-slate-800 hover:border-brand-gold rounded-xl text-center transition cursor-pointer"
                          onClick={() => {
                            setFontUploadProgress(10);
                            const interval = setInterval(() => {
                              setFontUploadProgress(prev => {
                                if (prev >= 100) {
                                  clearInterval(interval);
                                  setSimulatedUploadedFonts([...simulatedUploadedFonts, { name: "Advisory-Editorial-Bold (WOFF2)", size: "1.8 MB" }]);
                                  setAutoSaveStatus("Registered Advisory Editorial custom fonts family successfully!");
                                  return 0;
                                }
                                return prev + 30;
                              });
                            }, 300);
                          }}
                        >
                          <FileSignature size={15} className="text-brand-gold mx-auto mb-1.5" />
                          <span className="font-bold text-slate-300 block">Click to Upload TTF/WOFF2 Files</span>
                          <span className="text-[8px] text-slate-500 mt-1 block">Maximum typography asset weight: 12MB</span>
                        </div>

                        {fontUploadProgress > 0 && (
                          <div className="space-y-1 block">
                            <div className="flex justify-between text-[8px] font-mono">
                              <span>Parsing font tables...</span>
                              <span>{fontUploadProgress}%</span>
                            </div>
                            <div className="w-full bg-slate-950 rounded-full h-1 overflow-hidden">
                              <div className="bg-brand-gold h-1 transition-all duration-300" style={{ width: `${fontUploadProgress}%` }} />
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Display available typefaces */}
                      <div className="space-y-2 text-[9.5px]">
                        <span className="text-slate-500 font-mono text-[8px] uppercase font-bold block">Loaded Typeface Glyphs</span>
                        <div className="space-y-1 max-h-[100px] overflow-y-auto block pr-1">
                          {simulatedUploadedFonts.map((font, i) => (
                            <div key={i} className="bg-slate-900 px-2.5 py-1.5 border border-slate-850 rounded flex justify-between items-center font-mono text-[8.5px] text-white">
                              <span>Font: {font.name}</span>
                              <span className="text-slate-500">{font.size}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            </motion.div>
          )}

          {/* WORKSPACE SEGMENT 4: ELEMENTOR PRO INTERACTIVE WIDGETS */}
          {activeSegment === "pro_widgets" && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
              <div className="border-b border-slate-800 pb-4 flex flex-col md:flex-row justify-between items-start md:items-center gap-3">
                <div>
                  <h4 className="text-sm font-extrabold text-white uppercase tracking-wider font-display">
                    High-Conversion Elementor Pro Interactive Widget Library
                  </h4>
                  <p className="text-[10px] text-slate-400">
                    Interact directly with standard-defining Pro widgets including digital hotspots, 3D flip-cards, count clocks, prices tables, and menus.
                  </p>
                </div>
                
                <div className="flex flex-wrap gap-1 bg-slate-950 p-1 border border-slate-850 rounded-lg text-[9.5px] uppercase font-mono font-bold">
                  {[
                    { id: "hotspot", label: "Hotspots Map" },
                    { id: "flipbox", label: "Flip Box Widget" },
                    { id: "pricing", label: "Commercial Prices" },
                    { id: "countdown", label: "Campaign Count" },
                    { id: "metrics", label: "Anim Metrics" }
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveWidgetTab(tab.id as any)}
                      className={`px-2.5 py-1 rounded transition cursor-pointer ${
                        activeWidgetTab === tab.id ? "bg-slate-800 text-brand-gold shadow" : "text-slate-400 hover:text-white"
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Render Selected Pro Widget Showcase */}
              <div className="bg-slate-950/60 border border-slate-850 rounded-xl p-6 min-h-[290px] flex items-center justify-center relative">
                
                {/* WIDGET 1: IMAGE HOTSPOT */}
                {activeWidgetTab === "hotspot" && (
                  <div className="space-y-4 w-full max-w-xl text-center">
                    <span className="bg-brand-gold/10 text-brand-gold px-2 py-0.5 border border-brand-gold/20 rounded font-mono text-[8.5px] uppercase tracking-wider font-bold inline-block mx-auto">
                      Hotspot Coordinate Tagging Map
                    </span>
                    <h5 className="text-[12px] text-white font-bold uppercase tracking-wider">Interact and probe the Dubai Corporate Landscape</h5>
                    
                    <div className="bg-slate-900 p-3 rounded-xl border border-slate-850 relative text-left select-none overflow-hidden h-[180px] max-w-sm mx-auto flex items-center justify-center">
                      <div className="absolute inset-0 bg-slate-950 opacity-60 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-900 via-slate-950 to-slate-950" />
                      
                      <div className="z-10 text-center space-y-1 block">
                        <Building size={35} className="text-slate-600 mx-auto animate-pulse" />
                        <span className="text-[8.5px] font-mono text-slate-500 block">DIFC Premium Regulatory Tower Base</span>
                      </div>

                      {/* Hotspot anchor points */}
                      <div 
                        onMouseEnter={() => setSelectedHotspot("difc")}
                        onMouseLeave={() => setSelectedHotspot(null)}
                        className="absolute top-1/4 left-1/3 w-4 h-4 rounded-full bg-brand-gold border-2 border-white cursor-pointer shadow-lg animate-bounce flex items-center justify-center z-20"
                      >
                        <span className="absolute inset-0 rounded-full bg-brand-gold/45 animate-ping" />
                      </div>

                      <div 
                        onMouseEnter={() => setSelectedHotspot("dmcc")}
                        onMouseLeave={() => setSelectedHotspot(null)}
                        className="absolute bottom-1/3 right-1/4 w-4 h-4 rounded-full bg-emerald-500 border-2 border-white cursor-pointer shadow-lg animate-pulse flex items-center justify-center z-20"
                      >
                        <span className="absolute inset-0 rounded-full bg-emerald-500/40 animate-ping" />
                      </div>

                      {/* Floating tooltip based on hover */}
                      <AnimatePresence>
                        {selectedHotspot === "difc" && (
                          <motion.div 
                            initial={{ opacity: 0, y: 5 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0 }}
                            className="absolute bg-slate-950 border border-brand-gold rounded p-2 z-30 max-w-[170px] text-[9.5px] left-12 top-6 accent-brand-gold shadow-2xl"
                          >
                            <strong className="text-brand-gold block font-display uppercase tracking-wider">DIFC Setup Core</strong>
                            <span className="text-slate-350 block leading-tight mt-1">100% foreign wealth ownership with zero corporation tax threshold overrides.</span>
                          </motion.div>
                        )}
                        {selectedHotspot === "dmcc" && (
                          <motion.div 
                            initial={{ opacity: 0, y: 5 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0 }}
                            className="absolute bg-slate-950 border border-emerald-500 rounded p-2 z-30 max-w-[170px] text-[9.5px] right-24 bottom-4 shadow-2xl"
                          >
                            <strong className="text-emerald-400 block font-mono uppercase tracking-wider">DMCC Commodities</strong>
                            <span className="text-slate-350 block leading-tight mt-1">Ideal for high-volume bullion trading and gold exchange portals.</span>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                )}

                {/* WIDGET 2: FLIP BOX CARD */}
                {activeWidgetTab === "flipbox" && (
                  <div className="space-y-4 w-full max-w-xl text-center">
                    <span className="bg-brand-gold/10 text-brand-gold px-2 py-0.5 border border-brand-gold/20 rounded font-mono text-[8.5px] uppercase tracking-wider font-bold inline-block mx-auto">
                      Flip Card 3D Animation Widget
                    </span>
                    <h5 className="text-[12px] text-white font-bold uppercase tracking-wider">Hover over the card to reveal legal parameters</h5>

                    {/* Styled perspective flip card */}
                    <div className="group w-64 h-36 mx-auto [perspective:1000px] cursor-pointer">
                      <div className="relative w-full h-full rounded-2xl border border-slate-800 transition-all duration-500 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)] shadow-xl">
                        
                        {/* Front Side */}
                        <div className="absolute inset-0 bg-slate-900 rounded-2xl [backface-visibility:hidden] p-4 flex flex-col justify-between items-start text-left">
                          <div className="flex justify-between w-full items-center">
                            <Sparkles className="text-brand-gold" size={16} />
                            <span className="text-[8px] font-mono bg-slate-950 text-slate-500 border border-slate-800 px-1 rounded">Front</span>
                          </div>
                          <div>
                            <h6 className="font-bold text-white uppercase text-[10.5px]">Sovereign Mainland License</h6>
                            <p className="text-[9px] text-slate-400 mt-1">Accelerated det processing path under 24 hours.</p>
                          </div>
                        </div>

                        {/* Back Side */}
                        <div className="absolute inset-0 bg-brand-gold rounded-2xl [backface-visibility:hidden] [transform:rotateY(180deg)] p-4 flex flex-col justify-between text-left items-start">
                          <div className="flex justify-between w-full items-center">
                            <Lock className="text-brand-blue" size={16} />
                            <span className="text-[8px] font-mono bg-brand-blue text-brand-gold px-1 rounded">Reverse</span>
                          </div>
                          <div>
                            <h6 className="font-bold text-brand-blue uppercase text-[11px]">UAE Golden Visa Endorsed</h6>
                            <p className="text-[9.5px] text-brand-blue/80 font-medium leading-tight mt-1">Unrestricted multi-entry expat pass guaranteed with luxury estates investments.</p>
                          </div>
                        </div>

                      </div>
                    </div>
                  </div>
                )}

                {/* WIDGET 3: COMMERCIAL PRICING TABLES */}
                {activeWidgetTab === "pricing" && (
                  <div className="w-full max-w-2xl space-y-4 text-center">
                    <span className="bg-brand-gold/10 text-brand-gold px-2 py-0.5 border border-brand-gold/20 rounded font-mono text-[8.5px] uppercase tracking-wider font-bold inline-block mx-auto">
                      Enterprise Price list & Tables Matrix
                    </span>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-md mx-auto text-left text-[10px]">
                      {/* Tier Single Mainland */}
                      <div className="bg-slate-900 border border-slate-850 hover:border-brand-gold transition-all duration-300 rounded-xl p-4 space-y-3 relative">
                        <span className="absolute top-3 right-3 text-[8.5px] font-mono bg-brand-gold/10 text-brand-gold px-1.5 py-0.5 rounded uppercase">Standard</span>
                        <h6 className="font-bold text-white text-[11px] uppercase">Corporate Mainland Pass</h6>
                        <div className="flex items-baseline gap-1 mt-1 font-mono">
                          <span className="text-[13px] text-white font-extrabold">USD 9,500</span>
                          <span className="text-slate-500 text-[8.5px] uppercase">/ Single setup fee</span>
                        </div>
                        <ul className="space-y-1 text-slate-400 border-t border-slate-850 pt-2 text-[9px]">
                          <li className="flex items-center gap-1.5">
                            <Check className="text-brand-gold" size={11} />
                            <span>Trade Name & DET Allocation</span>
                          </li>
                          <li className="flex items-center gap-1.5">
                            <Check className="text-brand-gold" size={11} />
                            <span>1 Residency Visa processed</span>
                          </li>
                        </ul>
                      </div>

                      {/* Tier Supreme Global Trust */}
                      <div className="bg-slate-900 border-2 border-brand-gold rounded-xl p-4 space-y-3 relative overflow-hidden shadow-2xl">
                        <div className="absolute top-0 right-0 bg-brand-gold text-brand-blue font-mono font-black text-[7.5px] uppercase tracking-widest px-4 py-1 rotate-12 transform translate-x-3 translate-y-1">
                          Most Picked
                        </div>
                        <h6 className="font-bold text-brand-gold text-[11px] uppercase">Sovereign Asset Foundation</h6>
                        <div className="flex items-baseline gap-1 mt-1 font-mono">
                          <span className="text-[13px] text-white font-extrabold">USD 24,000</span>
                          <span className="text-slate-500 text-[8.5px] uppercase">/ Foundations anchor</span>
                        </div>
                        <ul className="space-y-1 text-slate-350 border-t border-slate-850 pt-2 text-[9px]">
                          <li className="flex items-center gap-1.5">
                            <Check className="text-brand-gold" size={11} />
                            <span>Multi-generational DIFC asset shield</span>
                          </li>
                          <li className="flex items-center gap-1.5">
                            <Check className="text-brand-gold" size={11} />
                            <span>Sovereign Corporate Bank opening</span>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                )}

                {/* WIDGET 4: CAMPAIGN COUNTDOWN TIMER */}
                {activeWidgetTab === "countdown" && (
                  <div className="space-y-4 w-full max-w-md text-center">
                    <span className="bg-brand-gold/10 text-brand-gold px-2 py-0.5 border border-brand-gold/20 rounded font-mono text-[8.5px] uppercase tracking-wider font-bold inline-block mx-auto">
                      Dynamic Countdown Timer
                    </span>
                    <h5 className="text-[12.5px] text-white font-display font-black uppercase tracking-widest leading-normal">
                      Mainland Corporate Tax Exemption Filing Period Ends In:
                    </h5>

                    <div className="grid grid-cols-4 gap-2 font-mono text-center">
                      {[
                        { label: "DAYS", val: liveCountdownMs.days },
                        { label: "HOURS", val: liveCountdownMs.hours },
                        { label: "MINS", val: liveCountdownMs.mins },
                        { label: "SECS", val: liveCountdownMs.secs }
                      ].map((timer, idx) => (
                        <div key={idx} className="bg-slate-900 border border-slate-850 p-2.5 rounded-xl space-y-1 block">
                          <span className="text-[14px] text-brand-gold font-extrabold tracking-tight block leading-none">
                            {String(timer.val).padStart(2, "0")}
                          </span>
                          <span className="text-[7.5px] text-slate-500 font-bold block">{timer.label}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* WIDGET 5: ANIMATED METRICS COUNTER */}
                {activeWidgetTab === "metrics" && (
                  <div className="w-full max-w-md space-y-5 text-center">
                    <span className="bg-brand-gold/10 text-brand-gold px-2 py-0.5 border border-brand-gold/20 rounded font-mono text-[8.5px] uppercase tracking-wider font-bold inline-block mx-auto">
                      Animated Progress Meter & Counter
                    </span>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left font-mono">
                      {/* Counter Widget */}
                      <div className="bg-slate-900 border border-slate-850 p-4 rounded-xl space-y-2 text-center">
                        <span className="text-slate-550 uppercase tracking-widest text-[8.5px] block">Corporates Established</span>
                        <div className="text-[18px] text-brand-gold font-display font-extrabold block">
                          +{counterValue}
                        </div>
                        <button
                          onClick={() => {
                            setCounterValue(prev => prev + 1);
                            setAutoSaveStatus("Incremented metrics statistics counter!");
                          }}
                          className="bg-slate-950 border border-slate-850 hover:border-brand-gold px-3 py-1 rounded text-[8.5px] transition uppercase mx-auto"
                        >
                          Simulate Establishment
                        </button>
                      </div>

                      {/* Progress Bar Widget */}
                      <div className="bg-slate-900 border border-slate-850 p-4 rounded-xl space-y-3 text-left">
                        <div className="flex justify-between items-center text-[9px] text-slate-350">
                          <span>Security Compliance Grade</span>
                          <span className="text-white font-black">{progProgress}%</span>
                        </div>
                        <div className="w-full bg-slate-950 rounded-full h-2 overflow-hidden border border-slate-800">
                          <div className="bg-brand-gold h-full rounded-full transition-all duration-300" style={{ width: `${progProgress}%` }} />
                        </div>
                        <input
                          type="range"
                          min={10}
                          max={100}
                          value={progProgress}
                          onChange={(e) => {
                            setProgProgress(Number(e.target.value));
                            setAutoSaveStatus(`Grade threshold calibrated to: ${e.target.value}%`);
                          }}
                          className="w-full accent-brand-gold cursor-pointer h-1.5"
                        />
                      </div>
                    </div>
                  </div>
                )}

              </div>
            </motion.div>
          )}

          {/* WORKSPACE SEGMENT 5: DEVELOPER & MOTION STUDY (CSS editor, Parallax config, SVG anim) */}
          {activeSegment === "motion_dev" && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
              <div className="border-b border-slate-800 pb-4">
                <h4 className="text-sm font-extrabold text-white uppercase tracking-wider font-display">
                  Developer CSS Codes, Attributes & Entrance Motion Studio
                </h4>
                <p className="text-[10px] text-slate-400">
                  Embed custom CSS code per widget, configure custom input ARIA/Data attributes, and balance viewport-specific parallax variables.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                {/* Micro animation settings and custom keyframes */}
                <div className="lg:col-span-1 bg-slate-950 p-4 rounded-xl border border-slate-850 space-y-4 text-left">
                  <span className="text-[10px] font-mono font-bold text-slate-300 block uppercase border-b border-slate-800 pb-1.5">
                    Entrance & Hover Motion Controls
                  </span>

                  <div className="space-y-1 block">
                    <label className="text-[9px] text-slate-450 uppercase font-mono tracking-widest block font-bold">Entrance Keyframe Animation</label>
                    <div className="grid grid-cols-2 gap-1 text-[9.5px]">
                      {[
                        { id: "fade", label: "Fade In" },
                        { id: "zoom", label: "Zoom Expand" },
                        { id: "slideGrid", label: "Slide Grid" },
                        { id: "rotateCustom", label: "Spin Entrance" }
                      ].map((item) => (
                        <button
                          key={item.id}
                          onClick={() => {
                            setEntranceAnimationType(item.id as any);
                            setAutoSaveStatus(`Default component animation mapped: ${item.label}`);
                          }}
                          className={`py-1 rounded cursor-pointer transition uppercase font-mono text-[9px] ${
                            entranceAnimationType === item.id ? "bg-brand-gold text-brand-blue font-bold" : "bg-slate-900 text-slate-400 border border-slate-850"
                          }`}
                        >
                          {item.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-1 block pt-2 border-t border-slate-850">
                    <label className="text-[9px] text-slate-500 uppercase font-mono tracking-widest block font-bold">Parallax scroll offsets multiplier</label>
                    <div className="flex gap-2 items-center">
                      <input
                        type="range"
                        min={0}
                        max={100}
                        value={parallaxOffsetStrength}
                        onChange={(e) => {
                          setParallaxOffsetStrength(Number(e.target.value));
                          setAutoSaveStatus(`Parallax scrolling strength modulated: ${e.target.value}px`);
                        }}
                        className="flex-1 accent-brand-gold cursor-pointer"
                      />
                      <span className="font-mono bg-slate-900 border border-slate-850 text-white px-2 py-0.5 rounded text-[9px]">
                        {parallaxOffsetStrength}px
                      </span>
                    </div>
                  </div>

                  <div className="space-y-1 block">
                    <label className="text-[9px] text-slate-500 uppercase font-mono tracking-widest block font-bold">Lottie Asset speed multiplier</label>
                    <div className="flex gap-2 items-center">
                      <input
                        type="range"
                        min={0.5}
                        max={3.0}
                        step={0.1}
                        value={lottieSpeedMultiplier}
                        onChange={(e) => {
                          setLottieSpeedMultiplier(Number(e.target.value));
                          setAutoSaveStatus(`Lottie interactive playback synchronized: ${e.target.value}x`);
                        }}
                        className="flex-1 accent-brand-gold cursor-pointer"
                      />
                      <span className="font-mono bg-slate-900 border border-slate-850 text-white px-2 py-0.5 rounded text-[9px]">
                        {lottieSpeedMultiplier}x
                      </span>
                    </div>
                  </div>
                </div>

                {/* Granular per element code fields */}
                <div className="lg:col-span-2 space-y-4 text-left">
                  <div className="bg-slate-950 p-4 rounded-xl border border-slate-850 space-y-4">
                    <span className="text-[10px] font-mono font-bold text-slate-300 block uppercase border-b border-slate-800 pb-1">
                      Per-Element Stylist Sandbox Code Overrides
                    </span>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      
                      <div className="space-y-1 block text-[9.5px]">
                        <label className="text-slate-400 font-mono tracking-wider block">Custom Widget-specific CSS</label>
                        <textarea
                          value={elementSpecificCss}
                          onChange={(e) => setElementSpecificCss(e.target.value)}
                          rows={6}
                          className="w-full bg-slate-900 border border-slate-850 font-mono text-[9px] p-2.5 rounded text-white focus:border-brand-gold focus:outline-none"
                        />
                      </div>

                      <div className="space-y-1 block text-[9.5px]">
                        <label className="text-slate-400 font-mono tracking-wider block">Custom Event Tracking Javascript</label>
                        <textarea
                          value={customNodeJsScript}
                          onChange={(e) => setCustomNodeJsScript(e.target.value)}
                          rows={6}
                          className="w-full bg-slate-900 border border-slate-850 font-mono text-[9px] p-2.5 rounded text-white focus:border-brand-gold focus:outline-none"
                        />
                      </div>

                    </div>

                    <div className="flex gap-2 justify-end">
                      <button
                        onClick={() => {
                          setAutoSaveStatus("Custom scripts evaluated inside operational simulator!");
                          logCMSActivity("Evaluated local custom CSS scripts override", "CSS Customizer");
                        }}
                        className="bg-brand-gold hover:bg-brand-amber text-brand-blue px-3 py-1.5 rounded text-[10px] font-bold uppercase transition"
                      >
                        Apply Code Block
                      </button>
                    </div>
                  </div>

                  {/* Attributes Customizer widget */}
                  <div className="bg-slate-950 p-4 rounded-xl border border-slate-850 space-y-4">
                    <span className="text-[10px] font-mono font-bold text-slate-300 block uppercase border-b border-slate-800 pb-1">
                      Custom HTML & ARIA Attribute Mappings
                    </span>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-[9.5px]">
                      <div className="space-y-1 block">
                        <label className="text-slate-400 uppercase font-mono text-[8px] block">ARIA-Label accessibility Tag</label>
                        <input
                          type="text"
                          value={customAriaLabel}
                          onChange={(e) => setCustomAriaLabel(e.target.value)}
                          className="w-full bg-slate-900 border border-slate-850 rounded px-2 py-0.5 text-slate-200 text-[10.5px] focus:border-brand-gold outline-none"
                        />
                      </div>

                      <div className="p-3 bg-slate-900 border border-slate-850 rounded-lg text-slate-400 leading-relaxed font-mono">
                        <b className="text-white block font-sans text-[9px] mb-1">Resulting React Tag Attribute:</b>
                        aria-label="{customAriaLabel}"<br />
                        data-track-category="VIP Portal Influx"
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            </motion.div>
          )}

          {/* WORKSPACE SEGMENT 6: COLLABORATION, SITE KITS, HEATMAP & SAVE */}
          {activeSegment === "kits_collaboration" && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
              <div className="border-b border-slate-800 pb-4">
                <h4 className="text-sm font-extrabold text-white uppercase tracking-wider font-display">
                  Template Exporters, Site Kits & Collaboration Desk
                </h4>
                <p className="text-[10px] text-slate-400">
                  Export structured layout JSON blocks, apply custom design site-kits, overlay Heatmap click visualizers, and evaluate editor team comments.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 text-left">
                
                {/* Site kits install and exporters */}
                <div className="lg:col-span-1 bg-slate-950 p-4 rounded-xl border border-slate-850 space-y-4 text-[9.5px]">
                  <span className="text-[10px] font-mono font-bold text-slate-300 block uppercase border-b border-slate-800 pb-1.5">
                    Structured Design Exporters
                  </span>

                  <div className="space-y-2 block">
                    <button
                      onClick={triggerThemeExportJSON}
                      className="w-full bg-brand-gold hover:bg-brand-amber text-brand-blue py-2 rounded font-bold uppercase tracking-wider text-center transition cursor-pointer"
                    >
                      Export Theme & Settings JSON
                    </button>
                    
                    <button
                      onClick={() => {
                        setAutoSaveStatus("Injected Dubai Trade Syndicate theme configuration parameters!");
                        logCMSActivity("Imported DET site-kit template", "Client Kit", "success");
                      }}
                      className="w-full bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 py-2 rounded font-bold uppercase tracking-wider text-center transition cursor-pointer"
                    >
                      Install Expat site kit pack
                    </button>
                  </div>

                  <div className="space-y-2 block pt-4 border-t border-slate-850">
                    <span className="text-slate-400 font-mono font-bold uppercase text-[9px] block">Installed Site Kits</span>
                    {activeSiteKits.map(kit => (
                      <div key={kit.id} className="bg-slate-900 border border-slate-850 p-2 rounded flex justify-between items-center text-white">
                        <span>{kit.name}</span>
                        {kit.installed ? (
                          <span className="text-emerald-400 bg-emerald-500/15 border border-emerald-500/25 px-2 py-0.5 rounded text-[8px] font-mono whitespace-nowrap font-bold">
                            CONNECTED
                          </span>
                        ) : (
                          <button
                            onClick={() => {
                              setActiveSiteKits(prev => prev.map(k => k.id === kit.id ? { ...k, installed: true } : k));
                              setAutoSaveStatus(`Successfully applied external asset kit: ${kit.name}`);
                            }}
                            className="bg-slate-950 hover:bg-slate-800 border border-slate-800 hover:border-brand-gold px-2 py-0.5 rounded text-[8.5px] text-slate-350"
                          >
                            Install Kit
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Click heatmap logger */}
                <div className="lg:col-span-2 space-y-4">
                  <div className="bg-slate-950 p-4 rounded-xl border border-slate-850 space-y-3">
                    <div className="flex justify-between items-center border-b border-slate-800 pb-1.5">
                      <span className="text-[10px] font-mono font-bold text-slate-300 uppercase tracking-widest block">
                        Visual diagnostic click tracker heatmap
                      </span>
                      <button
                        onClick={() => {
                          setHeatmapOverlayActive(!heatmapOverlayActive);
                          setAutoSaveStatus(`Toggled live visual click overlays: ${!heatmapOverlayActive}`);
                        }}
                        className={`px-2 py-0.5 font-mono text-[8.5px] rounded tracking-wider uppercase transition border ${
                          heatmapOverlayActive ? "bg-rose-500 text-white border-rose-400" : "bg-slate-900 text-slate-400 border-slate-800"
                        }`}
                      >
                        {heatmapOverlayActive ? "Overlay Active" : "Reveal click logger"}
                      </button>
                    </div>

                    <div 
                      onClick={(e) => {
                        const boundary = e.currentTarget.getBoundingClientRect();
                        const x = Math.round(e.clientX - boundary.left);
                        const y = Math.round(e.clientY - boundary.top);
                        setHeatmapCoordPoints(prev => [...prev, { x, y }]);
                        setAutoSaveStatus(`Recorded interactive click at viewport vector coordinate: [X:${x}px, Y:${y}px]`);
                        logCMSActivity(`Heatmap click mapped in CMS diagnostic ledger: [X:${x}, Y:${y}]`, "Analytical Heatmap");
                      }}
                      className="bg-slate-900 border border-dashed border-slate-800 rounded-xl relative select-none cursor-[url(crosshair,auto)] flex flex-col justify-between p-6 min-h-[160px] text-center hover:border-slate-700 transition"
                    >
                      {heatmapOverlayActive && heatmapCoordPoints.map((pt, idx) => (
                        <span 
                          key={idx}
                          style={{ left: `${pt.x}px`, top: `${pt.y}px` }}
                          className="absolute w-4 h-4 rounded-full bg-rose-500/80 border border-rose-300 blur-[2px] transform -translate-x-1/2 -translate-y-1/2 flex items-center justify-center pointer-events-none"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping" />
                        </span>
                      ))}

                      <div className="space-y-1 z-10 m-auto text-center pointer-events-none text-slate-400 text-[10px]">
                        <Activity size={24} className="text-brand-gold mx-auto animate-pulse" />
                        <span className="font-bold text-slate-350 block uppercase tracking-wider">Simulated Influx Landmark Heatmap Frame</span>
                        <span className="text-[8.5px] font-mono text-slate-500 block">Click inside this border box to plot simulated hot-spots.</span>
                      </div>
                    </div>
                  </div>

                  {/* Collaboration logs and comment lists */}
                  <div className="bg-slate-950 p-4 rounded-xl border border-slate-850 space-y-4">
                    <span className="text-[10px] font-mono font-bold text-slate-300 block uppercase border-b border-slate-800 pb-1.5">
                      SaaS Active Multi-user Collaboration Desk
                    </span>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      
                      {/* Active presence circles */}
                      <div className="md:col-span-1 space-y-2 text-[9.5px]">
                        <span className="text-slate-500 font-mono tracking-wider block font-bold">Typing Co-Writers presence</span>
                        <div className="space-y-1.5 block">
                          {collaborativePresence.map((usr, i) => (
                            <div key={i} className="flex items-center gap-2 bg-slate-900 p-2 rounded border border-slate-850">
                              <span className={`w-2 h-2 rounded-full ${usr.color}`} />
                              <div className="leading-tight shrink-0">
                                <b className="text-white block">{usr.name}</b>
                                <span className="text-[8px] text-slate-500 block">editing: {usr.activeNode}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Comment section */}
                      <div className="md:col-span-2 space-y-2 text-[9.5px]">
                        <span className="text-slate-500 font-mono tracking-wider block font-bold">Design Comments and approvals</span>
                        
                        <div className="space-y-1 max-h-[110px] overflow-y-auto block mb-2 pr-1">
                          {activityComments.map(c => (
                            <div key={c.id} className="bg-slate-900 p-2 rounded border border-slate-850 text-slate-350 leading-normal">
                              <div className="flex justify-between items-center text-[8px] font-mono mb-1 text-slate-400">
                                <b>{c.user}</b>
                                <span>{c.time}</span>
                              </div>
                              <p className="text-[9.5px]">{c.text}</p>
                            </div>
                          ))}
                        </div>

                        <div className="flex gap-1">
                          <input
                            type="text"
                            value={activityNoteInput}
                            onChange={(e) => setActivityNoteInput(e.target.value)}
                            placeholder="Add layout commentary tag..."
                            className="flex-1 bg-slate-900 border border-slate-850 rounded px-2 text-white text-[9.5px] outline-none focus:border-brand-gold"
                          />
                          <button
                            onClick={() => {
                              if (!activityNoteInput.trim()) return;
                              setActivityComments([...activityComments, {
                                id: `c-${Date.now()}`,
                                user: "MSsoft007@gmail.com",
                                text: activityNoteInput.trim(),
                                time: "Just Now"
                              }]);
                              setActivityNoteInput("");
                              setAutoSaveStatus("Fresh workflow commentary tag added!");
                            }}
                            className="bg-brand-gold text-brand-blue font-bold px-3 py-1 rounded text-[9px] uppercase"
                          >
                            Post
                          </button>
                        </div>
                      </div>

                    </div>
                  </div>
                </div>

              </div>
            </motion.div>
          )}

        </div>
      </div>

      {/* COMMAND PALETTE MOCK SEARCH SYSTEM ENGINE Overlays (Ctrl+K) */}
      <AnimatePresence>
        {isCommandPaletteOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-50 flex items-start justify-center p-4 pt-20 font-sans"
          >
            <motion.div 
              initial={{ scale: 0.96, y: -20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.96, y: -20 }}
              className="bg-slate-900 border border-slate-800 p-4 rounded-xl shadow-2xl max-w-lg w-full space-y-4"
            >
              <div className="flex items-center gap-3 bg-slate-950 rounded-lg px-3 py-2 border border-slate-850">
                <Search size={15} className="text-brand-gold" />
                <input 
                  type="text"
                  value={commandQuery}
                  onChange={(e) => setCommandQuery(e.target.value)}
                  placeholder="Type dynamic conditions, fields, off-canvas, sticky..."
                  className="bg-transparent border-none outline-none focus:ring-0 text-slate-100 text-xs placeholder-slate-500 w-full"
                  autoFocus
                />
                <button
                  onClick={() => setIsCommandPaletteOpen(false)}
                  className="text-slate-400 hover:text-white text-[9.5px] font-mono border border-slate-800 px-1.5 py-0.5 rounded leading-none flex items-center justify-center cursor-pointer hover:bg-slate-900"
                >
                  ESC
                </button>
              </div>

              <div className="space-y-1 max-h-[220px] overflow-y-auto block text-left">
                {commandQuery ? (
                  [
                    { title: "Bespoke Multi-generational Assets Protection Structures", route: "gap_matrix" },
                    { title: "Interactive Canvas drag metrics builder", route: "canvas_studio" },
                    { title: "Advanced Positioning Z-index manager", route: "layout_styles" },
                    { title: "Dynamic Shape Dividers & Radial Gradients", route: "layout_styles" },
                    { title: "Countdown Timer clocks and metric progress bars", route: "pro_widgets" },
                    { title: "Custom Javascript click evaluation overrides", route: "motion_dev" }
                  ].filter(c => c.title.toLowerCase().includes(commandQuery.toLowerCase())).length === 0 ? (
                    <div className="text-center py-6 text-slate-500 text-[10px]">
                      No matching indexes found matching context.
                    </div>
                  ) : (
                    [
                      { title: "Bespoke Multi-generational Assets Protection Structures", route: "gap_matrix" },
                      { title: "Interactive Canvas drag metrics builder", route: "canvas_studio" },
                      { title: "Advanced Positioning Z-index manager", route: "layout_styles" },
                      { title: "Dynamic Shape Dividers & Radial Gradients", route: "layout_styles" },
                      { title: "Countdown Timer clocks and metric progress bars", route: "pro_widgets" },
                      { title: "Custom Javascript click evaluation overrides", route: "motion_dev" }
                    ].filter(c => c.title.toLowerCase().includes(commandQuery.toLowerCase())).map((res, i) => (
                      <div 
                        key={i}
                        onClick={() => {
                          setActiveSegment(res.route as any);
                          setIsCommandPaletteOpen(false);
                          setAutoSaveStatus(`Slipped to workspace segment selection: ${res.title}`);
                        }}
                        className="bg-slate-950 border border-slate-850 hover:border-brand-gold p-2.5 rounded-lg flex justify-between items-center cursor-pointer hover:bg-slate-900/40 transition group"
                      >
                        <div className="space-y-0.5">
                          <strong className="text-white text-[11px] block group-hover:text-brand-gold uppercase">{res.title}</strong>
                          <span className="text-[9px] font-mono text-slate-400 uppercase tracking-widest">{res.route} Panel</span>
                        </div>
                        <ChevronRight size={12} className="text-slate-500" />
                      </div>
                    ))
                  )
                ) : (
                  <div className="space-y-3 block p-1.5">
                    <span className="text-[9.5px] uppercase font-mono tracking-wider font-bold text-slate-400 block pb-1 border-b border-slate-800">
                      Bespoke System Directory Indices:
                    </span>
                    <div className="grid grid-cols-2 gap-2 text-[10px]">
                      {[
                        { title: "Interactive Canvas", act: "canvas_studio" },
                        { title: "Advanced positioning", act: "layout_styles" },
                        { title: "Shape Dividers Studio", act: "layout_styles" },
                        { title: "Countdown widget", act: "pro_widgets" },
                        { title: "Animation triggers", act: "motion_dev" },
                        { title: "Expat site kit install", act: "kits_collaboration" }
                      ].map((item, idx) => (
                        <div 
                          key={idx}
                          onClick={() => {
                            setActiveSegment(item.act as any);
                            setIsCommandPaletteOpen(false);
                          }}
                          className="bg-slate-950 hover:bg-slate-900 text-slate-300 hover:text-white p-2 border border-slate-850 rounded cursor-pointer transition flex items-center justify-between"
                        >
                          <span>{item.title}</span>
                          <ChevronRight size={12} className="text-slate-500" />
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
        </AnimatePresence>
      </div>
  );

  // Fallback trigger dupe
  function dupeNodeSimulator() {
    setCanvasElements([...canvasElements, { id: `el-${Date.now()}`, name: "Duplicated Luxury Component Stack", type: "Section" }]);
    setAutoSaveStatus("Element block duplicated to active canvas tree successfully!");
  }
}
