import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Sparkles, 
  Map, 
  Compass, 
  ShieldCheck, 
  Activity, 
  TrendingUp, 
  Smartphone, 
  Languages, 
  CheckCircle, 
  Copy, 
  Search, 
  UserCheck, 
  Building2, 
  Cpu, 
  FileText, 
  ArrowRight, 
  Briefcase, 
  Layers, 
  Sliders, 
  Star, 
  Download,
  Flame,
  Globe,
  Gauge
} from "lucide-react";

interface ThemeConcept {
  id: string;
  name: string;
  arabicName: string;
  tagline: string;
  philosophy: string;
  arabicPhilosophy: string;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  bgColor: string;
  accentHex: string;
  paletteHexes: { name: string; hex: string }[];
  typography: { headings: string; body: string; description: string };
  heroStyle: string;
  animationStyle: string;
  suitableAudience: string;
  conversionStrategy: string;
  modernComponents: string[];
  visualDirection: string;
  
  // Wireframe structural details
  wireframe: {
    header: string;
    hero: string;
    services: string;
    cta: string;
    footer: string;
    mobileStrategy: string;
    rtlAdaptation: string;
  };
  
  // Strategic advantages
  uxAdvantages: string[];
  seoAdvantages: string[];
  leadGenAdvantages: string[];
  
  // Prompts
  imagePrompt: string;
  figmaPrompt: string;
}

const THEME_CONCEPTS: ThemeConcept[] = [
  {
    id: "luxury-uae",
    name: "Luxury UAE Corporate",
    arabicName: "الشركات الإماراتية الفاخرة",
    tagline: "Sovereign Prestige & Regal Legacy",
    philosophy: "Merging traditional sovereign trust with bespoke ultra-high-net-worth aesthetic. Features deep royal navy mixed with physical brushed liquid-gold highlights, micro-textures, and high-altitude luxury imagery.",
    arabicPhilosophy: "دمج الثقة السيادية التقليدية مع جمالية مخصصة للأثرياء. يتميز باللون الكحلي الملكي العميق الممزوج بلمسات ذهبية سائلة، أنسجة دقيقة، وصور فاخرة.",
    primaryColor: "bg-slate-900 border-yellow-500/30 text-yellow-500",
    secondaryColor: "bg-brand-gold",
    accentColor: "text-amber-500",
    bgColor: "from-slate-950 via-slate-900 to-amber-950/20",
    accentHex: "#d4af37",
    paletteHexes: [
      { name: "Sovereign Navy", hex: "#0b132b" },
      { name: "Polished Gold", hex: "#d4af37" },
      { name: "Desert Sand Accent", hex: "#f4ebd0" },
      { name: "Alabaster White", hex: "#fafafa" }
    ],
    typography: {
      headings: "Playfair Display / Serif",
      body: "Inter / Sans-serif",
      description: "Elegant serif paired with tight sans-serif metadata, expressing legacy, power and custom-tailored wealth management."
    },
    heroStyle: "Cinematic, full-width with slow subtle parallax scroll, showcasing futuristic Dubai premium office architectural silhouettes under high-noon glare, overlayed with gold geometric grid patterns.",
    animationStyle: "Slow, theatrical fade-ins, luxurious letter-spacing expansion on hover, and custom liquid-gold fluid canvas ripple effect.",
    suitableAudience: "Sovereigns, Family Offices, Royal Decree establishments, Multinationals seeking Mainland setup in prime UAE towers, and UHNW wealth managers.",
    conversionStrategy: "Premium Private Consultation Scheduler with zero visual clutter. Access is treated as an exclusive boardroom invitation rather than a web submission.",
    modernComponents: ["Brushed Metal Interactive Slider", "Bespoke Royal Escrow Progression timeline", "Premium Concierge Live Gatekeeper Link"],
    visualDirection: "Architectural grandeur, soft leather textures, premium gold metallic reflections, pristine serif headings reflecting absolute state authority.",
    wireframe: {
      header: "Fixed glassmorphic top header with absolute gold-trimmed bottom line, minimal letter-spaced menu, and a glowing 'Exclusive Boardroom Login' gold button.",
      hero: "Subtle dark sand mist background, centered majestic editorial headline in gold, supporting text outlining family wealth structures, and dual premium action selectors.",
      services: "Structured 2x4 grid of polished dark marble cards with brushed gold micro-borders, minimal geometric thin stroke icons, and micro-hover lifting animations.",
      cta: "Full-width gold-accented sand card containing custom signature lines, a telephone number in display serif, and VIP express scheduling inputs.",
      footer: "Four column symmetric layout in onyx gray, highlighting sovereign office credentials, regulatory compliance statement under federal laws, and local telephone contacts.",
      mobileStrategy: "Maintains high-end luxury by switching complex interactive sliders to high-contrast static detail cards. Text remains deeply contrastive with large elegant icons.",
      rtlAdaptation: "Perfect mirror of layout. Arabic text renders in elegant Amiri serif font creating an immediate sense of local state authority and institutional history."
    },
    uxAdvantages: [
      "Ultra-premium prestige immediately targets the 1% family offices.",
      "High visual comfort with dark, gold-accustomed night mode reduce eye fatigue.",
      "Clear visual hierarchy where structural gold buttons guide high-value clicks."
    ],
    seoAdvantages: [
      "Highly specific targeting for long-tail keywords like 'UHNW Dubai setup', 'Royal family office compliance'.",
      "Pristine crawl structure with high text-to-code ratio and structured metadata."
    ],
    leadGenAdvantages: [
      "High trust results in elevated fields completeness.",
      "Integrates effortlessly with premium CRM services like Salesforce Private Client Cloud."
    ],
    imagePrompt: "Premium high-end corporate office in Business Bay Dubai looking out towards Burj Khalifa, shot on hasselblad, luxury gold accents, cinematic lighting, sleek royal navy and brushed gold color grading, corporate wealth executive lounge mood --ar 16:9 --style raw",
    figmaPrompt: "Typography: Playfair Display 64px Bold #gold, Inter 16px Regular #slate-300. Palette: Navy #0b132b, Gold #d4af37, Off-white #fafafa. Components: Soft shadow cards, gold stroke borders 1px, minimalist vector maps."
  },
  {
    id: "big-four",
    name: "Big Four Consulting Style",
    arabicName: "نمط الاستشارات الأربعة الكبرى",
    tagline: "Institutional Precision & Enterprise Standard",
    philosophy: "Clean, corporate, heavily structured and analytical. Promotes absolute authority, risk mitigation, and technical accuracy. Strongly mirrors design assets seen in Deloitte, EY, PwC, and KPMG portals, heavily using technical telemetry visuals and structured case studies.",
    arabicPhilosophy: "نظيف، مؤسسي، منظم للغاية وبنيوي. يروج للمصداقية المطلقة والحد من المخاطر والدقة المهنية مماثلةً لشركات ديلويت وبي دبليو سي وغيرها.",
    primaryColor: "bg-blue-900 border-blue-500/20 text-blue-400",
    secondaryColor: "bg-blue-600",
    accentColor: "text-blue-500",
    bgColor: "from-slate-50 via-white to-slate-100",
    accentHex: "#00a3e0",
    paletteHexes: [
      { name: "Enterprise Navy", hex: "#00205b" },
      { name: "Risk Blue", hex: "#00a3e0" },
      { name: "Telemetry Gray", hex: "#f2f4f7" },
      { name: "Onyx Black", hex: "#1c1c1c" }
    ],
    typography: {
      headings: "Helvetica Neue / Swiss Arial",
      body: "System UI / Sans-serif",
      description: "Highly readable Swiss Neo-grotesque font arrangement that communicates cold institutional efficiency, research authority, and analytical rigor."
    },
    heroStyle: "Split-screen layout: Left contains massive performance data charts, calculated regional statistics and trust ratings; right showcases clear, sharp corporate portraits of legal advisors in professional consulting gear.",
    animationStyle: "Snappy, fast, grid-aligned. Staggered vertical entrances without excessive visual bounce, mimicking real-time data streaming.",
    suitableAudience: "Global enterprise conglomerates, venture capital funds, international entities requiring strict tax compliance, audits, or UAE transfer pricing setup.",
    conversionStrategy: "Technical Consultation Briefing request. Offers free, highly specified regulatory whitepaper downloads in exchange for corporate verified email addresses.",
    modernComponents: ["Interactive Tax & Corporate Restructuring flow diagram", "Live Regional Audit Compliance progress checklist", "Comprehensive PDF Whitepaper Hub"],
    visualDirection: "Bright clinical white spaces, corporate navy blue segments, vivid light blue buttons, sharp 90-degree card angles, extensive reliance on data lists.",
    wireframe: {
      header: "White background, solid thin black bottom border, left-aligned bold corporate logo, extensive multi-column research menus, and a 'Request Briefing' navy button.",
      hero: "Two-column grid, left column has sharp Helvetica title 'Mitigate Tax Exposure in Mainland UAE', description text loaded with technical terms, and a dynamic whitepaper download input field.",
      services: "Clean tabular row list with expand/collapse chevron mechanics, detailing 16 services alongside specific regulatory reference numbers (e.g., UAE Law No. 47 on Corporate Tax).",
      cta: "Light gray telemetry background with a detailed corporate submission form. Includes custom checkboxes for Annual Auditing, AML/CFT compliance, and Economic Substance Regulations.",
      footer: "Dense, structured 5-column index with clear links in gray, detailed global office address list, professional liability disclaimer, and SEC/OECD advisory disclosures.",
      mobileStrategy: "Switches multi-column dynamic data tables into clean accordions. Navigation simplifies to direct phone calls and direct whitepaper PDF dispatch triggers.",
      rtlAdaptation: "Full alignment mirrors. Arabized headers switch to traditional bold Arabic sans fonts, utilizing clean geometric margins that mirror international economic papers."
    },
    uxAdvantages: [
      "Familiar structural logic used by global directors minimizes friction.",
      "No decorative fluff makes reading technical legal criteria exceptionally efficient.",
      "Clear, actionable trust signals backed by prominent data numbers."
    ],
    seoAdvantages: [
      "Incredible SEO weight via highly structured analytical headings (H1, H2, H3).",
      "Includes structured JSON-LD schemes for corporate setup guides."
    ],
    leadGenAdvantages: [
      "Targets enterprise decision-makers who voluntarily supply premium phone contacts.",
      "Qualifies lead value early by requiring corporate domain verification."
    ],
    imagePrompt: "Group of business consultants reviewing financial data screens in modern Dubai DIFC meeting room, daylight, corporate advisory setting, professional dslr, sharp focus, navy blue and cold white corporate design palette --ar 16:9",
    figmaPrompt: "Typography: Helvetica 48px Bold #00205b, Helvetica 14px Regular #333333. Palette: Navy #00205b, Risk-Blue #00a3e0, Background #ffffff. Components: Table lists, sharp border inputs, corporate blue accent icons."
  },
  {
    id: "modern-fintech",
    name: "Modern Fintech Advisory",
    arabicName: "استشارات التكنولوجيا المالية الحديثة",
    tagline: "Algorithmic Corporate Enablement",
    philosophy: "Sleek, digital-first style designed for startup innovators, crypto founders, and VC funds. Heavily utilizes glassmorphism, glowing radial gradients, dark cyber meshes, interactive calculator readouts, and live visual feedback states.",
    arabicPhilosophy: "أسلوب رقمي يستهدف مبتكري التكنولوجيا المالية ومؤسسي العملات المشفرة ورؤوس الأموال الاستثمارية. يستخدم تباينات زجاجية، تدرجات مضيئة، وحاسبات تفاعلية.",
    primaryColor: "bg-cyan-950 border-cyan-500/20 text-cyan-400",
    secondaryColor: "bg-cyan-500",
    accentColor: "text-emerald-400",
    bgColor: "from-slate-950 via-slate-900 to-cyan-950/40",
    accentHex: "#06b6d4",
    paletteHexes: [
      { name: "Cyber Coal", hex: "#090d16" },
      { name: "Neon Cyan", hex: "#06b6d4" },
      { name: "Mint Emerald", hex: "#10b981" },
      { name: "Steel Blue", hex: "#1e293b" }
    ],
    typography: {
      headings: "Space Grotesk / Display Tech",
      body: "JetBrains Mono / Code font",
      description: "Combines futuristic hyper-geometric wide sans display fonts with crisp developer-friendly monospace secondary markers. Expresses instant automation."
    },
    heroStyle: "Immersive dark space with an interactive floating 3D hologram or interactive glowing corporate fee calculator widget on the right that recalculates instantly on slide drag.",
    animationStyle: "Rapid micro-interactions, responsive hover glow borders, bouncy spring animations, and subtle background grid lines fading in and out.",
    suitableAudience: "Sovereign AI enterprises, Web3 protocol operators, algorithmic trading desks, fintech startups, and global software companies expanding to Dubai Hub.",
    conversionStrategy: "Instant Cost Estimation dispatch. Users calculate setup fees in 3 steps and click 'Generate API Setup Key' to receive structured pricing via WhatsApp.",
    modernComponents: ["Dynamic Canvas cost model dynamic output", "Glassmorphic real-time setup fee scheduler", "Verified Crypto & Bank gateway trust widget"],
    visualDirection: "Ultramodern glowing radial spotlights, thick frosted blurred cards, high-contrast neon teal border guidelines over micro dots grids.",
    wireframe: {
      header: "Floating semi-transparent rounded pill header centered at the top of the viewport, styled with thin glowing neon cyan borders and miniature icon action labels.",
      hero: "Subtle cyber grid background, glowing spotlight centering the headline 'Deploy UAE Corporate Infrastructure', supporting mono lines, and massive cyan calculator slider.",
      services: "Bento-grid styled cards showing modern crypto license, sandbox setups, offshore integrations, and VC seed-round compliance, complete with mock interactive statistics.",
      cta: "Deep coal black card with a glowing mint borders. Users input their email to instantly receive an automatic WhatsApp API key with ready-to-run setup checklists.",
      footer: "Tech-focused, minimalist grid presenting open-source setup repos, real-time platform system status indicator (e.g. 'All UAE DED API connections online'), and discord links.",
      mobileStrategy: "Maintains full-screen glassmorphic vibe by prioritizing single-column layout. Form interactive calculator slides smoothly across touch screens.",
      rtlAdaptation: "The tech-themed Space Grotesk flips seamlessly into geometric, modern Arabic typography with sharp corporate line tracking and mirrored neon icons."
    },
    uxAdvantages: [
      "Exceptional visual engagement for the modern tech-savvy entrepreneur.",
      "Calculator yields instant values, preventing users from bouncing out.",
      "Clear feedback loops create a feeling of advanced automated systems."
    ],
    seoAdvantages: [
      "Dominates rankings for high-tech setups, blockchain license keyword nodes.",
      "Vastly superior Core Web Vitals optimization due to lightweight CSS structures."
    ],
    leadGenAdvantages: [
      "Generates continuous hot leads using the interactive slider calculator tool.",
      "Syncs directly with dynamic automation tools like Zapier, HubSpot, or ActiveCampaign."
    ],
    imagePrompt: "Futuristic digital interface of stock market advisory dashboard, holographic corporate setup modules, business bay neon view in high background blur, glowing cyan and green cybernetic color theme --ar 16:9",
    figmaPrompt: "Typography: Space Grotesk 56px Bold #cyan, JetBrains Mono 14px Medium. Palette: Coal #090d16, Cyan #06b6d4, Emerald #10b981. Components: Glassmism borders, radial glow effects, sliding calculator handles."
  },
  {
    id: "gov-compliance",
    name: "Government & Compliance Theme",
    arabicName: "موضوع الحكومة والامتثال والتشريعات",
    tagline: "Federal Authority & Sovereign Governance",
    philosophy: "Constructed to reflect the look, feel, and weight of official UAE federal institutions (like Dubai Economy, Ministry of Finance, or ADGM). Heavily stresses official seals, legal protocols, ministerial decree cross-references, and high-security compliance logs.",
    arabicPhilosophy: "مصمم ليعكس مظهر وثقل المؤسسات الاتحادية الرسمية في الإمارات (مثل اقتصادية دبي أو وزارة المالية). يركز على الرموز الرسمية والبروتوكول القانوني.",
    primaryColor: "bg-emerald-950 border-emerald-500/30 text-emerald-400",
    secondaryColor: "bg-emerald-700",
    accentColor: "text-emerald-500",
    bgColor: "from-emerald-950/20 via-slate-900 to-slate-950",
    accentHex: "#10b981",
    paletteHexes: [
      { name: "Federal Emerald", hex: "#064e3b" },
      { name: "Imperial Gold", hex: "#d4b26f" },
      { name: "Prestige Crest White", hex: "#faf5eb" },
      { name: "Stone Gray", hex: "#374151" }
    ],
    typography: {
      headings: "Cinzel / Editorial Serif",
      body: "Spectral / Serif or Inter",
      description: "Uses a highly imposing classic roman editorial serif pairing, reflecting sovereign regulatory laws, certified documents, and ancient diplomatic decree weight."
    },
    heroStyle: "Centered, symmetric, deeply ceremonial. Emblazoned with a master gold institutional geometric emblem or crest, flanked by federal-standard corporate declarations.",
    animationStyle: "Stately, deliberate, page-reveal sliding animations. Elements fade in symmetrically from both sides, representing legislative balance.",
    suitableAudience: "Established global corporations, defence holding groups, federal service tender applicants, security enterprises, and joint-ventures seeking direct government licensing.",
    conversionStrategy: "Official Executive Clearance Audit request. High barrier to entry qualifies actual applicants by requiring valid Trade License uploads or registry lookups.",
    modernComponents: ["Federal Compliance Audit Ledger console", "Official Ministry Regulation lookup feed", "Direct PRO Sovereign Liaison secure booking system"],
    visualDirection: "Symmetric layouts, deep imperial emerald accents, luxury heavy paper surfaces, gold metal stamps, official government-seal-inspired graphics.",
    wireframe: {
      header: "Traditional, broad emerald bar at the top, a prominent display of sovereign advisory credentials, symmetric bilingual English/Arabic navigation columns, and secure state login portals.",
      hero: "Deep emerald and cream beige textured canvas, majestic central crest, bold editorial title 'Sovereign Legal Clearances & UAE Mainland Formations', solid gold submit buttons.",
      services: "Organized as legal charter scrolls, detailing high-level services (UBO Audits, Corporate Bank Clearances, Federal Trade Allocations) under specific executive laws.",
      cta: "Textured paper panel framing a secure 'Corporate Registry Verification' tool, with a security verification code captcha and formal institution sign-offs.",
      footer: "Expansive sovereign block containing official disclaimers, Ministry and Det clearance license numbers, physical location keys inside UAE Government Complexes, and security seals.",
      mobileStrategy: "Preserves the institutional prestige by maintaining symmetrical grid borders. Replaces heavy decorative background seals with highly legible bold gold text line headers.",
      rtlAdaptation: "The optimal canvas for Arabic RTL. Arabic language acts as the primary layout driver, utilizing classic Naskh or Amiri typography that mimics official ministerial letters."
    },
    uxAdvantages: [
      "Installs an absolute, unbreakable sense of state authority and security.",
      "Superb reading flow using established administrative fonts.",
      "Eliminates fear, uncertainty, and doubt (FUD) regarding compliance checks."
    ],
    seoAdvantages: [
      "Strong domain authority association using citations from UAE Ministry of Industry, DED, etc.",
      "Highest relevance score for highly searched government licensing legal terms."
    ],
    leadGenAdvantages: [
      "Captures high-value executives who require direct government liaison.",
      "Leads are immediately routed with deep priority status codes."
    ],
    imagePrompt: "Symmetric view of administrative government palace in Abu Dhabi, intricate Islamic geometry patterns, gold accents, professional legal architectural photograph, emerald green evening color grading --ar 16:9",
    figmaPrompt: "Typography: Cinzel 40px Bold #d4b26f, Inter 14px Medium #cbd5e1. Palette: Emerald #064e3b, Ivory #faf5eb, Gold #d4b26f. Components: Fine double border lines, decorative geometric frames, circular authority stamps."
  },
  {
    id: "black-gold",
    name: "Premium Black & Gold Executive Theme",
    arabicName: "سمة التنفيذي باللونين الأسود والذهبي الفاخر",
    tagline: "Uncompromised Executive Dominance",
    philosophy: "The absolute zenith of selective elite services. A fully custom dark mode design optimized for mobile displays. Highlights exclusivity, luxury corporate concierge setup, VIP airport transport alignment, and direct personal legal advocate allocations.",
    arabicPhilosophy: "ذروة الخدمات الانتقائية للنخبة. تصميم مخصص للوضع الداكن الممتاز للجوال. يسلط الضوء على الحصرية، والكونسيرج، والتواصل المباشر مع خبراء ذوي النفوذ.",
    primaryColor: "bg-black border-yellow-600/30 text-yellow-500",
    secondaryColor: "bg-yellow-600",
    accentColor: "text-amber-500",
    bgColor: "from-black via-zinc-950 to-neutral-900",
    accentHex: "#c5a880",
    paletteHexes: [
      { name: "Absolute Pitch Black", hex: "#000000" },
      { name: "Liquid Champagne Gold", hex: "#c5a880" },
      { name: "Onyx Charcoal", hex: "#171717" },
      { name: "Warm Amber Glow", hex: "#f59e0b" }
    ],
    typography: {
      headings: "Playfair Display / Serif",
      body: "Montserrat / Modern Sans",
      description: "Pairs dramatic high-stature classic serif headlines with ultra-clean wide sans-serif typography, projecting ultimate wealth, power, and high-altitude exclusivity."
    },
    heroStyle: "Minimalist, immersive black layout featuring a subtle, extremely premium video loop of gold fluid lines moving across an obsidian stone face, showcasing sleek typography.",
    animationStyle: "Ultra-smooth liquid transition curves, slow elegant card expansions on hover, and gorgeous custom mouse trace glowing gold particle ripples.",
    suitableAudience: "Billionaire tech founders, private equity partners, luxury brand holding groups, high-end real estate syndicates, and sovereign family offices.",
    conversionStrategy: "Direct, high-barrier personal consultation request. Bypasses general intake questionnaires entirely in favor of an instant 'Private Courier Contact' setup option.",
    modernComponents: ["Custom VIP Concierge Interactive Matrix", "Prestige Black Gold Setup Tier Slider", "Direct encrypted Telegram CEO Channel link"],
    visualDirection: "Sleek pitch black backgrounds, warm subtle ambient gold drop shadows, razor thin luxury champagne line separations, premium dark metal textures.",
    wireframe: {
      header: "Absolute minimal black navigation header containing a simple gold logo, only three core links (Legacy, Portfolios, Secure Portal), and a solid gold button marked 'VIP Council Intake'.",
      hero: "Stunning minimalist obsidian canvas centring 'Exclusive Corporate Legacy in Dubai'. Only a single input for personal director direct phone number.",
      services: "Symmetric bento blocks with thin glowing gold card borders. Explains high-luxury setup concepts like Dual Mainland/Offshore Holdings, Private Jet Registries, and Sovereign Land Allocations.",
      cta: "Framed luxury onyx card with golden sand background elements, requesting the client's corporate name and direct secure advisor callback hours.",
      footer: "Elegant, low-contrast small charcoal block displaying corporate entity headquarters, licensed sovereign numbers, and private advisory office contacts.",
      mobileStrategy: "Looks breathtaking on premium OLED screens. Uses dark charcoal containers to structure visual rows, keeping typography huge and highly legible.",
      rtlAdaptation: "Arabic text displays in premium Amiri calligraphy overlays, placing gold decorative lines at the margin boundaries to emphasize royalty and institutional legacy."
    },
    uxAdvantages: [
      "Maximum luxury design builds unparalleled emotional prestige.",
      "Dark first architecture saves up to 40% battery on client OLED screens.",
      "Minimalist layouts drastically lower cognitive load and drive focus."
    ],
    seoAdvantages: [
      "Secures ranking dominances for VIP search strings like 'Dubai luxury corporate setup', 'ADGM premium family office'.",
      "Remarkably lightweight structure ensures instant index loads on mobile."
    ],
    leadGenAdvantages: [
      "Highly selective positioning drives high-intent lead conversions.",
      "Qualifies high-net-worth clients instantly by removing standard low-cost branding."
    ],
    imagePrompt: "Luxury absolute black leather wallet with polished gold designer card, dark slate background, ambient warm lighting, luxury marketing photography, elite aesthetic --ar 16:9",
    figmaPrompt: "Typography: Playfair Display 60px Regular #c5a880, Montserrat 14px Medium #e5e5e5. Palette: Velvet Black #000000, Champagne #c5a880, Onyx #171717. Components: 1px fluid borders, warm blurred radial gold stars."
  },
  {
    id: "dubai-future",
    name: "UAE Future Vision Theme",
    arabicName: "موضوع رؤية الإمارات للمستقبل",
    tagline: "Next-Gen Sovereign Business Architecture",
    philosophy: "Inspired directly by the Dubai Future Foundation, Museum of the Future, and COP standards. Celebrates AI acceleration, biometric enterprise setup, dynamic eco-compliance, and sovereign technopolis frameworks.",
    arabicPhilosophy: "مستوحى من مؤسسة دبي للمستقبل ومتحف المستقبل. يحتفل بتسريع الذكاء الاصطناعي والامتثال البيئي والديناميكي وتأسيس المنشآت الذكية.",
    primaryColor: "bg-indigo-950 border-indigo-500/30 text-indigo-400",
    secondaryColor: "bg-indigo-500",
    accentColor: "text-purple-400",
    bgColor: "from-slate-950 via-slate-900 to-indigo-950/30",
    accentHex: "#6366f1",
    paletteHexes: [
      { name: "Future Void", hex: "#070814" },
      { name: "Visionary Purple", hex: "#a855f7" },
      { name: "Dynamic Indigo", hex: "#6366f1" },
      { name: "Glow White", hex: "#f8fafc" }
    ],
    typography: {
      headings: "Outfit / Geometric Display",
      body: "Plus Jakarta Sans / Sans-serif",
      description: "Utilizes highly technological, hyper-geometric rounded sans-serif font pairings that capture high-velocity innovation, futuristic startup clusters, and digital acceleration."
    },
    heroStyle: "A breathtaking full-screen dynamic network simulation canvas showing nodes mapping instantly across of digitized virtual globes representing global trade lanes connecting directly to Dubai.",
    animationStyle: "Continuous orbit paths, dynamic glow shifts, particle lines linking on coordinate clicks, and energetic horizontal swipe transitions.",
    suitableAudience: "Enterprise level AI creators, robotic platforms, clean-tech holding companies, advanced hardware startups, and VC-backed super-apps establishing operations in Dubai.",
    conversionStrategy: "Dynamic Project Simulation. Users submit their futuristic business concept, and our system automatically models the suitable special economic zone and potential grant allocations.",
    modernComponents: ["AI-Powered Freezone Zone Matching Grid", "Real-Time Project Setup Progression Node Map", "Interactive Silicon Valleys connection pipeline"],
    visualDirection: "Curved futuristic layouts, dynamic neon purple spotlight halos, glowing node dots, mesh background structures, high-altitude technical diagrams.",
    wireframe: {
      header: "Floating curved glassmorphic top menu showcasing automatic real-time coordinate displays, translation indicators, and a neon purple 'Initiate Venture Build' button.",
      hero: "Stellar mesh grid canvas, deep purple spotlight, giant futuristic headline 'Architect Your Sovereign Project In Dubai', dynamic node maps floating alongside input fields.",
      services: "Responsive grid of circular neon icons, showcasing next-gen business set up domains (Biotech Labs, Tech Sandbox Registries, Carbon-Neutral Holdings, Web3 Consortia).",
      cta: "Staggered futuristic layout displaying global connectivity statistics, with a glowing multi-input field to match high-tech projects to specialized special zones.",
      footer: "Bilingual tech index detailing direct API connect links to sovereign portals, environmental compliance scores, and spatial directions inside D3 or Dubai Tech Park.",
      mobileStrategy: "Keeps the continuous particle glow as a light background element, prioritizing solid readable structural boxes for fast mobile scrolling.",
      rtlAdaptation: "The geometric Outfit heading adapts flawlessly to modern, digital-first Arabic fonts with sleek spatial tracking and aligned future emblems."
    },
    uxAdvantages: [
      "Stretches emotional visual excitement for high-value innovators.",
      "Interactive zone matching speeds up cognitive route decision times.",
      "Creates an immediate association with Dubai’s top-tier tech accelerators."
    ],
    seoAdvantages: [
      "Captures top search ranks for next-gen setups like 'Dubai AI setup zone', 'COP climate startup license'.",
      "Heavily detailed semantic keywords generate strong organic reference nodes."
    ],
    leadGenAdvantages: [
      "Attracts elite tech founders with highly valued corporate setup blueprints.",
      "Accelerates onboarding operations by collecting tech specs early."
    ],
    imagePrompt: "Futuristic Dubai smart city skyline, advanced flying logistics drones, dynamic network grid lines, sunset, hyper-detailed commercial tech illustration, magenta and deep purple tones --ar 16:9",
    figmaPrompt: "Typography: Outfit 60px Bold #purple, Plus Jakarta Sans 14px Regular #f1f5f9. Palette: Dark Void #070814, Violet #a855f7, Indigo #6366f1. Components: Rounded cyber card meshes, glowing cursor halos."
  },
  {
    id: "international-invest",
    name: "International Investment Advisory Theme",
    arabicName: "موضوع استشارات الاستثمار الدولي",
    tagline: "Cross-Border Wealth & Sovereign Allocation",
    philosophy: "Designed specifically to appeal to international foreign direct investments (FDI). Emphasizes global connectivity, international trade routes, multiple jurisdiction assets (ADGM, DIFC, Caymans, Singapore) under structured global portfolios.",
    arabicPhilosophy: "مصمم خصيصاً لجذب الاستثمارات الأجنبية المباشرة وتسهيل التجارة العالمية. يركز على تيسير تدفق رءوس الأموال وبناء محافظ دولية مهيكلة.",
    primaryColor: "bg-slate-900 border-slate-700 text-brand-gold",
    secondaryColor: "bg-slate-700",
    accentColor: "text-amber-500",
    bgColor: "from-slate-900 via-slate-950 to-emerald-950/20",
    accentHex: "#d4af37",
    paletteHexes: [
      { name: "Deep Abyssal Blue", hex: "#0a192f" },
      { name: "Sovereign Gold Accent", hex: "#cbd5e1" },
      { name: "FDI Emerald Glow", hex: "#059669" },
      { name: "Mist Gray", hex: "#64748b" }
    ],
    typography: {
      headings: "Merriweather / Serif",
      body: "Open Sans / Modern Sans",
      description: "Combines warm, highly professional academic editorial serifs with extremely clean, open-spaced geometric sans-serif, reflecting financial credibility and corporate heritage."
    },
    heroStyle: "Interactive vector world map with pulsating glowing nodes indicating global capital flight routes connecting direct to UAE Mainland & Freezone centers.",
    animationStyle: "Smooth geographic flight paths mapping on hover, map zooming effects, and gradual staggered data-set displays.",
    suitableAudience: "Global investment bankers, cross-border corporate attorneys, foreign conglomerates, agricultural tech groups, and sovereign trust managers.",
    conversionStrategy: "Corporate Portfolio Feasibility Check. Capital allocators input their investment size and sectors, receiving custom regional corporate structure suggestions.",
    modernComponents: ["Interactive Cross-Border Capital Route Simulator", "Global Portfolio Setup Matrix comparison chart", "Live UAE FDI regulatory policy feed"],
    visualDirection: "Polished geopolitical world maps, warm slate backgrounds with faint silver vector lines, glowing green fdi flow channels, clean serif layouts.",
    wireframe: {
      header: "Clean navy background bar with direct global jurisdiction selector drop-downs (UAE, UK, Cayman, HK), secure multi-lingual toggles, and direct PRO dial icons.",
      hero: "Vast dark blue background holding interactive global vector maps. Aligned left is Merriweather heading 'Gateway to Middle-East Sovereign Integration', supported by inputs.",
      services: "Symmetric vertical block layouts listing detailed FDI modules (ADGM Asset Trusts, Dual-License Mainland Formations, Cross-Border Capital Operations, GCC Licensing).",
      cta: "Comprehensive capital allocation check tool, capturing foreign corporate asset sizes, sector demands, and secure corporate callback coordinates.",
      footer: "Dense compliance layout disclosing active international regulatory registries, OECD CRS filing disclosures, UAE regulatory compliance clearances, and regional maps.",
      mobileStrategy: "Simplifies world map into clean, interactive capital destination lists. Ensures smooth, touch-friendly dropdown selections for quick mobile use.",
      rtlAdaptation: "Layout cleanly aligns to standard RTL. Aligned text is placed in majestic Arabic editorial typography, showcasing map paths running gracefully from east to west."
    },
    uxAdvantages: [
      "Provides instant clarity regarding cross-border corporate restructuring options.",
      "Interactive maps maintain high-fidelity engagement for foreign planners.",
      "Clear visual indicators support complex multi-jurisdictional navigation."
    ],
    seoAdvantages: [
      "Excellent semantic keyword indexing for FDI setups and offshore holding structures.",
      "High relevance target matches for 'cross-border corporate setups Dubai', 'FDI UAE regulatory'."
    ],
    leadGenAdvantages: [
      "Attracts premium multinational corporate leads seeking massive capital setups.",
      "Gathers detailed project complexity metrics prior to client onboarding calls."
    ],
    imagePrompt: "Polished stylized glowing world map projection display screen, deep gold and teal flight lines connecting Dubai to Europe and Asia, corporate investment hub --ar 16:9",
    figmaPrompt: "Typography: Merriweather 52px Regular #d4af37, Open Sans 15px Regular #cbd5e1. Palette: Navy Void #0a192f, Soft Mist #64748b, FDI Green #059669. Components: Vector world map nodes, tabular comparison structures."
  },
  {
    id: "scandinavian-minimal",
    name: "Minimalist Scandinavian Corporate",
    arabicName: "سمة الشركات الاسكندنافية المبسطة",
    tagline: "Pristine Simplicity & Absolute Clarity",
    philosophy: "Based deeply on clean, breathable design, generous negative spaces, ultra-modern sans-serif typography, and zero decorative noise. Promotes transparency, rapid document workflows, and modern structural elegance.",
    arabicPhilosophy: "مبني على البساطة والمساحات البيضاء المريحة، والخطوط الحديثة والوضوح المطلق. يروج للشفافية الفائقة والاتصال السريع الخالي من التعقيد.",
    primaryColor: "bg-white border-zinc-200 text-zinc-900",
    secondaryColor: "bg-zinc-900",
    accentColor: "text-zinc-650",
    bgColor: "from-white via-zinc-50 to-zinc-100",
    accentHex: "#18181b",
    paletteHexes: [
      { name: "Pristine White", hex: "#ffffff" },
      { name: "Nordic Charcoal", hex: "#18181b" },
      { name: "Eco Sand Gray", hex: "#f4f4f5" },
      { name: "Soft Linen Beige", hex: "#e4e4e7" }
    ],
    typography: {
      headings: "Inter / Bold Geometric Sans",
      body: "Inter / Regular Sans",
      description: "Uses a single, highly refined modernist type system (Inter) across all sizes, utilizing varying bold weights and spacious line heights to express elite precision and clean corporate architecture."
    },
    heroStyle: "Extremely breathable, white-space first layout. Centered black typography with a direct, single input field for swift corporate onboarding.",
    animationStyle: "Minimalist, organic linear vertical motion. Subtle ease-out card slips that react dynamically to vertical scroll without noise.",
    suitableAudience: "Modern digital nomads, tech partners, European advisory companies, creative agencies, and startups seeking zero complexity.",
    conversionStrategy: "Instant onboarding kickoff. Users input their contact and receive a pristine, 3-step setup layout directly in their email.",
    modernComponents: ["Prinsiple minimalist setup cost calculator", "Highly breathable structured document vault timeline", "Zero-fluff modern billing grid"],
    visualDirection: "Bright off-white spaces, dark charcoal border structures, generous line heights, custom modernist vector lines, and subtle drop shadows.",
    wireframe: {
      header: "Ultra-clean white header bar, thin zinc borders, left-aligned standard black logo, simple raw flat navigation items, and a solid black 'Start Formation En' button.",
      hero: "Huge breathable white canvas, bold black title 'Business Formation, Reimagined.', simple supporting lines, and an elegant input field with a solid black key action button.",
      services: "Clean vertical rows with bold headlines and minimal technical text outlines, highlighting 16 key setup modules with pristine negative spaces.",
      cta: "Beige sand-colored block displaying direct input forms for corporate names, with minimal gray inputs and a massive, rounded solid black button.",
      footer: "Minimalist four-column flat gray index including clear legal disclaimers, license codes, registration addresses in Business Bay, and neat email addresses.",
      mobileStrategy: "Provides unmatched mobile speeds due to absolute zero graphic weight. Layout lines adapt cleanly to high contrast OLED reading panes.",
      rtlAdaptation: "Adapted seamlessly. Geometric sans lines mirror beautifully into ultra-modern, clean Arabic sans, maintaining high breathing rooms and clean black-ink styling."
    },
    uxAdvantages: [
      "Incredible readability reduces eye strain to virtually zero.",
      "Clear, upfront pricing options remove user suspicion.",
      "Extremely fast load speeds improve general site interaction metrics."
    ],
    seoAdvantages: [
      "Flashest load times secure top-tier organic web core vitals indexing status.",
      "Clean, semantic DOM layout facilitates rapid automated search crawl sweeps."
    ],
    leadGenAdvantages: [
      "Attracts modern, sophisticated project owners who hate standard corporate sales noise.",
      "Drives elevated conversions using simple, fast, and transparent forms."
    ],
    imagePrompt: "Bright modern minimalist open-space office, oak wood table, crisp daylight, high-end scandinavian architectural vibe, clean minimalist photography, off-white and cool grey tones --ar 16:9",
    figmaPrompt: "Typography: Inter 56px Extra Bold #18181b, Inter 14px Regular #52525b. Palette: White #ffffff, Nordic Charcoal #18181b, Sand Gray #f4f4f5. Components: Thin borders 1px #e4e4e7, sharp 4px rounded corners."
  },
  {
    id: "ai-advisory",
    name: "AI-Powered Business Consultancy Theme",
    arabicName: "سمة الاستشارات المدعومة بالذكاء الاصطناعي",
    tagline: "Automated Sovereign Onboarding",
    philosophy: "Combines classic enterprise advisory with real-time AI automation. Emphasizes instant AI setups, smart corporate zone mapping, custom-trained regulatory models, and dynamic compliance monitoring tools.",
    arabicPhilosophy: "يجمع بين الاستشارات التقليدية والأتمتة الذكية والذكاء الاصطناعي التوليدي. يركز على تيسير مسار تأسيس الرخص فورياً ومراقبة الامتثال تلقائياً.",
    primaryColor: "bg-violet-950 border-violet-500/30 text-violet-400",
    secondaryColor: "bg-violet-500",
    accentColor: "text-purple-400",
    bgColor: "from-slate-950 via-slate-900 to-violet-950/30",
    accentHex: "#8b5cf6",
    paletteHexes: [
      { name: "Deep AI Purple", hex: "#1e1b4b" },
      { name: "Interactive Violet", hex: "#8b5cf6" },
      { name: "Electric Purple Accent", hex: "#d8b4fe" },
      { name: "Charcoal Dark", hex: "#0f172a" }
    ],
    typography: {
      headings: "Satoshi / Modern Geometric Sans",
      body: "JetBrains Mono / Code font",
      description: "Combines ultra-modern, crisp geometric sans display headlines with clean technical monospace code indicators, expressing high automation, AI training, and technical precision."
    },
    heroStyle: "Interactive corporate AI portal setup. Features a live chat widget in the hero section that answers complex UAE set up questions instantly.",
    animationStyle: "Continuous glowing data orbits, animated typing states, floating code snippets, and active state transitions.",
    suitableAudience: "Venture-backed builders, global SaaS operators, tech founders expanding to UAE, and Web3 protocol managers.",
    conversionStrategy: "Interactive Chat Kickoff. Users interact with the AI assistant, which automatically qualifies the project and requests booking details.",
    modernComponents: ["Sovereign Compliance AI Chat Box", "Dynamic Special Economic Zone Matcher", "Live AI Regulatory Policy tracker"],
    visualDirection: "Sleek dark mode canvases, glowing deep violet halos, sharp neon visual borders, dynamic code screens indicating real-time file parsing.",
    wireframe: {
      header: "Floating rounded translucent bar at the top, glowing violet accents, automatic system status, and a 'Start AI Pilot' button.",
      hero: "Sleek dark purple spotlight background, displaying modern headline 'Launch Your UAE Enterprise Powered By AI', supporting tech tags, and a live AI chat widget.",
      services: "Responsive grid of modern cards with fine glowing violet borders, showcasing direct setup options like Automated Freezone Filings, Biotech Compliance, etc.",
      cta: "Full-width dynamic dark violet card containing a live zone mapping engine, prompting for sector keywords and email.",
      footer: "Tech-focused, minimalist four-column layout presenting API repo options, system uptime indicators, and direct developer links.",
      mobileStrategy: "Optimizes the AI Chat box for full-screen mobile views, allowing touch keyboard interaction and smooth screen scaling.",
      rtlAdaptation: "Fully mirrors layout grids. Modern Arabic geometric typography maintains clean borders and clean bilingual digital accents."
    },
    uxAdvantages: [
      "Provides instant answers to complex setup queries, reducing user search times.",
      "High visual engagement with smart interactive elements.",
      "Elevates tech brand trust among VC and technology builders."
    ],
    seoAdvantages: [
      "Dynamic data-driven content keeps users engaged, raising average dwell sessions.",
      "High relevance scores for terms like 'automated business advisory Dubai', 'AI compliance'."
    ],
    leadGenAdvantages: [
      "High lead output using real-time conversational qualifying mechanics.",
      "Routes customer data with precise segment metadata flags directly to CRMs."
    ],
    imagePrompt: "Advanced smart terminal dashboard processing complex corporate registry documents, glowing dark violet and cyan lights, high-tech glassmorphic elements --ar 16:9",
    figmaPrompt: "Typography: Satoshi 54px Bold #violet, JetBrains Mono 14px Medium #slate-300. Palette: Dark Void #0f172a, Violet #8b5cf6, Neon light #d8b4fe. Components: Interactive chat modules, mesh gradients, glowing borders."
  },
  {
    id: "elite-signature",
    name: "Elite Core Signature Theme",
    arabicName: "سمة إيليت كور الخاصة والحصرية",
    tagline: "The Sovereign Standard of Middle East advisory",
    philosophy: "A completely custom, ultra-exclusive signature brand identity that redefines regional setup advisory. Merges massive historical stability with next-gen high-altitude client portals. Uses deep obsidian charcoal, rich royal ivory brass, and thin glowing emerald telemetry accents.",
    arabicPhilosophy: "هوية تجارية مخصصة وفائقة الحصرية تعيد تعريف الاستشارات في المنطقة. تجمع بين الاستقرار التاريخي الهائل وبوابات العملاء عالية الارتفاع.",
    primaryColor: "bg-slate-950 border-brand-gold text-brand-gold",
    secondaryColor: "bg-amber-950/40",
    accentColor: "text-amber-500",
    bgColor: "from-slate-950 via-slate-900 to-amber-950/10",
    accentHex: "#d4af37",
    paletteHexes: [
      { name: "Obsidian Slate", hex: "#0c0e14" },
      { name: "Royal Alabaster Ivory", hex: "#faf6f0" },
      { name: "Burnished Gold Brass", hex: "#bfa16f" },
      { name: "Sovereign Emerald Accent", hex: "#0da678" }
    ],
    typography: {
      headings: "Outfit / Bold Geometric",
      body: "Inter / Clean Sans-serif",
      description: "Combines next-gen sharp geometric displays with highly legible workspace typography, striking a pristine balance between historic state authority and futuristic digital boardroom efficiency."
    },
    heroStyle: "Cinematic centered bento dashboard view presenting our live UAE market setups counters, economic registry API status feeds, and a secure client executive login port.",
    animationStyle: "Continuous organic scale expansions, staggering menu list slides, and beautiful interactive SVG vector path glow outlines.",
    suitableAudience: "Established global multinationals, defense organizations, premier web tech holdings, and ultra-high-net-worth sovereign family offices expanding to UAE.",
    conversionStrategy: "Dual Intake: Executive Portal Access Registration + Express Secure Boardroom Call schedule. Highly personalized onboarding.",
    modernComponents: ["Live Economic Registry Connected Status indicator", "Sovereign Executive Timeline setup portal", "Interactive Federal Corporate Tax simulation hub"],
    visualDirection: "Curved sleek card cuts, glowing thin emerald status points, rich burnished brass boundaries, pristine high-altitude Dubai high-noon imagery.",
    wireframe: {
      header: "Sleek, slim floating header locked at the top, utilizing custom brass inner lines, secure Arabic translation controls, and a solid glowing 'Executive Ingress' emerald button.",
      hero: "Majestic centered layout showing real-time UAE setup stats counters on the left, an interactive secure boardroom credentials login module on the right, and sleek bold typography.",
      services: "Symmetric vertical blocks detailing specialized corporate setups (ADGM Arbitrations, Offshore Wealth Trusts, VIP Mainland Passports, Sovereign Land Allocations).",
      cta: "Full-width dark obsidian block presenting secure onboarding registration inputs, framed with thin glowing emerald guidelines.",
      footer: "Premier four-column layout displaying authorized legal setup codes, spatial maps to corporate offices in Dubai Business Bay, and direct counselor dial keys.",
      mobileStrategy: "Retains high-end premium prestige by prioritizing bento layouts. Minimizes text rows into clean, high-contrast, beautiful actionable cards.",
      rtlAdaptation: "Perfect mirror of layout arrays. High-end modern Arabic calligraphy elements align gracefully to standard RTL columns with mirrored gold icons."
    },
    uxAdvantages: [
      "Establishes a distinctive and memorable brand aesthetic that clearly sets Elite Core apart.",
      "Bento layouts present high-density trust indicators clearly and modernly.",
      "Live status feeds offer continuous confirmation of regional corporate competence."
    ],
    seoAdvantages: [
      "Highly specific semantic structures dominate executive searches for UAE business setups.",
      "Superior site speed and clean structural assets yield elite organic crawl rankings."
    ],
    leadGenAdvantages: [
      "Drives hot conversions by offering instant simulated portal access.",
      "Gathers high-value corporate setup metrics right at the entry point, skipping standard sales gatekeeping."
    ],
    imagePrompt: "Bespoke high-end corporate executive office in DIFC Dubai looking out towards Skyline, luxury leather, minimalist brass detailing, warm ambient sunset lighting, sovereign advisory focus, cinematic DSLR --ar 16:9",
    figmaPrompt: "Typography: Outfit 58px Bold #bfa16f, Inter 14px Regular #e2e8f0. Palette: Obsidian #0c0e14, Alabaster #faf6f0, Brass #bfa16f. Components: Bento grids, glowing green LED points, thick brass lines."
  }
];

export default function ThemeShowcase() {
  const [activeThemeId, setActiveThemeId] = useState<string>("elite-signature");
  const [activeLang, setActiveLang] = useState<"en" | "ar">("en");
  const [copiedText, setCopiedText] = useState<string>("");

  const activeTheme = THEME_CONCEPTS.find(t => t.id === activeThemeId) || THEME_CONCEPTS[0];
  const isAr = activeLang === "ar";

  const handleCopyPrompt = (text: string, type: "midjourney" | "figma") => {
    navigator.clipboard.writeText(text);
    setCopiedText(type);
    setTimeout(() => setCopiedText(""), 2000);
  };

  const currentThemeIdx = THEME_CONCEPTS.findIndex(t => t.id === activeTheme.id);

  // Stats for the comparison matrix
  const matrixCriteria = [
    { label: "Trust Index", ar: "مؤشر الثقة السيادية", key: "trust" },
    { label: "Conversion Rate", ar: "معدل تحويل العملاء", key: "conversion" },
    { label: "Visual Prestige", ar: "الهيبة والجمالية البصرية", key: "prestige" },
    { label: "Arabic RTL Excellence", ar: "ملاءمة اللغة العربية", key: "rtl" },
    { label: "UX Speed & Load time", ar: "سرعة تجربة المستخدم", key: "speed" }
  ];

  // Manual rating database for the 10 themes based on standard industry indexing
  const getThemeRating = (themeId: string, criterionKey: string): number => {
    const ratings: Record<string, Record<string, number>> = {
      "luxury-uae": { trust: 5, conversion: 4, prestige: 5, rtl: 5, speed: 4 },
      "big-four": { trust: 5, conversion: 4, prestige: 3, rtl: 4, speed: 4 },
      "modern-fintech": { trust: 4, conversion: 5, prestige: 4, rtl: 4, speed: 5 },
      "gov-compliance": { trust: 5, conversion: 3, prestige: 5, rtl: 5, speed: 3 },
      "black-gold": { trust: 4, conversion: 5, prestige: 5, rtl: 4, speed: 5 },
      "dubai-future": { trust: 4, conversion: 4, prestige: 5, rtl: 4, speed: 5 },
      "international-invest": { trust: 5, conversion: 4, prestige: 4, rtl: 4, speed: 4 },
      "scandinavian-minimal": { trust: 4, conversion: 4, prestige: 4, rtl: 4, speed: 5 },
      "ai-advisory": { trust: 4, conversion: 5, prestige: 4, rtl: 4, speed: 5 },
      "elite-signature": { trust: 5, conversion: 5, prestige: 5, rtl: 5, speed: 5 }
    };
    return ratings[themeId]?.[criterionKey] || 4;
  };

  const getThemeTag = (themeId: string): string => {
    const tags: Record<string, string> = {
      "luxury-uae": "Royal/HNW Elite",
      "big-four": "Highly Corporate Trust",
      "modern-fintech": "Fast Recalculator Engine",
      "gov-compliance": "Legal Decree Standard",
      "black-gold": "Ultra Prestige Mode",
      "dubai-future": "Sovereign AI Orbit",
      "international-invest": "Global Trade Routes Map",
      "scandinavian-minimal": "Zero Fluff Onboarding",
      "ai-advisory": "Real-time AI Vetting",
      "elite-signature": "Sovereign Standard Winner"
    };
    return tags[themeId] || "Premium Core Setup";
  };

  return (
    <div className="space-y-8 text-slate-100 font-sans">
      
      {/* Upper header section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-xl">
        <div className="space-y-1.5 text-left">
          <div className="flex items-center gap-2">
            <span className="p-1 px-2.5 bg-brand-gold/10 text-brand-gold border border-brand-gold/20 rounded font-mono text-[9px] font-bold uppercase tracking-wider flex items-center gap-1">
              <Sparkles size={10} className="animate-spin-slow" />
              Sovereign Branding Workshop
            </span>
          </div>
          <h2 className="text-xl md:text-2xl font-extrabold uppercase tracking-wider font-display text-white">
            {isAr ? "مستودع التصاميم الاستراتيجية المعتمدة" : "PREMIUM HOMEPAGE THEME DIRECTORY"}
          </h2>
          <p className="text-xs text-slate-400 max-w-2xl leading-relaxed">
            {isAr 
              ? "مجموعة أدوات مقارنة وتحليل البنى البصرية لهوية إيليت كور. استعرض تفاصيل 10 موضوعات مصممة خصيصاً لجذب كبار المستثمرين وقادة الأعمال."
              : "Review 10 distinct, production-ready design blueprints built for Elite Core Advisory LLC. Test layout structures, copy image assets prompt codes, analyze regional growth advantages, and switch RTL directions."}
          </p>
        </div>

        {/* Control toggles */}
        <div className="flex items-center gap-2 shrink-0">
          <button 
            onClick={() => setActiveLang(activeLang === "en" ? "ar" : "en")}
            className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-755 text-slate-200 hover:text-white border border-slate-700 hover:border-slate-600 transition text-[11px] font-mono font-bold uppercase flex items-center gap-1.5 cursor-pointer shadow-sm"
          >
            <Languages size={13} className="text-brand-gold" />
            {isAr ? "English Layout" : "العربية RTL"}
          </button>
          <div className="text-[10px] font-mono bg-slate-950 px-3 py-2 border border-slate-800/80 rounded-xl text-brand-gold">
            {THEME_CONCEPTS.length} Concepts Loaded
          </div>
        </div>
      </div>

      {/* Main interactive directory playground row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        
        {/* Left Side: 10 Themes Selector Columns */}
        <div className="lg:col-span-3 space-y-2 max-h-[850px] overflow-y-auto pr-1">
          <strong className="block text-[9px] font-mono text-slate-500 uppercase tracking-widest pl-1 mb-2">
            Select Design Archetype
          </strong>
          {THEME_CONCEPTS.map((theme, index) => {
            const isActive = theme.id === activeThemeId;
            return (
              <button
                key={theme.id}
                onClick={() => {
                  setActiveThemeId(theme.id);
                  // Trigger small vibrations or sound logs if needed
                }}
                className={`w-full text-left p-3.5 rounded-xl border transition-all duration-300 flex flex-col gap-1.5 relative overflow-hidden group cursor-pointer ${
                  isActive 
                    ? "bg-slate-900 border-brand-gold shadow-md shadow-brand-gold/5 text-white" 
                    : "bg-slate-950/80 hover:bg-slate-900 border-slate-850 hover:border-slate-800 text-slate-400 hover:text-slate-200"
                }`}
              >
                {/* Active indicator dot */}
                {isActive && (
                  <div className="absolute top-0 right-0 h-full w-1 bg-brand-gold animate-pulse"></div>
                )}
                
                <div className="flex justify-between items-center gap-2">
                  <span className="text-[10px] font-mono font-bold text-slate-500">
                    CONCEPT {String(index + 1).padStart(2, "0")}
                  </span>
                  
                  {theme.id === "elite-signature" && (
                    <span className="text-[7px] font-mono bg-emerald-500/15 text-emerald-405 px-1.5 py-0.5 rounded border border-emerald-500/20 font-black animate-pulse uppercase">
                      Best Overall
                    </span>
                  )}
                  {theme.id === "luxury-uae" && (
                    <span className="text-[7px] font-mono bg-amber-500/15 text-amber-405 px-1.5 py-0.5 rounded border border-amber-500/20 font-bold uppercase">
                      Prestige Winner
                    </span>
                  )}
                  {theme.id === "modern-fintech" && (
                    <span className="text-[7px] font-mono bg-cyan-500/15 text-cyan-405 px-1.5 py-0.5 rounded border border-cyan-500/20 font-bold uppercase">
                      Tech Winner
                    </span>
                  )}
                </div>

                <div className="space-y-0.5">
                  <strong className={`block text-xs font-bold transition font-sans ${isActive ? "text-brand-gold" : "text-slate-300 group-hover:text-white"}`}>
                    {isAr ? theme.arabicName : theme.name}
                  </strong>
                  <span className="text-[10px] text-slate-500 font-mono italic block line-clamp-1 leading-normal">
                    {theme.tagline}
                  </span>
                </div>

                {/* mini palette preview */}
                <div className="flex gap-1 pt-1.5">
                  {theme.paletteHexes.map(p => (
                    <span 
                      key={p.hex}
                      className="w-2.5 h-2.5 rounded-full border border-slate-800"
                      style={{ backgroundColor: p.hex }}
                      title={p.name}
                    />
                  ))}
                </div>
              </button>
            );
          })}
        </div>

        {/* Right Side: Selected Theme Active Workspace */}
        <div className="lg:col-span-9 space-y-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTheme.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="space-y-6"
            >
              
              {/* Primary Bento Cards row */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                
                {/* Visual Identity HUD Card */}
                <div className="bg-slate-950 p-5 rounded-2xl border border-slate-850 space-y-4 text-left flex flex-col justify-between">
                  <div className="space-y-3">
                    <span className="text-[9px] text-slate-500 uppercase font-mono block tracking-widest">
                      Visual Identity HUD
                    </span>
                    <strong className="text-lg font-bold text-white block leading-tight">
                      {isAr ? activeTheme.arabicName : activeTheme.name}
                    </strong>
                    <p className="text-xs text-slate-400 font-sans leading-normal">
                      {isAr ? activeTheme.arabicPhilosophy : activeTheme.philosophy}
                    </p>
                  </div>

                  {/* Palette & Typography specifications */}
                  <div className="space-y-3 pt-3 border-t border-slate-900">
                    <div>
                      <strong className="text-[9px] text-slate-500 uppercase font-mono block mb-1.5">Typography Pairing</strong>
                      <div className="space-y-0.5 font-sans">
                        <div className="text-xs font-bold text-slate-250 flex items-center gap-1.5">
                          <span className="text-[9px] font-mono text-slate-500 font-normal">Headings:</span>
                          {activeTheme.typography.headings}
                        </div>
                        <div className="text-[11px] text-slate-400 flex items-center gap-1.5">
                          <span className="text-[9px] font-mono text-slate-500 font-normal">Body UI:</span>
                          {activeTheme.typography.body}
                        </div>
                      </div>
                    </div>

                    <div>
                      <strong className="text-[9px] text-slate-500 uppercase font-mono block mb-2">Color Palette Vector</strong>
                      <div className="grid grid-cols-4 gap-1">
                        {activeTheme.paletteHexes.map(p => (
                          <div key={p.name} className="flex flex-col items-center justify-center bg-slate-900 border border-slate-850 p-1.5 rounded-lg text-center space-y-1">
                            <span className="w-4 h-4 rounded-full border border-slate-800" style={{ backgroundColor: p.hex }} />
                            <span className="text-[7px] text-slate-400 tracking-tighter font-mono font-bold scale-[0.9]">{p.hex}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Tactical specifications Card */}
                <div className="bg-slate-950 p-5 rounded-2xl border border-slate-850 md:col-span-2 text-left flex flex-col justify-between">
                  <div className="space-y-4">
                    <span className="text-[9px] text-slate-500 uppercase font-mono block tracking-widest">
                      Strategic Conversion Blueprint
                    </span>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <strong className="text-[10px] text-brand-gold uppercase font-mono tracking-wider block">Target Audience Market</strong>
                        <p className="text-xs text-slate-300 leading-normal font-sans">
                          {activeTheme.suitableAudience}
                        </p>
                      </div>

                      <div className="space-y-1">
                        <strong className="text-[10px] text-brand-gold uppercase font-mono tracking-wider block">Lead Conversion Mechanics</strong>
                        <p className="text-xs text-slate-300 leading-normal font-sans">
                          {activeTheme.conversionStrategy}
                        </p>
                      </div>

                      <div className="space-y-1">
                        <strong className="text-[10px] text-brand-gold uppercase font-mono tracking-wider block">Visual Stage Style</strong>
                        <p className="text-xs text-slate-300 leading-normal font-sans">
                          {activeTheme.heroStyle}
                        </p>
                      </div>

                      <div className="space-y-1">
                        <strong className="text-[10px] text-brand-gold uppercase font-mono tracking-wider block">Interface Animation Matrix</strong>
                        <p className="text-xs text-slate-300 leading-normal font-sans">
                          {activeTheme.animationStyle}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-900 mt-4">
                    <strong className="text-[9px] text-slate-500 uppercase font-mono block mb-2">Signature Custom UI Components Built-in</strong>
                    <div className="flex flex-wrap gap-1.5">
                      {activeTheme.modernComponents.map((comp, idx) => (
                        <span key={idx} className="text-[9px] font-mono bg-slate-900 border border-slate-800 text-slate-300 px-2.5 py-1 rounded-lg font-bold">
                          ⚙ {comp}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

              </div>

              {/* Wireframe architecture block (Dynamic schematic mockup) */}
              <div className="bg-slate-950 border border-slate-850 rounded-2xl p-6 text-left space-y-6">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 border-b border-slate-900 pb-4">
                  <div>
                    <h4 className="text-sm font-bold uppercase text-white font-display flex items-center gap-2">
                      <Layers size={16} className="text-brand-gold" />
                      HOMEPAGE WIREFRAME ACCORDION & SCHEMATIC PREVIEW
                    </h4>
                    <p className="text-[11px] text-slate-400">Interact with the structure below representing the actual viewport block positions.</p>
                  </div>
                  
                  {/* Wireframe controls */}
                  <span className="text-[10px] font-mono bg-brand-gold/15 text-brand-gold border border-brand-gold/20 px-2.5 py-1 rounded uppercase font-bold tracking-wider">
                    {isAr ? "دقة التخطيط الهيكلي" : "High-Fidelity Schematic layout"}
                  </span>
                </div>

                {/* Interactive Schematic Layout Container */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                  
                  {/* Left Column: Visual Placement Guide */}
                  <div className="lg:col-span-5 space-y-3">
                    <strong className="text-[9px] text-slate-500 uppercase font-mono block tracking-widest pl-1">
                      Dynamic Wireframe Block Guide {isAr ? "(تعديل الاتجاه)" : ""}
                    </strong>
                    
                    <div 
                      className={`space-y-2.5 border border-slate-800 p-4 rounded-xl bg-slate-900/50 relative overflow-hidden`}
                      dir={isAr ? "rtl" : "ltr"}
                    >
                      {/* Grid background effect */}
                      <div className="absolute inset-0 bg-cyber-grid opacity-[0.03] pointer-events-none" />
                      
                      {/* Header wireframe block */}
                      <div className="border border-dashed border-slate-700/80 p-2.5 rounded-lg bg-slate-950/90 text-center font-mono text-[9px] text-slate-350 cursor-pointer hover:bg-slate-900 transition flex items-center justify-between">
                        <span className="font-bold">LOGO</span>
                        <span className="text-[8px] bg-slate-900 text-slate-500 px-1.5 py-0.5 rounded border border-slate-800">
                          {isAr ? "ترويسة الهيدر" : "HEADER BANNER"}
                        </span>
                        <span className="text-brand-gold">● ● ●</span>
                      </div>

                      {/* Hero wireframe block */}
                      <div className="border border-dashed border-brand-gold/40 p-5 rounded-lg bg-slate-950/90 text-center font-mono text-[10px] text-brand-gold/90 cursor-pointer hover:bg-slate-900 transition space-y-2 relative">
                        <span className="font-extrabold uppercase block tracking-widest">
                          {isAr ? "مساحة عرض واجهة البطل الفريدة" : "CENTRAL HERO ADVERT STAGE"}
                        </span>
                        <div className="mx-auto max-w-xs h-1 w-full bg-brand-gold/20 rounded" />
                        <div className="flex gap-1 justify-center">
                          <span className="bg-brand-gold/10 text-[8px] px-2 py-0.5 rounded text-brand-gold border border-brand-gold/25 font-bold">CTA FOCUS</span>
                          <span className="bg-slate-900 text-[8px] px-2 py-0.5 rounded text-slate-500 border border-slate-800 font-bold">MEDIA BLANK</span>
                        </div>
                      </div>

                      {/* Services wireframe block */}
                      <div className="border border-dashed border-slate-700/80 p-4 rounded-lg bg-slate-950/90 text-center font-mono text-[9px] text-slate-350 cursor-pointer hover:bg-slate-900 transition space-y-1.5">
                        <span className="font-bold uppercase tracking-wider block text-slate-400">
                          {isAr ? "شبكة تصنيف الخدمات الـ 16" : "16 SERVICES GRID (BENTO ARRANGEMENT)"}
                        </span>
                        <div className="grid grid-cols-3 gap-1 pt-1">
                          <span className="bg-slate-900 h-4 rounded border border-slate-850" />
                          <span className="bg-slate-900 h-4 rounded border border-slate-850" />
                          <span className="bg-slate-900 h-4 rounded border border-slate-850" />
                        </div>
                      </div>

                      {/* CTA wireframe block */}
                      <div className="border-2 border-dashed border-emerald-500/30 p-3 rounded-lg bg-emerald-950/15 text-center font-mono text-[9px] text-emerald-400 cursor-pointer hover:bg-slate-900 transition flex items-center justify-center gap-1.5">
                        <CheckCircle size={10} className="text-emerald-500 shrink-0" />
                        <span className="font-black uppercase tracking-wider">
                          {isAr ? "بوابة استقطاب العملاء وحجز المواعيد الآمنة" : "SOVEREIGN REGISTRY INGEST (LEAD STAGE)"}
                        </span>
                      </div>

                      {/* Footer wireframe block */}
                      <div className="border border-dashed border-slate-700/80 p-2 text-center font-mono text-[8px] text-slate-500 cursor-pointer hover:bg-slate-900 transition flex justify-between uppercase">
                        <span>LEGAL CODES</span>
                        <span>REGULATORY STATEMENT</span>
                        <span>MAP COORDS</span>
                      </div>
                    </div>
                  </div>

                  {/* Right Column: Textual structural explanations */}
                  <div className="lg:col-span-7 space-y-4 font-sans text-xs">
                    
                    <div className="bg-slate-900/50 p-4 rounded-xl border border-slate-850 space-y-3.5">
                      
                      <div className="space-y-1">
                        <strong className="block text-[10px] text-brand-gold uppercase font-mono tracking-wider">Header Architecture Design:</strong>
                        <p className="text-slate-300 leading-normal">
                          {activeTheme.wireframe.header}
                        </p>
                      </div>

                      <div className="space-y-1">
                        <strong className="block text-[10px] text-brand-gold uppercase font-mono tracking-wider">Hero Section Execution:</strong>
                        <p className="text-slate-300 leading-normal">
                          {activeTheme.wireframe.hero}
                        </p>
                      </div>

                      <div className="space-y-1">
                        <strong className="block text-[10px] text-brand-gold uppercase font-mono tracking-wider">Service Classification Matrix Layout:</strong>
                        <p className="text-slate-300 leading-normal">
                          {activeTheme.wireframe.services}
                        </p>
                      </div>

                      <div className="space-y-1">
                        <strong className="block text-[10px] text-brand-gold uppercase font-mono tracking-wider">Main Conversion CTA Placement En & Ar:</strong>
                        <p className="text-slate-300 leading-normal">
                          {activeTheme.wireframe.cta}
                        </p>
                      </div>

                      <div className="space-y-1">
                        <strong className="block text-[10px] text-brand-gold uppercase font-mono tracking-wider">Corporate Footer Design Layout:</strong>
                        <p className="text-slate-300 leading-normal">
                          {activeTheme.wireframe.footer}
                        </p>
                      </div>

                      <div className="space-y-1">
                        <strong className="block text-[10px] text-brand-gold uppercase font-mono tracking-wider">Mobile Layout Responsiveness Strategy:</strong>
                        <p className="text-slate-300 leading-normal">
                          {activeTheme.wireframe.mobileStrategy}
                        </p>
                      </div>

                      <div className="space-y-1">
                        <strong className="block text-[10px] text-brand-gold uppercase font-mono tracking-wider">Arabic RTL Mirror Integration Protocols:</strong>
                        <p className="text-slate-300 leading-normal text-emerald-400 font-medium">
                          {activeTheme.wireframe.rtlAdaptation}
                        </p>
                      </div>

                    </div>

                  </div>

                </div>

              </div>

              {/* Strategic metrics & Advantages */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                
                {/* UX Advantage Card */}
                <div className="bg-slate-950 p-5 rounded-2xl border border-slate-850 space-y-3 text-left">
                  <div className="flex items-center gap-2 text-brand-gold">
                    <UserCheck size={16} />
                    <strong className="text-xs uppercase font-mono tracking-wider">UX Advantages</strong>
                  </div>
                  <ul className="space-y-2 text-xs text-slate-350 list-none pl-0">
                    {activeTheme.uxAdvantages.map((adv, i) => (
                      <li key={i} className="flex gap-2 items-start leading-normal">
                        <span className="text-brand-gold shrink-0 mt-0.5">•</span>
                        <span>{adv}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* SEO Edge Card */}
                <div className="bg-slate-950 p-5 rounded-2xl border border-slate-850 space-y-3 text-left">
                  <div className="flex items-center gap-2 text-brand-gold">
                    <Search size={16} />
                    <strong className="text-xs uppercase font-mono tracking-wider">SEO Edge Advantages</strong>
                  </div>
                  <ul className="space-y-2 text-xs text-slate-350 list-none pl-0">
                    {activeTheme.seoAdvantages.map((adv, i) => (
                      <li key={i} className="flex gap-2 items-start leading-normal">
                        <span className="text-brand-gold shrink-0 mt-0.5">•</span>
                        <span>{adv}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Lead Generation Acceleration Card */}
                <div className="bg-slate-950 p-5 rounded-2xl border border-slate-850 space-y-3 text-left">
                  <div className="flex items-center gap-2 text-brand-gold">
                    <TrendingUp size={16} />
                    <strong className="text-xs uppercase font-mono tracking-wider">Lead Gen Boost</strong>
                  </div>
                  <ul className="space-y-2 text-xs text-slate-350 list-none pl-0">
                    {activeTheme.leadGenAdvantages.map((adv, i) => (
                      <li key={i} className="flex gap-2 items-start leading-normal">
                        <span className="text-brand-gold shrink-0 mt-0.5">•</span>
                        <span>{adv}</span>
                      </li>
                    ))}
                  </ul>
                </div>

              </div>

              {/* AI Image prompt Console Panel */}
              <div className="bg-slate-950 border border-slate-850 rounded-2xl p-5 text-left space-y-4">
                <div className="flex items-center justify-between gap-3 border-b border-slate-900 pb-3">
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-brand-gold font-mono flex items-center gap-1.5">
                      <Cpu size={14} className="text-brand-gold shrink-0" />
                      COOPERATIVE AI DESIGN GENERATION ENGINE CODES (MIDJOURNEY & FIGMA)
                    </h4>
                    <p className="text-[10px] text-slate-500">Copy these precise technical prompts into Midjourney, Stable Diffusion, or Canva to recreate assets.</p>
                  </div>
                  
                  <span className="text-[9px] font-mono bg-violet-500/10 text-violet-400 border border-violet-500/20 px-2.5 py-0.5 rounded font-bold uppercase tracking-wider">
                    Creative Staff Ready
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  
                  {/* Midjourney block */}
                  <div className="bg-slate-900 rounded-xl border border-slate-850 p-4 space-y-2.5">
                    <div className="flex justify-between items-center bg-slate-950/80 p-1.5 rounded-lg border border-slate-900">
                      <span className="text-[9px] text-slate-400 font-mono font-bold uppercase tracking-wider pl-1 flex items-center gap-1">
                        <Flame size={10} className="text-brand-gold" /> Midjourney v6 Code
                      </span>
                      <button
                        onClick={() => handleCopyPrompt(activeTheme.imagePrompt, "midjourney")}
                        className="text-[9px] font-mono bg-brand-gold text-brand-blue hover:bg-brand-gold/90 font-bold px-2 py-1 rounded cursor-pointer transition uppercase flex items-center gap-1 shadow-sm"
                      >
                        <Copy size={9} />
                        {copiedText === "midjourney" ? "Copied!" : "Copy"}
                      </button>
                    </div>
                    <p className="text-[11px] text-slate-300 font-mono italic p-2 bg-slate-950 border border-slate-900 rounded select-all leading-normal">
                      {activeTheme.imagePrompt}
                    </p>
                  </div>

                  {/* Figma blueprint design prompt block */}
                  <div className="bg-slate-900 rounded-xl border border-slate-850 p-4 space-y-2.5">
                    <div className="flex justify-between items-center bg-slate-950/80 p-1.5 rounded-lg border border-slate-900">
                      <span className="text-[9px] text-slate-400 font-mono font-bold uppercase tracking-wider pl-1 flex items-center gap-1">
                        <Globe size={10} className="text-cyan-400" /> Figma Layout Spec
                      </span>
                      <button
                        onClick={() => handleCopyPrompt(activeTheme.figmaPrompt, "figma")}
                        className="text-[9px] font-mono bg-brand-gold text-brand-blue hover:bg-brand-gold/90 font-bold px-2 py-1 rounded cursor-pointer transition uppercase flex items-center gap-1 shadow-sm"
                      >
                        <Copy size={9} />
                        {copiedText === "figma" ? "Copied!" : "Copy"}
                      </button>
                    </div>
                    <p className="text-[11px] text-slate-300 font-mono italic p-2 bg-slate-950 border border-slate-900 rounded select-all leading-normal">
                      {activeTheme.figmaPrompt}
                    </p>
                  </div>

                </div>
              </div>

            </motion.div>
          </AnimatePresence>
        </div>

      </div>

      {/* Global Master comparison matrix card */}
      <div className="bg-slate-950 border border-slate-850 rounded-2xl p-6 text-left space-y-6">
        <div>
          <h4 className="text-sm font-bold uppercase text-white font-display flex items-center gap-2">
            <Sliders size={16} className="text-brand-gold" />
            GLOBAL EXECUTIVE COMPARISON MATRIX (10 CONCEPTS SIDE-BY-SIDE)
          </h4>
          <p className="text-xs text-slate-400">Comprehensive data modeling weighing all 10 corporate design approaches under professional metrics parameters.</p>
        </div>

        <div className="overflow-x-auto rounded-xl border border-slate-900 shadow-inner">
          <table className="w-full text-xs text-left border-collapse">
            <thead>
              <tr className="bg-slate-900 text-slate-400 uppercase font-mono text-[9px] font-bold tracking-wider divide-x divide-slate-850">
                <th className="p-4 bg-slate-950/80 sticky left-0 z-10 w-48 shrink-0 border-b border-slate-850">Theme Concept Target</th>
                <th className="p-4 text-center border-b border-slate-850">Concept Tag Vibe</th>
                {matrixCriteria.map(crit => (
                  <th key={crit.key} className="p-4 text-center border-b border-slate-850">
                    {isAr ? crit.ar : crit.label}
                  </th>
                ))}
                <th className="p-4 text-right border-b border-slate-850">Suitability Index</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-850 text-[11px] font-sans">
              {THEME_CONCEPTS.map(theme => {
                const isSelected = theme.id === activeThemeId;
                
                // Calculate suitability rate average index
                const sum = matrixCriteria.reduce((acc, c) => acc + getThemeRating(theme.id, c.key), 0);
                const averagepct = Math.round((sum / (matrixCriteria.length * 5)) * 100);

                return (
                  <tr 
                    key={theme.id} 
                    className={`hover:bg-slate-900/50 transition cursor-pointer divide-x divide-slate-860 ${isSelected ? "bg-slate-900 font-medium" : ""}`}
                    onClick={() => setActiveThemeId(theme.id)}
                  >
                    <td className="p-4 bg-slate-950/80 sticky left-0 z-10 font-bold text-white border-r border-slate-850 font-sans flex items-center gap-2">
                      {theme.id === "elite-signature" && <Star size={11} className="text-brand-gold fill-brand-gold animate-bounce" />}
                      {theme.name}
                    </td>
                    <td className="p-4 text-center">
                      <span className="text-[10px] bg-slate-800 text-slate-350 px-2.5 py-0.5 rounded font-mono font-bold uppercase whitespace-nowrap">
                        {getThemeTag(theme.id)}
                      </span>
                    </td>
                    {matrixCriteria.map(crit => {
                      const rating = getThemeRating(theme.id, crit.key);
                      return (
                        <td key={crit.key} className="p-4 text-center">
                          <div className="flex gap-0.5 justify-center">
                            {Array.from({ length: 5 }).map((_, i) => (
                              <Star 
                                key={i} 
                                size={10} 
                                className={`${i < rating ? "text-brand-gold fill-brand-gold" : "text-slate-805"}`} 
                              />
                            ))}
                          </div>
                        </td>
                      );
                    })}
                    <td className="p-4 text-right">
                      <span className={`font-mono font-bold ${averagepct >= 90 ? "text-emerald-400" : averagepct >= 80 ? "text-indigo-400" : "text-amber-400"}`}>
                        {averagepct}% Elite Index
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Top 3 Recommendation rationale block */}
      <div className="bg-slate-950 border border-slate-850 rounded-2xl p-6 text-left space-y-6">
        <div>
          <h4 className="text-sm font-bold uppercase text-white font-display flex items-center gap-2">
            <ShieldCheck size={16} className="text-brand-gold animate-pulse" />
            TOP 3 STRATEGIC DESIGN RECOMMENDATIONS FOR ELITE CORE ADVISORY LLC
          </h4>
          <p className="text-xs text-slate-400">Why these three strategic vectors yield the highest regulatory trust and premium conversions across the Dubai & UAE economic workspace.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Rank 1 */}
          <div className="bg-slate-900 rounded-xl border border-brand-gold/30 p-5 space-y-4 relative flex flex-col justify-between">
            <div className="absolute top-2.5 right-2.5 w-6 h-6 rounded-full bg-brand-gold/10 border border-brand-gold/20 flex items-center justify-center font-mono font-black text-xs text-brand-gold">
              01
            </div>
            
            <div className="space-y-3">
              <span className="text-[9px] text-brand-gold font-mono font-bold uppercase tracking-wider block">GOLD-STANDARD WINNER</span>
              <h5 className="font-bold text-sm text-white font-display uppercase tracking-wide">Elite Core Signature Theme</h5>
              <p className="text-[11px] text-slate-350 leading-relaxed font-sans">
                Our custom-brand signature approach wins absolute superiority because it balances deep historical administrative credibility with high-altitude client dashboards (Bento setup timeline UI). By positioning client onboarding as a secure boardroom ingress process, it filters high-quality corporate applicants effortlessly.
              </p>
            </div>

            <div className="space-y-1.5 pt-3 border-t border-slate-850 text-[10px] font-sans">
              <span className="text-emerald-400 block font-bold font-mono">✔ Projected Conversion Boost: +48%</span>
              <button 
                onClick={() => setActiveThemeId("elite-signature")}
                className="text-brand-gold hover:underline font-mono text-[9px] uppercase tracking-wider block cursor-pointer"
              >
                Inspect configuration specs →
              </button>
            </div>
          </div>

          {/* Rank 2 */}
          <div className="bg-slate-900 rounded-xl border border-slate-850 p-5 space-y-4 relative flex flex-col justify-between">
            <div className="absolute top-2.5 right-2.5 w-6 h-6 rounded-full bg-slate-810 border border-slate-800 flex items-center justify-center font-mono font-black text-xs text-slate-400">
              02
            </div>
            
            <div className="space-y-3">
              <span className="text-[9px] text-yellow-500 font-mono font-bold uppercase tracking-wider block">PRESTIGE LUXURY RUNNER-UP</span>
              <h5 className="font-bold text-sm text-white font-display uppercase tracking-wide">Luxury UAE Corporate</h5>
              <p className="text-[11px] text-slate-350 leading-relaxed font-sans">
                Using deep royal navy tones combined with liquid-brushed gold highlights captures the immediate visual trust of high-net-worth sovereigns, family conglomerates, and royal decree actors. Renders beautiful Middle East prestige and targets elite multi-million corporate setup allocators.
              </p>
            </div>

            <div className="space-y-1.5 pt-3 border-t border-slate-820 text-[10px] font-sans">
              <span className="text-indigo-400 block font-bold font-mono">✔ Sovereign Trust Index: 100/100</span>
              <button 
                onClick={() => setActiveThemeId("luxury-uae")}
                className="text-brand-gold hover:underline font-mono text-[9px] uppercase tracking-wider block cursor-pointer"
              >
                Inspect configuration specs →
              </button>
            </div>
          </div>

          {/* Rank 3 */}
          <div className="bg-slate-900 rounded-xl border border-slate-850 p-5 space-y-4 relative flex flex-col justify-between">
            <div className="absolute top-2.5 right-2.5 w-6 h-6 rounded-full bg-slate-810 border border-slate-800 flex items-center justify-center font-mono font-black text-xs text-slate-400">
              03
            </div>
            
            <div className="space-y-3">
              <span className="text-[9px] text-cyan-400 font-mono font-bold uppercase tracking-wider block">DYNAMIC Startups CHOICE</span>
              <h5 className="font-bold text-sm text-white font-display uppercase tracking-wide">Modern Fintech Advisory</h5>
              <p className="text-[11px] text-slate-350 leading-relaxed font-sans">
                By presenting an interactive, sliding fee matching calculator directly inside the hero section, it intercepts modern digital asset creators, venture capital companies, and AI tech groups. Provides supreme friction removal and immediate quantitative onboarding clarity.
              </p>
            </div>

            <div className="space-y-1.5 pt-3 border-t border-slate-820 text-[10px] font-sans">
              <span className="text-cyan-400 block font-bold font-mono">✔ Onboarding speed: +65% faster</span>
              <button 
                onClick={() => setActiveThemeId("modern-fintech")}
                className="text-brand-gold hover:underline font-mono text-[9px] uppercase tracking-wider block cursor-pointer"
              >
                Inspect configuration specs →
              </button>
            </div>
          </div>

        </div>
      </div>

    </div>
  );
}
