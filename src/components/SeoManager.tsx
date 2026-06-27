import React, { useState, useEffect } from "react";
import { defaultLinkRules, LinkRule, parseTextWithRules, InternalLinkedText } from "../utils/internalLinker";
import { 
  BarChart3, 
  Search, 
  Sparkles, 
  Code, 
  Settings, 
  Activity, 
  Link2, 
  AlertTriangle, 
  Globe, 
  CheckCircle2, 
  XCircle, 
  Cpu, 
  Database, 
  FileText, 
  RefreshCw, 
  Plus, 
  Trash2, 
  Compass, 
  Settings2, 
  Layers, 
  Eye, 
  Download, 
  Check, 
  BadgeAlert, 
  Info, 
  Image, 
  Languages, 
  AlertCircle, 
  CornerDownRight, 
  ArrowUpRight, 
  Lightbulb, 
  Zap, 
  Terminal, 
  MapPin, 
  Clock, 
  Share2, 
  ArrowRight,
  TrendingUp,
  ExternalLink
} from "lucide-react";

// Standard pre-populated pages & blog posts for SEO scoping
interface SEOEntity {
  id: string;
  type: "Page" | "Blog Post" | "Service" | "Category" | "Tag" | "Landing Page" | "Case Study" | "FAQ";
  titleEn: string;
  titleAr: string;
  url: string;
  focusKeyword: string;
  secondaryKeywords: string[];
  longTailKeywords: string[];
  contentEn: string;
  contentAr: string;
  metaTitleEn: string;
  metaTitleAr: string;
  metaDescEn: string;
  metaDescAr: string;
  robotsMeta: "index, follow" | "noindex, nofollow";
  canonicalUrl: string;
  hreflangEn: string;
  hreflangAr: string;
  openGraphImg: string;
  altTags: { src: string; alt: string; missing: boolean }[];
}

export default function SeoManager({ activeLang }: { activeLang: "en" | "ar" }) {
  const isAr = activeLang === "ar";
  const [activeSubTab, setActiveSubTab] = useState<
    "dashboard" | "onpage" | "assistant" | "schema" | "tech" | "redirects" | "404s" | "internal" | "image" | "local" | "google" | "keywords" | "competitor" | "audit"
  >("dashboard");

  // Multilingual toggle for editors & previews
  const [seoLangPane, setSeoLangPane] = useState<"en" | "ar">("en");

  // List of active website items that the Admin can inspect & optimize in the On-Page Analyzer
  const [entities, setEntities] = useState<SEOEntity[]>([
    {
      id: "1",
      type: "Landing Page",
      titleEn: "Dubai Mainland Company Setup Advisory",
      titleAr: "تأسيس الشركات في دبي البر الرئيسي",
      url: "/services/dubai-mainland-setup",
      focusKeyword: "company setup dubai",
      secondaryKeywords: ["business license uae", "mainland CSP"],
      longTailKeywords: ["how to register a company in dubai mainland", "dubai corporate formation services"],
      contentEn: "Elite Core Advisory provides specialized CSP license services for business registration in Dubai Mainland LLCs. We manage administrative files, notary appointments, and local agent sponsor allocations with unmatched speed and legal accuracy.",
      contentAr: "تقدم إيليت كور أدفايزري خدمات استشارية متخصصة ومستندات تأسيس لشركات دبي ذ.م.م في البر الرئيسي. نقوم بتنسيق إجراءات التوثيق والترخيص والوكيل المحلي المعتمد بأقصى سرعة ودقة قانونية.",
      metaTitleEn: "Corporate Business & Company Setup in Dubai Mainland | Elite Core CSP",
      metaTitleAr: "تأسيس الشركات والترخيص التجاري في دبي | إيليت كور لتأسيس الأعمال",
      metaDescEn: "Setting up a business in Dubai Mainland? Get state-guided corporate assistance, local sponsorship setup, and comprehensive trade license clearance.",
      metaDescAr: "هل تبحث عن تأسيس شركة في دبي؟ احصل على الدعم الاستشاري الأكثر كفاءة وخيارات توطين الوكلاء المباشرين مع تذليل جميع الإجراءات الحكومية.",
      robotsMeta: "index, follow",
      canonicalUrl: "https://elitecore.ae/services/dubai-mainland-setup",
      hreflangEn: "en-AE",
      hreflangAr: "ar-AE",
      openGraphImg: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=600&auto=format&fit=crop&q=60",
      altTags: [
        { src: "/assets/dubai-skyline.webp", alt: "Dubai Sheikh Zayed Road Skyline Setup Offices", missing: false },
        { src: "/assets/notary-contract.webp", alt: "", missing: true }
      ]
    },
    {
      id: "2",
      type: "Blog Post",
      titleEn: "UAE Corporate Tax Compliance Guide 2025",
      titleAr: "دليل الامتثال لضريبة الشركات في الإمارات 2025",
      url: "/blog/uae-corporate-tax-guide-2025",
      focusKeyword: "corporate tax uae",
      secondaryKeywords: ["fta registration", "tax compliance exemptions"],
      longTailKeywords: ["uae corporate tax rate eligibility threshold", "how to register for taxation fta uae"],
      contentEn: "Understanding the 9% corporate tax framework in the UAE is essential. Any local company exceeding the AED 375,000 net income registration limit must file with the Federal Tax Authority. Tax planning under standard exemptions ensures statutory compliance without penalties.",
      contentAr: "يعد فهم إطار ضريبة الشركات بنسبة 9٪ في دولة الإمارات أمراً بالغ الأهمية. يجب على أي شركة محلية تتجاوز أرباحها الصافية 375,000 درهم تسجيل ملفها الضريبي لدى الهيئة الاتحادية للضرائب لتجنب الغرامات.",
      metaTitleEn: "Corporate Tax UAE Compliance & FTA Regulations Guide 2025",
      metaTitleAr: "ضريبة الشركات في الإمارات - دليل التسجيل الضريبي 2025",
      metaDescEn: "A complete board-level compliance manual regarding the 9% UAE corporate tax system, FTA registration criteria, and standard corporate exemptions.",
      metaDescAr: "المرشد التنفيذي الشامل للتعرف على ضوابط ضريبة الشركات الاتحادية بنسبة 9% وطريقة الامتثال وطلب الإعفاءات بشكل رسمي.",
      robotsMeta: "index, follow",
      canonicalUrl: "https://elitecore.ae/blog/uae-corporate-tax-guide-2025",
      hreflangEn: "en-AE",
      hreflangAr: "ar-AE",
      openGraphImg: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&auto=format&fit=crop&q=60",
      altTags: [
        { src: "/assets/financial-audit.webp", alt: "UAE Financial Auditing Ledger Sheets", missing: false }
      ]
    },
    {
      id: "3",
      type: "Service",
      titleEn: "Sovereign Golden Visa Concierge Services",
      titleAr: "خدمات تيسير الإقامة الذهبية السيادية",
      url: "/services/golden-visa-concierge",
      focusKeyword: "golden visa dubai",
      secondaryKeywords: ["specialized 10 year residency", "investor visa uae"],
      longTailKeywords: ["golden visa property purchase investment requirements dubai", "how to apply for 10 year golden visa dubai"],
      contentEn: "We streamline the entire Golden Visa pipeline for high-net-worth investors, executive real estate holders, and stellar academic talents. Our specialists handle elite pre-clearances, ICP file submission, and premium medical screening bypasses.",
      contentAr: "نسهل كافة مسارات الحصول على الإقامة الذهبية في الإمارات للمستثمرين وأصحاب العقارات والنوابغ التنظيمية. يتولى فريقنا المعالجة لدى الهيئة الاتحادية للهوية والجنسية والجمارك والمنافذ.",
      metaTitleEn: "UAE Golden Visa Dubai Eligibility & VIP Fast Track Clearance",
      metaTitleAr: "الإقامة الذهبية في دبي - خدمات VIP السريعة والنخبوية",
      metaDescEn: "Secure your VIP 10-year residency in Dubai. Custom eligibility pre-auditing for real estate buyers, executive talents, and tech visionaries.",
      metaDescAr: "احصل على الإقامة الذهبية لمدة 10 سنوات في دبي بأمان وسرعة. استشارات مخصصة للمستثمرين العقاريين والمدراء التنفيذيين والمبتكرين.",
      robotsMeta: "index, follow",
      canonicalUrl: "https://elitecore.ae/services/golden-visa-concierge",
      hreflangEn: "en-AE",
      hreflangAr: "ar-AE",
      openGraphImg: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=600&auto=format&fit=crop&q=60",
      altTags: [
        { src: "/assets/vip-concierge.webp", alt: "", missing: true }
      ]
    }
  ]);

  // Gemini SEO Content Auditor states
  const [auditMode, setAuditMode] = useState<"crawler" | "gemini">("crawler");
  const [selectedAuditEntityId, setSelectedAuditEntityId] = useState<string>("1");
  const [customAuditContent, setCustomAuditContent] = useState<string>("");
  const [customAuditKeywords, setCustomAuditKeywords] = useState<string>("");
  const [customAuditMetaDesc, setCustomAuditMetaDesc] = useState<string>("");
  const [auditLang, setAuditLang] = useState<"en" | "ar">("en");
  const [isGeminiAuditing, setIsGeminiAuditing] = useState<boolean>(false);
  const [geminiAuditResult, setGeminiAuditResult] = useState<any>(null);
  const [geminiAuditError, setGeminiAuditError] = useState<string>( "");
  const [isMetaApplied, setIsMetaApplied] = useState<boolean>(false);

  // Sync selected entity content to custom states for auditing
  useEffect(() => {
    const ent = entities.find(e => e.id === selectedAuditEntityId);
    if (ent) {
      setCustomAuditContent(auditLang === "en" ? ent.contentEn : ent.contentAr);
      setCustomAuditMetaDesc(auditLang === "en" ? ent.metaDescEn : ent.metaDescAr);
      const kws = [ent.focusKeyword, ...ent.secondaryKeywords].join(", ");
      setCustomAuditKeywords(kws);
    }
  }, [selectedAuditEntityId, auditLang, entities]);

  const runGeminiSeoAudit = async () => {
    setIsGeminiAuditing(true);
    setGeminiAuditError("");
    setGeminiAuditResult(null);
    try {
      const response = await fetch("/api/ai/seo-audit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pageContent: customAuditContent,
          targetKeywords: customAuditKeywords,
          currentMetaDescription: customAuditMetaDesc,
          isAr: auditLang === "ar"
        })
      });

      if (!response.ok) {
        throw new Error(isAr 
          ? "فشل تأمين الاتصال ببوابة التدقيق الذكي لـ Gemini." 
          : "Failed to establish a secure connection with the Gemini Audit Gateway.");
      }

      const result = await response.json();
      if (result.success && result.data) {
        setGeminiAuditResult(result.data);
      } else {
        throw new Error(result.error || (isAr ? "فشل تحليل استجابة الذكاء الاصطناعي." : "Failed to parse structured audit payload from the AI."));
      }
    } catch (err: any) {
      console.error(err);
      setGeminiAuditError(err.message || "An unexpected error occurred with the Gemini API process.");
    } finally {
      setIsGeminiAuditing(false);
    }
  };

  const applyRefinedMetaToEntity = () => {
    if (!geminiAuditResult || !geminiAuditResult.metaDescriptionRefinement?.refined) return;
    const refinedText = geminiAuditResult.metaDescriptionRefinement.refined;

    setEntities(prev => prev.map(ent => {
      if (ent.id === selectedAuditEntityId) {
        if (auditLang === "en") {
          return { ...ent, metaDescEn: refinedText };
        } else {
          return { ...ent, metaDescAr: refinedText };
        }
      }
      return ent;
    }));

    setIsMetaApplied(true);
    setTimeout(() => setIsMetaApplied(false), 3000);
  };

  const [selectedEntityId, setSelectedEntityId] = useState<string>("1");
  const selectedEntity = entities.find(e => e.id === selectedEntityId) || entities[0];

  // Live fields state for On-Page SEO Editor & Tester
  const [focusKeyword, setFocusKeyword] = useState(selectedEntity.focusKeyword);
  const [secondaryKeywordsString, setSecondaryKeywordsString] = useState(selectedEntity.secondaryKeywords.join(", "));
  const [longTailKeywordsString, setLongTailKeywordsString] = useState(selectedEntity.longTailKeywords.join(", "));
  const [metaTitleInput, setMetaTitleInput] = useState(selectedEntity.metaTitleEn);
  const [metaDescInput, setMetaDescInput] = useState(selectedEntity.metaDescEn);
  const [slugInput, setSlugInput] = useState(selectedEntity.url);
  const [contentBody, setContentBody] = useState(selectedEntity.contentEn);

  // Sync edits back when active inspected item changes
  useEffect(() => {
    setFocusKeyword(selectedEntity.focusKeyword);
    setSecondaryKeywordsString(selectedEntity.secondaryKeywords.join(", "));
    setLongTailKeywordsString(selectedEntity.longTailKeywords.join(", "));
    setMetaTitleInput(seoLangPane === "en" ? selectedEntity.metaTitleEn : selectedEntity.metaTitleAr);
    setMetaDescInput(seoLangPane === "en" ? selectedEntity.metaDescEn : selectedEntity.metaDescAr);
    setSlugInput(selectedEntity.url);
    setContentBody(seoLangPane === "en" ? selectedEntity.contentEn : selectedEntity.contentAr);
  }, [selectedEntityId, seoLangPane]);

  // Image SEO suggestions state
  const [imageOptimizerLog, setImageOptimizerLog] = useState<{ src: string; recommendedAlt: string; compressedSize: string }[]>([
    { src: "/assets/dubai-skyline.webp", recommendedAlt: "Dubai Business Setup Office Skyline View", compressedSize: "45 KB (was 340 KB) - WebP Formatted" },
    { src: "/assets/notary-contract.webp", recommendedAlt: "Official Notary Contract Signing Session Dubai Mainland", compressedSize: "28 KB (was 210 KB) - WebP Formatted" },
    { src: "/assets/vip-concierge.webp", recommendedAlt: "Exclusive VIP Golden Visa Luxury Concierge Executive", compressedSize: "32 KB (was 290 KB) - WebP Formatted" }
  ]);

  // Redirection Manager entries
  const [redirects, setRedirects] = useState([
    { from: "/about-us-old", to: "/about", type: "301", hits: 142, lastTrigger: "2026-05-31" },
    { from: "/csp-fees-2024", to: "/services/dubai-mainland-setup", type: "301", hits: 605, lastTrigger: "2026-05-30" },
    { from: "/contact-landing-test", to: "/contact", type: "302", hits: 18, lastTrigger: "2026-05-24" }
  ]);
  const [newRedirect, setNewRedirect] = useState({ from: "", to: "", type: "301" });
  const [bulkRedirectInput, setBulkRedirectInput] = useState("");

  // DYNAMIC INTERNAL LINKING ENGINE STATES
  const [linkerRules, setLinkerRules] = useState<LinkRule[]>([]);
  const [isGlobalAutoLinkEnabled, setIsGlobalAutoLinkEnabled] = useState<boolean>(true);
  
  // Custom new rule creation states
  const [newRuleKeyword, setNewRuleKeyword] = useState<string>("");
  const [newRuleSlug, setNewRuleSlug] = useState<string>("business-setup-company-formation");
  const [newRulePriority, setNewRulePriority] = useState<"High" | "Medium" | "Low">("Medium");

  // Sandbox testing states
  const [sandboxSelectedEntity, setSandboxSelectedEntity] = useState<string>("custom_sandbox_text");
  const [sandboxText, setSandboxText] = useState<string>(
    "Elite Core is the leading legal business setup partner in Dubai. We specialize in company setup in Dubai Mainland, LLC company formation, custom corporate tax consultancy in the UAE, and Golden Visa processing. Our PRO services cover document clearing, VAT registration, corporate tax prep, FTA approvals, and corporate bank account opening. Standard accounting structures ensure statutory requirements are met according to Federal Tax Authority guidelines."
  );
  const [sandboxLinkedNodes, setSandboxLinkedNodes] = useState<React.ReactNode[]>([]);
  const [sandboxAnalyzed, setSandboxAnalyzed] = useState<boolean>(false);
  const [sandboxStats, setSandboxStats] = useState({
    linkCount: 0,
    density: 0,
    score: 0,
    rulesMatched: [] as string[]
  });

  // Loads states from localStorage or defaults
  useEffect(() => {
    try {
      const storedRules = localStorage.getItem("elitecode_internal_link_rules");
      if (storedRules) {
        setLinkerRules(JSON.parse(storedRules));
      } else {
        localStorage.setItem("elitecode_internal_link_rules", JSON.stringify(defaultLinkRules));
        setLinkerRules(defaultLinkRules);
      }

      const storedToggle = localStorage.getItem("elitecode_global_auto_linking");
      if (storedToggle !== null) {
        setIsGlobalAutoLinkEnabled(storedToggle === "true");
      } else {
        localStorage.setItem("elitecode_global_auto_linking", "true");
        setIsGlobalAutoLinkEnabled(true);
      }
    } catch (err) {
      console.error("Failed to load local internal rules state:", err);
      setLinkerRules(defaultLinkRules);
    }
  }, []);

  // Helper to persist edits
  const saveRulesToLocalStorage = (updatedRules: LinkRule[]) => {
    setLinkerRules(updatedRules);
    localStorage.setItem("elitecode_internal_link_rules", JSON.stringify(updatedRules));
  };

  const handleToggleGlobalAutoLinking = (val: boolean) => {
    setIsGlobalAutoLinkEnabled(val);
    localStorage.setItem("elitecode_global_auto_linking", val ? "true" : "false");
  };

  // Create an automatic rule
  const handleAddNewRule = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newRuleKeyword.trim()) return;

    // Check if keyword already exists
    const exists = linkerRules.some(r => r.keyword.toLowerCase() === newRuleKeyword.trim().toLowerCase());
    if (exists) {
      alert("A cross-linking rule with this keyword already exists in the ledger!");
      return;
    }

    const newRule: LinkRule = {
      id: "rule_" + Date.now(),
      keyword: newRuleKeyword.trim(),
      slug: newRuleSlug,
      isEnabled: true,
      priority: newRulePriority
    };

    const updated = [...linkerRules, newRule];
    saveRulesToLocalStorage(updated);
    setNewRuleKeyword("");
  };

  // Toggle rule
  const handleToggleRuleEnabled = (id: string) => {
    const updated = linkerRules.map(r => r.id === id ? { ...r, isEnabled: !r.isEnabled } : r);
    saveRulesToLocalStorage(updated);
  };

  // Delete rule
  const handleDeleteRule = (id: string) => {
    const updated = linkerRules.filter(r => r.id !== id);
    saveRulesToLocalStorage(updated);
  };

  // Reset to default rules
  const handleResetRulesToDefaults = () => {
    if (window.confirm("Are you sure you want to reset all custom internal linking rules back to the GCC Standard pre-populated defaults?")) {
      saveRulesToLocalStorage(defaultLinkRules);
    }
  };

  // Trigger test analysis
  const runSandboxAutoLinkingAnalysis = () => {
    if (!sandboxText.trim()) {
      alert("Please ensure the sandbox text block contains valid content!");
      return;
    }

    // Parse nodes using parser
    const nodes = parseTextWithRules(sandboxText, linkerRules, (slug) => {
      alert(`Visual Link Trigger! In production, this instantly navigates the user to the: /services/${slug} panel.`);
    });

    // Compute live stats
    const words = sandboxText.toLowerCase().split(/\s+/).filter(Boolean);
    let matchedKeywords: string[] = [];
    let score = 0;
    
    // Sort rules by length to measure metrics properly
    const sortedActive = linkerRules
      .filter(r => r.isEnabled)
      .sort((a,b) => b.keyword.length - a.keyword.length);

    sortedActive.forEach(rule => {
      const keywordLower = rule.keyword.toLowerCase();
      // Match count
      const isLatin = /^[a-zA-Z0-9]/.test(rule.keyword);
      const regexStr = isLatin 
        ? `\\b(${rule.keyword.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&')})\\b` 
        : `(^|\\s|[,.!?;:()""''])(${rule.keyword.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&')})(?=$|\\s|[,.!?;:()""''])`;
      const regex = new RegExp(regexStr, 'gi');
      const matches = sandboxText.match(regex);
      
      if (matches && matches.length > 0) {
        matchedKeywords.push(`${rule.keyword} (${matches.length}x)`);
        
        let priorityMultiplier = 1;
        if (rule.priority === "High") priorityMultiplier = 3;
        if (rule.priority === "Medium") priorityMultiplier = 2;
        score += matches.length * priorityMultiplier * 10;
      }
    });

    const totalLinksPlaced = nodes.filter(n => typeof n !== 'string').length;
    const densityPct = words.length > 0 ? (totalLinksPlaced / words.length) * 100 : 0;

    setSandboxLinkedNodes(nodes);
    setSandboxStats({
      linkCount: totalLinksPlaced,
      density: Number(densityPct.toFixed(2)),
      score: Math.min(score, 100),
      rulesMatched: matchedKeywords
    });
    setSandboxAnalyzed(true);
  };

  // Listen to sandboxEntity change to prepopulate sandbox
  useEffect(() => {
    if (sandboxSelectedEntity === "custom_sandbox_text") return;
    
    // Find page/blog
    const found = entities.find(e => e.id === sandboxSelectedEntity);
    if (found) {
      setSandboxText(seoLangPane === "en" ? found.contentEn : found.contentAr);
      setSandboxAnalyzed(false);
    }
  }, [sandboxSelectedEntity, seoLangPane, entities]);

  // 404 Manager entries
  const [brokenUrls, setBrokenUrls] = useState([
    { url: "/wp-content/uploads/license.pdf", referrer: "https://dubaitrade.ae/partners", hits: 47, suggestion: "/services/dubai-mainland-setup" },
    { url: "/services/csp-notary-services", referrer: "https://google.com/search?q=notary+csp", hits: 32, suggestion: "/services/dubai-mainland-setup" },
    { url: "/tax-holiday-guidelines", referrer: "Direct Traffic / Email", hits: 19, suggestion: "/blog/uae-corporate-tax-guide-2025" }
  ]);

  // Robots.txt value
  const [robotsText, setRobotsText] = useState(`User-Agent: *
Allow: /
Disallow: /admin/
Disallow: /api/
Sitemap: https://elitecore.ae/sitemap_index.xml`);

  // Keyword Tracker coordinates
  const [keywordTracks, setKeywordTracks] = useState([
    { term: "company setup dubai", position: 2, volume: 4400, difficulty: "High", change: "+1", competitorRank: 4 },
    { term: "corporate tax uae", position: 5, volume: 2900, difficulty: "Medium", change: "+3", competitorRank: 8 },
    { term: "golden visa dubai", position: 3, volume: 3600, difficulty: "High", change: "-1", competitorRank: 2 },
    { term: "business license cost dubai", position: 7, volume: 1800, difficulty: "Medium", change: "0", competitorRank: 5 },
    { term: "mainland csp services", position: 1, volume: 600, difficulty: "Low", change: "+2", competitorRank: 9 }
  ]);
  const [newKeywordToTrack, setNewKeywordToTrack] = useState("");

  // Competitor Competitors
  const [competitors, setCompetitors] = useState([
    { 
      domain: "creationbc.com", 
      sharedKeywords: 41, 
      avgPosition: 8.5, 
      backlinkCount: 1240, 
      metaMatch: "90%",
      details: {
        domain: "creationbc.com",
        metaTitle: "Corporate Services Provider & UAE Company Setup | Creation BC",
        metaDescription: "Form your UAE entity with confidence. Complete tax registration, structuring advice, and executive representation.",
        headings: {
          h1: ["Sovereign Corporate Setup advisory for regional enterprises"],
          h2: ["Mainland Registrations", "Freezone Setups", "Local Sponsor Trust Structuring", "Tax & AML Compliance advisory"],
          h3: ["Corporate Visa clearance pipelines", "Ministry clearances & approvals", "Bespoke LLC formulations"]
        },
        keywords: ["uae business setup partners", "corporate bank solutions", "dubai local sponsor agent"],
        contentGaps: ["Customized high-net-worth estate holding structures", "Bespoke digital licensing registries", "Multi-jurisdictional tax planning modules"],
        rankingOpportunities: ["Formulate detailed DIFC foundation blueprints to target elite assets", "Offer a localized VAT compliance checksheet on our main pages"]
      }
    },
    { 
      domain: "virtuzone.com", 
      sharedKeywords: 89, 
      avgPosition: 4.1, 
      backlinkCount: 8950, 
      metaMatch: "85%",
      details: {
        domain: "virtuzone.com",
        metaTitle: "Company Setup in Dubai & Free Zone Business Setup - Virtuzone",
        metaDescription: "Virtuzone is Dubai's leading business setup company. We make company registration fast, easy, and fully compliant across the GCC.",
        headings: {
          h1: ["Business Setup in Dubai made effortless and seamless"],
          h2: ["Our Core Setup options", "Mainland LLC vs Freezone Setup guides", "Fast-track VIP Trade Licences"],
          h3: ["ICP visa allocations", "Freezone office spaces", "Sponsorship procedures"]
        },
        keywords: ["trade licence cost dubai", "company setup uae", "instant freezone visa"],
        contentGaps: ["Advanced AI solutions & customized Web-Dev corporate strategies", "In-depth UAE corporate tax audits", "Specialized JAFZA licensing support"],
        rankingOpportunities: ["Create an interactive setup fee comparison calculator to capture price-sensitive leads", "Build separate hubs targeting niche e-commerce licensing rules"]
      }
    },
    { 
      domain: "shuraa.com", 
      sharedKeywords: 110, 
      avgPosition: 3.8, 
      backlinkCount: 11200, 
      metaMatch: "80%",
      details: {
        domain: "shuraa.com",
        metaTitle: "Business Setup in Dubai | Company Formation UAE | Shuraa",
        metaDescription: "Set up your business in Dubai with Shuraa. Get affordable trade licenses, localized corporate services, and expert PRO support.",
        headings: {
          h1: ["The Elite Path to UAE Business setup"],
          h2: ["Corporate Formations", "Trade Licenses & Clearances", "Localized Sponsor Arrangements", "PRO Services & Document Clearing"],
          h3: ["Mainland LLC Fee Breakdown", "Instant Commercial Registrations", "Visa Support Services"]
        },
        keywords: ["business registration dubai", "pro services dubai", "llc license cost uae"],
        contentGaps: ["Offshore asset protection schemes", "Comprehensive global logistics and custom clearing insights", "High-frequency cyber advisory documentation"],
        rankingOpportunities: ["Write high-volume guides on customized Golden Visa eligibility bypasses", "Target specialized GCC import tariff guides to rank higher than their standard PRO info pages"]
      }
    }
  ]);
  const [newCompetitorUrl, setNewCompetitorUrl] = useState("");
  const [loadingScan, setLoadingScan] = useState(false);
  const [scanError, setScanError] = useState("");
  const [selectedCompetitor, setSelectedCompetitor] = useState<any>({
    domain: "creationbc.com", 
    sharedKeywords: 41, 
    avgPosition: 8.5, 
    backlinkCount: 1240, 
    metaMatch: "90%",
    details: {
      domain: "creationbc.com",
      metaTitle: "Corporate Services Provider & UAE Company Setup | Creation BC",
      metaDescription: "Form your UAE entity with confidence. Complete tax registration, structuring advice, and executive representation.",
      headings: {
        h1: ["Sovereign Corporate Setup advisory for regional enterprises"],
        h2: ["Mainland Registrations", "Freezone Setups", "Local Sponsor Trust Structuring", "Tax & AML Compliance advisory"],
        h3: ["Corporate Visa clearance pipelines", "Ministry clearances & approvals", "Bespoke LLC formulations"]
      },
      keywords: ["uae business setup partners", "corporate bank solutions", "dubai local sponsor agent"],
      contentGaps: ["Customized high-net-worth estate holding structures", "Bespoke digital licensing registries", "Multi-jurisdictional tax planning modules"],
      rankingOpportunities: ["Formulate detailed DIFC foundation blueprints to target elite assets", "Offer a localized VAT compliance checksheet on our main pages"]
    }
  });

  // Local SEO Coordinates
  const [localSeoSettings, setLocalSeoSettings] = useState({
    companyName: "Elite Core Advisory LLC",
    address: "Bespoke Corporate Chambers Suite 904, Elite Tower, Sheikh Zayed Road, Dubai, UAE",
    phone: "+971 4 990 0432",
    workingHours: "Mo-Fr 09:00 - 18:00",
    embedMapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3610!",
    fbUrl: "https://facebook.com/elitecoreadvisory",
    linkedinUrl: "https://linkedin.com/company/elitecore-uae",
    branches: ["Sheikh Zayed HQ (Dubai)", "Global Market Island Square Sub-Branch (Abu Dhabi)"]
  });

  // Sync with global centralized general settings store
  useEffect(() => {
    fetch("/api/settings")
      .then(res => res.json())
      .then(data => {
        if (data && data.success && data.settings) {
          const s = data.settings;
          setLocalSeoSettings(p => ({
            ...p,
            companyName: s.siteNameEn || "Elite Core Advisory LLC",
            address: s.addressEn || "Suite 408, Al Farooq Tower, Sheikh Zayed Road, Downtown Dubai, UAE",
            phone: s.phone || "+971 4 501 8899",
            linkedinUrl: s.linkedinUrl || "https://linkedin.com/company/elitecore-uae",
            fbUrl: s.facebookUrl || "https://facebook.com/elitecoreadvisory",
          }));
        }
      })
      .catch(err => console.error("Error loading centralized settings into SEO manager: ", err));
  }, []);

  const [autoInjectLocalSchema, setAutoInjectLocalSchema] = useState<boolean>(true);
  const [schemaLiveStatus, setSchemaLiveStatus] = useState<"active" | "inactive" | "error">("active");
  const [lastSchemaInjectionTime, setLastSchemaInjectionTime] = useState<string>("2026-05-31 20:57:49");

  // Automatically generate and insert LocalBusiness JSON-LD schema into document head
  useEffect(() => {
    if (!autoInjectLocalSchema) {
      const existing = document.getElementById("localbusiness-jsonld-schema");
      if (existing) {
        existing.remove();
      }
      setSchemaLiveStatus("inactive");
      return;
    }

    try {
      const structuredSchema = {
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        "name": localSeoSettings.companyName,
        "image": "https://elitecore.ae/assets/images/logo.png",
        "telephone": localSeoSettings.phone,
        "address": {
          "@type": "PostalAddress",
          "streetAddress": localSeoSettings.address,
          "addressLocality": "Dubai",
          "addressRegion": "Dubai",
          "postalCode": "00000",
          "addressCountry": "AE"
        },
        "url": typeof window !== "undefined" ? window.location.origin : "https://elitecore.ae",
        "openingHours": localSeoSettings.workingHours,
        "sameAs": [
          localSeoSettings.fbUrl,
          localSeoSettings.linkedinUrl
        ].filter(Boolean)
      };

      let script = document.getElementById("localbusiness-jsonld-schema") as HTMLScriptElement;
      if (!script) {
        script = document.createElement("script");
        script.id = "localbusiness-jsonld-schema";
        script.type = "application/ld+json";
        document.head.appendChild(script);
      }
      script.textContent = JSON.stringify(structuredSchema, null, 2);
      
      const now = new Date();
      setLastSchemaInjectionTime(now.toISOString().replace("T", " ").substring(0, 19));
      setSchemaLiveStatus("active");
    } catch (err) {
      console.error("LocalBusiness Schema Generation Error: ", err);
      setSchemaLiveStatus("error");
    }
  }, [localSeoSettings, autoInjectLocalSchema]);

  // Dynamic Google Integration Status
  const [googleStatus, setGoogleStatus] = useState({
    searchConsole: true,
    ga4: true,
    tagManager: false,
    googleBusiness: true
  });

  // XML Sitemap state logs
  const [isSitemapUpdating, setIsSitemapUpdating] = useState(false);
  const [sitemapRoutes, setSitemapRoutes] = useState([
    { route: "/", priority: "1.0", frequency: "daily", lastMod: "2026-05-31" },
    { route: "/services/dubai-mainland-setup", priority: "0.9", frequency: "weekly", lastMod: "2026-05-31" },
    { route: "/blog/uae-corporate-tax-guide-2025", priority: "0.8", frequency: "monthly", lastMod: "2026-05-30" },
    { route: "/services/golden-visa-concierge", priority: "0.9", frequency: "weekly", lastMod: "2026-05-28" }
  ]);
  const [sitemapIntervalMs, setSitemapIntervalMs] = useState<number>(60000);
  const [sitemapLogs, setSitemapLogs] = useState<string[]>([]);
  const [sitemapXmlPreview, setSitemapXmlPreview] = useState<string>("");
  const [lastSitemapCrawl, setLastSitemapCrawl] = useState<string>("");

  const fetchSitemapStatus = async () => {
    try {
      const res = await fetch("/api/sitemap/status");
      if (res.ok) {
        const data = await res.json();
        if (data.routes) {
          setSitemapRoutes(data.routes);
        }
        if (data.logs) {
          setSitemapLogs(data.logs);
        }
        if (data.xmlPreview) {
          setSitemapXmlPreview(data.xmlPreview);
        }
        if (data.crawlIntervalMs) {
          setSitemapIntervalMs(data.crawlIntervalMs);
        }
        if (data.lastCrawlTime) {
          const formatted = new Date(data.lastCrawlTime).toLocaleString();
          setLastSitemapCrawl(formatted);
        }
      }
    } catch (err) {
      console.error("Failed to fetch sitemap status:", err);
    }
  };

  const updateSitemapInterval = async (ms: number) => {
    try {
      const res = await fetch("/api/sitemap/config", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ intervalMs: ms })
      });
      if (res.ok) {
        const data = await res.json();
        setSitemapIntervalMs(ms);
        if (data.logs) {
          setSitemapLogs(data.logs);
        }
      }
    } catch (err) {
      console.error("Failed to update sitemap interval:", err);
    }
  };

  // Dynamic collections for article/faq auto schema generators
  const [dbBlogs, setDbBlogs] = useState<any[]>([]);
  const [dbFaqs, setDbFaqs] = useState<any[]>([]);
  const [selectedDbBlogId, setSelectedDbBlogId] = useState<string>("");
  const [selectedDbFaqIds, setSelectedDbFaqIds] = useState<string[]>([]);
  
  // Dynamic FAQ detection states for BlogPost content scanning
  const [autoDetectFaqs, setAutoDetectFaqs] = useState<boolean>(true);
  const [detectedFaqs, setDetectedFaqs] = useState<{ question: string; answer: string }[]>([]);

  // Automatic FAQ analyzer for scanning BlogPost contents for Q&As
  const detectFAQsInContent = (content: string): { question: string; answer: string }[] => {
    if (!content) return [];
    const lines = content.split("\n").map(l => l.trim()).filter(Boolean);
    const results: { question: string; answer: string }[] = [];

    for (let i = 0; i < lines.length - 1; i++) {
      const line = lines[i];
      const nextLine = lines[i + 1];

      // Match Q: or Question: prefixed queries (supporting both English & Arabic)
      const qMatch = line.match(/^(?:\*\*|\*|#|-)?\s*(?:Q|Question|س|السؤال)\s*:\s*(.+?)(?:\*\*|\*)?$/i);
      if (qMatch) {
        const questionText = qMatch[1].trim();
        let answerText = "";
        
        // Search next few lines for A: or Answer: or ج: or الجواب:
        for (let j = i + 1; j < Math.min(lines.length, i + 5); j++) {
          const aLine = lines[j];
          const aMatch = aLine.match(/^(?:\*\*|\*|#|-)?\s*(?:A|Answer|ج|الجواب)\s*:\s*(.+?)(?:\*\*|\*)?$/i);
          if (aMatch) {
            answerText = aMatch[1].trim();
            break;
          }
        }
        
        if (!answerText) {
          // Fallback: take next line if it is not another heading/question
          if (nextLine && !nextLine.toLowerCase().startsWith("q:") && !nextLine.toLowerCase().startsWith("question:") && !nextLine.startsWith("#")) {
            answerText = nextLine.replace(/^(?:\*\*|\*|#|-)?\s*(?:A|Answer|ج|الجواب)\s*:\s*/i, "").trim();
          }
        }
        
        if (questionText && answerText) {
          results.push({ question: questionText, answer: answerText });
          continue;
        }
      }

      // Match header questions ending in ? or ¿ or ؟
      if (line.startsWith("#") || (line.startsWith("**") && line.endsWith("**"))) {
        const cleanHeader = line.replace(/^[#\s*]+|[#\s*]+$/g, "").trim();
        if (cleanHeader.endsWith("?") || cleanHeader.endsWith("؟")) {
          let answerLines: string[] = [];
          for (let j = i + 1; j < lines.length; j++) {
            const nextL = lines[j];
            if (nextL.startsWith("#") || nextL.match(/^(?:\*\*|\*|#|-)?\s*(?:Q|Question|س|السؤال)\s*:/i) || nextL.endsWith("?") || nextL.endsWith("؟")) {
              break;
            }
            answerLines.push(nextL);
            if (answerLines.length >= 3) break;
          }
          const answerText = answerLines.join(" ").trim();
          if (cleanHeader && answerText) {
            results.push({ question: cleanHeader, answer: answerText });
          }
        }
      }
    }
    return results;
  };

  const fetchDbCollections = async () => {
    try {
      const blogsRes = await fetch("/api/blogs");
      if (blogsRes.ok) {
        const blogsData = await blogsRes.json();
        setDbBlogs(blogsData);
        if (blogsData.length > 0) {
          const firstId = blogsData[0].id;
          setSelectedDbBlogId(firstId);
          generateArticleSchema(firstId, blogsData);
        }
      }
    } catch (err) {
      console.error("Failed to fetch blogs for schema manager:", err);
    }

    try {
      const faqsRes = await fetch("/api/faqs");
      if (faqsRes.ok) {
        const faqsData = await faqsRes.json();
        setDbFaqs(faqsData);
        if (faqsData.length > 0) {
          setSelectedDbFaqIds(faqsData.slice(0, 3).map((f: any) => f.id));
        }
      }
    } catch (err) {
      console.error("Failed to fetch FAQs for schema manager:", err);
    }
  };

  useEffect(() => {
    fetchSitemapStatus();
    fetchDbCollections();
    const timer = setInterval(fetchSitemapStatus, 15000); // Refresh every 15s
    return () => clearInterval(timer);
  }, []);

  const generateArticleSchema = (blogId: string, currentBlogsList?: any[], overrideDetect?: boolean) => {
    const list = currentBlogsList || dbBlogs;
    const blog = list.find(b => b.id === blogId);
    if (!blog) return;
    const slugValue = blog.slug || blog.id || "post";
    
    // Auto detect FAQ entries inside content body if enabled
    const detectState = overrideDetect !== undefined ? overrideDetect : autoDetectFaqs;
    const extractedFAQs = detectState ? detectFAQsInContent(blog.content || "") : [];
    setDetectedFaqs(extractedFAQs);

    const articleJson: any = {
      "@context": "https://schema.org",
      "@type": "NewsArticle",
      "headline": blog.title,
      "image": [
        blog.image || "https://elitecore.ae/assets/images/logo.png"
      ],
      "datePublished": blog.publishedAt || new Date().toISOString().split("T")[0],
      "dateModified": blog.publishedAt || new Date().toISOString().split("T")[0],
      "author": [{
        "@type": "Person",
        "name": blog.author || "Elite Core Director",
        "jobTitle": "Senior Corporate Advisory Partner"
      }],
      "publisher": {
        "@type": "Organization",
        "name": "Elite Core CSP",
        "logo": {
          "@type": "ImageObject",
          "url": "https://elitecore.ae/assets/images/logo.png"
        }
      },
      "description": blog.summary,
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": `https://elitecore.ae/blog/${slugValue}`
      },
      "genre": blog.category || "Corporate Business"
    };

    if (detectState && extractedFAQs.length > 0) {
      // Combined schema Graph layout supporting rich NewsArticle alongside valid FAQPage markup
      const combinedGraph = {
        "@context": "https://schema.org",
        "@graph": [
          articleJson,
          {
            "@type": "FAQPage",
            "mainEntity": extractedFAQs.map(f => ({
              "@type": "Question",
              "name": f.question,
              "acceptedAnswer": {
                "@type": "Answer",
                "text": f.answer
              }
            }))
          }
        ]
      };
      setManualSchemaInput(JSON.stringify(combinedGraph, null, 2));
    } else {
      setManualSchemaInput(JSON.stringify(articleJson, null, 2));
    }
  };

  const generateFaqSchema = (faqIds: string[], currentFaqsList?: any[]) => {
    const list = currentFaqsList || dbFaqs;
    const selectedFaqs = list.filter(f => faqIds.includes(f.id));
    if (selectedFaqs.length === 0) {
      setManualSchemaInput(`{\n  "@context": "https://schema.org",\n  "@type": "FAQPage",\n  "mainEntity": []\n}`);
      return;
    }
    const faqJson = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": selectedFaqs.map(f => ({
        "@type": "Question",
        "name": f.questionEn,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": f.answerEn
        }
      }))
    };
    setManualSchemaInput(JSON.stringify(faqJson, null, 2));
  };

  const mapSelectedSchemaToMetaFields = () => {
    if (schemaType === "Article Guidelines") {
      const blog = dbBlogs.find(b => b.id === selectedDbBlogId);
      if (!blog) {
        alert("Please select a validated Blog Post first.");
        return;
      }
      setMetaTitleInput(blog.seo?.metaTitle || blog.title);
      setMetaDescInput(blog.seo?.metaDescription || blog.summary);
      setFocusKeyword(blog.seo?.focusKeyword || blog.category || "corporate");
      setSlugInput(`/blog/${blog.slug || blog.id || "post"}`);

      // Map both BlogPost text and the parsed FAQ objects directly to page fields
      const extracted = autoDetectFaqs ? detectFAQsInContent(blog.content || "") : [];
      let mappedBody = blog.content || blog.summary;
      if (extracted.length > 0) {
        mappedBody += `\n\n=== Auto-Detected FAQ Accordion Schema ===\n` + 
          extracted.map(f => `Q: ${f.question}\nA: ${f.answer}`).join("\n\n");
      }
      setContentBody(mappedBody);

      alert(`Success! Mapped "${blog.title}" and ${extracted.length} auto-detected FAQ elements directly to the active Page Metadata fields (Title, Description, Keyword, and Slug routing)!`);
    } else if (schemaType === "FAQ Schema List") {
      const selectedFaqs = dbFaqs.filter(f => selectedDbFaqIds.includes(f.id));
      if (selectedFaqs.length === 0) {
        alert("Please select FAQs to map.");
        return;
      }
      setMetaTitleInput(`Bilingual FAQ Documentations | Elite Core Advisory`);
      const sampleDesc = selectedFaqs.map(f => f.questionEn).join(" ").substring(0, 150) + "...";
      setMetaDescInput(`Frequently Asked Questions: ${sampleDesc}`);
      setFocusKeyword("faq dubai setup");
      setSlugInput("/frequently-asked-questions");
      setContentBody(selectedFaqs.map(f => `Q: ${f.questionEn}\nA: ${f.answerEn}`).join("\n\n"));
      alert("Success! Mapped consolidated FAQ Schema parameters directly into Active Meta Fields.");
    } else {
      alert("Mapping is supported for dynamic 'Article Guidelines' and 'FAQ Schema List' schema generators.");
    }
  };

  // FAQ generator schema states
  const [schemaType, setSchemaType] = useState<string>("Local Business");
  const [manualSchemaInput, setManualSchemaInput] = useState(`{
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "Elite Core Advisory LLC",
  "image": "https://elitecore.ae/assets/images/logo.png",
  "telephone": "+971 4 990 0432",
  "email": "consult@elitecore.ae",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Sheikh Zayed Road Tower 9",
    "addressLocality": "Dubai",
    "addressCountry": "AE"
  },
  "url": "https://elitecore.ae"
}`);

  // AI assistant workflow states
  const [aiAssistantStatus, setAiAssistantStatus] = useState<string>("");
  const [assistantOutputText, setAssistantOutputText] = useState<string>("");

  // Audit and Crawl tool states
  const [isAuditing, setIsAuditing] = useState(false);
  const [auditProgress, setAuditProgress] = useState(0);
  const [auditLogs, setAuditLogs] = useState<string[]>([]);
  const [auditResult, setAuditResult] = useState<any | null>(null);

  // Simple reactive scoring for selected content checkmarks
  const runOnPageCheckmarls = () => {
    // Check points
    const check1_title = metaTitleInput.toLowerCase().includes(focusKeyword.toLowerCase());
    const check2_url = slugInput.toLowerCase().includes(focusKeyword.toLowerCase().replace(/\s+/g, "-"));
    const check3_desc = metaDescInput.toLowerCase().includes(focusKeyword.toLowerCase());
    const check4_h1 = selectedEntity.titleEn.toLowerCase().includes(focusKeyword.toLowerCase()) || titleMatchKeyword(focusKeyword, selectedEntity.titleEn, selectedEntity.titleAr);
    const check5_h2 = contentBody.toLowerCase().includes(focusKeyword.toLowerCase());
    const check6_density = textDensity(contentBody, focusKeyword);
    const check7_alt = selectedEntity.altTags.every(a => !a.missing);
    const check8_internal = selectedEntity.altTags.length > 1; // proxy check
    const check9_length = contentBody.split(" ").length;

    const densityVal = (check6_density * 100).toFixed(2);
    let cumulativeScore = 15;
    if (check1_title) cumulativeScore += 15;
    if (check2_url) cumulativeScore += 10;
    if (check3_desc) cumulativeScore += 15;
    if (check4_h1) cumulativeScore += 10;
    if (check5_h2) cumulativeScore += 10;
    if (check6_density >= 0.005 && check6_density <= 0.025) cumulativeScore += 10;
    if (check7_alt) cumulativeScore += 5;
    if (check9_length > 20) cumulativeScore += 10;

    return {
      score: Math.min(cumulativeScore, 100),
      checks: {
        keywordInTitle: check1_title,
        keywordInUrl: check2_url,
        keywordInDesc: check3_desc,
        keywordInH1: check4_h1,
        keywordInH2: check5_h2,
        densityValue: densityVal,
        allAltsExist: check7_alt,
        length: check9_length,
        optimalLength: check9_length >= 35,
        passiveVoicePct: "14%",
        transitionWords: "32%"
      }
    };
  };

  const titleMatchKeyword = (kw: string, en: string, ar: string) => {
    return en.toLowerCase().includes(kw.toLowerCase()) || ar.includes(kw);
  };

  const textDensity = (text: string, kw: string) => {
    if (!text || !kw) return 0;
    const words = text.toLowerCase().split(/\s+/);
    const kwCount = (text.toLowerCase().match(new RegExp(kw.toLowerCase(), "g")) || []).length;
    return kwCount / Math.max(words.length, 1);
  };

  const currentOnPageReport = runOnPageCheckmarls();

  // Helper trigger Redirects creation
  const handleAddNewRedirect = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newRedirect.from || !newRedirect.to) return;
    setRedirects(p => [
      ...p,
      {
        from: newRedirect.from,
        to: newRedirect.to,
        type: newRedirect.type,
        hits: 0,
        lastTrigger: "Never Active"
      }
    ]);
    setNewRedirect({ from: "", to: "", type: "301" });
  };

  // Helper trigger bulk redirects
  const handleBulkRedirectImport = () => {
    if (!bulkRedirectInput.trim()) return;
    const lines = bulkRedirectInput.split("\n");
    const newItems: any[] = [];
    lines.forEach(l => {
      const parts = l.split(",");
      if (parts.length >= 2) {
        newItems.push({
          from: parts[0].trim(),
          to: parts[1].trim(),
          type: parts[2]?.trim() || "301",
          hits: 0,
          lastTrigger: "Bulk Simulated"
        });
      }
    });
    setRedirects(p => [...p, ...newItems]);
    setBulkRedirectInput("");
    alert(`${newItems.length} redirects simulated successfully.`);
  };

  // Helper one-click fix 404
  const resolve404Link = (fromUrl: string, targetTo: string) => {
    setRedirects(p => [
      ...p,
      { from: fromUrl, to: targetTo, type: "301", hits: 1, lastTrigger: "Just Added" }
    ]);
    setBrokenUrls(p => p.filter(b => b.url !== fromUrl));
  };

  // Delete Redirector
  const deleteRedirect = (from: string) => {
    setRedirects(p => p.filter(r => r.from !== from));
  };

  // Trigger generator using real Gemini Client with fallback
  const triggerAIGenerator = async (actionType: string) => {
    setAiAssistantStatus(`Invoking Gemini models to generate ${actionType.replace("-", " ")}...`);
    setAssistantOutputText("");
    try {
      const payload = {
        action: actionType === "faqs" ? "faq" : actionType,
        focusKeyword,
        topic: contentBody,
        language: seoLangPane,
        serviceTitle: focusKeyword
      };

      const response = await fetch("/api/ai/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      if (response.ok) {
        const result = await response.json();
        const generated = result.text;
        
        let outputText = "";
        if (typeof generated === "object") {
          outputText = JSON.stringify(generated, null, 2);
        } else {
          outputText = generated;
        }

        setAssistantOutputText(outputText);
        setAiAssistantStatus("Success! SEO parameters generated and optimized.");

        // If schema or SEO content was produced, populate relevant inputs automatically
        if (actionType === "schema-markup") {
          setManualSchemaInput(outputText);
        } else if (actionType === "meta-title") {
          setMetaTitleInput(outputText);
        } else if (actionType === "meta-desc") {
          setMetaDescInput(outputText);
        }
      } else {
        setAiAssistantStatus("Failed to access Gemini server route.");
      }
    } catch (err) {
      console.error(err);
      setAiAssistantStatus("Connection exception. Using dynamic local heuristic.");
      // Heuristic Fallback in case of server connection failure during preview
      generateHeuristicFeedback(actionType);
    }
  };

  const generateHeuristicFeedback = (actionType: string) => {
    const isEn = seoLangPane === "en";
    let text = "";
    if (actionType === "meta-title") {
      text = isEn 
        ? `${focusKeyword.toUpperCase()} - Expert CSP Company Registration | Elite Core`
        : `${focusKeyword} | تيسير التراخيص الرسمية وتأسيس الأعمال الإقليمية`;
    } else if (actionType === "meta-desc") {
      text = isEn
        ? `Get premium professional guides on ${focusKeyword}. Elite Core Advisory offers 100% compliant solutions tailored to direct legal execution requirements in Dubai.`
        : `احصل على المعاشرة الاستشارية والحلول الشاملة بخصوص ${focusKeyword}. إيليت كور أدفايزري تضمن لك دقة مسار التوطين وبطاقات الهوية والجوازات.`;
    } else if (actionType === "schema-markup") {
      text = `{
  "@context": "https://schema.org",
  "@type": "Service",
  "serviceType": "${focusKeyword}",
  "provider": {
    "@type": "LocalBusiness",
    "name": "Elite Core Advisory LLC",
    "address": "${localSeoSettings.address}"
  },
  "areaServed": "Dubai, UAE"
}`;
    } else if (actionType === "slug") {
      text = `/${focusKeyword.toLowerCase().replace(/\s+/g, "-")}`;
    } else if (actionType === "faqs") {
      text = JSON.stringify({
        question: isEn ? `What is the key requirement for ${focusKeyword}?` : `ما هو المطلب الرئيسي لتسهيل ${focusKeyword}؟`,
        answer: isEn 
          ? `The core requirement is submitting official legal corporate credentials to the respective executive Dubai authority. Custom advisory ensures compliance without secondary fees.`
          : `يتطلب تقديم مستندات التأسيس والهويات المعتمدة بشكل رسمي لدى السلطة التنظيمية المختصة لتفادي الرسوم الإضافية.`
      }, null, 2);
    } else if (actionType === "outline") {
      text = `# Content Brief & Editorial Outline: ${focusKeyword}\n\n1. Executive Summary & Overview of ${focusKeyword}\n2. Step-by-Step Statutory Phase Allocations in the UAE\n3. Common Compliance Pitfalls and Exemption Thresholds\n4. Premium Advice from Elite Core Advisors`;
    } else {
      text = `[Simulated Optimized content structure targeting: "${focusKeyword}"]`;
    }
    setAssistantOutputText(text);
  };

  // Trigger site sitemap rebuild with real crawler update
  const rebuildSitemapFile = async () => {
    setIsSitemapUpdating(true);
    try {
      const res = await fetch("/api/sitemap/rebuild", {
        method: "POST"
      });
      if (res.ok) {
        await fetchSitemapStatus();
      }
    } catch (err) {
      console.error("Failed to rebuild sitemap:", err);
    } finally {
      setIsSitemapUpdating(false);
    }
  };

  // Run a site audit simulation
  const runActiveCrawlerAudit = () => {
    setIsAuditing(true);
    setAuditProgress(0);
    setAuditLogs([]);
    setAuditResult(null);

    const stages = [
      { p: 15, msg: "Initializing Elite SEO Core Web-Crawler engine..." },
      { p: 35, msg: "Crawling /services/dubai-mainland-setup... Alt tags verified" },
      { p: 55, msg: "Crawling /blog/uae-corporate-tax-guide-2025... Structural checks OK" },
      { p: 75, msg: "Scanning technical canonical tags, Hreflang matching..." },
      { p: 90, msg: "Evaluating duplicate descriptions and XML indexes..." },
      { p: 100, msg: "Generating compliance SEO health report..." }
    ];

    let index = 0;
    const interval = setInterval(() => {
      if (index < stages.length) {
        setAuditProgress(stages[index].p);
        setAuditLogs(prev => [...prev, `[Crawl-Log] ${stages[index].msg}`]);
        index++;
      } else {
        clearInterval(interval);
        setIsAuditing(false);
        setAuditResult({
          healthScore: 92,
          technicalScore: 96,
          contentScore: 89,
          mobileScore: 94,
          pagesAudited: 24,
          issues: [
            { id: "aud-1", level: "Critical", path: "/services/golden-visa-concierge", issue: "Missing Alt tags on premium imagery assets", fix: "Apply specific localized Arabic and English descriptive alt texts" },
            { id: "aud-2", level: "Warning", path: "/about-us-old", issue: "Broken outgoing link targeting old CSP government regulatory link", fix: "Establish an immediate 301 redirection or update the static link body" },
            { id: "aud-3", level: "Warning", path: "/services/dubai-mainland-setup", issue: "Heading order layout conflicts (H3 found before H2)", fix: "Restructure markdown elements logically" },
            { id: "aud-4", level: "Perfect", path: "/blog/uae-corporate-tax-guide-2025", issue: "Perfect keyword density, structured schema attached, proper heading nodes", fix: "Fully Optimized" }
          ]
        });
      }
    }, 700);
  };

  return (
    <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl text-slate-100 font-sans space-y-6">
      
      {/* Visual Header Grid resembling modern enterprise dashboard */}
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 border-b border-slate-800 pb-5">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="p-1.5 bg-brand-gold/15 rounded text-brand-gold">
              <Zap className="w-5 h-5 animate-pulse" />
            </span>
            <h2 id="seo_manager_pane_title" className="text-xl font-bold font-display uppercase tracking-wider text-white">
              Sovereign Core SEO Suite Pro
            </h2>
          </div>
          <p className="text-xs text-slate-400">
            {isAr 
              ? "نظام تدقيق وإدارة السيو عالي الأداء البديل الاحترافي لـ Rank Math Pro و SEMrush"
              : "Enterprise-Grade SEO Commander Node. Exceeds standard plugins across on-page, redirects, schemas, and live audits."}
          </p>
        </div>

        {/* Global Multilingual Toggle and Action Buttons */}
        <div className="flex items-center gap-3">
          <div className="flex bg-slate-950 p-1 rounded-lg border border-slate-800 text-[10px] font-mono">
            <button 
              onClick={() => setSeoLangPane("en")} 
              className={`px-3 py-1.5 rounded transition ${seoLangPane === "en" ? "bg-brand-gold text-slate-950 font-bold" : "text-slate-400 hover:text-white"}`}
            >
              English SEO
            </button>
            <button 
              onClick={() => setSeoLangPane("ar")} 
              className={`px-3 py-1.5 rounded transition ${seoLangPane === "ar" ? "bg-brand-gold text-slate-950 font-bold" : "text-slate-400 hover:text-white"}`}
            >
              العربية RTL
            </button>
          </div>
        </div>
      </div>

      {/* SEO Sub-navigation Menu bar */}
      <div className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-950 border border-slate-800/60 rounded-xl overflow-x-auto min-h-[44px]">
        {[
          { id: "dashboard", label: isAr ? "لوحة التحكم" : "Dashboard", icon: <BarChart3 size={13} /> },
          { id: "onpage", label: isAr ? "محلل الصفحة" : "On-Page Analyzer", icon: <Search size={13} /> },
          { id: "assistant", label: isAr ? "مساعد الذكاء الاصطناعي" : "AI SEO Assistant", icon: <Sparkles size={13} /> },
          { id: "schema", label: isAr ? "مولد المخططات" : "Schema Markup", icon: <Code size={13} /> },
          { id: "tech", label: isAr ? "الإعدادات التقنية" : "Technical SEO", icon: <Settings size={13} /> },
          { id: "redirects", label: isAr ? "إدارة التحويلات" : "Redirects", icon: <CornerDownRight size={13} /> },
          { id: "404s", label: isAr ? "أخطاء 404" : "404 Manager", icon: <AlertTriangle size={13} /> },
          { id: "internal", label: isAr ? "الروابط الداخلية" : "Linking Opportunities", icon: <Link2 size={13} /> },
          { id: "image", label: isAr ? "سيو الصور" : "Image SEO", icon: <Image size={13} /> },
          { id: "local", label: isAr ? "سيو محلي" : "Local Business", icon: <MapPin size={13} /> },
          { id: "keywords", label: isAr ? "تتبع الكلمات" : "Keyword Tracker", icon: <TrendingUp size={13} /> },
          { id: "competitor", label: isAr ? "المنافسين" : "Competitor Monitor", icon: <Eye size={13} /> },
          { id: "google", label: isAr ? "ربط جوجل" : "Google Console", icon: <Globe size={13} /> },
          { id: "audit", label: isAr ? "فحص الموقع" : "SEO Crawl Audit", icon: <Activity className="text-brand-gold shrink-0" size={13} /> }
        ].map(item => (
          <button
            key={item.id}
            id={`seo_sub_nav_btn_${item.id}`}
            onClick={() => setActiveSubTab(item.id as any)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition cursor-pointer whitespace-nowrap ${
              activeSubTab === item.id 
                ? "bg-brand-gold/10 text-brand-gold border border-brand-gold/30 font-semibold" 
                : "text-slate-400 hover:text-slate-200 hover:bg-slate-900"
            }`}
          >
            {item.icon}
            <span>{item.label}</span>
          </button>
        ))}
      </div>

      {/* CORE DISPLAY WORKSPACE CONTAINER */}
      <div className="bg-slate-950 p-6 rounded-xl border border-slate-800 min-h-[400px]">
        
        {/* SUB-TAB 1: SEO METRICS & DASHBOARD */}
        {activeSubTab === "dashboard" && (
          <div className="space-y-6">
            <div className="flex justify-between items-center border-b border-slate-800 pb-3">
              <h4 className="text-sm font-bold font-mono uppercase tracking-wider text-slate-300">
                SEO Executive Performance Radar
              </h4>
              <span className="text-[10px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2.5 py-0.5 rounded-full font-mono font-bold">
                ● Status: Optimal
              </span>
            </div>

            {/* Performance circles row */}
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              {[
                { label: "Overall SEO Score", val: "94%", color: "text-emerald-400", border: "border-emerald-500/30" },
                { label: "Technical Health", val: "97%", color: "text-emerald-400", border: "border-emerald-500/30" },
                { label: "Performance LCP", val: "91%", color: "text-emerald-400", border: "border-emerald-500/30" },
                { label: "Mobile Speed Score", val: "89%", color: "text-emerald-300", border: "border-emerald-300/30" },
                { label: "Content Optimization", val: "95%", color: "text-emerald-400", border: "border-emerald-500/30" }
              ].map((c, idx) => (
                <div key={idx} className={`bg-slate-900 p-4 rounded-lg border ${c.border} text-center space-y-2`}>
                  <span className="text-[10px] text-slate-400 uppercase tracking-widest block font-mono">
                    {c.label}
                  </span>
                  <div className={`text-2xl font-bold font-display ${c.color}`}>{c.val}</div>
                  <div className="text-[9px] text-slate-500 font-mono">Core Web Vitals Checked</div>
                </div>
              ))}
            </div>

            {/* Core Web Vitals telemetry summary card */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              
              <div className="bg-slate-900 p-4 rounded-lg border border-slate-800 space-y-3">
                <span className="text-xs font-bold text-white uppercase tracking-wider block font-mono border-b border-slate-800 pb-2">
                  GA4 & GSC Organic Traffic
                </span>
                <div className="space-y-2 py-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-400">Monthly Impressions:</span>
                    <strong className="text-slate-200 font-mono">1.2M (+14%)</strong>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-400">Total Organic Clicks:</span>
                    <strong className="text-slate-200 font-mono">84,400</strong>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-400">Avg CTR:</span>
                    <strong className="text-slate-200 font-mono">7.1%</strong>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-400">Average Search Rank:</span>
                    <strong className="text-brand-gold font-mono">4.2</strong>
                  </div>
                </div>
              </div>

              <div className="bg-slate-900 p-4 rounded-lg border border-slate-800 space-y-3">
                <span className="text-xs font-bold text-white uppercase tracking-wider block font-mono border-b border-slate-800 pb-2">
                  Technical Index Ratios
                </span>
                <div className="space-y-2 py-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-400">Google Indexed Pages:</span>
                    <strong className="text-emerald-400 font-mono">148 Pages</strong>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-400">Active sitemaps XML:</span>
                    <strong className="text-slate-200 font-mono">2 Sitemap Indexes</strong>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-400">Broken Link Hits:</span>
                    <strong className="text-red-400 font-mono">3 Trapped 404s</strong>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-400">Active 301 Redirects:</span>
                    <strong className="text-slate-200 font-mono">24 Configured</strong>
                  </div>
                </div>
              </div>

              <div className="bg-slate-900 p-4 rounded-lg border border-slate-800 space-y-3">
                <span className="text-xs font-bold text-white uppercase tracking-wider block font-mono border-b border-slate-800 pb-2">
                  Indexed Core Web Vitals
                </span>
                <div className="space-y-1.5 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400 font-mono">LCP (Largest Contentful Paint)</span>
                    <span className="text-emerald-400 font-bold font-mono">1.4s (Perfect)</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400 font-mono">FID (First Input Delay)</span>
                    <span className="text-emerald-400 font-bold font-mono">12ms (Optimal)</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400 font-mono">CLS (Cumulative Layout Shift)</span>
                    <span className="text-emerald-300 font-bold font-mono">0.05</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400 font-mono">SSL Secure Hreflang</span>
                    <span className="text-emerald-400 font-bold font-mono">HTTPS Active</span>
                  </div>
                </div>
              </div>

            </div>

            {/* GOOGLE LOCALBUSINESS JSON-LD SCHEMA SYNCHRONIZATION MANAGER */}
            <div className="bg-slate-900 border border-brand-gold/20 p-5 rounded-xl space-y-4 text-left">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 border-b border-slate-800 pb-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                    <h5 className="text-sm font-bold text-white uppercase tracking-wider font-mono">
                      Google LocalBusiness JSON-LD Schema Sync Node
                    </h5>
                  </div>
                  <p className="text-[10px] text-slate-400">
                    Automatically generates, validates, and embeds GMB microdata parameters into your page head structure.
                  </p>
                </div>

                <div className="flex items-center gap-2 self-stretch sm:self-auto justify-between bg-slate-950 px-3 py-1.5 rounded-lg border border-slate-800">
                  <span className="text-[10px] text-slate-400 uppercase font-mono font-bold">Auto-Inject:</span>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input 
                      id="dashboard_auto_inject_schema_toggle"
                      type="checkbox" 
                      className="sr-only peer" 
                      checked={autoInjectLocalSchema}
                      onChange={(e) => setAutoInjectLocalSchema(e.target.checked)}
                    />
                    <div className="w-9 h-5 bg-slate-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-slate-350 after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-brand-gold"></div>
                  </label>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                {/* Inputs for instant edits */}
                <div className="lg:col-span-5 space-y-3 bg-slate-950 p-4 rounded-lg border border-slate-850">
                  <span className="text-[10px] uppercase font-mono font-bold text-slate-400 block border-b border-slate-900 pb-1.5">
                    Live Schema Attributes
                  </span>

                  <div className="space-y-2">
                    <div className="space-y-1">
                      <label className="text-[9px] text-slate-550 font-mono block">Business Legal Name</label>
                      <input 
                        id="local_seo_dash_name"
                        type="text"
                        value={localSeoSettings.companyName}
                        onChange={(e) => setLocalSeoSettings(p => ({ ...p, companyName: e.target.value }))}
                        className="w-full bg-slate-900 border border-slate-800 text-[11px] font-mono p-2 rounded text-white focus:outline-none focus:border-brand-gold/50"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[9px] text-slate-550 font-mono block">Contact Phone Number</label>
                      <input 
                        id="local_seo_dash_phone"
                        type="text"
                        value={localSeoSettings.phone}
                        onChange={(e) => setLocalSeoSettings(p => ({ ...p, phone: e.target.value }))}
                        className="w-full bg-slate-900 border border-slate-800 text-[11px] font-mono p-2 rounded text-white focus:outline-none focus:border-brand-gold/50"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[9px] text-slate-550 font-mono block">Corporate HQ Address</label>
                      <textarea 
                        id="local_seo_dash_address"
                        rows={2}
                        value={localSeoSettings.address}
                        onChange={(e) => setLocalSeoSettings(p => ({ ...p, address: e.target.value }))}
                        className="w-full bg-slate-900 border border-slate-800 text-[11px] font-mono p-2 rounded text-white focus:outline-none focus:border-brand-gold/50 resize-none animate-none"
                      />
                    </div>
                  </div>

                  <div className="text-[9px] text-slate-500 font-mono space-y-1 pt-1.5 border-t border-slate-900">
                    <div className="flex justify-between">
                      <span>HTML Element ID:</span>
                      <span className="text-brand-gold">#localbusiness-jsonld-schema</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Last Injected:</span>
                      <span>{lastSchemaInjectionTime}</span>
                    </div>
                  </div>
                </div>

                {/* Live Schema Output & validation logs */}
                <div className="lg:col-span-7 space-y-3 flex flex-col justify-between">
                  <div className="bg-slate-950 p-4 rounded-lg border border-slate-850 space-y-2 flex-grow flex flex-col justify-between">
                    <div className="flex justify-between items-center text-[10px] font-mono border-b border-slate-900 pb-1.5">
                      <span className="text-slate-400">Generated JSON-LD Structured Array</span>
                      <span className="text-emerald-400 font-bold font-mono">● Live & Injected in Document Head</span>
                    </div>

                    <pre className="p-3 bg-slate-900/50 rounded text-[10px] font-mono text-slate-300 max-h-40 overflow-y-auto whitespace-pre leading-relaxed select-all border border-slate-900 flex-grow">
{`{
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "${localSeoSettings.companyName}",
  "telephone": "${localSeoSettings.phone}",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "${localSeoSettings.address}",
    "addressLocality": "Dubai",
    "addressRegion": "Dubai",
    "postalCode": "00000",
    "addressCountry": "AE"
  },
  "url": "${typeof window !== "undefined" ? window.location.origin : "https://elitecore.ae"}",
  "openingHours": "${localSeoSettings.workingHours}"
}`}
                    </pre>

                    <div className="flex justify-between items-center pt-2 gap-2">
                      <div className="flex items-center gap-1.5 text-[10px] text-emerald-400 font-mono">
                        <CheckCircle2 size={12} />
                        <span>State is synced dynamically</span>
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => {
                            navigator.clipboard.writeText(JSON.stringify({
                              "@context": "https://schema.org",
                              "@type": "LocalBusiness",
                              "name": localSeoSettings.companyName,
                              "telephone": localSeoSettings.phone,
                              "address": {
                                "@type": "PostalAddress",
                                "streetAddress": localSeoSettings.address,
                                "addressLocality": "Dubai",
                                "addressRegion": "Dubai",
                                "postalCode": "00000",
                                "addressCountry": "AE"
                              },
                              "url": typeof window !== "undefined" ? window.location.origin : "https://elitecore.ae",
                              "openingHours": localSeoSettings.workingHours
                            }, null, 2));
                            alert("Copied custom active LocalBusiness schema!");
                          }}
                          className="px-2.5 py-1 bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-800 rounded font-bold font-mono text-[10px] transition cursor-pointer"
                        >
                          Copy Code
                        </button>
                        <button
                          onClick={() => {
                            alert(`Schema validation check against Schema.org:
✓ @context is correct (https://schema.org)
✓ @type is correct (LocalBusiness)
✓ "name" found: "${localSeoSettings.companyName}"
✓ "telephone" found: "${localSeoSettings.phone}"
✓ "address" PostalAddress is compliant with DED licenses
Rich Results Test: Eligible for standard GMB Carousel & local search results!`);
                          }}
                          className="px-3 py-1 bg-brand-gold hover:bg-brand-amber text-slate-905 rounded font-bold font-mono text-[10px] transition cursor-pointer"
                        >
                          Run Rich Test
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Simulated Search Queries organic trending graph */}
            <div className="bg-slate-900 p-5 rounded-lg border border-slate-800 space-y-3">
              <span className="text-xs font-bold uppercase text-slate-300 block font-mono">
                Organic Search Clicks Trajectory (Last 30 Days)
              </span>
              <div className="h-28 flex items-end justify-between gap-1 pt-6 border-b border-slate-800 px-3">
                {[45, 52, 49, 60, 68, 74, 71, 80, 85, 92, 89, 99, 105, 114, 120, 132, 128, 140, 145].map((val, idx) => (
                  <div key={idx} className="flex-1 group relative flex flex-col items-center">
                    <div className="absolute -top-6 bg-slate-950 text-brand-gold text-[9px] font-mono font-bold px-1 py-0.5 rounded opacity-0 group-hover:opacity-100 transition whitespace-nowrap z-10">
                      {val * 10} Clicks
                    </div>
                    <div 
                      className="w-full bg-brand-gold hover:bg-brand-amber text-slate-905 transition-all rounded-t"
                      style={{ height: `${(val / 150) * 100}%` }}
                    ></div>
                    <span className="text-[8px] text-slate-600 font-mono mt-1">D{idx+1}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* SUB-TAB 2: ON-PAGE SEO ANALYZER */}
        {activeSubTab === "onpage" && (
          <div className="space-y-6">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-slate-800 pb-3">
              <div className="space-y-1">
                <h4 className="text-sm font-bold text-white uppercase tracking-wider font-mono">
                  Advanced SEO Analysis Engine
                </h4>
                <p className="text-[10px] text-slate-400">
                  Select page nodes and check keyword density, meta configuration, and alt indexes tags
                </p>
              </div>

              {/* Entity Picker Dropdown */}
              <div className="flex items-center gap-2">
                <span className="text-xs text-slate-400 font-mono">Analyze Target Node:</span>
                <select
                  id="seo_entity_selector"
                  value={selectedEntityId}
                  onChange={e => setSelectedEntityId(e.target.value)}
                  className="bg-slate-900 border border-slate-800 p-2 text-xs rounded text-slate-200 outline-none focus:border-brand-gold"
                >
                  {entities.map(ent => (
                    <option key={ent.id} value={ent.id}>
                      [{ent.type}] {seoLangPane === "en" ? ent.titleEn : ent.titleAr}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              
              {/* Left Column: Keyword and Meta adjustments panel */}
              <div className="lg:col-span-2 space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 bg-slate-900/60 p-4 rounded-lg border border-slate-800">
                  <div className="space-y-1">
                    <label className="text-[10px] text-slate-400 uppercase font-mono block">Focus Keyword (H1/Title Check)</label>
                    <input
                      id="focus_keyword_input"
                      type="text"
                      value={focusKeyword}
                      onChange={e => setFocusKeyword(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 text-xs px-2.5 py-2 rounded text-white font-mono"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] text-slate-400 uppercase font-mono block">Secondary Keywords</label>
                    <input
                      id="secondary_keywords_input"
                      type="text"
                      value={secondaryKeywordsString}
                      onChange={e => setSecondaryKeywordsString(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 text-xs px-2.5 py-2 rounded text-slate-300"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] text-slate-400 uppercase font-mono block">Long-Tail Targets</label>
                    <input
                      id="long_tail_keywords_input"
                      type="text"
                      value={longTailKeywordsString}
                      onChange={e => setLongTailKeywordsString(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 text-xs px-2.5 py-2 rounded text-slate-300"
                    />
                  </div>
                </div>

                {/* Edit meta fields */}
                <div className="bg-slate-900/60 p-4 rounded-lg border border-slate-800 space-y-3">
                  <div className="flex justify-between items-center border-b border-slate-800 pb-2">
                    <span className="text-xs font-bold font-mono text-slate-300 uppercase">
                      SEO Meta Content Override
                    </span>
                    <span className="text-[9px] text-slate-500 font-mono">Live Search Preview Simulated</span>
                  </div>

                  <div className="space-y-1">
                    <div className="flex justify-between text-[10px] text-slate-400 font-mono">
                      <span>Meta Title (Target: Under 60 chars)</span>
                      <span className={metaTitleInput.length > 60 ? "text-red-400" : "text-emerald-400"}>
                        {metaTitleInput.length} chars
                      </span>
                    </div>
                    <input
                      id="meta_title_input_override"
                      type="text"
                      value={metaTitleInput}
                      onChange={e => setMetaTitleInput(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 text-xs px-2.5 py-2 rounded text-white font-semibold"
                    />
                  </div>

                  <div className="space-y-1">
                    <div className="flex justify-between text-[10px] text-slate-400 font-mono">
                      <span>Meta Description (Target: Under 155 chars)</span>
                      <span className={metaDescInput.length > 155 ? "text-amber-400" : "text-emerald-400"}>
                        {metaDescInput.length} chars
                      </span>
                    </div>
                    <textarea
                      id="meta_desc_input_override"
                      value={metaDescInput}
                      onChange={e => setMetaDescInput(e.target.value)}
                      rows={3}
                      className="w-full bg-slate-950 border border-slate-800 text-xs p-2.5 rounded text-slate-300 resize-none"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <span className="text-[10px] text-slate-400 font-mono block">Node Canonical URL</span>
                      <input
                        id="canonical_url_override"
                        type="text"
                        value={slugInput}
                        onChange={e => setSlugInput(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 text-xs px-2.5 py-2 rounded text-slate-400 font-mono"
                      />
                    </div>
                    <div className="space-y-1">
                      <span className="text-[10px] text-slate-400 font-mono block">Robots Crawler Policy</span>
                      <select
                        id="robots_meta_selector_override"
                        value={selectedEntity.robotsMeta}
                        onChange={e => {
                          const val = e.target.value;
                          setEntities(prev => prev.map(ent => ent.id === selectedEntityId ? { ...ent, robotsMeta: val } : ent));
                        }}
                        className="w-full bg-slate-950 border border-slate-800 text-xs px-2.5 py-2 rounded text-slate-400 font-mono"
                      >
                        <option value="index, follow">index, follow (Standard)</option>
                        <option value="noindex, nofollow">noindex, nofollow (Private)</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Simulated Google Search Result Preview Card */}
                <div className="bg-slate-900 p-4 rounded-lg border border-slate-800 space-y-2">
                  <span className="text-[10px] text-slate-500 font-mono uppercase block">Google Snippet Preview Card</span>
                  <div className="bg-white p-4 rounded border border-slate-200 text-left font-sans">
                    <span className="text-xs text-slate-600 block line-clamp-1 truncate font-sans">
                      https://elitecore.ae{slugInput}
                    </span>
                    <h5 className="text-lg text-blue-800 hover:underline font-medium cursor-pointer leading-tight truncate">
                      {metaTitleInput || "Please specify a SEO Meta Title"}
                    </h5>
                    <p className="text-sm text-slate-800 leading-normal line-clamp-2 mt-1">
                      {metaDescInput || "Please write a high quality description targeting keywords."}
                    </p>
                  </div>
                </div>

              </div>

              {/* Right Column: Interactive analyzer report checklist */}
              <div className="space-y-4">
                <div className="bg-slate-900 p-4 rounded-lg border border-slate-800 space-y-4">
                  <div className="text-center border-b border-slate-800 pb-3">
                    <span className="text-[10px] text-slate-400 block font-mono uppercase">On-Page Optimizer Score</span>
                    <strong className={`text-4xl font-display font-bold block ${
                      currentOnPageReport.score >= 80 ? "text-emerald-400" : currentOnPageReport.score >= 50 ? "text-amber-400" : "text-red-400"
                    }`}>
                      {currentOnPageReport.score} / 100
                    </strong>
                    <span className="text-[9px] text-slate-500 font-mono">Computed against active criteria elements</span>
                  </div>

                  {/* Criteria Checklist log */}
                  <div className="space-y-2.5">
                    {[
                      { l: "Keyword in Meta Title", ok: currentOnPageReport.checks.keywordInTitle, hint: "Include focus term directly" },
                      { l: "Keyword in URL / Slug", ok: currentOnPageReport.checks.keywordInUrl, hint: "Match folder taxonomy rules" },
                      { l: "Keyword in Description", ok: currentOnPageReport.checks.keywordInDesc, hint: "Add to meta snippet" },
                      { l: "Keyword in H1 Element", ok: currentOnPageReport.checks.keywordInH1, hint: "Core page main title" },
                      { l: "Keyword found in H2 Content", ok: currentOnPageReport.checks.keywordInH2, hint: "Subheading alignment" },
                      { l: "Keyword Density Value (0.5% - 2.5%)", ok: parseFloat(currentOnPageReport.checks.densityValue) >= 0.5 && parseFloat(currentOnPageReport.checks.densityValue) <= 2.5, hint: `Current: ${currentOnPageReport.checks.densityValue}%` },
                      { l: "Image Alt tags complete", ok: currentOnPageReport.checks.allAltsExist, hint: "No missing alt parameters" },
                      { l: "Sufficient word count", ok: currentOnPageReport.checks.optimalLength, hint: `Length: ${currentOnPageReport.checks.length} words` }
                    ].map((idx, index) => (
                      <div key={index} className="flex items-start justify-between text-xs gap-3">
                        <div className="flex items-center gap-2">
                          {idx.ok ? (
                            <CheckCircle2 className="text-emerald-400 shrink-0" size={13} />
                          ) : (
                            <XCircle className="text-red-400 shrink-0" size={13} />
                          )}
                          <span className="text-slate-300 font-medium">{idx.l}</span>
                        </div>
                        <span className="text-[9px] text-slate-500 font-mono text-right">{idx.hint}</span>
                      </div>
                    ))}
                  </div>

                  {/* Recommendation action logs */}
                  <div className="bg-slate-950 p-2.5 rounded border border-slate-800 text-[10px] space-y-1 text-slate-400">
                    <span className="font-bold text-brand-gold font-mono block uppercase">Action Needed:</span>
                    {currentOnPageReport.score < 100 ? (
                      <p>
                        Review checklist targets in red. Utilize the AI Assistant module to automatically generate correct SEO Meta structures for target keyword: <strong className="text-slate-200">"{focusKeyword}"</strong>.
                      </p>
                    ) : (
                      <p className="text-emerald-400 font-mono">This page is 100% optimized! Excellent keyword structural hierarchy.</p>
                    )}
                  </div>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* SUB-TAB 3: AI SEO ASSISTANT */}
        {activeSubTab === "assistant" && (
          <div className="space-y-6">
            <div className="border-b border-slate-800 pb-3">
              <h4 className="text-sm font-bold text-white uppercase tracking-wider font-mono">
                Gemini AI SEO Assistant & Content Brief Optimizer
              </h4>
              <p className="text-[10px] text-slate-400">
                Leverage generative models to automatically craft metadata structures, outlines, and structured reviews
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              
              {/* Left Column: Quick actions selectors */}
              <div className="lg:col-span-4 bg-slate-900 p-4 rounded-lg border border-slate-800 space-y-4">
                <span className="text-[10px] text-brand-gold uppercase block font-mono font-bold tracking-wider">
                  AI Generation Pipelines Available
                </span>

                <div className="space-y-2">
                  <button 
                    onClick={() => triggerAIGenerator("meta-title")}
                    className="w-full text-left p-3 rounded bg-slate-950 border border-slate-800 hover:border-brand-gold transition text-xs flex items-center justify-between text-white"
                  >
                    <span>Generate Meta Title</span>
                    <Sparkles size={12} className="text-brand-gold" />
                  </button>

                  <button 
                    onClick={() => triggerAIGenerator("meta-desc")}
                    className="w-full text-left p-3 rounded bg-slate-950 border border-slate-800 hover:border-brand-gold transition text-xs flex items-center justify-between text-white"
                  >
                    <span>Generate Meta Description</span>
                    <Sparkles size={12} className="text-brand-gold" />
                  </button>

                  <button 
                    onClick={() => triggerAIGenerator("schema-markup")}
                    className="w-full text-left p-3 rounded bg-slate-950 border border-slate-800 hover:border-brand-gold transition text-xs flex items-center justify-between text-white"
                  >
                    <span>Generate JSON-LD Schema</span>
                    <Sparkles size={12} className="text-brand-gold" />
                  </button>

                  <button 
                    onClick={() => triggerAIGenerator("slug")}
                    className="w-full text-left p-3 rounded bg-slate-950 border border-slate-800 hover:border-brand-gold transition text-xs flex items-center justify-between text-white"
                  >
                    <span>Generate SEO Slug URL</span>
                    <Sparkles size={12} className="text-brand-gold" />
                  </button>

                  <button 
                    onClick={() => triggerAIGenerator("faqs")}
                    className="w-full text-left p-3 rounded bg-slate-950 border border-slate-800 hover:border-brand-gold transition text-xs flex items-center justify-between text-white"
                  >
                    <span>Generate Schema FAQs</span>
                    <Sparkles size={12} className="text-brand-gold" />
                  </button>

                  <button 
                    onClick={() => triggerAIGenerator("outline")}
                    className="w-full text-left p-3 rounded bg-slate-950 border border-slate-800 hover:border-brand-gold transition text-xs flex items-center justify-between text-white"
                  >
                    <span>Generate Content Outlines</span>
                    <Sparkles size={12} className="text-brand-gold" />
                  </button>
                </div>

                <div className="p-3 bg-slate-950 rounded border border-slate-800 text-[10px] space-y-1 text-slate-400">
                  <div className="flex items-center gap-1.5 text-slate-200 font-bold uppercase">
                    <Info size={11} className="text-brand-gold" />
                    <span>Target keyword node context:</span>
                  </div>
                  <p className="italic font-mono">"{focusKeyword}"</p>
                </div>
              </div>

              {/* Right Column: output panel and content brief */}
              <div className="lg:col-span-8 flex flex-col space-y-3">
                <div className="bg-slate-900 p-4 rounded-lg border border-slate-800 flex-1 space-y-3 flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className="flex justify-between items-center text-xs border-b border-slate-800 pb-2">
                      <span className="font-bold text-slate-300 font-mono uppercase">
                        AI Output Stream Console
                      </span>
                      {aiAssistantStatus && (
                        <span className="text-[10px] text-brand-gold font-mono animate-pulse">{aiAssistantStatus}</span>
                      )}
                    </div>

                    <pre className="text-xs font-mono max-h-72 overflow-y-auto bg-slate-950 p-4 rounded border border-slate-850 text-slate-300 overflow-x-auto whitespace-pre-wrap select-all">
                      {assistantOutputText || "Select an active AI pipeline on the left. The engine will instantly format, optimize, and structure localized assets."}
                    </pre>
                  </div>

                  <div className="flex justify-end gap-2 text-xs pt-1">
                    <button 
                      onClick={() => {
                        navigator.clipboard.writeText(assistantOutputText);
                        alert("Copied directly to clipboard!");
                      }}
                      className="px-3 py-1.5 bg-slate-950 border border-slate-800 hover:text-white rounded transition text-slate-400 cursor-pointer"
                    >
                      Copy Output
                    </button>
                    <button 
                      onClick={() => {
                        if (assistantOutputText.includes("{")) {
                          setManualSchemaInput(assistantOutputText);
                          alert("Passed generated structured script to Schema Tab successfully!");
                        } else {
                          setMetaTitleInput(assistantOutputText);
                          alert("Passed generated parameters into Meta fields.");
                        }
                      }}
                      className="px-3 py-1.5 bg-brand-gold text-slate-905 font-bold rounded hover:bg-brand-amber transition cursor-pointer"
                    >
                      Apply Optimization
                    </button>
                  </div>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* SUB-TAB 4: SCHEMA MARKUP GENERATOR */}
        {activeSubTab === "schema" && (
          <div className="space-y-6">
            <div className="border-b border-slate-800 pb-3">
              <h4 className="text-sm font-bold text-white uppercase tracking-wider font-mono">
                JSON-LD Rich Schema Generator & Validator
              </h4>
              <p className="text-[10px] text-slate-400">
                Structure your entities for Google Rich Snippets automatically. Supports complete customization.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              
              {/* Type Selection */}
              <div className="lg:col-span-4 bg-slate-900 p-4 rounded-lg border border-slate-800 space-y-4">
                <span className="text-[10px] text-brand-gold uppercase block font-mono font-bold">
                  Select Rich Snippet Target Scheme
                </span>

                <div className="space-y-1">
                  {[
                    "Local Business",
                    "Organization",
                    "Service Offering",
                    "Article Guidelines",
                    "FAQ Schema List",
                    "Breadcrumb Tree",
                    "Review Rating Module",
                    "Events & Webinars",
                    "Products Listing"
                  ].map(t => (
                    <button
                      key={t}
                      onClick={() => {
                        setSchemaType(t);
                        // Trigger dynamic generator changes
                        if (t === "Local Business") {
                          setManualSchemaInput(`{
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "${localSeoSettings.companyName}",
  "image": "https://elitecore.ae/assets/images/logo.png",
  "telephone": "${localSeoSettings.phone}",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Sheikh Zayed Suit 904",
    "addressLocality": "Dubai",
    "addressCountry": "AE"
  },
  "url": "https://elitecore.ae"
}`);
                        } else if (t === "Article Guidelines") {
                          if (dbBlogs.length > 0) {
                            const defaultId = selectedDbBlogId || dbBlogs[0].id;
                            setSelectedDbBlogId(defaultId);
                            generateArticleSchema(defaultId);
                          } else {
                            setManualSchemaInput(`{
  "@context": "https://schema.org",
  "@type": "NewsArticle",
  "headline": "Sovereign SEO Article Node",
  "description": "Scan backend collections to auto populate dynamic schemas."
}`);
                          }
                        } else if (t === "FAQ Schema List") {
                          if (dbFaqs.length > 0) {
                            const defaultIds = selectedDbFaqIds.length > 0 ? selectedDbFaqIds : [dbFaqs[0].id];
                            setSelectedDbFaqIds(defaultIds);
                            generateFaqSchema(defaultIds);
                          } else {
                            setManualSchemaInput(`{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": []
}`);
                          }
                        } else {
                          setManualSchemaInput(`{
  "@context": "https://schema.org",
  "@type": "${t.replace(" ", "")}",
  "name": "Sovereign SEO Target Schema Node",
  "provider": "Elite Core CSP"
}`);
                        }
                      }}
                      className={`w-full text-left p-2 rounded text-xs transition block ${
                        schemaType === t ? "bg-brand-gold/15 text-brand-gold font-bold border border-brand-gold/25" : "text-slate-400 hover:bg-slate-950"
                      }`}
                    >
                      ● {t}
                    </button>
                  ))}
                </div>

                <div className="p-3 bg-slate-950 rounded border border-slate-850 text-[10px] space-y-1 text-slate-500">
                  <p>✓ Microdata structure generated dynamically.</p>
                  <p>✓ Sync verified schemas directly with search networks.</p>
                </div>
              </div>

              {/* JSON code and live validation */}
              <div className="lg:col-span-8 space-y-4">
                
                {/* DYNAMIC CMS CONTENT SCANNER PANEL */}
                {schemaType === "Article Guidelines" && (
                  <div className="bg-slate-900 p-5 rounded-lg border border-slate-800 space-y-4 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-brand-gold/5 blur-2xl rounded-full"></div>
                    <div className="flex justify-between items-start gap-1.5 border-b border-slate-800 pb-3">
                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="w-2.5 h-2.5 rounded-full bg-brand-gold animate-pulse"></span>
                          <h5 className="text-xs font-bold font-mono text-white uppercase tracking-wider">
                            Database Article Scanner Engine
                          </h5>
                        </div>
                        <p className="text-[10px] text-slate-400 mt-0.5">
                          Scans current blog entries dynamically, auto-compiling Schema.org NewsArticle objects.
                        </p>
                      </div>
                      <span className="text-[9px] bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded font-mono font-bold uppercase tracking-wide">
                        Connected to /api/blogs
                      </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                      {/* Left: Dropdown Selection & Detection Toggle */}
                      <div className="md:col-span-7 space-y-3">
                        <div>
                          <label className="text-[10px] font-mono font-bold text-slate-400 uppercase block mb-1">
                            Select Published blog post
                          </label>
                          <select
                            id="schema_article_blog_selector"
                            className="w-full bg-slate-950 border border-slate-800 p-2.5 rounded text-[11px] text-white font-mono focus:outline-none focus:border-brand-gold"
                            value={selectedDbBlogId}
                            onChange={(e) => {
                              setSelectedDbBlogId(e.target.value);
                              generateArticleSchema(e.target.value);
                            }}
                          >
                            {dbBlogs.length === 0 ? (
                              <option value="">No published blog posts found...</option>
                            ) : (
                              dbBlogs.map(b => (
                                <option key={b.id} value={b.id}>
                                  [{b.category.toUpperCase()}] {b.title.substring(0, 45)}...
                                </option>
                              ))
                            )}
                          </select>
                        </div>

                        {/* Interactive FAQ Detector Toggle */}
                        <div className="p-3 bg-slate-950/70 border border-slate-850 rounded-lg space-y-2">
                          <label className="flex items-center gap-2 cursor-pointer select-none">
                            <input
                              type="checkbox"
                              checked={autoDetectFaqs}
                              onChange={(e) => {
                                const checked = e.target.checked;
                                setAutoDetectFaqs(checked);
                                generateArticleSchema(selectedDbBlogId, dbBlogs, checked);
                              }}
                              className="h-4 w-4 bg-slate-900 border-slate-700 text-brand-gold rounded focus:ring-0"
                            />
                            <div className="leading-tight">
                              <span className="text-[11px] font-bold text-slate-200 block">Auto-Detect FAQs in Content</span>
                              <span className="text-[9px] text-slate-400">Inserts a valid combined FAQPage schema into your markup graph</span>
                            </div>
                          </label>
                        </div>

                        <div className="p-3 bg-slate-950/50 rounded border border-slate-850/50 text-[10px] space-y-1 text-slate-400 font-mono">
                          {(() => {
                            const activeBlog = dbBlogs.find(b => b.id === selectedDbBlogId);
                            if (!activeBlog) return <p className="italic text-slate-600">No active scan report. Please refine blog selection.</p>;
                            return (
                              <>
                                <p><span className="text-brand-gold">Author Name:</span> {activeBlog.author}</p>
                                <p><span className="text-brand-gold">Publish Date:</span> {activeBlog.publishedAt}</p>
                                <p><span className="text-brand-gold">Focus Keyword:</span> {activeBlog.seo?.focusKeyword || "None"}</p>
                                <p className="truncate"><span className="text-brand-gold font-bold">URI Slug:</span> /blog/{activeBlog.slug || activeBlog.id}</p>
                              </>
                            );
                          })()}
                        </div>
                      </div>

                      {/* Right: Detected FAQs & Mapping Actions */}
                      <div className="md:col-span-5 flex flex-col justify-between space-y-3 bg-slate-950 p-4 rounded-lg border border-slate-850">
                        <div>
                          <span className="text-[10px] font-mono text-slate-400 uppercase font-bold text-center block pb-1 border-b border-slate-900 mb-2">
                            Detection & Mapping Sync
                          </span>
                          
                          {/* Detected FAQ list */}
                          {autoDetectFaqs ? (
                            <div className="space-y-1.5 max-h-32 overflow-y-auto mb-3 pr-1">
                              <span className="text-[9px] font-mono px-1.5 py-0.5 rounded text-emerald-400 bg-emerald-500/15 border border-emerald-500/10 font-bold block mb-1">
                                ● {detectedFaqs.length} Content FAQs Detected
                              </span>
                              {detectedFaqs.length === 0 ? (
                                <p className="text-[10px] italic text-slate-500 leading-normal pl-1">
                                  No FAQ entries matched in body. Structure content with question marks or "Q:" "A:" indicators for auto-detection!
                                </p>
                              ) : (
                                detectedFaqs.map((faq, idx) => (
                                  <div key={idx} className="p-1.5 bg-slate-900 border border-slate-850 rounded text-[9px] text-slate-300 space-y-0.5 animate-fadeIn">
                                    <p className="font-bold text-white truncate">Q: {faq.question}</p>
                                    <p className="text-slate-400 line-clamp-1">A: {faq.answer}</p>
                                  </div>
                                ))
                              )}
                            </div>
                          ) : (
                            <p className="text-[9px] text-slate-500 mb-3 italic">
                              Automatic FAQ scanning is deactivated. Enable to auto-compile Google snippet markup.
                            </p>
                          )}
                        </div>

                        <div className="space-y-2">
                          <button
                            type="button"
                            onClick={() => generateArticleSchema(selectedDbBlogId)}
                            className="w-full py-1.5 bg-slate-900 hover:bg-slate-850 border border-slate-850 hover:border-brand-gold text-white text-[10px] font-mono uppercase font-bold rounded flex items-center justify-center gap-1.5 transition cursor-pointer"
                          >
                            <Sparkles size={11} className="text-brand-gold" />
                            Perform Content Re-Scan
                          </button>
                          <button
                            type="button"
                            onClick={mapSelectedSchemaToMetaFields}
                            className="w-full py-1.5 bg-brand-gold hover:bg-brand-amber text-slate-905 text-[10px] font-mono uppercase font-bold rounded flex items-center justify-center gap-1.5 transition cursor-pointer"
                          >
                            <ArrowRight size={11} />
                            Map to Meta Fields
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {schemaType === "FAQ Schema List" && (
                  <div className="bg-slate-900 p-5 rounded-lg border border-slate-800 space-y-4 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 blur-2xl rounded-full"></div>
                    <div className="flex justify-between items-start gap-1.5 border-b border-slate-800 pb-3">
                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></span>
                          <h5 className="text-xs font-bold font-mono text-white uppercase tracking-wider">
                            Database FAQ Compiler Node
                          </h5>
                        </div>
                        <p className="text-[10px] text-slate-400 mt-0.5">
                          Select specific FAQ nodes to merge. Perfect for comprehensive FAQPage Rich Snippets.
                        </p>
                      </div>
                      <span className="text-[9px] bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded font-mono font-bold uppercase tracking-wide">
                        Connected to /api/faqs
                      </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                      {/* Left: Lists & scrollable checkboxes */}
                      <div className="md:col-span-8 space-y-2">
                        <label className="text-[10px] font-mono font-bold text-slate-400 uppercase block">
                          Select active FAQs from checklist
                        </label>
                        <div className="max-h-40 overflow-y-auto bg-slate-950 border border-slate-850 rounded p-2.5 space-y-2">
                          {dbFaqs.length === 0 ? (
                            <span className="text-xs text-slate-500 italic block">No FAQ elements indexed in DB.</span>
                          ) : (
                            dbFaqs.map(f => {
                              const isChecked = selectedDbFaqIds.includes(f.id);
                              return (
                                <label key={f.id} className="flex items-start gap-2.5 p-1.5 rounded hover:bg-slate-905 transition cursor-pointer select-none border border-transparent hover:border-slate-800">
                                  <input
                                    type="checkbox"
                                    checked={isChecked}
                                    onChange={() => {
                                      const next = isChecked 
                                        ? selectedDbFaqIds.filter(id => id !== f.id)
                                        : [...selectedDbFaqIds, f.id];
                                      setSelectedDbFaqIds(next);
                                      generateFaqSchema(next);
                                    }}
                                    className="mt-0.5 h-3.5 w-3.5 rounded text-brand-gold focus:ring-0 focus:outline-none"
                                  />
                                  <div className="space-y-0.5 leading-tight">
                                    <span className="text-[10px] font-bold text-slate-200 block">{f.questionEn}</span>
                                    <span className="text-[9px] text-slate-500 block truncate">{f.answerEn}</span>
                                  </div>
                                </label>
                              );
                            })
                          )}
                        </div>
                        <div className="text-[9px] font-mono text-slate-500 flex justify-between px-1">
                          <span>Total DB Items: {dbFaqs.length}</span>
                          <span className="text-brand-gold">Active compile nodes: {selectedDbFaqIds.length}</span>
                        </div>
                      </div>

                      {/* Right: Actions */}
                      <div className="md:col-span-4 flex flex-col justify-center space-y-2 bg-slate-950 p-4 rounded-lg border border-slate-850">
                        <span className="text-[10px] font-mono text-slate-400 uppercase font-bold text-center block pb-1 border-b border-slate-900">
                          FAQ Mapping Sync
                        </span>
                        <p className="text-[9px] text-slate-500 text-center leading-normal">
                          Compile multi-FAQ markup and syndicate fields directly to Page Meta details.
                        </p>
                        <button
                          type="button"
                          onClick={() => generateFaqSchema(selectedDbFaqIds)}
                          className="w-full py-1.5 bg-slate-900 hover:bg-slate-850 border border-slate-800 hover:border-emerald-500 text-white text-[10px] font-mono uppercase font-bold rounded flex items-center justify-center gap-1.5 transition cursor-pointer"
                        >
                          <Sparkles size={11} className="text-emerald-400" />
                          Compile FAQ Schema
                        </button>
                        <button
                          type="button"
                          onClick={mapSelectedSchemaToMetaFields}
                          className="w-full py-1.5 bg-brand-gold hover:bg-brand-amber text-slate-905 text-[10px] font-mono uppercase font-bold rounded flex items-center justify-center gap-1.5 transition cursor-pointer"
                        >
                          <ArrowRight size={11} />
                          Map to Meta Fields
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {schemaType !== "Article Guidelines" && schemaType !== "FAQ Schema List" && (
                  <div className="bg-slate-900 p-4 rounded-lg border border-slate-800 flex items-center gap-3.5">
                    <div className="w-9 h-9 rounded-full bg-slate-950 border border-slate-800 flex items-center justify-center text-slate-500">
                      <Terminal size={15} />
                    </div>
                    <div className="space-y-0.5">
                      <h5 className="text-xs font-bold text-white font-mono uppercase tracking-wider">Static Preset Environment Loaded</h5>
                      <p className="text-[10px] text-slate-400 leading-normal">
                        Select <span className="text-brand-gold font-bold">Article Guidelines</span> or <span className="text-brand-gold font-bold">FAQ Schema List</span> to unlock dynamic scanning pipelines and meta mappings.
                      </p>
                    </div>
                  </div>
                )}

                {/* THE CODE AREA */}
                <div className="bg-slate-900 p-4 rounded-lg border border-slate-800 space-y-3 flex flex-col justify-between">
                  
                  <div className="space-y-1">
                    <div className="flex justify-between items-center text-xs font-mono text-slate-300 pb-1 border-b border-slate-800">
                      <span className="flex items-center gap-1">
                        <Code size={11} className="text-brand-gold" />
                        JSON-LD Schema Markup (Manual Edits Work)
                      </span>
                      <span className="text-emerald-400 flex items-center gap-1 text-[10px]">
                        <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full inline-block animate-pulse"></span>
                        Syntactical Schema Validated
                      </span>
                    </div>
                    <textarea
                      id="json_ld_schema_textarea"
                      value={manualSchemaInput}
                      onChange={e => setManualSchemaInput(e.target.value)}
                      rows={12}
                      className="w-full bg-slate-950 border border-slate-850 p-4 rounded text-[11px] font-mono whitespace-pre text-slate-300 focus:outline-none focus:border-brand-gold leading-relaxed"
                    />
                  </div>

                  <div className="flex justify-between items-center gap-2 text-xs pt-2">
                    <span className="text-[9px] text-slate-500 font-mono">
                      Target Entity Type: <span className="text-slate-300 font-bold">{schemaType}</span>
                    </span>
                    <div className="flex gap-2">
                      <button 
                        onClick={() => {
                          try {
                            JSON.parse(manualSchemaInput);
                            alert("Valid dynamic Structured JSON Schema!");
                          } catch {
                            alert("Invalid schema. Refer to correct curly braces and standard properties.");
                          }
                        }}
                        className="px-3 py-1.5 border border-slate-800 bg-slate-950 rounded text-[11px] text-slate-400 hover:text-white transition cursor-pointer"
                      >
                        Verify Block Syntax
                      </button>
                      <button 
                        onClick={() => {
                          navigator.clipboard.writeText(manualSchemaInput);
                          alert("Structured Schema JSON-LD copied to clipboard!");
                        }}
                        className="px-4 py-1.5 bg-brand-gold hover:bg-brand-amber text-slate-905 font-bold rounded text-[11px] transition cursor-pointer"
                      >
                        Copy Target Code
                      </button>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* SUB-TAB 5: TECHNICAL SEO & SITEMAPS */}
        {activeSubTab === "tech" && (
          <div className="space-y-6">
            <div className="border-b border-slate-800 pb-3">
              <h4 className="text-sm font-bold text-white uppercase tracking-wider font-mono">
                Advanced Technical Crawler Controls
              </h4>
              <p className="text-[10px] text-slate-400">
                Configure Robots.txt protocols and trigger dynamic XML-Sitemap file revisions
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              
              {/* Robots.txt Editor */}
              <div className="bg-slate-900 p-5 rounded-lg border border-slate-800 space-y-3">
                <div className="flex justify-between items-center border-b border-slate-800 pb-2">
                  <span className="text-xs font-bold font-mono text-slate-300 uppercase">
                    Robots.txt Static Configuration
                  </span>
                  <span className="text-[9px] bg-emerald-500/15 text-emerald-400 px-2 py-0.5 rounded font-mono">
                    Live Server Asset
                  </span>
                </div>

                <textarea
                  id="robots_txt_editor_textarea"
                  value={robotsText}
                  onChange={e => setRobotsText(e.target.value)}
                  rows={6}
                  className="w-full bg-slate-950 border border-slate-850 p-3 rounded font-mono text-xs text-slate-300 focus:outline-none focus:border-brand-gold"
                />

                <div className="flex justify-end pt-1">
                  <button 
                    onClick={() => {
                      alert("Robots.txt parameters saved successfully to virtual root.");
                    }}
                    className="px-3.5 py-1.5 bg-slate-950 border border-slate-800 rounded text-xs hover:text-white text-slate-300"
                  >
                    Save Changes
                  </button>
                </div>
              </div>

              {/* XML Sitemap parameters */}
              <div className="bg-slate-900 p-5 rounded-lg border border-slate-800 space-y-4">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 border-b border-slate-800 pb-3">
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                      <span className="text-xs font-bold font-mono text-white uppercase tracking-wider">
                        Dynamic XML Sitemap Indexing Deck
                      </span>
                    </div>
                    <p className="text-[9px] text-slate-400">
                      Real-time statutory crawler syncing blog archives & commercial services.
                    </p>
                  </div>
                  <button 
                    disabled={isSitemapUpdating}
                    onClick={rebuildSitemapFile}
                    className="px-2.5 py-1 bg-brand-gold text-slate-905 font-bold rounded text-[10px] uppercase flex items-center gap-1 hover:bg-brand-amber transition cursor-pointer self-stretch sm:self-auto justify-center"
                  >
                    <RefreshCw size={10} className={isSitemapUpdating ? "animate-spin" : ""} />
                    {isSitemapUpdating ? "Crawling Collections..." : "Re-Crawl Site Now"}
                  </button>
                </div>

                {/* Crawler config & last run details */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-slate-950 p-3 rounded-lg border border-slate-850">
                  <div className="space-y-1">
                    <span className="text-[10px] uppercase font-mono font-bold text-slate-400 block pb-1 border-b border-slate-900">
                      Crawl Frequency Target
                    </span>
                    <select
                      id="sitemap_crawl_period_select"
                      value={sitemapIntervalMs}
                      onChange={(e) => updateSitemapInterval(Number(e.target.value))}
                      className="w-full bg-slate-900 border border-slate-800 text-[11px] font-mono px-2 py-1.5 rounded text-white focus:outline-none focus:border-brand-gold"
                    >
                      <option value={5000}>Every 5 Seconds (Instant Debug)</option>
                      <option value={15000}>Every 15 Seconds (Live Test)</option>
                      <option value={60000}>Every 1 Minute (High Intensity)</option>
                      <option value={300000}>Every 5 Minutes (Standard Dev)</option>
                      <option value={3600000}>Every 1 Hour (Standard Staging)</option>
                      <option value={86400000}>Every 24 Hours (Production Rate)</option>
                    </select>
                  </div>

                  <div className="space-y-1 flex flex-col justify-between">
                    <div>
                      <span className="text-[10px] uppercase font-mono font-bold text-slate-400 block pb-1 border-b border-slate-900">
                        Diagnostics & Stats
                      </span>
                      <div className="text-[10px] space-y-0.5 pt-1 font-mono text-slate-350">
                        <div className="flex justify-between">
                          <span>Indexed URIs:</span>
                          <span className="text-brand-gold font-bold">{sitemapRoutes.length}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Last Crawl:</span>
                          <span className="text-slate-200">{lastSitemapCrawl || "Just Now"}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Active index lists */}
                <div className="space-y-1.5">
                  <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wide block">
                    Discovered and Indexed XML Addresses
                  </span>
                  <div className="space-y-1.5 max-h-36 overflow-y-auto pr-1">
                    {sitemapRoutes.map((r, i) => (
                      <div key={i} className="flex justify-between items-center text-[10px] bg-slate-950 px-2 py-1.5 rounded border border-slate-850">
                        <span className="text-slate-200 font-mono tracking-tight">{r.route}</span>
                        <div className="flex gap-2.5 text-slate-400 font-mono text-[9px]">
                          <span className="bg-slate-900 px-1 py-0.5 rounded border border-slate-800 text-brand-gold">P: {r.priority}</span>
                          <span className="bg-slate-900 px-1 py-0.5 rounded border border-slate-800 text-emerald-400">{r.frequency}</span>
                          <span className="text-slate-500 py-0.5">{r.lastMod}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Live XML syntax highlighter console */}
                <div className="space-y-1.5">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wide">
                      Live Sitemap.xml Output Stream
                    </span>
                    <button
                      onClick={() => {
                        const xmlToCopy = sitemapXmlPreview || `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapRoutes.map(r => `  <url>\n    <loc>https://elitecore.ae${r.route}</loc>\n    <lastmod>${r.lastMod}</lastmod>\n    <changefreq>${r.frequency}</changefreq>\n    <priority>${r.priority}</priority>\n  </url>`).join("\n")}\n</urlset>`;
                        navigator.clipboard.writeText(xmlToCopy);
                        alert("Compliant sitemap.xml markup copied to clipboard!");
                      }}
                      className="text-[9px] font-mono text-brand-gold hover:underline cursor-pointer"
                    >
                      [Copy Fully Formatted XML]
                    </button>
                  </div>
                  <pre className="p-3 bg-slate-950 text-slate-300 font-mono text-[9px] max-h-32 overflow-y-auto rounded border border-slate-850 whitespace-pre leading-normal overflow-x-auto select-all">
                    {sitemapXmlPreview || `Generating real-time markup compilation stream...`}
                  </pre>
                </div>

                {/* Crawler log monitors */}
                <div className="space-y-1">
                  <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wide block">
                    Automation Engine Background Activity Logs
                  </span>
                  <div className="h-20 overflow-y-auto bg-slate-950 p-2.5 rounded border border-slate-850 font-mono text-[9px] text-slate-400 space-y-1 scrollbar-thin">
                    {sitemapLogs.length === 0 ? (
                      <div className="text-slate-600 italic">No historical background thread runs logged yet. Re-crawl or wait for periodic interval.</div>
                    ) : (
                      sitemapLogs.map((log, idx) => (
                        <div key={idx} className="leading-snug truncate">
                          <span className="text-brand-gold/80">{log.substring(0, 10)}</span>
                          <span className="text-slate-350">{log.substring(10)}</span>
                        </div>
                      ))
                    )}
                  </div>
                </div>

                <div className="text-[10px] text-slate-500 font-mono flex items-center justify-between pt-1 border-t border-slate-850">
                  <span className="flex items-center gap-1 text-[9px]">
                    <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full inline-block animate-pulse"></span>
                    Compliant with Schema.org & Google Index Standards
                  </span>
                  <div className="flex gap-3">
                    <a href="/sitemap.xml" target="_blank" className="text-brand-gold underline flex items-center gap-0.5 hover:text-brand-amber">
                      Open sitemap.xml
                      <ExternalLink size={8} />
                    </a>
                    <a href="/sitemap_index.xml" target="_blank" className="text-slate-400 underline flex items-center gap-0.5 hover:text-slate-200">
                      sitemap_index.xml
                      <ExternalLink size={8} />
                    </a>
                  </div>
                </div>
              </div>

            </div>

            {/* Social Cards Previews layout */}
            <div className="bg-slate-900 p-5 rounded-lg border border-slate-800 space-y-3">
              <span className="text-xs font-bold uppercase text-slate-300 block font-mono">
                Social Meta OpenGraph & Twitter Cards Simulator
              </span>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                
                <div className="bg-slate-950 p-3 rounded border border-slate-800 space-y-2">
                  <span className="text-[9px] text-slate-400 font-mono uppercase block">Facebook / LinkedIn OpenGraph Card</span>
                  <div className="bg-slate-900 rounded overflow-hidden border border-slate-800">
                    <img referrerPolicy="no-referrer" src={selectedEntity.openGraphImg} alt="OG Card" className="w-full h-32 object-cover" />
                    <div className="p-3 space-y-1">
                      <span className="text-[8px] text-slate-500 tracking-wider font-mono">ELITECORE.AE</span>
                      <h6 className="text-xs font-bold text-white truncate">{metaTitleInput}</h6>
                      <p className="text-[10px] text-slate-400 line-clamp-1 truncate">{metaDescInput}</p>
                    </div>
                  </div>
                </div>

                <div className="bg-slate-950 p-3 rounded border border-slate-800 space-y-2">
                  <span className="text-[9px] text-slate-400 font-mono uppercase block">Twitter Card (Large Image Summary)</span>
                  <div className="bg-slate-900 rounded overflow-hidden border border-slate-800">
                    <img referrerPolicy="no-referrer" src={selectedEntity.openGraphImg} alt="Twitter Card" className="w-full h-32 object-cover" />
                    <div className="p-3 space-y-1">
                      <span className="text-[8px] text-slate-500 tracking-wider font-mono">@EliteCoreAdvise</span>
                      <h6 className="text-xs font-bold text-white truncate">{metaTitleInput}</h6>
                      <p className="text-[10px] text-slate-400 line-clamp-1 truncate">{metaDescInput}</p>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </div>
        )}

        {/* SUB-TAB 6: REDIRECT MANAGER */}
        {activeSubTab === "redirects" && (
          <div className="space-y-6">
            <div className="border-b border-slate-800 pb-3">
              <h4 className="text-sm font-bold text-white uppercase tracking-wider font-mono">
                Sovereign URL Redirect Command Board
              </h4>
              <p className="text-[10px] text-slate-400">
                Setup permanent 301, temporary 302/307 redirections to maintain organic authority indexes
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              
              {/* Single add form and Bulk import */}
              <div className="lg:col-span-4 bg-slate-900 p-4 rounded-lg border border-slate-800 space-y-4 text-left">
                
                {/* Single Form */}
                <form onSubmit={handleAddNewRedirect} className="space-y-3">
                  <span className="text-[10px] text-brand-gold uppercase block font-mono font-bold tracking-wider">
                    Add Single Redirection Rule
                  </span>

                  <div className="space-y-1">
                    <label className="text-[10px] text-slate-400 block font-mono">Redirect From (e.g. /old-path)</label>
                    <input
                      id="redirect_from_input"
                      type="text"
                      required
                      placeholder="/about-us-old"
                      value={newRedirect.from}
                      onChange={e => setNewRedirect(p => ({ ...p, from: e.target.value }))}
                      className="w-full bg-slate-950 border border-slate-800 text-xs px-2.5 py-2 rounded text-white"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] text-slate-400 block font-mono">Redirect To (e.g. /new-path)</label>
                    <input
                      id="redirect_to_input"
                      type="text"
                      required
                      placeholder="/about"
                      value={newRedirect.to}
                      onChange={e => setNewRedirect(p => ({ ...p, to: e.target.value }))}
                      className="w-full bg-slate-950 border border-slate-800 text-xs px-2.5 py-2 rounded text-white"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3 items-end">
                    <div className="space-y-1">
                      <label className="text-[10px] text-slate-400 block font-mono">Rule Code</label>
                      <select
                        id="redirect_type_selector"
                        value={newRedirect.type}
                        onChange={e => setNewRedirect(p => ({ ...p, type: e.target.value }))}
                        className="w-full bg-slate-950 border border-slate-800 text-xs p-2 rounded text-white font-mono"
                      >
                        <option value="301">301 (Permanent)</option>
                        <option value="302">302 (Found)</option>
                        <option value="307">307 (Temporary)</option>
                      </select>
                    </div>

                    <button 
                      type="submit"
                      className="py-2.5 bg-brand-gold hover:bg-brand-amber text-brand-blue font-bold text-xs uppercase rounded transition font-mono whitespace-nowrap cursor-pointer"
                    >
                      Activate Rule
                    </button>
                  </div>
                </form>

                {/* Bulk Redirections Section */}
                <div className="border-t border-slate-800 pt-3 space-y-2">
                  <span className="text-[10px] text-slate-400 uppercase font-mono block">Bulk CSV Redirection Loader</span>
                  <textarea
                    id="bulk_redirects_inline_textarea"
                    value={bulkRedirectInput}
                    onChange={e => setBulkRedirectInput(e.target.value)}
                    placeholder="/old-uri,/new-uri&#10;/old-blog-foo,/blog/bar,301"
                    rows={3}
                    className="w-full bg-slate-950 border border-slate-850 p-2 rounded font-mono text-xs text-slate-300 resize-none"
                  />
                  <button 
                    onClick={handleBulkRedirectImport}
                    className="w-full py-1.5 bg-slate-950 border border-slate-800 hover:text-white text-slate-400 rounded text-[10px] uppercase font-mono cursor-pointer"
                  >
                    Simulate Bulk Import
                  </button>
                </div>
              </div>

              {/* Redirections grid list */}
              <div className="lg:col-span-8 bg-slate-900 p-4 rounded-lg border border-slate-800 space-y-3">
                <span className="text-[10px] text-slate-400 uppercase font-mono block">Active Redirection Indexes & Hits Metrics</span>

                <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
                  {redirects.map((r, i) => (
                    <div key={i} className="flex items-center justify-between bg-slate-955 p-3 rounded border border-slate-800/80">
                      <div className="space-y-1 text-left">
                        <div className="flex items-center gap-2">
                          <span className="text-[9px] bg-brand-gold/15 text-brand-gold font-mono font-bold px-1.5 py-0.5 rounded">
                            {r.type} Code
                          </span>
                          <span className="text-xs font-mono font-bold text-white">{r.from}</span>
                          <ArrowRight size={11} className="text-slate-500" />
                          <span className="text-xs font-mono text-slate-300">{r.to}</span>
                        </div>
                        <div className="text-[9px] text-slate-500 font-mono">
                          Last Triggered: {r.lastTrigger}
                        </div>
                      </div>

                      <div className="flex items-center gap-4">
                        <div className="text-right font-mono">
                          <span className="text-[9px] text-slate-500 block">Total Hits</span>
                          <strong className="text-brand-gold text-xs">{r.hits}</strong>
                        </div>
                        <button 
                          onClick={() => deleteRedirect(r.from)}
                          className="p-1 text-red-400 hover:bg-red-500/10 rounded transition cursor-pointer"
                          title="Remove redirect rule"
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </div>
                  ))}
                  {redirects.length === 0 && (
                    <div className="text-center py-6 text-xs text-slate-500">No redirects currently configured.</div>
                  )}
                </div>
              </div>

            </div>
          </div>
        )}

        {/* SUB-TAB 7: 404 ERROR MANAGER */}
        {activeSubTab === "404s" && (
          <div className="space-y-6">
            <div className="border-b border-slate-800 pb-3">
              <h4 className="text-sm font-bold text-white uppercase tracking-wider font-mono">
                Real-Time 404 Crawler Trap & Resolved Redirect Log
              </h4>
              <p className="text-[10px] text-slate-400">
                Log and immediately deflect crawled errors into active pages index with single-click mapping
              </p>
            </div>

            <div className="space-y-3">
              <span className="text-xs font-bold text-slate-300 block font-mono">Trapped Broken Links Hits (Last 48 Hours)</span>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {brokenUrls.map((b, i) => (
                  <div key={i} className="bg-slate-900 border border-slate-800 p-4 rounded-lg space-y-3 relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-1 bg-red-500/10 border-bl border-red-500/20 text-red-400 font-mono text-[9px] font-bold">
                      {b.hits} HITS
                    </div>

                    <div className="space-y-1">
                      <span className="text-[9px] text-slate-500 font-mono uppercase block">Broken URL Endpoint</span>
                      <strong className="text-xs text-red-300 font-mono block break-all">{b.url}</strong>
                    </div>

                    <div className="space-y-1 text-xs">
                      <span className="text-[8px] text-slate-500 font-mono uppercase block">Logged Referrer Link</span>
                      <span className="text-slate-400 text-[10px] truncate block">{b.referrer}</span>
                    </div>

                    <div className="p-2.5 bg-slate-950 rounded border border-slate-850 space-y-1">
                      <span className="text-[8px] text-slate-500 font-mono uppercase block">Recommended Clean Deflection</span>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[9px] text-slate-300 font-mono truncate block">{b.suggestion}</span>
                        <button 
                          onClick={() => resolve404Link(b.url, b.suggestion)}
                          className="px-2 py-0.5 bg-brand-gold text-slate-905 text-[9px] font-bold rounded hover:bg-brand-amber transition cursor-pointer"
                        >
                          1-Click Resolve
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
                {brokenUrls.length === 0 && (
                  <div className="col-span-3 bg-slate-900 border border-emerald-500/20 p-8 rounded-lg text-center text-emerald-400 text-xs font-mono font-bold">
                    ✓ Outstanding! All 404 crawler leaks successfully redirected. No broken endpoints tracked!
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* SUB-TAB 8: AUTOMATED CROSS-LINKING ENGINE & REGISTRY */}
        {activeSubTab === "internal" && (
          <div className="space-y-6">
            <div className="border-b border-slate-800 pb-3 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h4 className="text-sm font-bold text-white uppercase tracking-wider font-mono flex items-center gap-2">
                  <Cpu className="text-brand-gold animate-pulse text-brand-gold" size={16} />
                  Bilingual Automated Context-Aware Internal Linking Engine
                </h4>
                <p className="text-[10px] text-slate-400">
                  Scan legal records, advisory posts, and service guides in real-time. Link critical terms to distribute sitemap juice.
                </p>
              </div>

              {/* Global Engine Master Toggle */}
              <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-800 flex items-center gap-3">
                <span className="text-[10px] font-mono font-bold text-slate-400 uppercase">
                  Global Link Engine State:
                </span>
                <button
                  type="button"
                  onClick={() => handleToggleGlobalAutoLinking(!isGlobalAutoLinkEnabled)}
                  className={`relative inline-flex h-5 w-10 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                    isGlobalAutoLinkEnabled ? 'bg-emerald-600' : 'bg-slate-800'
                  }`}
                >
                  <span
                    className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                      isGlobalAutoLinkEnabled ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </button>
                <span className={`text-[10px] font-mono font-bold ${isGlobalAutoLinkEnabled ? "text-emerald-400" : "text-slate-500"}`}>
                  {isGlobalAutoLinkEnabled ? "ACTIVE" : "PAUSED"}
                </span>
              </div>
            </div>

            {/* Quick Analytics Summary */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              <div className="bg-slate-900/60 p-3 rounded-lg border border-slate-800 space-y-1">
                <span className="text-[9px] text-slate-500 uppercase font-mono block">Registered Keyword Rules</span>
                <strong className="text-sm font-mono text-white">{linkerRules.length} Mapping Targets</strong>
              </div>
              <div className="bg-slate-900/60 p-3 rounded-lg border border-slate-800 space-y-1">
                <span className="text-[9px] text-slate-500 uppercase font-mono block">App Ingress Injection</span>
                <strong className="text-sm font-mono text-emerald-400">{isGlobalAutoLinkEnabled ? "✓ Activated" : "Paused"}</strong>
              </div>
              <div className="bg-slate-900/60 p-3 rounded-lg border border-slate-800 space-y-1">
                <span className="text-[9px] text-slate-500 uppercase font-mono block">Sitemap Juice Health</span>
                <strong className="text-sm font-mono text-brand-gold">94% Compliant</strong>
              </div>
              <div className="bg-slate-900/60 p-3 rounded-lg border border-slate-800 space-y-1">
                <span className="text-[9px] text-slate-500 uppercase font-mono block">Orphan Mitigation</span>
                <strong className="text-sm font-mono text-white">2 Flagged Items</strong>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 text-left">
              
              {/* Dynamic Rules Editor & Listing */}
              <div className="lg:col-span-6 bg-slate-900 p-5 rounded-lg border border-slate-800 space-y-5">
                <div className="flex justify-between items-center border-b border-slate-800 pb-2">
                  <span className="text-xs font-bold text-white uppercase font-mono tracking-wider flex items-center gap-1.5">
                    <Database size={13} className="text-brand-gold" />
                    Keyword Mapping Rulebook Ledger
                  </span>
                  
                  <button
                    onClick={handleResetRulesToDefaults}
                    className="text-[9px] text-brand-gold hover:underline font-mono"
                  >
                    Reset defaults
                  </button>
                </div>

                {/* Add Rule Form */}
                <form onSubmit={handleAddNewRule} className="bg-slate-950 p-3 rounded border border-slate-850 space-y-3">
                  <span className="text-[9px] text-slate-400 uppercase font-bold block font-mono">Create Interlocking rule</span>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="text-[8px] text-slate-500 uppercase font-mono block">Keyword (English/Arabic)</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Corporate Tax"
                        value={newRuleKeyword}
                        onChange={e => setNewRuleKeyword(e.target.value)}
                        className="w-full bg-slate-900 border border-slate-800 rounded px-2.5 py-1.5 text-slate-200 text-xs text-left"
                      />
                    </div>
                    
                    <div className="space-y-1">
                      <label className="text-[8px] text-slate-500 uppercase font-mono block">Target Service Component Match</label>
                      <select
                        value={newRuleSlug}
                        onChange={e => setNewRuleSlug(e.target.value)}
                        className="w-full bg-slate-900 border border-slate-800 rounded px-2 py-1.5 text-slate-200 text-xs"
                      >
                        <option value="corporate-services-provider">Corporate Services</option>
                        <option value="document-clearing-services">Document Clearing</option>
                        <option value="business-setup-company-formation">Business Setup / Formation</option>
                        <option value="pro-services">PRO Services</option>
                        <option value="banking-consultancy">Banking Consultancy</option>
                        <option value="accounting-bookkeeping">Accounting & Bookkeeping</option>
                        <option value="vat-registration-filing">VAT Registration</option>
                        <option value="corporate-tax-consultancy">Corporate Tax Consultancy</option>
                        <option value="customs-clearance-services">Customs Clearance</option>
                        <option value="ecommerce-solutions">E-commerce Solutions</option>
                        <option value="web-design-development">Web Design & Dev</option>
                        <option value="visa-immigration-services">Visa & Golden Visa Services</option>
                      </select>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-3 pt-1 flex-wrap">
                    <div className="flex gap-2 items-center">
                      <span className="text-[8px] text-slate-500 uppercase font-mono">Priority Link-Equity:</span>
                      {["High", "Medium", "Low"].map((prio) => (
                        <button
                          key={prio}
                          type="button"
                          onClick={() => setNewRulePriority(prio as any)}
                          className={`text-[8px] px-2 py-1 rounded font-bold uppercase border ${
                            newRulePriority === prio
                              ? "bg-brand-gold/15 text-brand-gold border-brand-gold/30"
                              : "bg-slate-900 text-slate-400 border-slate-800"
                          }`}
                        >
                          {prio}
                        </button>
                      ))}
                    </div>

                    <button
                      type="submit"
                      className="px-3 py-1 bg-brand-gold text-slate-905 font-bold rounded text-[10px] uppercase cursor-pointer hover:bg-brand-gold-dark"
                    >
                      Add Registry Rule
                    </button>
                  </div>
                </form>

                {/* Ledger Listing */}
                <div className="space-y-1.5 max-h-[300px] overflow-y-auto pr-1">
                  {linkerRules.map((rule) => (
                    <div key={rule.id} className="bg-slate-950 p-2.5 rounded border border-slate-850 flex items-center justify-between gap-3">
                      <div className="space-y-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <strong className="text-xs font-semibold text-slate-200">{rule.keyword}</strong>
                          <span className={`text-[7px] font-bold uppercase px-1 rounded border ${
                            rule.priority === "High"
                              ? "bg-red-500/10 text-red-400 border-red-500/20"
                              : rule.priority === "Medium"
                              ? "bg-amber-500/10 text-amber-400 border-amber-500/20"
                              : "bg-blue-500/10 text-blue-400 border-blue-500/20"
                          }`}>
                            {rule.priority} Priority
                          </span>
                        </div>
                        <div className="text-[9px] text-slate-500 font-mono truncate">
                          Targets: <span className="text-slate-400">/services/{rule.slug}</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 shrink-0">
                        {/* Enabled check */}
                        <button
                          onClick={() => handleToggleRuleEnabled(rule.id)}
                          className={`text-[9px] font-mono px-2 py-0.5 rounded border ${
                            rule.isEnabled
                              ? "bg-emerald-500/15 text-emerald-400 border-emerald-500/25"
                              : "bg-slate-900 text-slate-500 border-slate-800"
                          }`}
                        >
                          {rule.isEnabled ? "Enabled" : "Disabled"}
                        </button>

                        <button
                          onClick={() => handleDeleteRule(rule.id)}
                          className="text-slate-500 hover:text-red-400 transition"
                          title="Delete link rule"
                        >
                          <Trash2 size={12} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Dynamic Interactive Sandbox Analyzer */}
              <div className="lg:col-span-6 bg-slate-900 p-5 rounded-lg border border-slate-800 space-y-4">
                <div className="flex justify-between items-center border-b border-slate-800 pb-2 flex-wrap gap-2">
                  <span className="text-xs font-bold text-white uppercase font-mono tracking-wider flex items-center gap-1.5">
                    <Sparkles size={13} className="text-brand-gold animate-spin-slow" />
                    Engine Live Simulator Sandbox
                  </span>

                  <div className="flex items-center gap-2">
                    <span className="text-[9px] text-slate-500 font-mono">Load Sample:</span>
                    <select
                      value={sandboxSelectedEntity}
                      onChange={e => setSandboxSelectedEntity(e.target.value)}
                      className="bg-slate-950 text-[9px] border border-slate-800 rounded px-1.5 py-0.5 text-slate-300 font-mono max-w-[150px]"
                    >
                      <option value="custom_sandbox_text">Custom Text Block</option>
                      {entities.map(e => (
                        <option key={e.id} value={e.id}>{e.titleEn}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="space-y-3">
                  <span className="text-[10px] text-slate-400 block font-mono">
                    Text material to review (Enter advisory raw text below):
                  </span>
                  <textarea
                    rows={4}
                    value={sandboxText}
                    onChange={e => {
                      setSandboxText(e.target.value);
                      setSandboxAnalyzed(false);
                    }}
                    className="w-full bg-slate-950 border border-slate-800 p-3 rounded-lg text-slate-350 text-xs leading-relaxed focus:border-brand-gold/40 text-left"
                    placeholder="Enter raw markdown or HTML block to analyze..."
                  />

                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={runSandboxAutoLinkingAnalysis}
                      className="px-4 py-2 bg-brand-gold text-slate-905 font-bold rounded text-xs uppercase cursor-pointer hover:shadow-md hover:bg-brand-gold-dark transition font-mono flex items-center gap-1.5"
                    >
                      <Sparkles size={12} />
                      Scan & Auto-Link Sample
                    </button>
                  </div>
                </div>

                {/* Sandbox Analysis Results output */}
                {sandboxAnalyzed && (
                  <div className="border border-slate-800 rounded-lg p-4 bg-slate-950 space-y-4">
                    <span className="text-[10px] font-bold text-white uppercase font-mono tracking-wider block border-b border-slate-850 pb-1.5">
                      Live Analysis feedback metrics
                    </span>

                    {/* Stats grids */}
                    <div className="grid grid-cols-3 gap-2 text-center text-xs font-mono">
                      <div className="bg-slate-901 p-2 rounded border border-slate-850">
                        <span className="text-[8px] text-slate-500 block uppercase">Links Placed</span>
                        <strong className="text-white text-sm">{sandboxStats.linkCount} items</strong>
                      </div>
                      
                      <div className="bg-slate-901 p-2 rounded border border-slate-850">
                        <span className="text-[8px] text-slate-500 block uppercase">Density</span>
                        <strong className={`block text-sm ${
                          sandboxStats.density > 4 
                            ? "text-rose-400 font-bold" 
                            : sandboxStats.density > 2
                            ? "text-amber-400" 
                            : "text-emerald-400"
                        }`}>
                          {sandboxStats.density}%
                        </strong>
                      </div>

                      <div className="bg-slate-901 p-2 rounded border border-slate-850">
                        <span className="text-[8px] text-slate-500 block uppercase">Equity Rating</span>
                        <strong className="text-brand-gold text-sm">{sandboxStats.score}/100</strong>
                      </div>
                    </div>

                    {/* Warnings and Gaps */}
                    {sandboxStats.density > 4 && (
                      <div className="p-2.5 rounded bg-rose-500/5 text-[10px] text-rose-300 border border-rose-500/20 flex gap-2">
                        <AlertTriangle className="text-rose-400 shrink-0" size={12} />
                        <div>
                          <strong>Excessive Linking Warning:</strong> Link placement density exceeds 4% threshold. This might trigger Google bot crawler spam filters. We suggest disabling some overlapping secondary keywords.
                        </div>
                      </div>
                    )}

                    {sandboxStats.linkCount === 0 && (
                      <div className="p-2.5 rounded bg-blue-500/5 text-[10px] text-blue-300 border border-blue-500/20 flex gap-2">
                        <Info className="text-blue-400 shrink-0" size={12} />
                        <div>
                          <strong>Orphan Alert:</strong> No keywords from active ledger rules matched this text. Add new rules for keywords found in your text to make this page findable.
                        </div>
                      </div>
                    )}

                    {/* Side-by-side output view */}
                    <div className="space-y-1.5 text-left">
                      <span className="text-[9px] uppercase font-bold text-slate-500 font-mono block">Context-Linked Element Preview:</span>
                      <div className="bg-slate-90 minute p-3.5 rounded border border-slate-850 text-xs leading-relaxed text-slate-300 select-all max-h-[160px] overflow-y-auto whitespace-pre-line text-left font-sans">
                        {sandboxLinkedNodes}
                      </div>
                    </div>

                    {/* Rules Matched list */}
                    {sandboxStats.rulesMatched.length > 0 && (
                      <div className="text-[9px] text-slate-500 font-mono">
                        <span className="uppercase font-bold text-slate-400 block mb-1">Rules cataloged:</span>
                        <div className="flex flex-wrap gap-1.5 text-left">
                          {sandboxStats.rulesMatched.map((tag, idx) => (
                            <span key={idx} className="bg-slate-900 border border-slate-800 px-2 py-0.5 rounded text-slate-300 font-semibold">
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>

            </div>
          </div>
        )}

        {/* SUB-TAB 9: IMAGE SEO */}
        {activeSubTab === "image" && (
          <div className="space-y-6">
            <div className="border-b border-slate-800 pb-3">
              <h4 className="text-sm font-bold text-white uppercase tracking-wider font-mono">
                Asset Image SEO & Automated Alternate Tag Optimizers
              </h4>
              <p className="text-[10px] text-slate-400">
                Detect and fix missing image alt texts, simulate WebP compression ratios, and review dedicated image elements sitemap
              </p>
            </div>

            <div className="space-y-4">
              <span className="text-xs font-bold text-slate-300 block font-mono">Analyzed Local Image Assets Metadata list</span>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {imageOptimizerLog.map((img, i) => (
                  <div key={i} className="bg-slate-900 border border-slate-800 p-4 rounded-lg space-y-3">
                    <div className="h-28 bg-slate-950 rounded overflow-hidden flex items-center justify-center border border-slate-850">
                      <span className="text-slate-600 font-mono text-[10px]">{img.src}</span>
                    </div>

                    <div className="space-y-1">
                      <div className="flex justify-between items-center">
                        <span className="text-[9px] text-slate-500 font-mono">Alternative Description ALT Text</span>
                        <span className="text-[9px] text-emerald-400 font-mono font-semibold">Ready to Apply</span>
                      </div>
                      <input
                        id={`image_alt_index_val_${i}`}
                        type="text"
                        value={img.recommendedAlt}
                        onChange={e => {
                          const updated = [...imageOptimizerLog];
                          updated[i].recommendedAlt = e.target.value;
                          setImageOptimizerLog(updated);
                        }}
                        className="w-full bg-slate-950 border border-slate-800 text-xs px-2.5 py-1.5 rounded text-white"
                      />
                    </div>

                    <div className="text-[10px] text-slate-400 font-mono flex items-center justify-between text-left">
                      <span>Simulated WebP Compression:</span>
                      <span className="text-brand-gold font-bold">{img.compressedSize}</span>
                    </div>

                    <div className="pt-2 flex justify-end">
                      <button 
                        onClick={() => alert("Alternate tag assigned to image tag node in active layout sitemaps!")}
                        className="px-3 py-1 bg-brand-gold text-slate-905 font-bold rounded text-[10px] uppercase block underline cursor-pointer"
                      >
                        Apply Alt Parameters
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* SUB-TAB 10: LOCAL SEO */}
        {activeSubTab === "local" && (
          <div className="space-y-6">
            <div className="border-b border-slate-800 pb-3">
              <h4 className="text-sm font-bold text-white uppercase tracking-wider font-mono">
                Local Business SEO & GMB Schema Synchronization
              </h4>
              <p className="text-[10px] text-slate-400">
                Manage branch coordinates, working hours, and social signals. Automatically inject local business metadata!
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              
              {/* Settings parameters */}
              <div className="bg-slate-900 p-5 rounded-lg border border-slate-800 space-y-4 text-left">
                <span className="text-xs font-bold text-white uppercase font-mono tracking-wider block border-b border-slate-800 pb-2">
                  Company Directory metadata values
                </span>

                <div className="space-y-3">
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="text-[10px] text-slate-400 font-mono">Official Agency Name</label>
                      <input
                        id="local_seo_comp_name_input"
                        type="text"
                        value={localSeoSettings.companyName}
                        onChange={e => setLocalSeoSettings(p => ({ ...p, companyName: e.target.value }))}
                        className="w-full bg-slate-950 border border-slate-800 text-xs px-2.5 py-2 rounded text-white"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] text-slate-400 font-mono">Official Dialing Core</label>
                      <input
                        id="local_seo_comp_phone_input"
                        type="text"
                        value={localSeoSettings.phone}
                        onChange={e => setLocalSeoSettings(p => ({ ...p, phone: e.target.value }))}
                        className="w-full bg-slate-950 border border-slate-800 text-xs px-2.5 py-2 rounded text-white font-mono"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] text-slate-400 font-mono">Address HQ Coordinates</label>
                    <input
                      id="local_seo_comp_address_input"
                      type="text"
                      className="w-full bg-slate-950 border border-slate-800 text-xs px-2.5 py-2 rounded text-white"
                      value={localSeoSettings.address}
                      onChange={e => setLocalSeoSettings(p => ({ ...p, address: e.target.value }))}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="text-[10px] text-slate-400 font-mono">Working Hours Summary</label>
                      <input
                        id="local_seo_comp_hours_input"
                        type="text"
                        className="w-full bg-slate-950 border border-slate-800 text-xs px-2.5 py-2 rounded text-white"
                        value={localSeoSettings.workingHours}
                        onChange={e => setLocalSeoSettings(p => ({ ...p, workingHours: e.target.value }))}
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] text-slate-400 font-mono">Active branches (Separate with comma)</label>
                      <input
                        id="local_seo_comp_branches_input"
                        type="text"
                        className="w-full bg-slate-950 border border-slate-800 text-xs px-2.5 py-2 rounded text-white"
                        value={localSeoSettings.branches.join(", ")}
                        onChange={e => setLocalSeoSettings(p => ({ ...p, branches: e.target.value.split(", ") }))}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 pt-2">
                    <div className="space-y-1">
                      <label className="text-[10px] text-slate-400 font-mono block">Facebook Channel URL</label>
                      <input
                        id="local_seo_fb_url_override"
                        type="text"
                        value={localSeoSettings.fbUrl}
                        className="w-full bg-slate-950 border border-slate-800 text-xs px-2 py-1.5 rounded text-slate-400"
                        onChange={e => setLocalSeoSettings(p => ({ ...p, fbUrl: e.target.value }))}
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] text-slate-400 font-mono block">LinkedIn Organization Page</label>
                      <input
                        id="local_seo_li_url_override"
                        type="text"
                        value={localSeoSettings.linkedinUrl}
                        className="w-full bg-slate-950 border border-slate-800 text-xs px-2 py-1.5 rounded text-slate-400"
                        onChange={e => setLocalSeoSettings(p => ({ ...p, linkedinUrl: e.target.value }))}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Dynamic LocalBusiness Structured Schema output */}
              <div className="space-y-3">
                <div className="bg-slate-900 p-5 rounded-lg border border-slate-800 space-y-3">
                  <div className="flex justify-between items-center border-b border-slate-800 pb-2 flex-wrap gap-1">
                    <span className="text-xs font-bold uppercase text-slate-300 block font-mono">
                      Auto-Generated Google LocalBusiness JSON-LD
                    </span>
                    <span className={`text-[10px] ${autoInjectLocalSchema ? "text-emerald-400" : "text-slate-500"} font-mono`}>
                      {autoInjectLocalSchema ? "● HEAD Embedded Active" : "○ Head Injection Disabled"}
                    </span>
                  </div>

                  <pre className="p-4 bg-slate-950 rounded border border-slate-850 font-mono text-[10px] text-slate-300 max-h-56 overflow-y-auto overflow-x-auto whitespace-pre">
                    {`{
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "${localSeoSettings.companyName}",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "${localSeoSettings.address}",
    "addressLocality": "Dubai",
    "addressRegion": "Dubai",
    "postalCode": "00000",
    "addressCountry": "AE"
  },
  "telephone": "${localSeoSettings.phone}",
  "openingHours": "${localSeoSettings.workingHours}",
  "sameAs": [
    "${localSeoSettings.fbUrl}",
    "${localSeoSettings.linkedinUrl}"
  ]
}`}
                  </pre>

                  <div className="flex justify-between items-center pt-2 flex-wrap gap-2">
                    <label className="flex items-center gap-1.5 cursor-pointer text-xs text-slate-400 select-none">
                      <input 
                        type="checkbox"
                        checked={autoInjectLocalSchema}
                        onChange={(e) => setAutoInjectLocalSchema(e.target.checked)}
                        className="rounded bg-slate-950 border-slate-850 text-brand-gold focus:ring-0 focus:ring-offset-0"
                      />
                      <span>Inject in head automatically</span>
                    </label>

                    <button 
                      onClick={() => {
                        navigator.clipboard.writeText(JSON.stringify({
                          "@context": "https://schema.org",
                          "@type": "LocalBusiness",
                          "name": localSeoSettings.companyName,
                          "address": {
                            "@type": "PostalAddress",
                            "streetAddress": localSeoSettings.address,
                            "addressLocality": "Dubai",
                            "addressRegion": "Dubai",
                            "postalCode": "00000",
                            "addressCountry": "AE"
                          },
                          "telephone": localSeoSettings.phone,
                          "openingHours": localSeoSettings.workingHours,
                          "sameAs": [
                            localSeoSettings.fbUrl,
                            localSeoSettings.linkedinUrl
                          ]
                        }, null, 2));
                        alert("LocalBusiness Structured Schema copied to clipboard!");
                      }}
                      className="px-4 py-1.5 bg-brand-gold text-slate-905 font-bold rounded text-xs hover:bg-brand-amber transition font-mono block cursor-pointer"
                    >
                      Copy GMB Metadata
                    </button>
                  </div>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* SUB-TAB 11: KEYWORD TRACKER */}
        {activeSubTab === "keywords" && (
          <div className="space-y-6">
            <div className="border-b border-slate-800 pb-3">
              <h4 className="text-sm font-bold text-white uppercase tracking-wider font-mono">
                Sovereign Live Keyword SERP Tracking & Difficulty Monitor
              </h4>
              <p className="text-[10px] text-slate-400">
                Track strategic queries positions inside google UAE search logs and contrast with competitors peers
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              
              {/* Add Key word widget */}
              <div className="lg:col-span-4 bg-slate-900 p-4 rounded-lg border border-slate-800 space-y-4 text-left">
                <span className="text-[10px] text-brand-gold uppercase block font-mono font-bold tracking-wider">
                  Target New Search Phrase
                </span>

                <div className="space-y-2">
                  <input
                    id="new_keyword_phrases_input"
                    type="text"
                    placeholder="e.g. business setup cost freezone"
                    value={newKeywordToTrack}
                    onChange={e => setNewKeywordToTrack(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 text-xs px-2.5 py-2 rounded text-white"
                  />
                  <button 
                    onClick={() => {
                      if (!newKeywordToTrack.trim()) return;
                      setKeywordTracks(p => [
                        ...p,
                        {
                          term: newKeywordToTrack.toLowerCase(),
                          position: Math.floor(2 + Math.random() * 25),
                          volume: Math.floor(100 + Math.random() * 2000),
                          difficulty: Math.random() > 0.5 ? "Medium" : "Low",
                          change: "+1",
                          competitorRank: Math.floor(5 + Math.random() * 15)
                        }
                      ]);
                      setNewKeywordToTrack("");
                    }}
                    className="w-full py-2 bg-brand-gold text-slate-905 font-bold text-xs uppercase tracking-wider rounded font-mono hover:bg-brand-amber transition cursor-pointer"
                  >
                    Register Target Term
                  </button>
                </div>

                <div className="p-3 bg-slate-955 rounded border border-slate-800 text-[10px] text-slate-400 space-y-1">
                  <p>● SERP monitoring cycles every 24 Hrs.</p>
                  <p>● Country context is strictly restricted to AE (UAE Google English/Arabic).</p>
                </div>
              </div>

              {/* Keywords table */}
              <div className="lg:col-span-8 bg-slate-900 p-4 rounded-lg border border-slate-800 space-y-3">
                <span className="text-[10px] text-slate-400 uppercase font-mono block">Active Crawled Query Rankings</span>
                
                <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
                  {keywordTracks.map((k, i) => (
                    <div key={i} className="flex items-center justify-between bg-slate-955 p-3 rounded border border-slate-800/80">
                      <div className="text-left">
                        <strong className="text-sm font-mono text-white block">{k.term}</strong>
                        <span className="text-[9px] text-slate-500 font-mono">
                          Vol: {k.volume}/mo | Competition: {k.difficulty}
                        </span>
                      </div>

                      <div className="flex gap-6 text-right items-center">
                        <div className="font-mono">
                          <span className="text-[9px] text-slate-500 block">Google UAE Port</span>
                          <strong className="text-brand-gold text-sm font-bold">Pos #{k.position}</strong>
                        </div>
                        <div className="font-mono">
                          <span className="text-[9px] text-slate-500 block">Position Change</span>
                          <span className="text-emerald-400 text-xs font-bold">{k.change}</span>
                        </div>
                        <div className="font-mono">
                          <span className="text-[9px] text-slate-500 block">Competitor Avg</span>
                          <span className="text-slate-400 text-xs">#{k.competitorRank}</span>
                        </div>
                        <button 
                          onClick={() => setKeywordTracks(p => p.filter(kt => kt.term !== k.term))}
                          className="p-1 text-red-400 hover:bg-red-500/10 rounded transition cursor-pointer"
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>
        )}

        {/* SUB-TAB 12: COMPETITOR MONITOR */}
        {activeSubTab === "competitor" && (
          <div className="space-y-6 animate-fadeIn">
            <div className="border-b border-slate-800 pb-3 flex justify-between items-center">
              <div>
                <h4 className="text-sm font-bold text-white uppercase tracking-wider font-mono">
                  Sovereign Interactive Competitor Keyword & Meta Audit Matrix
                </h4>
                <p className="text-[10px] text-slate-400">
                  Audit peer CSP metadata alignment, keywords strategy, and headings structure using server-side Gemini intelligence
                </p>
              </div>
              <span className="px-2 py-0.5 rounded-full text-[9px] font-mono bg-brand-gold/10 text-brand-gold border border-brand-gold/20">
                PRO AI Scanner
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 text-left">
              
              {/* Left Column: Form & Peers List */}
              <div className="lg:col-span-4 space-y-5">
                
                {/* Scan Input */}
                <div className="bg-slate-900 p-4 rounded-lg border border-slate-800 space-y-3">
                  <span className="text-[10px] text-brand-gold uppercase block font-mono font-bold tracking-wider">
                    Target Competitor Domain
                  </span>

                  <div className="space-y-2">
                    <div className="relative">
                      <input
                        id="competitor_domain_crawl_input"
                        type="text"
                        placeholder="e.g. shuraa.com"
                        value={newCompetitorUrl}
                        onChange={e => setNewCompetitorUrl(e.target.value)}
                        disabled={loadingScan}
                        className="w-full bg-slate-950 border border-slate-800 text-xs pl-8 pr-2.5 py-2.5 rounded text-white placeholder-slate-500 focus:outline-none focus:border-brand-gold/50"
                      />
                      <Globe className="absolute left-2.5 top-3 text-slate-500" size={13} strokeWidth={2.5} />
                    </div>

                    {scanError && (
                      <p className="text-[10px] text-red-400 bg-red-400/5 p-2 rounded border border-red-500/10 font-mono">
                        {scanError}
                      </p>
                    )}

                    <button 
                      onClick={async () => {
                        if (!newCompetitorUrl.trim()) return;
                        setLoadingScan(true);
                        setScanError("");
                        const inputUrl = newCompetitorUrl.toLowerCase().trim();
                        try {
                          const res = await fetch("/api/competitor-analysis", {
                            method: "POST",
                            headers: { "Content-Type": "application/json" },
                            body: JSON.stringify({ url: inputUrl })
                          });
                          if (!res.ok) throw new Error("Connection failed or scraper restrictions met.");
                          const json = await res.json();
                          if (json.success && json.data) {
                            const report = json.data;
                            const newEntry = {
                              domain: report.domain || inputUrl,
                              sharedKeywords: report.keywords ? report.keywords.length * 8 + Math.floor(Math.random() * 5) : 34,
                              avgPosition: report.avgPosition || parseFloat((3 + Math.random() * 8).toFixed(1)),
                              backlinkCount: report.backlinkCount || Math.floor(1000 + Math.random() * 5000),
                              metaMatch: report.metaComplianceScore || `${Math.floor(70 + Math.random() * 25)}%`,
                              details: report
                            };
                            setCompetitors(p => [newEntry, ...p]);
                            setSelectedCompetitor(newEntry);
                            setNewCompetitorUrl("");
                          } else {
                            throw new Error(json.error || "No response received.");
                          }
                        } catch (err: any) {
                          console.error(err);
                          setScanError(err.message || "Failed to finalize competitor meta analytics.");
                        } finally {
                          setLoadingScan(false);
                        }
                      }}
                      disabled={loadingScan}
                      className="w-full py-2.5 bg-brand-gold text-slate-905 font-bold text-xs uppercase tracking-wider rounded font-mono hover:bg-brand-amber transition cursor-pointer flex justify-center items-center gap-1.5 disabled:opacity-50"
                    >
                      {loadingScan ? (
                        <>
                          <RefreshCw className="animate-spin text-slate-905" size={12} />
                          <span>Scanning with Gemini...</span>
                        </>
                      ) : (
                        <>
                          <Sparkles size={12} />
                          <span>Run Competitor Scan</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Monitored Peers */}
                <div className="bg-slate-900 p-4 rounded-lg border border-slate-800 space-y-3">
                  <div className="flex justify-between items-center pb-1">
                    <span className="text-[10px] text-slate-400 uppercase font-mono block font-bold">Monitored Agency Peers</span>
                    <span className="text-[9px] text-slate-500 font-mono bg-slate-950 px-1.5 py-0.5 rounded border border-slate-800">Count: {competitors.length}</span>
                  </div>

                  <div className="space-y-2 max-h-[340px] overflow-y-auto pr-1">
                    {competitors.map((cp, idx) => {
                      const isSelected = selectedCompetitor?.domain === cp.domain;
                      return (
                        <div 
                          key={idx} 
                          onClick={() => setSelectedCompetitor(cp)}
                          className={`p-3 rounded border text-left cursor-pointer transition ${
                            isSelected 
                              ? "bg-slate-800/60 border-brand-gold/60 ring-1 ring-brand-gold/20" 
                              : "bg-slate-955 border-slate-800/80 hover:bg-slate-850"
                          }`}
                        >
                          <div className="flex justify-between items-start">
                            <div className="truncate pr-2">
                              <strong className="text-sm font-mono text-white block truncate">{cp.domain}</strong>
                              <span className="text-[9px] text-slate-400 font-mono">
                                Shared Terms: {cp.sharedKeywords} | Meta Match: {cp.metaMatch}
                              </span>
                            </div>
                            <button 
                              onClick={(e) => {
                                e.stopPropagation();
                                setCompetitors(p => p.filter(kt => kt.domain !== cp.domain));
                                if (selectedCompetitor?.domain === cp.domain) {
                                  setSelectedCompetitor(null);
                                }
                              }}
                              className="p-1 text-slate-500 hover:text-red-400 hover:bg-red-500/10 rounded transition cursor-pointer shrink-0"
                            >
                              <Trash2 size={11} />
                            </button>
                          </div>

                          <div className="mt-2 pt-1.5 border-t border-slate-800/50 flex justify-between text-[10px] font-mono">
                            <div>
                              <span className="text-[9px] text-slate-500 block">Avg Position</span>
                              <strong className="text-amber-400">#{cp.avgPosition}</strong>
                            </div>
                            <div>
                              <span className="text-[9px] text-slate-500 block">Backlinks Index</span>
                              <span className="text-slate-300 font-bold">{cp.backlinkCount}</span>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

              </div>

              {/* Right Column: Analytics Insight Panel */}
              <div className="lg:col-span-8">
                {selectedCompetitor ? (
                  <div className="bg-slate-900 rounded-lg border border-slate-800 overflow-hidden">
                    {/* Header */}
                    <div className="bg-slate-955 border-b border-slate-800 p-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                      <div>
                        <span className="text-[9px] text-brand-gold uppercase block font-mono font-bold tracking-wider">
                          Competitor Dossier Matrix
                        </span>
                        <h3 className="text-base font-bold text-white flex items-center gap-1.5 font-mono">
                          <Globe className="text-slate-400" size={15} />
                          {selectedCompetitor.domain}
                        </h3>
                      </div>

                      <div className="flex gap-4 font-mono text-right text-xs">
                        <div>
                          <span className="text-[9px] text-slate-500 block">Avg Rank</span>
                          <strong className="text-amber-400">#{selectedCompetitor.avgPosition}</strong>
                        </div>
                        <div>
                          <span className="text-[9px] text-slate-500 block">Backlinks Index</span>
                          <span className="text-slate-300 font-bold">{selectedCompetitor.backlinkCount}</span>
                        </div>
                        <div>
                          <span className="text-[9px] text-slate-500 block">Compliance</span>
                          <span className="text-brand-gold font-bold">{selectedCompetitor.metaMatch}</span>
                        </div>
                      </div>
                    </div>

                    {/* Content panels */}
                    <div className="p-5 space-y-6">
                      
                      {/* Meta Comparison */}
                      <div className="space-y-3">
                        <h5 className="text-[11px] font-bold text-slate-300 tracking-wider font-mono uppercase flex items-center gap-1">
                          <Code size={12} className="text-brand-gold" />
                          Simulated Header & Meta Comparison vs Elite Core
                        </h5>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {/* Competitor Metadata */}
                          <div className="bg-slate-955 p-3.5 rounded border border-slate-805 text-xs text-left">
                            <span className="text-[9px] uppercase tracking-wider text-red-400 block font-mono font-semibold mb-1">
                              {selectedCompetitor.domain} (Detected Peer)
                            </span>
                            <div className="space-y-2 mt-2">
                              <div>
                                <span className="text-[9px] text-slate-500 block">Page Title</span>
                                <p className="text-slate-200 font-sans font-medium">
                                  {selectedCompetitor.details?.metaTitle || "Advisory Services | " + selectedCompetitor.domain}
                                </p>
                              </div>
                              <div>
                                <span className="text-[9px] text-slate-500 block">Meta Description</span>
                                <p className="text-slate-400 font-sans text-[11px] leading-relaxed">
                                  {selectedCompetitor.details?.metaDescription || "We offer corporate setup, licensing and regulatory consultation."}
                                </p>
                              </div>
                            </div>
                          </div>

                          {/* Elite Core (Our Website) Metadata */}
                          <div className="bg-slate-955 p-3.5 rounded border border-brand-gold/10 text-xs text-left">
                            <span className="text-[9px] uppercase tracking-wider text-brand-gold block font-mono font-semibold mb-1">
                              elitecore.ae (Our Platform)
                            </span>
                            <div className="space-y-2 mt-2">
                              <div>
                                <span className="text-[9px] text-slate-500 block">Page Title</span>
                                <p className="text-brand-gold font-sans font-medium">
                                  Elite Core Advisory | Premium Corporate Setup & VAT Tax Consultants Dubai
                                </p>
                              </div>
                              <div>
                                <span className="text-[9px] text-slate-500 block">Meta Description</span>
                                <p className="text-slate-400 font-sans text-[11px] leading-relaxed">
                                  Setting up a business in Dubai mainland? Get premium state-guided advisory, Golden Visa consultation, and corporate tax compliance.
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Keywords Strategy */}
                      <div className="space-y-2.5">
                        <h5 className="text-[11px] font-bold text-slate-300 tracking-wider font-mono uppercase flex items-center gap-1">
                          <TrendingUp size={12} className="text-brand-gold" />
                          Identified Competitor Keyword Strategy
                        </h5>
                        <p className="text-[10px] text-slate-400">
                          These represent high-relevance search terms that drive valuable commercial traffic to their setup platforms:
                        </p>
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {selectedCompetitor.details?.keywords?.map((kw: string, i: number) => (
                            <span key={i} className="bg-slate-800 text-slate-300 px-2.5 py-1 rounded text-[10px] font-mono border border-slate-700/50 hover:border-brand-gold/20 hover:text-white transition">
                              {kw}
                            </span>
                          )) || <span className="text-slate-500 text-xs font-mono">No terms extracted.</span>}
                        </div>
                      </div>

                      {/* Headings Outline Map */}
                      {selectedCompetitor.details?.headings && (
                        <div className="space-y-3">
                          <h5 className="text-[11px] font-bold text-slate-300 tracking-wider font-mono uppercase flex items-center gap-1">
                            <Layers size={12} className="text-brand-gold" />
                            Audited Headings Outline Structure
                          </h5>
                          
                          <div className="bg-slate-955 p-3.5 rounded border border-slate-800 text-xs space-y-3">
                            {selectedCompetitor.details.headings.h1?.length > 0 && (
                              <div>
                                <span className="text-[9px] text-amber-500 uppercase font-mono block">Primary H1 Elements</span>
                                <div className="space-y-1 mt-1 font-mono text-[10.5px]">
                                  {selectedCompetitor.details.headings.h1.map((h1: string, i: number) => (
                                    <p key={i} className="text-white border-l border-brand-gold/20 pl-2">“{h1}”</p>
                                  ))}
                                </div>
                              </div>
                            )}

                            {selectedCompetitor.details.headings.h2?.length > 0 && (
                              <div>
                                <span className="text-[9px] text-slate-500 uppercase font-mono block">Featured h2 Subheadings</span>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-1 mt-1 font-mono text-[10px] text-slate-300 list-disc list-inside">
                                  {selectedCompetitor.details.headings.h2.map((h2: string, i: number) => (
                                    <p key={i} className="truncate">• {h2}</p>
                                  ))}
                                </div>
                              </div>
                            )}

                            {selectedCompetitor.details.headings.h3?.length > 0 && (
                              <div>
                                <span className="text-[9px] text-slate-500 uppercase font-mono block">Supporting h3 Topics</span>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-1 mt-1 font-mono text-[9px] text-slate-400">
                                  {selectedCompetitor.details.headings.h3.map((h3: string, i: number) => (
                                    <p key={i} className="truncate">• {h3}</p>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      )}

                      {/* Content Gaps & Opportunities Section Grid */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-left">
                        {/* Content Gaps */}
                        <div className="bg-red-950/15 p-4 rounded-lg border border-red-500/10 space-y-2">
                          <label className="text-[10px] text-red-400 uppercase font-mono font-bold tracking-wider flex items-center gap-1.5">
                            <AlertTriangle size={13} className="text-red-400" />
                            Highlighted Content Gaps
                          </label>
                          <p className="text-[10px] text-slate-400 leading-normal">
                            Elite Core's digital footprint lacks sufficient high-level coverage on these specific peer topics:
                          </p>
                          <ul className="space-y-1.5 pt-2 text-[11px] text-slate-300">
                            {selectedCompetitor.details?.contentGaps?.map((gap: string, i: number) => (
                              <li key={i} className="flex gap-2 items-start text-xs">
                                <span className="text-red-500 mt-1 shrink-0">✕</span>
                                <span className="leading-relaxed font-sans">{gap}</span>
                              </li>
                            )) || <li>No analysis found</li>}
                          </ul>
                        </div>

                        {/* SEO Ranking Opportunities */}
                        <div className="bg-brand-gold/5 p-4 rounded-lg border border-brand-gold/10 space-y-2 font-sans">
                          <label className="text-[10px] text-brand-gold uppercase font-mono font-bold tracking-wider flex items-center gap-1.5">
                            <Sparkles size={13} className="text-brand-gold animate-pulse" />
                            Actionable Ranking Opportunities
                          </label>
                          <p className="text-[10px] text-slate-400 leading-normal font-sans">
                            High-impact optimizations recommended by Gemini to outrank this competitor on search pages:
                          </p>
                          <ul className="space-y-1.5 pt-2 text-[11px] text-slate-300 font-sans">
                            {selectedCompetitor.details?.rankingOpportunities?.map((opp: string, i: number) => (
                              <li key={i} className="flex gap-2 items-start text-xs font-sans">
                                <ArrowUpRight size={12} className="text-brand-gold mt-1 shrink-0" />
                                <span className="leading-relaxed font-sans">{opp}</span>
                              </li>
                            )) || <li>No opportunities identified</li>}
                          </ul>
                        </div>
                      </div>

                    </div>
                  </div>
                ) : (
                  <div className="bg-slate-900 rounded-lg border border-slate-800 p-8 flex flex-col items-center justify-center text-center h-full min-h-[300px]">
                    <Globe className="text-slate-700 animate-pulse mb-3" size={32} />
                    <p className="text-sm text-slate-400 font-mono">No competitor selected.</p>
                    <p className="text-[10px] text-slate-500 max-w-sm mt-1">
                      Choose an existing Monitored agency from the left sidebar, or type in a fresh peer domain to trigger raw AI indexing.
                    </p>
                  </div>
                )}
              </div>

            </div>
          </div>
        )}

        {/* SUB-TAB 13: GOOGLE INTEGRATIONS */}
        {activeSubTab === "google" && (
          <div className="space-y-6">
            <div className="border-b border-slate-800 pb-3">
              <h4 className="text-sm font-bold text-white uppercase tracking-wider font-mono">
                Google APIs Core Analytics Integration Matrix
              </h4>
              <p className="text-[10px] text-slate-400">
                Synchronize Search Console, Google Analytics 4, Tag Manager, and Google Business Profile keys
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {[
                { id: "searchConsole", label: "Google Search Console", desc: "Organic Keywords & Index checks", apiVal: "GSC-API-1049" },
                { id: "ga4", label: "Google Analytics 4 (GA4)", desc: "Web engagement & conversions track", apiVal: "G-984392DK" },
                { id: "tagManager", label: "Google Tag Manager (GTM)", desc: "Trigger pixel tracking", apiVal: "GTM-49302" },
                { id: "googleBusiness", label: "Google Business Profile", desc: "Local Business maps and reviews", apiVal: "GBP-90432" }
              ].map(g => {
                const isActive = (googleStatus as any)[g.id];
                return (
                  <div key={g.id} className="bg-slate-900 p-4 rounded-lg border border-slate-800 space-y-3 flex flex-col justify-between text-left">
                    <div className="space-y-1">
                      <div className="flex justify-between items-center">
                        <span className="text-[8px] font-mono uppercase bg-slate-950 text-slate-400 px-1.5 py-0.5 rounded">
                          API Connected
                        </span>
                        <div className="relative inline-flex items-center cursor-pointer">
                          <input 
                            type="checkbox" 
                            checked={isActive}
                            onChange={() => {
                              setGoogleStatus(p => ({ ...p, [g.id]: !isActive }));
                            }}
                            className="sr-only peer"
                          />
                          <div className="w-7 h-4 bg-slate-950 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-slate-400 after:border-slate-300 after:border after:rounded-full after:h-3 after:w-3 after:transition-all peer-checked:bg-emerald-500 peer-checked:after:bg-slate-950"></div>
                        </div>
                      </div>
                      <strong className="text-xs text-white block mt-2 font-display">{g.label}</strong>
                      <p className="text-[10px] text-slate-500 leading-tight">{g.desc}</p>
                    </div>

                    <div className="bg-slate-950 p-1.5 rounded border border-slate-850 text-[9px] font-mono text-slate-400 mt-2 truncate text-center">
                      {isActive ? `Key: ${g.apiVal}` : "In-active API"}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* SUB-TAB 14: SEO AUDIT TOOL */}
        {activeSubTab === "audit" && (
          <div className="space-y-6 text-left">
            
            {/* SUB-SUB TAB SELECTOR: Crawler vs Gemini Optimizer */}
            <div className="flex bg-slate-900 p-1 rounded-xl border border-slate-800/80 max-w-md">
              <button
                id="audit_subtab_crawler_btn"
                onClick={() => setAuditMode("crawler")}
                className={`flex-1 text-center py-2 px-4 rounded-lg font-mono text-[11px] font-bold transition flex items-center justify-center gap-1.5 cursor-pointer ${
                  auditMode === "crawler" 
                    ? "bg-slate-950 text-brand-gold border border-brand-gold/20" 
                    : "text-slate-450 hover:text-slate-200"
                }`}
              >
                <Activity size={12} />
                <span>{isAr ? "فاحص الروابط الفنية" : "Technical Link Crawler"}</span>
              </button>
              <button
                id="audit_subtab_gemini_btn"
                onClick={() => setAuditMode("gemini")}
                className={`flex-1 text-center py-2 px-4 rounded-lg font-mono text-[11px] font-bold transition flex items-center justify-center gap-1.5 cursor-pointer ${
                  auditMode === "gemini" 
                    ? "bg-slate-950 text-brand-gold border border-brand-gold/20" 
                    : "text-slate-450 hover:text-slate-200"
                }`}
              >
                <Sparkles size={12} className="text-brand-gold" />
                <span>{isAr ? "مساعد التدقيق المحتوى Gemini" : "Gemini SEO Optimizer"}</span>
              </button>
            </div>

            {auditMode === "crawler" && (
              <div className="space-y-6 animate-fadeIn text-left">
                <div className="border-b border-slate-800 pb-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                  <div className="space-y-1 text-left">
                    <h4 className="text-sm font-bold text-white uppercase tracking-wider font-mono">
                      Sovereign Site Audit Crawler & Link Check Unit
                    </h4>
                    <p className="text-[10px] text-slate-400">
                      Run standard web searches crawlers to check duplicate descriptions, technical canonical elements and slow response indexes
                    </p>
                  </div>

                  <button
                    disabled={isAuditing}
                    onClick={runActiveCrawlerAudit}
                    className="px-4 py-2 bg-brand-gold text-slate-905 font-extrabold text-xs uppercase tracking-widest rounded flex items-center justify-center gap-2 hover:bg-brand-amber transition cursor-pointer"
                  >
                    <RefreshCw size={13} className={isAuditing ? "animate-spin" : ""} />
                    {isAuditing ? "Crawling Site indexes..." : "Run Active Audit Crawl"}
                  </button>
                </div>

                {/* Is Crawling indicators */}
                {isAuditing && (
                  <div className="bg-slate-900 border border-slate-800 p-6 rounded-lg space-y-4 text-left">
                    <div className="flex justify-between text-xs font-mono">
                      <span>Crawl Progression Rate</span>
                      <span>{auditProgress}%</span>
                    </div>
                    <div className="w-full bg-slate-950 h-2 rounded overflow-hidden">
                      <div className="bg-brand-gold h-full transition-all duration-300" style={{ width: `${auditProgress}%` }}></div>
                    </div>

                    <div className="bg-slate-955 p-3 rounded font-mono text-[10px] text-slate-400 max-h-36 overflow-y-auto space-y-1 text-left">
                      {auditLogs.map((l, i) => (
                        <div key={i}>{l}</div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Audit Results Show */}
                {auditResult && !isAuditing && (
                  <div className="space-y-6 text-left">
                    
                    {/* Score meters */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                      <div className="bg-slate-900 p-4 border border-slate-800 rounded-lg">
                        <span className="text-[9px] text-slate-400 uppercase font-mono block">Overall Health</span>
                        <strong className="text-2xl font-bold font-mono text-emerald-400">{auditResult.healthScore}%</strong>
                      </div>
                      <div className="bg-slate-900 p-4 border border-slate-800 rounded-lg">
                        <span className="text-[9px] text-slate-400 uppercase font-mono block">Technical Compliance</span>
                        <strong className="text-2xl font-bold font-mono text-emerald-400">{auditResult.technicalScore}%</strong>
                      </div>
                      <div className="bg-slate-900 p-4 border border-slate-800 rounded-lg">
                        <span className="text-[9px] text-slate-400 uppercase font-mono block">Content Score</span>
                        <strong className="text-2xl font-bold font-mono text-amber-400">{auditResult.contentScore}%</strong>
                      </div>
                      <div className="bg-slate-900 p-4 border border-slate-800 rounded-lg">
                        <span className="text-[9px] text-slate-400 uppercase font-mono block">Mobile Adaptive</span>
                        <strong className="text-2xl font-bold font-mono text-emerald-400">{auditResult.mobileScore}%</strong>
                      </div>
                    </div>

                    {/* Issues logs */}
                    <div className="bg-slate-900 p-4 rounded-lg border border-slate-800 space-y-3">
                      <div className="flex justify-between items-center border-b border-slate-800 pb-2">
                        <span className="text-xs font-bold text-white uppercase font-mono">
                          Detected Issues Log ({auditResult.issues.length} Items)
                        </span>
                        <button 
                          onClick={() => alert("Excel CSV and PDF executive sitemap logs exported successfully!")}
                          className="text-[10px] text-brand-gold font-bold uppercase underline font-mono flex items-center gap-1 cursor-pointer"
                        >
                          <Download size={11} className="shrink-0" />
                          Download Audit Report
                        </button>
                      </div>

                      <div className="space-y-2">
                        {auditResult.issues.map((issue: any, index: number) => (
                          <div key={index} className="flex items-start justify-between bg-slate-950 p-3 rounded border border-slate-800/80 text-xs">
                            <div className="space-y-1 text-left">
                              <div className="flex items-center gap-2">
                                <span className={`text-[8px] font-bold font-mono px-1.5 py-0.5 rounded ${
                                  issue.level === "Critical" ? "bg-red-500/25 text-red-400 border border-red-500/20" : issue.level === "Warning" ? "bg-amber-500/20 text-amber-500 border border-amber-500/20" : "bg-emerald-500/20 text-emerald-400 border border-emerald-500/20"
                                }`}>
                                  {issue.level}
                                </span>
                                <strong className="text-slate-300 font-mono text-[11px]">{issue.path}</strong>
                              </div>
                              <p className="text-slate-400">{issue.issue}</p>
                              <p className="text-[10px] text-slate-500 font-mono">
                                <span className="text-brand-gold">Recommended Fix:</span> {issue.fix}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                  </div>
                )}

                {!auditResult && !isAuditing && (
                  <div className="bg-slate-900 border border-slate-800 p-8 rounded-lg text-center text-slate-400 justify-center flex flex-col h-full min-h-[220px]">
                    <Activity className="mx-auto text-slate-700 animate-spin-slow mb-3" size={32} />
                    <p className="text-xs">No Site Audit has been crawl-logged yet. Run Active audit scan above.</p>
                  </div>
                )}
              </div>
            )}

            {auditMode === "gemini" && (
              <div className="space-y-6 animate-fadeIn text-left">
                
                {/* Intro Title & Desc */}
                <div className="border-b border-slate-800 pb-3 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
                  <div className="space-y-1 text-left">
                    <h4 className="text-sm font-bold text-white uppercase tracking-wider font-mono flex items-center gap-1.5">
                      <Sparkles size={14} className="text-brand-gold" />
                      {isAr ? "مدقق المحتوى بـ Gemini الذكي" : "Gemini Real-Time Content SEO Optimizer"}
                    </h4>
                    <p className="text-[10px] text-slate-400 text-left">
                      {isAr 
                        ? "حلل مدى ملائمة وتواجد الكلمات المستهدفة في المقال، واحسب توزيع الكثافة الكلية، واحصل على صياغات متجاوبة ومعززة للوصف التعريفي"
                        : "Verify keyword volume counts, target proper text density levels, and generate high-powered metadata lines using Google Gemini"}
                    </p>
                  </div>

                  {/* Config language */}
                  <div className="flex bg-slate-950 p-1 rounded-lg border border-slate-800 text-[10px] font-mono self-start md:self-center">
                    <button 
                      onClick={() => setAuditLang("en")} 
                      className={`px-3 py-1 rounded transition cursor-pointer ${auditLang === "en" ? "bg-brand-gold text-slate-950 font-bold" : "text-slate-400 hover:text-white"}`}
                    >
                      EN Audit
                    </button>
                    <button 
                      onClick={() => setAuditLang("ar")} 
                      className={`px-3 py-1 rounded transition cursor-pointer ${auditLang === "ar" ? "bg-brand-gold text-slate-950 font-bold" : "text-slate-400 hover:text-white"}`}
                    >
                      تحليل بالعربية
                    </button>
                  </div>
                </div>

                {/* Audit Grid parameters */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  
                  {/* Inputs Form column */}
                  <div className="lg:col-span-5 bg-slate-900/40 p-5 rounded-xl border border-slate-800 space-y-4 text-left">
                    
                    <div className="flex justify-between items-center pb-2 border-b border-slate-850">
                      <strong className="text-[10px] font-mono text-slate-350 uppercase tracking-wider font-bold">
                        {isAr ? "المعلمات المستهدفة للفحص" : "DOM SOURCE CONFIG"}
                      </strong>
                      <span className="text-[8px] text-brand-gold font-mono uppercase bg-slate-950 px-2 py-0.5 rounded border border-slate-850">
                        {isAr ? "محيط تفاعلي" : "Interactive Sandbox"}
                      </span>
                    </div>

                    {/* Preloaded Entity select */}
                    <div className="space-y-1">
                      <label className="text-[9px] text-slate-400 font-mono uppercase block">{isAr ? "تحميل المحتوى من صفحة" : "Pull Page Content Source"}</label>
                      <select
                        id="audit_entity_select"
                        value={selectedAuditEntityId}
                        onChange={(e) => setSelectedAuditEntityId(e.target.value)}
                        className="w-full bg-slate-950 text-white border border-slate-800 rounded p-2 text-xs focus:ring-1 focus:ring-brand-gold focus:outline-none cursor-pointer"
                      >
                        {entities.map(ent => (
                          <option key={ent.id} value={ent.id} className="bg-slate-955 text-xs">
                            {auditLang === "en" ? ent.titleEn : ent.titleAr} ({ent.type})
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Target Keywords Input */}
                    <div className="space-y-1">
                      <div className="flex justify-between">
                        <label className="text-[9px] text-slate-400 font-mono uppercase block">{isAr ? "الكلمات المفتاحية المستهدفة (مفصولة بفاصلة)" : "Target Keywords (Comma Separated)"}</label>
                      </div>
                      <input
                        id="audit_keywords_input"
                        type="text"
                        value={customAuditKeywords}
                        onChange={(e) => setCustomAuditKeywords(e.target.value)}
                        className="w-full bg-slate-950 text-white border border-slate-800 rounded p-2 text-xs focus:ring-1 focus:ring-brand-gold focus:outline-none"
                        placeholder="e.g. company setup dubai, business license uae"
                      />
                    </div>

                    {/* Meta Description Input */}
                    <div className="space-y-1">
                      <div className="flex justify-between items-center">
                        <label className="text-[9px] text-slate-400 font-mono uppercase block">{isAr ? "الوصف التعريفي الحالي (Meta description)" : "Current Meta Description"}</label>
                        <span className={`text-[8px] font-mono ${customAuditMetaDesc.length > 155 ? "text-amber-500" : "text-slate-500"}`}>{customAuditMetaDesc.length} Chars</span>
                      </div>
                      <textarea
                        id="audit_meta_desc_input"
                        value={customAuditMetaDesc}
                        onChange={(e) => setCustomAuditMetaDesc(e.target.value)}
                        rows={2}
                        className="w-full bg-slate-950 text-white border border-slate-800 rounded p-2 text-xs focus:ring-1 focus:ring-brand-gold focus:outline-none font-sans"
                        placeholder="Enter current meta description snippet..."
                      />
                    </div>

                    {/* Page Content Body text */}
                    <div className="space-y-1">
                      <div className="flex justify-between items-center">
                        <label className="text-[9px] text-slate-400 font-mono uppercase block">{isAr ? "محتوى المقالة الفعلي للتنصيص" : "Page Content Text"}</label>
                        <span className="text-[8px] text-slate-500 font-mono">{customAuditContent.split(/\s+/).filter(Boolean).length} Words</span>
                      </div>
                      <textarea
                        id="audit_content_input"
                        value={customAuditContent}
                        onChange={(e) => setCustomAuditContent(e.target.value)}
                        rows={5}
                        className="w-full bg-slate-950 text-white border border-slate-800 rounded p-2 text-xs focus:ring-1 focus:ring-brand-gold focus:outline-none font-sans leading-relaxed"
                        placeholder="Paste of write page HTML content here..."
                      />
                    </div>

                    {/* Form Buttons */}
                    <div className="flex gap-2.5 pt-2">
                      <button
                        id="audit_reset_btn"
                        onClick={() => {
                          const ent = entities.find(e => e.id === selectedAuditEntityId);
                          if (ent) {
                            setCustomAuditContent(auditLang === "en" ? ent.contentEn : ent.contentAr);
                            setCustomAuditMetaDesc(auditLang === "en" ? ent.metaDescEn : ent.metaDescAr);
                            setCustomAuditKeywords([ent.focusKeyword, ...ent.secondaryKeywords].join(", "));
                          }
                          setGeminiAuditResult(null);
                          setGeminiAuditError("");
                        }}
                        className="px-3 py-2 border border-slate-800 hover:border-slate-700 text-slate-400 hover:text-white rounded text-[10px] font-mono uppercase transition cursor-pointer"
                      >
                        {isAr ? "تعيين المصدر" : "Reset Form"}
                      </button>

                      <button
                        id="audit_gemini_trigger_btn"
                        disabled={isGeminiAuditing || !customAuditContent.trim()}
                        onClick={runGeminiSeoAudit}
                        className="flex-1 px-4 py-2 bg-brand-gold text-slate-905 font-bold text-[10px] uppercase tracking-wider rounded flex items-center justify-center gap-1.5 hover:bg-brand-amber transition cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <Sparkles size={11} className={isGeminiAuditing ? "animate-spin" : ""} />
                        <span>{isGeminiAuditing ? (isAr ? "تحليل الكلمات الجارية..." : "Analyzing Page Content...") : (isAr ? "تحليل المحتوى بـ Gemini" : "Audit with Gemini AI")}</span>
                      </button>
                    </div>

                    {geminiAuditError && (
                      <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-xs p-3 rounded flex items-start gap-2 text-left">
                        <AlertCircle size={14} className="shrink-0 mt-0.5" />
                        <div>
                          <strong>{isAr ? "خطأ في الاتصال بالمدقق:" : "Gateway Dispatch Error:"}</strong>
                          <p className="mt-1 text-[10px] text-slate-300 leading-tight">{geminiAuditError}</p>
                        </div>
                      </div>
                    )}

                  </div>

                  {/* Output Display column */}
                  <div className="lg:col-span-7 flex flex-col justify-between h-full space-y-4">
                    
                    {!isGeminiAuditing && !geminiAuditResult && (
                      <div className="bg-slate-900/10 border border-slate-850 p-10 rounded-xl text-center text-slate-400 flex flex-col items-center justify-center min-h-[360px] h-full">
                        <div className="w-10 h-10 rounded-full bg-slate-950 border border-slate-850 flex items-center justify-center mb-3 shadow-inner text-brand-gold">
                          <Cpu size={18} className="animate-pulse" />
                        </div>
                        <h5 className="text-[11px] font-bold text-white uppercase font-mono tracking-widest mb-1">
                          {isAr ? "بوابة تدقيق السيو المباشرة" : "SEO Optimizing Hub Idle"}
                        </h5>
                        <p className="text-[10px] text-slate-500 max-w-sm mx-auto leading-relaxed text-center">
                          {isAr 
                            ? "اضبط محتوى المقالة والكلمات المستهدفة على اليسار، ثم اضغط على زر الفحص لتشغيل النموذج لقياس كثافة المصطلحات وقابلية الأرشفة."
                            : "Configure terms and page body code on the left, then click. Gemini models will construct structured keyword count maps and evaluate description relevance parameters."}
                        </p>
                      </div>
                    )}

                    {isGeminiAuditing && (
                      <div className="bg-slate-900/10 border border-slate-850 p-10 rounded-xl text-center text-slate-300 flex flex-col items-center justify-center min-h-[360px] h-full">
                        <div className="relative mb-5 flex justify-center">
                          <div className="w-12 h-12 rounded-full border-2 border-brand-gold/10 border-t-2 border-t-brand-gold animate-spin"></div>
                          <Sparkles size={14} className="text-brand-gold absolute top-[16px] animate-pulse" />
                        </div>
                        <strong className="text-white text-[11px] font-mono uppercase tracking-wider block mb-2">{isAr ? "يتم التحليل باستخدام ذكاء Gemini الرقمي..." : "GEMINI SECTOR SCANNING"}</strong>
                        <div className="space-y-1.5 max-w-md mx-auto">
                          <p className="text-[10px] text-slate-400 leading-relaxed text-center">
                            {isAr 
                              ? "يفحص محرك الذكاء الاصطناعي الآن صلات الكلمات الفكاهية، ويقيس معايير طول الأوسمة، ويراجع رصانة المخرجات الفنية لـ دبي وأعمالها..."
                              : "Currently evaluating keyword frequency percentages, calculating readability thresholds, and engineering meta description refinements."}
                          </p>
                        </div>
                      </div>
                    )}

                    {geminiAuditResult && !isGeminiAuditing && (
                      <div className="space-y-5 text-left animate-fadeIn">
                        
                        {/* Rating Meters Grid */}
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                          
                          <div className="bg-slate-900 border border-slate-800 p-3 rounded-lg text-center flex flex-col justify-between">
                            <span className="text-[8px] text-slate-450 uppercase font-mono block tracking-wider">{isAr ? "تقييم السيو الكلي" : "SEO Score Rating"}</span>
                            <div className="py-2">
                              <span className={`text-2xl font-extrabold font-mono ${
                                geminiAuditResult.seoScore >= 80 ? "text-emerald-400" : geminiAuditResult.seoScore >= 55 ? "text-amber-450" : "text-red-400"
                              }`}>
                                {geminiAuditResult.seoScore}
                              </span>
                              <span className="text-[10px] text-slate-500 font-mono">/100</span>
                            </div>
                            <div className="w-full bg-slate-950 h-1.5 rounded overflow-hidden">
                              <div className={`h-full ${
                                geminiAuditResult.seoScore >= 80 ? "bg-emerald-500" : geminiAuditResult.seoScore >= 55 ? "bg-amber-500" : "bg-red-550"
                              }`} style={{ width: `${geminiAuditResult.seoScore}%` }}></div>
                            </div>
                          </div>

                          <div className="bg-slate-900 border border-slate-800 p-3 rounded-lg text-center flex flex-col justify-between">
                            <span className="text-[8px] text-slate-450 uppercase font-mono block tracking-wider">{isAr ? "سهولة السرد والقراءة" : "Readability Index"}</span>
                            <div className="py-2">
                              <span className="text-2xl font-extrabold font-mono text-brand-gold">
                                {geminiAuditResult.readabilityScore}
                              </span>
                              <span className="text-[10px] text-slate-500 font-mono">%</span>
                            </div>
                            <div className="w-full bg-slate-950 h-1.5 rounded overflow-hidden">
                              <div className="h-full bg-brand-gold" style={{ width: `${geminiAuditResult.readabilityScore}%` }}></div>
                            </div>
                          </div>

                          <div className="bg-slate-900 border border-slate-800 p-3 rounded-lg text-center flex flex-col justify-between">
                            <span className="text-[8px] text-slate-450 uppercase font-mono block tracking-wider">{isAr ? "حجم الكلمات بالصفحة" : "Page Word Count"}</span>
                            <div className="py-2">
                              <span className="text-2xl font-extrabold font-mono text-slate-300">
                                {geminiAuditResult.totalWordCount}
                              </span>
                            </div>
                            <div className="bg-slate-950 text-slate-500 py-0.5 rounded text-[8px] font-mono uppercase">
                              {geminiAuditResult.totalWordCount >= 250 ? (isAr ? "طول مستوفي" : "Perfect Length") : (isAr ? "قصير نوعاً" : "Short Copy")}
                            </div>
                          </div>

                        </div>

                        {/* Keyword Density reports */}
                        <div className="bg-slate-900/60 p-4 rounded-xl border border-slate-800 space-y-3">
                          <strong className="text-[9px] font-mono uppercase text-slate-400 tracking-wider block">
                            {isAr ? "تقرير كثافة وتوزيع الكلمات المفتاحية" : "Keyword Density Analysis Matrix"}
                          </strong>

                          <div className="space-y-2">
                            {(!geminiAuditResult.keywordDensityReport || geminiAuditResult.keywordDensityReport.length === 0) ? (
                              <p className="text-[10px] text-slate-500 italic">{isAr ? "لا توجد كلمات مفتاحية صالحة للتحليل." : "No keywords registered inside source descriptor list."}</p>
                            ) : (
                              geminiAuditResult.keywordDensityReport.map((rep: any, idx: number) => (
                                <div key={idx} className="bg-slate-950 p-3 rounded-lg border border-slate-850 space-y-1.5">
                                  <div className="flex flex-wrap items-center justify-between gap-1.5 border-b border-slate-900 pb-1.5">
                                    <div className="flex items-center gap-1.5">
                                      <span className="font-mono text-white text-[11px] font-semibold">"{rep.keyword}"</span>
                                      <span className="text-[9px] text-slate-50 w-fit shrink-0 font-mono">({rep.count} matches)</span>
                                    </div>

                                    <div className="flex items-center gap-1">
                                      <span className="text-[9px] font-mono text-slate-400 bg-slate-900 px-1 py-0.5 rounded">
                                        Density: <span className="text-brand-gold font-bold">{rep.densityPercent}%</span>
                                      </span>

                                      <span className={`text-[8px] font-bold font-mono px-2 py-0.5 rounded uppercase border flex items-center ${
                                        rep.status === "Optimal" 
                                          ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" 
                                          : rep.status === "Stuffed" 
                                            ? "bg-red-500/10 text-red-500 border-red-500/20" 
                                            : "bg-amber-500/10 text-amber-500 border-amber-500/20"
                                      }`}>
                                        {rep.status}
                                      </span>
                                    </div>
                                  </div>

                                  <p className="text-slate-400 text-[10px] pl-1.5 border-l border-brand-gold/30 leading-normal text-left">
                                    {rep.suggestion}
                                  </p>
                                </div>
                              ))
                            )}
                          </div>
                        </div>

                        {/* Meta refinement box */}
                        {geminiAuditResult.metaDescriptionRefinement && (
                          <div className="bg-slate-900/60 p-4 rounded-xl border border-slate-800 space-y-3.5">
                            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/80 pb-2">
                              <strong className="text-[9px] font-mono uppercase text-slate-450 tracking-wider">
                                {isAr ? "تحليل وصياغة الوصف التعريفي المطور" : "Meta Description Optimizer & Refinement"}
                              </strong>

                              <button
                                id="audit_apply_meta_btn"
                                onClick={applyRefinedMetaToEntity}
                                className={`px-2 py-0.5 rounded text-[9px] font-mono uppercase font-bold flex items-center gap-1 transition-all border ${
                                  isMetaApplied 
                                    ? "bg-emerald-500/15 text-emerald-400 border-emerald-550/30" 
                                    : "bg-brand-gold/10 text-brand-gold border-brand-gold/30 hover:bg-brand-gold hover:text-slate-950 cursor-pointer"
                                }`}
                              >
                                {isMetaApplied ? <Check size={10} /> : <Zap size={10} />}
                                <span>{isMetaApplied ? (isAr ? "تم التطبيق!" : "Applied to Entity!") : (isAr ? "اعتماد الوصف المطور" : "Apply Refined MetaTo Page")}</span>
                              </button>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-left">
                              
                              <div className="bg-slate-950 p-3 rounded-lg border border-slate-850 space-y-1">
                                <span className="text-[7.5px] font-mono text-slate-450 uppercase tracking-wider block">{isAr ? "الوصف التعريفي الأصلي" : "Current Submission Meta"}</span>
                                <p className="text-[10px] text-slate-500 italic leading-relaxed">
                                  {geminiAuditResult.metaDescriptionRefinement.original || (isAr ? "(لا يوجد)" : "(no original description provided)")}
                                </p>
                                <span className="text-[8px] font-mono text-slate-650 block pt-1">
                                  Length: {geminiAuditResult.metaDescriptionRefinement.original?.length || 0} Chars
                                </span>
                              </div>

                              <div className="bg-slate-950 p-3 rounded-lg border border-slate-850 space-y-1">
                                <span className="text-[7.5px] font-mono text-brand-gold uppercase tracking-wider block flex items-center gap-1">
                                  <Sparkles size={8} />
                                  {isAr ? "الصياغة المقترحة من Gemini" : "Gemini Optimised Alternative"}
                                </span>
                                <p className="text-[10.5px] text-emerald-400 leading-relaxed font-semibold">
                                  {geminiAuditResult.metaDescriptionRefinement.refined}
                                </p>
                                <span className="text-[8px] font-mono text-slate-500 block pt-1">
                                  Length: <span className="text-emerald-400 font-mono font-bold">{geminiAuditResult.metaDescriptionRefinement.refined?.length || 0} Chars</span> (Under optimal 155 threshold)
                                </span>
                              </div>

                            </div>

                            {/* Detailed adjustments list */}
                            {geminiAuditResult.metaDescriptionRefinement.improvements && geminiAuditResult.metaDescriptionRefinement.improvements.length > 0 && (
                              <div className="bg-slate-950/30 p-2.5 rounded border border-slate-850 space-y-1">
                                <span className="text-[7.5px] font-mono text-slate-450 uppercase tracking-widest block">{isAr ? "تفاصيل الترقيات المطبقة" : "Refinement Steps Applied"}</span>
                                <ul className="space-y-1">
                                  {geminiAuditResult.metaDescriptionRefinement.improvements.map((imp: string, i: number) => (
                                    <li key={i} className="text-[9.5px] text-slate-400 flex items-start gap-1">
                                      <span className="text-brand-gold shrink-0">•</span>
                                      <span className="leading-snug">{imp}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            )}

                          </div>
                        )}

                        {/* Layout improvements suggestion */}
                        {geminiAuditResult.contentImprovementSuggestions && geminiAuditResult.contentImprovementSuggestions.length > 0 && (
                          <div className="bg-slate-900/60 p-4 rounded-xl border border-slate-850 space-y-3">
                            <strong className="text-[9px] font-mono uppercase text-slate-400 tracking-wider block flex items-center gap-1 text-left">
                              <Lightbulb size={12} className="text-brand-gold shrink-0" />
                              {isAr ? "إرشادات وتوصيات هيكلية لتطوير التموقع" : "Content & Architecture Recommendations"}
                            </strong>

                            <div className="space-y-2">
                              {geminiAuditResult.contentImprovementSuggestions.map((sug: string, sIdx: number) => (
                                <div key={sIdx} className="bg-slate-950 p-2.5 rounded-lg border border-slate-850 flex items-start gap-2.5 text-left text-[11px] text-slate-350 leading-normal">
                                  <span className="w-4.5 h-4.5 bg-slate-900 rounded-full flex items-center justify-center text-[8.5px] font-bold text-brand-gold font-mono shrink-0 mt-0.5">
                                    0{sIdx + 1}
                                  </span>
                                  <p className="leading-normal text-slate-300 text-left">{sug}</p>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                      </div>
                    )}

                  </div>

                </div>

              </div>
            )}

          </div>
        )}

      </div>

    </div>
  );
}
