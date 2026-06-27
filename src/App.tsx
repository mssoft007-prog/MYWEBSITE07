import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Briefcase, 
  Building2, 
  FileCheck, 
  Ship, 
  Truck, 
  ArrowRightLeft, 
  BarChart3, 
  Cpu, 
  ShoppingBag, 
  Receipt, 
  Coins, 
  Percent, 
  Code2, 
  Users2, 
  Award, 
  Compass,
  Phone, 
  Mail, 
  MapPin, 
  MessageSquare,
  Globe, 
  ChevronDown, 
  ArrowUpRight, 
  Sparkles, 
  Building, 
  ShieldCheck, 
  DollarSign, 
  Check, 
  Home as HomeIcon,
  HelpCircle,
  Clock,
  ArrowRight,
  Send,
  Lock,
  Download,
  UploadCloud,
  Layers,
  FileText,
  CheckSquare,
  AlertCircle,
  RefreshCw,
  Calendar,
  Eye,
  Menu,
  X,
  Volume2,
  VolumeX,
  Copy,
  History,
  Trash2,
  Share2,
  Linkedin,
  Twitter,
  Facebook,
  Instagram,
  UserPlus,
  Search,
  Tag
} from "lucide-react";
import { Service, Blog, FAQ, Testimonial, Career, GeneralSettings, ExtendedService, LocationSEOPage } from "./types";
import { initialExtendedServices, initialLocationPages } from "./servicesData";
import { ServicesHub } from "./components/ServicesHub";
import { ServicePage } from "./components/ServicePage";
import { LocationPage } from "./components/LocationPage";
import { InteractiveToolsSuite } from "./components/InteractiveToolsSuite";
import LeadBooking from "./components/LeadBooking";
import AdminPanel from "./components/AdminPanel";
import AdminAuthGateway from "./components/AdminAuthGateway";
import SetupProgressionTimeline from "./components/SetupProgressionTimeline";
import ThemeShowcase from "./components/ThemeShowcase";
import DocumentScanner from "./components/DocumentScanner";
import PortalLoginScreen, { PortalProfile } from "./components/PortalLoginScreen";
import SetupSimulator from "./components/SetupSimulator";
import VoiceInputButton from "./components/VoiceInputButton";
import Tooltip from "./components/Tooltip";
import { Camera, Smartphone, QrCode } from "lucide-react";
import { Accessibility as AccessibilityIcon, Type, RotateCcw, Sliders } from "lucide-react";
import { defaultTheme } from "./themePresets";
// @ts-ignore
import eliteLogo from "./assets/images/elite_core_logo_1780338425208.png";

import goldCsp from "./assets/images/gold_csp_icon_1781215090360.jpg";
import goldClearing from "./assets/images/gold_clearing_icon_1781215109914.jpg";
import goldSetup from "./assets/images/gold_setup_icon_1781215126320.jpg";
import goldPro from "./assets/images/gold_pro_icon_1781215139613.jpg";
import goldBanking from "./assets/images/gold_banking_icon_1781215160600.jpg";
import goldAccounting from "./assets/images/gold_accounting_icon_1781215183969.jpg";
import goldVat from "./assets/images/gold_vat_icon_1781215202290.jpg";
import goldTax from "./assets/images/gold_tax_icon_1781215218130.jpg";
import goldCustoms from "./assets/images/gold_customs_icon_1781215236439.jpg";
import goldFreight from "./assets/images/gold_freight_icon_1781215256264.jpg";
import goldManagement from "./assets/images/gold_management_icon_1781215270038.jpg";
import goldIt from "./assets/images/gold_it_icon_1781215285746.jpg";
import goldEcommerce from "./assets/images/gold_ecommerce_icon_1781215305508.jpg";
import goldSoftware from "./assets/images/gold_software_icon_1781215324613.jpg";
import goldDigital from "./assets/images/gold_digital_icon_1781215342123.jpg";
import goldLicense from "./assets/images/gold_license_icon_1781215360689.jpg";
import goldVisa from "./assets/images/gold_visa_icon_1781215378481.jpg";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip as RechartsTooltip,
  CartesianGrid
} from "recharts";

export default function App() {
  const [lang, setLang] = useState<"en" | "ar">("en");
  const isAr = lang === "ar";

  // Helper to translate service category names inside the mobile accordion dynamically
  const getCategoryLabel = (category: string, isArMode: boolean) => {
    if (isArMode) {
      switch (category) {
        case "Government & PRO": return "تأسيس الأعمال والخدمات الحكومية (PRO)";
        case "CSP": return "الخدمات المؤسسية وإدارة الهياكل (CSP)";
        case "Tax & Finance": return "الاستشارات الضريبية والمصرفية والحسابات";
        case "Logistics": return "الشحن والتسهيلات اللوجستية";
        case "IT & Marketing": return "تقنية المعلومات والحلول الرقمية";
        default: return category;
      }
    }
    return category;
  };

  // System states populated from fullstack endpoints
  const [services, setServices] = useState<ExtendedService[]>([]);
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [faqs, setFaqs] = useState<FAQ[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [careersList, setCareersList] = useState<Career[]>([]);
  const [settings, setSettings] = useState<GeneralSettings | null>(null);
  const [activeTheme, setActiveTheme] = useState<any>(defaultTheme);

  // Secure Portal Login Session states
  const [isPortalLoggedIn, setIsPortalLoggedIn] = useState<boolean>(false);
  const [portalUserEmail, setPortalUserEmail] = useState<string>("");
  const [portalRepName, setPortalRepName] = useState<string>("");
  const [portalRepTitle, setPortalRepTitle] = useState<string>("");
  const [portalCompanyProgress, setPortalCompanyProgress] = useState<number>(85);

  // Scan complete audio states and indicators
  const [footerScanSuccess, setFooterScanSuccess] = useState(false);
  const [contactScanSuccess, setContactScanSuccess] = useState(false);
  const [qrCardHovered, setQrCardHovered] = useState(false);
  const [qrBlockHovered, setQrBlockHovered] = useState(false);
  const [linkCopied, setLinkCopied] = useState(false);
  const [headerShareCopied, setHeaderShareCopied] = useState(false);
  const [showScanHelp, setShowScanHelp] = useState(false);
  const [showScanHistoryModal, setShowScanHistoryModal] = useState(false);
  const [showConfirmClearHistory, setShowConfirmClearHistory] = useState(false);
  const [scanHistorySearchQuery, setScanHistorySearchQuery] = useState("");
  const [trendDaysRange, setTrendDaysRange] = useState<number>(7);

  // Corporate client executive reporting state
  const [reportEmail, setReportEmail] = useState<string>("MSsoft007@gmail.com");
  const [reportReference, setReportReference] = useState<string>("");
  const [sendingReport, setSendingReport] = useState<boolean>(false);
  const [reportStatus, setReportStatus] = useState<{
    type: "success" | "error";
    message: string;
    executiveSummary?: string;
    htmlPreview?: string;
  } | null>(null);

  // Clear search query when modal opens or closes
  useEffect(() => {
    if (!showScanHistoryModal) {
      setScanHistorySearchQuery("");
      setReportStatus(null);
      setReportReference("");
    }
  }, [showScanHistoryModal]);

  // Accessibility System States with Persistent Sync
  const [showAccessibilityPanel, setShowAccessibilityPanel] = useState(false);
  const [accTextScale, setAccTextScale] = useState<number>(100); // 80 to 200
  const [accHighContrast, setAccHighContrast] = useState<boolean>(false);
  const [accDarkMode, setAccDarkMode] = useState<boolean>(false);
  const [accReadingMode, setAccReadingMode] = useState<boolean>(false);
  const [accDyslexiaFont, setAccDyslexiaFont] = useState<boolean>(false);
  const [accReduceMotion, setAccReduceMotion] = useState<boolean>(false);

  // Intelligent Sizing & Auto Fit Accessibility Profiles
  const [accAutoFitText, setAccAutoFitText] = useState<boolean>(false);
  const [accAutoFitInterface, setAccAutoFitInterface] = useState<boolean>(false);
  const [accAutoFitReading, setAccAutoFitReading] = useState<boolean>(false);
  const [accAutoFitTouch, setAccAutoFitTouch] = useState<boolean>(false);

  // Admin Configurable Sizing Rules without coding (stored persistently)
  const [adminAccRules, setAdminAccRules] = useState(() => {
    const defaultRules = {
      minScale: 85,
      maxScale: 200,
      smallMobileRules: 105, // Small Mobile (e.g. iPhone SE)
      mobileRules: 110,      // Large Mobile (e.g. Pro Max)
      tabletRules: 115,      // Tablet
      laptopRules: 100,      // Laptop
      desktopRules: 100,     // Regular Desktop
      fourKRules: 110,       // 4K UHD Monitors
      ultraWideRules: 115    // Curved Ultra-wide display
    };
    try {
      const stored = localStorage.getItem("elite_acc_admin_rules");
      if (stored) {
        return { ...defaultRules, ...JSON.parse(stored) };
      }
    } catch (e) {
      console.warn("Unable to parse stored admin accessibility rules context.", e);
    }
    return defaultRules;
  });

  // Screen device profiles real-time calculation container
  const [screenMetrics, setScreenMetrics] = useState({
    deviceType: "desktop" as "smallMobile" | "largeMobile" | "tablet" | "laptop" | "desktop" | "fourK" | "ultraWide",
    width: typeof window !== "undefined" ? window.innerWidth : 1024,
    height: typeof window !== "undefined" ? window.innerHeight : 768,
    zoom: 100,
    calculatedTextScale: 100,
    calculatedInterfaceScale: 100,
    calculatedTouchPadding: 0
  });

  // Calculate parameters in response to browser resize events instantly
  useEffect(() => {
    if (typeof window === "undefined") return;

    const evaluateMetrics = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const ratio = w / h;
      const dpr = window.devicePixelRatio || 1;
      // High-resolution screen profiles
      const is4K = window.screen.width >= 3840 || (window.screen.width >= 2560 && dpr >= 2);

      let deviceType: "smallMobile" | "largeMobile" | "tablet" | "laptop" | "desktop" | "fourK" | "ultraWide" = "desktop";
      if (w < 380) {
        deviceType = "smallMobile";
      } else if (w < 640) {
        deviceType = "largeMobile";
      } else if (w < 1024) {
        deviceType = "tablet";
      } else if (w < 1440) {
        deviceType = "laptop";
      } else if (is4K) {
        deviceType = "fourK";
      } else if (w >= 1920 && ratio > 2.1) {
        deviceType = "ultraWide";
      } else {
        deviceType = "desktop";
      }

      // 1. Text scaling matching screen profile from admin guidelines
      let textScale = 100;
      if (deviceType === "smallMobile") textScale = adminAccRules.smallMobileRules;
      else if (deviceType === "largeMobile") textScale = adminAccRules.mobileRules;
      else if (deviceType === "tablet") textScale = adminAccRules.tabletRules;
      else if (deviceType === "laptop") textScale = adminAccRules.laptopRules;
      else if (deviceType === "desktop") textScale = adminAccRules.desktopRules;
      else if (deviceType === "fourK") textScale = adminAccRules.fourKRules;
      else if (deviceType === "ultraWide") textScale = adminAccRules.ultraWideRules;

      // Ensure clamped parameters remain in force
      textScale = Math.min(adminAccRules.maxScale, Math.max(adminAccRules.minScale, textScale));

      // 2. UI / Interface scaling profiles (for cards, inputs, drop-downs)
      let calculatedUiScale = 100;
      if (deviceType === "smallMobile" || deviceType === "largeMobile") calculatedUiScale = 105;
      else if (deviceType === "tablet") calculatedUiScale = 110;
      else if (deviceType === "laptop" || deviceType === "desktop") calculatedUiScale = 100;
      else if (deviceType === "fourK") calculatedUiScale = 110;
      else if (deviceType === "ultraWide") calculatedUiScale = 105;

      calculatedUiScale = Math.min(adminAccRules.maxScale, Math.max(adminAccRules.minScale, calculatedUiScale));

      // 3. Spacing / Touch Target padding scaling multiplier (for touch targets)
      let calculatedTouchPad = 0;
      if (deviceType === "smallMobile" || deviceType === "largeMobile") calculatedTouchPad = 6;
      else if (deviceType === "tablet") calculatedTouchPad = 3;

      setScreenMetrics({
        deviceType,
        width: w,
        height: h,
        zoom: Math.round((window.outerWidth / window.innerWidth) * 100),
        calculatedTextScale: textScale,
        calculatedInterfaceScale: calculatedUiScale,
        calculatedTouchPadding: calculatedTouchPad
      });
    };

    evaluateMetrics();
    window.addEventListener("resize", evaluateMetrics);
    return () => window.removeEventListener("resize", evaluateMetrics);
  }, [adminAccRules]);

  // Handle Reading mode auto adaptation based on device-type layout or comfort hour
  useEffect(() => {
    if (accAutoFitReading) {
      const currentHour = new Date().getHours();
      const isNightComfort = currentHour >= 18 || currentHour <= 6; // Evening/Night visual comfort (6 PM - 6 AM)
      const isMobileReadingDevice = screenMetrics.deviceType === "smallMobile" || screenMetrics.deviceType === "largeMobile" || screenMetrics.deviceType === "tablet";
      
      if (isNightComfort || isMobileReadingDevice) {
        setAccReadingMode(true);
      } else {
        setAccReadingMode(false);
      }
    }
  }, [accAutoFitReading, screenMetrics.deviceType]);

  // Synchronise settings when active session user profile shifts
  useEffect(() => {
    const getCookie = (name: string) => {
      const ca = document.cookie.split(";");
      const nameEQ = name + "=";
      for (let i = 0; i < ca.length; i++) {
        let c = ca[i];
        while (c.charAt(0) === " ") c = c.substring(1);
        if (c.indexOf(nameEQ) === 0) return decodeURIComponent(c.substring(nameEQ.length, c.length));
      }
      return null;
    };

    const loadSettings = () => {
      let savedScale = null;
      let savedHC = null;
      let savedDM = null;
      let savedRM = null;
      let savedDF = null;
      let savedMo = null;
      let savedAFText = null;
      let savedAFUi = null;
      let savedAFRead = null;
      let savedAFTouch = null;

      // 1. Check logged-in user specific localStorage
      if (portalUserEmail) {
        try {
          const userSpecs = localStorage.getItem(`elite_acc_user_${portalUserEmail}`);
          if (userSpecs) {
            const parsed = JSON.parse(userSpecs);
            savedScale = parsed.textScale;
            savedHC = parsed.highContrast;
            savedDM = parsed.darkMode;
            savedRM = parsed.readingMode;
            savedDF = parsed.dyslexiaFont;
            savedMo = parsed.reduceMotion;
            savedAFText = parsed.autoFitText ? "true" : "false";
            savedAFUi = parsed.autoFitUi ? "true" : "false";
            savedAFRead = parsed.autoFitReading ? "true" : "false";
            savedAFTouch = parsed.autoFitTouch ? "true" : "false";
          }
        } catch (e) {
          console.warn("Error parsing user dynamic settings", e);
        }
      }

      // 2. Fallback to general localStorage
      if (savedScale === null) {
        try {
          savedScale = localStorage.getItem("elite_acc_scale");
          savedHC = localStorage.getItem("elite_acc_high_contrast");
          savedDM = localStorage.getItem("elite_acc_dark_mode");
          savedRM = localStorage.getItem("elite_acc_reading_mode");
          savedDF = localStorage.getItem("elite_acc_dyslexia_font");
          savedMo = localStorage.getItem("elite_acc_reduce_motion");
          savedAFText = localStorage.getItem("elite_acc_autofit_text");
          savedAFUi = localStorage.getItem("elite_acc_autofit_interface");
          savedAFRead = localStorage.getItem("elite_acc_autofit_reading");
          savedAFTouch = localStorage.getItem("elite_acc_autofit_touch");
        } catch {
          // fallback
        }
      }

      // 3. Fallback to Cookies
      if (savedScale === null) {
        savedScale = getCookie("elite_acc_scale");
        savedHC = getCookie("elite_acc_high_contrast");
        savedDM = getCookie("elite_acc_dark_mode");
        savedRM = getCookie("elite_acc_reading_mode");
        savedDF = getCookie("elite_acc_dyslexia_font");
        savedMo = getCookie("elite_acc_reduce_motion");
        savedAFText = getCookie("elite_acc_autofit_text");
        savedAFUi = getCookie("elite_acc_autofit_interface");
        savedAFRead = getCookie("elite_acc_autofit_reading");
        savedAFTouch = getCookie("elite_acc_autofit_touch");
      }

      // Apply state transitions
      if (savedScale !== null) setAccTextScale(Math.min(200, Math.max(80, Number(savedScale))));
      if (savedHC !== null) setAccHighContrast(savedHC === "true");
      if (savedDM !== null) setAccDarkMode(savedDM === "true" || savedDM === "active");
      if (savedRM !== null) setAccReadingMode(savedRM === "true");
      if (savedDF !== null) setAccDyslexiaFont(savedDF === "true");
      if (savedMo !== null) setAccReduceMotion(savedMo === "true");
      if (savedAFText !== null) setAccAutoFitText(savedAFText === "true");
      if (savedAFUi !== null) setAccAutoFitInterface(savedAFUi === "true");
      if (savedAFRead !== null) setAccAutoFitReading(savedAFRead === "true");
      if (savedAFTouch !== null) setAccAutoFitTouch(savedAFTouch === "true");
    };

    loadSettings();
  }, [portalUserEmail]);

  // Sync to HTML element styles and apply classnames for maximum performance
  useEffect(() => {
    const htmlEl = document.documentElement;
    const factor = (accAutoFitText ? screenMetrics.calculatedTextScale : accTextScale) / 100;
    
    // Apply styling multiplier on document root
    htmlEl.style.setProperty("--accessibility-text-scale", factor.toString());
    htmlEl.style.setProperty("--accessibility-ui-scale", accAutoFitInterface ? (screenMetrics.calculatedInterfaceScale / 100).toString() : "1");
    htmlEl.style.setProperty("--accessibility-touch-padding", accAutoFitTouch ? `${screenMetrics.calculatedTouchPadding}px` : "0px");

    // Toggle corresponding utility classes on document body / html root
    const toggleClass = (cls: string, cond: boolean) => {
      if (cond) {
        htmlEl.classList.add(cls);
      } else {
        htmlEl.classList.remove(cls);
      }
    };

    toggleClass("acc-high-contrast", accHighContrast);
    toggleClass("acc-reading-mode", accReadingMode);
    toggleClass("acc-dyslexic", accDyslexiaFont);
    toggleClass("acc-reduce-motion", accReduceMotion);
    toggleClass("dark", accDarkMode);
    toggleClass("acc-autofit-ui-mode", accAutoFitInterface);
    toggleClass("acc-autofit-touch-mode", accAutoFitTouch);

    const setCookie = (name: string, value: string, days = 365) => {
      const d = new Date();
      d.setTime(d.getTime() + (days * 24 * 60 * 60 * 1000));
      const expires = "expires=" + d.toUTCString();
      document.cookie = name + "=" + encodeURIComponent(value) + ";" + expires + ";path=/;SameSite=Strict;Secure";
    };

    // Store in general localStorage
    try {
      localStorage.setItem("elite_acc_scale", accTextScale.toString());
      localStorage.setItem("elite_acc_high_contrast", accHighContrast.toString());
      localStorage.setItem("elite_acc_dark_mode", accDarkMode.toString());
      localStorage.setItem("elite_acc_reading_mode", accReadingMode.toString());
      localStorage.setItem("elite_acc_dyslexia_font", accDyslexiaFont.toString());
      localStorage.setItem("elite_acc_reduce_motion", accReduceMotion.toString());
      localStorage.setItem("elite_acc_autofit_text", accAutoFitText.toString());
      localStorage.setItem("elite_acc_autofit_interface", accAutoFitInterface.toString());
      localStorage.setItem("elite_acc_autofit_reading", accAutoFitReading.toString());
      localStorage.setItem("elite_acc_autofit_touch", accAutoFitTouch.toString());
    } catch {
      // safe fallback
    }

    // Store in Cookies
    setCookie("elite_acc_scale", accTextScale.toString());
    setCookie("elite_acc_high_contrast", accHighContrast.toString());
    setCookie("elite_acc_dark_mode", accDarkMode.toString());
    setCookie("elite_acc_reading_mode", accReadingMode.toString());
    setCookie("elite_acc_dyslexia_font", accDyslexiaFont.toString());
    setCookie("elite_acc_reduce_motion", accReduceMotion.toString());
    setCookie("elite_acc_autofit_text", accAutoFitText.toString());
    setCookie("elite_acc_autofit_interface", accAutoFitInterface.toString());
    setCookie("elite_acc_autofit_reading", accAutoFitReading.toString());
    setCookie("elite_acc_autofit_touch", accAutoFitTouch.toString());

    // If logged-in user profile, persist under user-specific profile schema
    if (portalUserEmail) {
      try {
        const payload = {
          textScale: accTextScale,
          highContrast: accHighContrast,
          darkMode: accDarkMode,
          readingMode: accReadingMode,
          dyslexiaFont: accDyslexiaFont,
          reduceMotion: accReduceMotion,
          autoFitText: accAutoFitText,
          autoFitUi: accAutoFitInterface,
          autoFitReading: accAutoFitReading,
          autoFitTouch: accAutoFitTouch
        };
        localStorage.setItem(`elite_acc_user_${portalUserEmail}`, JSON.stringify(payload));
      } catch (e) {
        console.warn("Storage profile sync failed", e);
      }
    }
  }, [accTextScale, accHighContrast, accDarkMode, accReadingMode, accDyslexiaFont, accReduceMotion, accAutoFitText, accAutoFitInterface, accAutoFitReading, accAutoFitTouch, portalUserEmail, screenMetrics]);

  // Reset accessibility helper
  const handleResetAccessibility = () => {
    setAccTextScale(100);
    setAccHighContrast(false);
    setAccDarkMode(false);
    setAccReadingMode(false);
    setAccDyslexiaFont(false);
    setAccReduceMotion(false);
    setAccAutoFitText(false);
    setAccAutoFitInterface(false);
    setAccAutoFitReading(false);
    setAccAutoFitTouch(false);
  };

  // Reset to optimal dynamic accessibility configuration instantly based on system screen properties
  const handleResetToSystemRecommended = () => {
    setAccAutoFitText(true);
    setAccAutoFitInterface(true);
    setAccAutoFitReading(true);
    setAccAutoFitTouch(true);
    setAccTextScale(100);
    setAccHighContrast(false);
    setAccDyslexiaFont(false);
    setAccReduceMotion(false);
    // Restore default baseline rules
    setAdminAccRules({
      minScale: 85,
      maxScale: 200,
      smallMobileRules: 105,
      mobileRules: 110,
      tabletRules: 115,
      laptopRules: 100,
      desktopRules: 100,
      fourKRules: 110,
      ultraWideRules: 115
    });
  };
  const [scanHistory, setScanHistory] = useState<{ 
    id: string; 
    timestamp: string; 
    eventTimestampMills: number;
    page: string; 
    type: "contact" | "footer"; 
    action: string; 
    engagement_time?: number;
    locationSlug?: string;
    locationTitleEn?: string;
    locationTitleAr?: string;
    locationKeywords?: string[];
  }[]>(() => {
    try {
      const stored = localStorage.getItem("elite_qr_scan_history");
      if (stored) {
        const parsed = JSON.parse(stored);
        // Migrate existing logs to have eventTimestampMills if not present
        return parsed.map((item: any) => ({
          ...item,
          eventTimestampMills: item.eventTimestampMills || new Date(item.timestamp).getTime() || Date.now()
        }));
      }
      return [];
    } catch {
      return [];
    }
  });

  const formatDuration = (ms: number, isArabic: boolean) => {
    if (ms < 1000) return `${ms}ms`;
    const numSeconds = ms / 1000;
    if (ms < 60000) {
      const secondsStr = numSeconds.toFixed(1);
      return isArabic ? `${secondsStr} ثان` : `${secondsStr}s`;
    }
    const totalSeconds = Math.floor(numSeconds);
    const minutes = Math.floor(totalSeconds / 60);
    const remainingSeconds = totalSeconds % 60;
    if (remainingSeconds === 0) {
      return isArabic ? `${minutes} د` : `${minutes}m`;
    }
    return isArabic 
      ? `${minutes} د ${remainingSeconds} ث` 
      : `${minutes}m ${remainingSeconds}s`;
  };

  const appendScanToHistory = (type: "contact" | "footer", action: string) => {
    const now = Date.now();
    const newLog = {
      id: "scan_" + now + "_" + Math.random().toString(36).substr(2, 5),
      timestamp: new Date().toLocaleString("en-US", { 
        year: "numeric", 
         month: "short", 
         day: "numeric", 
         hour: "2-digit", 
         minute: "2-digit", 
         second: "2-digit" 
       }),
      eventTimestampMills: now,
      page: activePage,
      type,
      action,
      engagement_time: undefined as number | undefined,
      locationSlug: activePage === "location" && selectedLocationSpec ? selectedLocationSpec.slug : undefined,
      locationTitleEn: activePage === "location" && selectedLocationSpec ? selectedLocationSpec.titleEn : undefined,
      locationTitleAr: activePage === "location" && selectedLocationSpec ? selectedLocationSpec.titleAr : undefined,
      locationKeywords: activePage === "location" && selectedLocationSpec ? selectedLocationSpec.focusKeywords : undefined,
    };

    setScanHistory(prev => {
      let updated = [...prev];
      // Update the previous log's engagement time if it is undefined (i.e. this is the next interaction)
      if (updated.length > 0 && updated[0].engagement_time === undefined) {
        updated[0] = {
          ...updated[0],
          engagement_time: now - updated[0].eventTimestampMills
        };
      }
      updated = [newLog, ...updated].slice(0, 50); // limit to last 50 entries
      try {
        localStorage.setItem("elite_qr_scan_history", JSON.stringify(updated));
      } catch (e) {
        console.warn("Storage write failed for scan history", e);
      }
      return updated;
    });
  };

  // General user interaction tracker to update latest scan event's engagement duration on document events
  useEffect(() => {
    const recordNextInteraction = () => {
      setScanHistory(prev => {
        if (prev.length === 0) return prev;
        const latest = prev[0];
        if (latest.engagement_time !== undefined) return prev;

        const duration = Date.now() - latest.eventTimestampMills;
        // Don't record a duration less than 150ms to ignore overlaps of a single physical action trigger
        if (duration < 150) return prev;

        const updated = prev.map((item, index) => {
          if (index === 0) {
            return { ...item, engagement_time: duration };
          }
          return item;
        });

        try {
          localStorage.setItem("elite_qr_scan_history", JSON.stringify(updated));
        } catch (e) {
          console.warn("Storage write failed for scan history update", e);
        }
        return updated;
      });
    };

    window.addEventListener("click", recordNextInteraction, { capture: true, passive: true });
    window.addEventListener("keydown", recordNextInteraction, { capture: true, passive: true });
    window.addEventListener("touchstart", recordNextInteraction, { capture: true, passive: true });

    return () => {
      window.removeEventListener("click", recordNextInteraction, { capture: true });
      window.removeEventListener("keydown", recordNextInteraction, { capture: true });
      window.removeEventListener("touchstart", recordNextInteraction, { capture: true });
    };
  }, [scanHistory]);

  const handleClearHistory = () => {
    try {
      localStorage.removeItem("elite_qr_scan_history");
    } catch (e) {
      console.warn("Storage removal failed", e);
    }
    setScanHistory([]);
    setShowConfirmClearHistory(false);
  };

  const handleDownloadCSVLog = () => {
    if (scanHistory.length === 0) return;

    const headers = isAr
      ? ["الرقم المعرف", "الطابع الزمني", "الصفحة أو القسم", "نوع الفعالية", "تفاصيل الإجراء", "زمن التفاعل", "رابط الموقع", "كلمات مفتاحية / وسوم"]
      : ["Event ID", "Timestamp", "Page/Context", "Event Type", "Logged Action", "Engagement Time", "Location Slug", "Keywords / Tags"];

    const escapeCSV = (val: string) => {
      const stringified = String(val ?? "").replace(/"/g, '""');
      return `"${stringified}"`;
    };

    const csvContent = [
      headers.map(escapeCSV).join(","),
      ...scanHistory.map(log => {
        const typeLabel = log.type === "contact" 
          ? (isAr ? "المستشار الفوري" : "Contact QR") 
          : (isAr ? "رابط الفوتر" : "Footer Link");
        const engagementText = log.engagement_time !== undefined
          ? formatDuration(log.engagement_time, isAr)
          : (isAr ? "نشط حالياً" : "Active / Ongoing");
        const locationS = log.locationSlug || "";
        const locationTagsText = log.locationKeywords ? log.locationKeywords.join(" | ") : "";

        return [
          log.id,
          log.timestamp,
          log.page?.toUpperCase() || "PORTAL",
          typeLabel,
          log.action,
          engagementText,
          locationS,
          locationTagsText
        ].map(escapeCSV).join(",");
      })
    ].join("\n");

    const blob = new Blob(["\uFEFF" + csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `elite_scan_history_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    // Append log about downloading history itself
    appendScanToHistory("footer", isAr ? "تم تصدير سجل الاتصالات بصيغة CSV" : "Exported connect log history as CSV");
  };

  const handleSendHistoryEmail = async () => {
    if (!reportEmail) return;
    setSendingReport(true);
    setReportStatus(null);
    try {
      const response = await fetch("/api/send-history-email", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          email: reportEmail,
          scanHistory: scanHistory,
          clientReference: reportReference,
          language: isAr ? "ar" : "en"
        })
      });
      const data = await response.json();
      if (response.ok && data.success) {
        setReportStatus({
          type: "success",
          message: isAr 
            ? `تم توليد التقرير وإرساله إلى البريد الإلكتروني ${reportEmail} بنجاح.` 
            : `Executive report successfully generated and dispatched to ${reportEmail}.`,
          executiveSummary: data.executiveSummary,
          htmlPreview: data.htmlPreview
        });
        // Log this action inside the local history itself as well!
        appendScanToHistory("footer", isAr ? `تم إرسال تقرير سجل التفاعل بالبريد لـ ${reportEmail}` : `Interaction report emailed to ${reportEmail}`);
      } else {
        setReportStatus({
          type: "error",
          message: data.error || (isAr ? "فشل الاتصال بخادم إرسال التقارير." : "Reporting server rejected the dispatch request.")
        });
      }
    } catch (err: any) {
      console.error(err);
      setReportStatus({
        type: "error",
        message: isAr ? "فشل الاتصال بالشبكة أو حدث خطأ داخلي." : "Network or system error occurred while generating report."
      });
    } finally {
      setSendingReport(false);
    }
  };

  const handleScheduleConsultation = () => {
    // Schedule for tomorrow at 10:00 AM local time / UAE GST
    const now = new Date();
    const tomorrow = new Date(now);
    tomorrow.setDate(now.getDate() + 1);
    tomorrow.setHours(10, 0, 0, 0); // 10:00 AM
    
    const endTomorrow = new Date(tomorrow);
    endTomorrow.setHours(11, 0, 0, 0); // 11:00 AM

    const formatICalDate = (date: Date) => {
      return date.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
    };

    const dtStamp = formatICalDate(now);
    const dtStart = formatICalDate(tomorrow);
    const dtEnd = formatICalDate(endTomorrow);

    const title = isAr ? "استشارة التنسيق المباشر - Apex Sovereign" : "Direct Liaison Advisory - Apex Sovereign";
    const desc = isAr 
      ? "جلسة استشارية تنفيذية مغلقة لمناقشة متطلبات تأسيس الشركات والامتثال للأنظمة الضريبية في دولة الإمارات العربية المتحدة."
      : "High-level direct executive consultation and regulatory compliance advisory session for UAE corporate structuring.";
    const loc = "Apex Sovereign Executive Office, Sheikh Zayed Road, Dubai, UAE";

    const icsLines = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Apex Sovereign//Direct Liaison Advisory Calendar//EN",
      "CALSCALE:GREGORIAN",
      "METHOD:REQUEST",
      "BEGIN:VEVENT",
      `UID:direct-liaison-advisory-${Date.now()}@elitesovereign.ae`,
      `DTSTAMP:${dtStamp}`,
      `DTSTART:${dtStart}`,
      `DTEND:${dtEnd}`,
      `SUMMARY:${title}`,
      `DESCRIPTION:${desc}`,
      `LOCATION:${loc}`,
      "STATUS:CONFIRMED",
      "SEQUENCE:0",
      "BEGIN:VALARM",
      "TRIGGER:-PT15M",
      "ACTION:DISPLAY",
      "DESCRIPTION:Reminder: Direct Liaison Advisory meeting",
      "END:VALARM",
      "END:VEVENT",
      "END:VCALENDAR"
    ];

    const icsContent = icsLines.join("\r\n");
    const blob = new Blob([icsContent], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", "direct_liaison_advisory.ics");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    appendScanToHistory("contact", isAr ? "تمت جدولة استشارة مباشرة وتنزيل ملف التقويم" : "Scheduled Direct Liaison Advisory (Calendar event ICS downloaded)");
  };

  const handleCopyWhatsappLink = () => {
    try {
      navigator.clipboard.writeText(whatsappUrl);
      setLinkCopied(true);
      setTimeout(() => setLinkCopied(false), 2000);
    } catch (err) {
      console.warn("Could not copy text to clipboard: ", err);
    }
  };

  const handleShareViaWhatsApp = () => {
    try {
      const pageTitle = document.title || (isAr ? "منصة Apex Sovereign" : "Apex Sovereign - Premium UAE Advisory Portal");
      const pageUrl = window.location.href;
      const shareMessage = isAr 
        ? `تفقد منصة Apex Sovereign لتأسيس الشركات والامتثال الضريبي في الإمارات:\n*${pageTitle}*\n${pageUrl}`
        : `Check out Apex Sovereign - UAE Corporate Structuring & Tax Advisory Portal:\n*${pageTitle}*\n${pageUrl}`;
      
      const whatsappShareUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(shareMessage)}`;
      window.open(whatsappShareUrl, "_blank", "noopener,noreferrer");
      appendScanToHistory("contact", isAr ? "تمت مشاركة رابط البوابة عبر الواتساب" : "Shared portal link via WhatsApp");
    } catch (err) {
      console.warn("Could not share via WhatsApp: ", err);
    }
  };

  const handleDownloadVCard = () => {
    const siteName = isAr ? (settings?.siteNameAr || "إيليت كور أدفايزري") : (settings?.siteNameEn || "Elite Core Advisory");
    const tagline = isAr ? (settings?.taglineAr || "نخبة مستشاري التأسيس والضرائب") : (settings?.taglineEn || "Sovereign Corporate & Tax Advisors");
    const phone = settings?.phone || "+971 4 430 8595";
    const email = settings?.email || "info@elitecoreadvisory.ae";
    const address = isAr ? (settings?.addressAr || "مكتب 408، برج أونيكس 2، دبي") : (settings?.addressEn || "Office 408, The Onyx Tower 2, Dubai");
    const website = "https://elitecoreadvisory.ae";

    const vCardData = [
      "BEGIN:VCARD",
      "VERSION:3.0",
      `N:Advisory;${isAr ? "إيليت كور" : "Elite Core"};;;`,
      `FN:${siteName}`,
      `ORG:${siteName}`,
      `TITLE:${tagline}`,
      `TEL;TYPE=WORK,VOICE:${phone}`,
      `EMAIL;TYPE=PREF,INTERNET:${email}`,
      `URL:${website}`,
      `ADR;TYPE=WORK:;;${address.replace(/;/g, ",")};;;;`,
      "END:VCARD"
    ].join("\r\n");

    const blob = new Blob([vCardData], { type: "text/vcard;charset=utf-8;" });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `${siteName.replace(/\s+/g, "_")}.vcf`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
  };

  const handleShareClick = async () => {
    const shareTitle = isAr ? settings?.siteNameAr || "إيليت كور دبي" : settings?.siteNameEn || "Elite Core Advisory LLC";
    const shareText = isAr ? settings?.taglineAr || "تمكين الشركات. تسهيل النمو." : settings?.taglineEn || "Empowering Businesses. Simplifying Growth.";
    const shareUrl = window.location.href;

    if (navigator.share) {
      try {
        await navigator.share({
          title: shareTitle,
          text: shareText,
          url: shareUrl,
        });
      } catch (err) {
        console.warn("Native share was unsuccessful or dismissed. Defaulting to clipboard.", err);
        fallbackShareCopy();
      }
    } else {
      fallbackShareCopy();
    }
  };

  const fallbackShareCopy = () => {
    try {
      const shareTitle = isAr ? settings?.siteNameAr || "إيليت كور دبي" : settings?.siteNameEn || "Elite Core Advisory LLC";
      const shareText = isAr ? settings?.taglineAr || "تمكين الشركات. تسهيل النمو." : settings?.taglineEn || "Empowering Businesses. Simplifying Growth.";
      const copyText = `${shareTitle} - ${shareText}\n${window.location.href}`;
      navigator.clipboard.writeText(copyText);
      setHeaderShareCopied(true);
      setTimeout(() => setHeaderShareCopied(false), 2500);
    } catch (err) {
      console.error("Could not write share data to clipboard", err);
    }
  };
  const [scanCount, setScanCount] = useState<number>(() => {
    try {
      const stored = localStorage.getItem("elite_qr_scan_count");
      if (stored) {
        const val = parseInt(stored, 10);
        if (!isNaN(val)) return val;
      }
      const initialProof = 1248; // Baseline social proof count
      localStorage.setItem("elite_qr_scan_count", initialProof.toString());
      return initialProof;
    } catch (e) {
      return 1248;
    }
  });

  const incrementScanCount = () => {
    setScanCount(prev => {
      const nextCount = prev + 1;
      try {
        localStorage.setItem("elite_qr_scan_count", nextCount.toString());
      } catch (e) {
        console.warn("Storage limits or configurations blocked counter update");
      }
      return nextCount;
    });
  };

  const playScanCompleteSound = () => {
    if (settings && settings.enableQrAudioFeedback === false) {
      return;
    }
    const soundscape = settings?.qrAudioSoundscape || "chime";

    if (soundscape === "voice") {
      if ("speechSynthesis" in window) {
        try {
          window.speechSynthesis.cancel();
          const text = isAr ? "تم التحقق بنجاح" : "Scan verified successfully!";
          const utterance = new SpeechSynthesisUtterance(text);
          utterance.lang = isAr ? "ar-AE" : "en-US";
          utterance.volume = 0.8;
          utterance.rate = 1.0;
          window.speechSynthesis.speak(utterance);
          return;
        } catch (speechError) {
          console.warn("Speech synthesis error, falling back to chime soundscape:", speechError);
        }
      }
    }

    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const now = ctx.currentTime;

      if (soundscape === "ping") {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(1400, now);
        osc.frequency.exponentialRampToValueAtTime(700, now + 0.15);
        gain.gain.setValueAtTime(0.08, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.35);
      } else {
        // Pulse 1: Quick capture feedback chirp (A5)
        const osc1 = ctx.createOscillator();
        const gain1 = ctx.createGain();
        osc1.type = "sine";
        osc1.frequency.setValueAtTime(880, now);
        gain1.gain.setValueAtTime(0.06, now);
        gain1.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
        osc1.connect(gain1);
        gain1.connect(ctx.destination);
        osc1.start(now);
        osc1.stop(now + 0.08);

        // Pulse 2: Resounding harmonious validation chime (A6)
        const osc2 = ctx.createOscillator();
        const gain2 = ctx.createGain();
        osc2.type = "sine";
        osc2.frequency.setValueAtTime(1760, now + 0.06);
        gain2.gain.setValueAtTime(0, now);
        gain2.gain.setValueAtTime(0.1, now + 0.06);
        gain2.gain.exponentialRampToValueAtTime(0.001, now + 0.45);
        osc2.connect(gain2);
        gain2.connect(ctx.destination);
        osc2.start(now + 0.06);
        osc2.stop(now + 0.45);
      }
    } catch (e) {
      console.warn("Audio Context setup skipped or blocked by browser gesture boundaries.", e);
    }
  };

  const handleFooterScanMock = (e?: React.MouseEvent) => {
    // We let the original link work, but we also play the sound and trigger the anims
    setFooterScanSuccess(true);
    playScanCompleteSound();
    incrementScanCount();
    appendScanToHistory("footer", isAr ? "اتصال بالفوتر السريع عبر الواتساب" : "Footer Direct WhatsApp Connect");
    setTimeout(() => setFooterScanSuccess(false), 1600);
  };

  const lastLaserPlayTimeRef = React.useRef<number>(0);

  const playLaserSweepSound = () => {
    if (settings && settings.enableQrAudioFeedback === false) {
      return;
    }
    const nowMs = Date.now();
    // Cooldown of 1.25 seconds to avoid spamming audio contexts
    if (nowMs - lastLaserPlayTimeRef.current < 1250) {
      return;
    }
    lastLaserPlayTimeRef.current = nowMs;

    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const now = ctx.currentTime;

      // Primary sine sweep starting at 1200Hz, shooting up to 3400Hz
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(1200, now);
      osc.frequency.exponentialRampToValueAtTime(3400, now + 0.22);

      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(0.04, now + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + 0.3);

      // Higher-pitch crystal-clean triangle secondary sweep (2400Hz to 5200Hz)
      const osc2 = ctx.createOscillator();
      const gain2 = ctx.createGain();
      
      osc2.type = "triangle";
      osc2.frequency.setValueAtTime(2400, now);
      osc2.frequency.exponentialRampToValueAtTime(5200, now + 0.18);

      gain2.gain.setValueAtTime(0, now);
      gain2.gain.linearRampToValueAtTime(0.015, now + 0.03);
      gain2.gain.exponentialRampToValueAtTime(0.001, now + 0.24);

      osc2.connect(gain2);
      gain2.connect(ctx.destination);

      osc2.start(now);
      osc2.stop(now + 0.26);
    } catch (e) {
      console.warn("Laser audio sweep skipped or blocked.", e);
    }
  };

  const handleContactScanMock = (e?: React.MouseEvent) => {
    setContactScanSuccess(true);
    playScanCompleteSound();
    if (typeof navigator !== "undefined" && typeof navigator.vibrate === "function") {
      try {
        navigator.vibrate([60, 40, 60]); // Elegant double tap haptic feedback pulse
      } catch (err) {
        console.warn("Haptic haptic vibration context was blocked or unsupported on this platform.", err);
      }
    }
    incrementScanCount();
    appendScanToHistory("contact", isAr ? "استشارة فورية من صفحة التواصل عبر رمز الاستجابة السريعة" : "Sovereign Portal Quick-Scan Advisory");
    setTimeout(() => setContactScanSuccess(false), 1600);
  };

  const handleToggleAudioFeedback = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!settings) return;
    const nextVal = settings.enableQrAudioFeedback !== false ? false : true;
    
    // Update local state immediately
    setSettings(prev => prev ? { ...prev, enableQrAudioFeedback: nextVal } : null);
    
    // Attempt database/endpoint update in background
    try {
      await fetch("/api/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ enableQrAudioFeedback: nextVal })
      });
    } catch (err) {
      console.warn("Could not save audio feedback preference to central settings API.", err);
    }
  };

  const [activePage, setActivePage] = useState<"home" | "about" | "services" | "industries" | "calculator" | "blog" | "careers" | "faqs" | "contact" | "portal" | "themes" | "location">("home");
  const [selectedService, setSelectedService] = useState<ExtendedService | null>(null);
  const [selectedLocationSpec, setSelectedLocationSpec] = useState<LocationSEOPage | null>(null);

  // Dynamic WhatsApp details for safe scanning and routing, containing rich user session context
  const rawWhatsappNum = settings?.whatsappNumber || "971500000000";
  const cleanWhatsappNum = rawWhatsappNum.replace(/\+/g, "").replace(/\s/g, "");

  const getDynamicWhatsappUrl = () => {
    const pageName = activePage.toUpperCase();
    const serviceCtx = selectedService ? ` | Service: ${selectedService.nameEn}` : "";
    const locationCtx = selectedLocationSpec ? ` | Location: ${selectedLocationSpec.titleEn}` : "";

    // Safely retrieve traffic or referrer cues
    let refUrlText = "";
    try {
      const refUrl = document.referrer ? new URL(document.referrer).hostname : "";
      if (refUrl) {
        refUrlText = ` | Referrer: ${refUrl}`;
      }
    } catch (e) {
      // Ignored for privacy constraints
    }

    const scanRef = ` | Lead QR-${scanCount}`;
    const dynamicMessageAr = `مرحباً، أود الحصول على استشارة حول تأسيس شركة. (تفاصيل الزيارة: صفحة ${pageName}${serviceCtx}${locationCtx}${scanRef})`;
    const dynamicMessageEn = `Hello! I am seeking corporate advisory regarding Dubai business setup. (Session Info: Page ${pageName}${serviceCtx}${locationCtx}${refUrlText}${scanRef})`;

    const textToEncode = isAr ? dynamicMessageAr : dynamicMessageEn;
    return `https://wa.me/${cleanWhatsappNum}?text=${encodeURIComponent(textToEncode)}`;
  };

  const whatsappUrl = getDynamicWhatsappUrl();

  // Sync state to URL without double pushing
  const navigateToLocalPath = (path: string) => {
    if (window.location.pathname !== path) {
      window.history.pushState(null, "", path);
    }
  };

  // Sync UI state on initial load and back/forward browser button interactions
  useEffect(() => {
    const handleLocationRouting = () => {
      const path = window.location.pathname;
      
      if (path === "/" || path === "") {
        setActivePage("home");
        setSelectedService(null);
        setSelectedLocationSpec(null);
        return;
      }

      if (path === "/services" || path === "/services/") {
        setActivePage("services");
        setSelectedService(null);
        setSelectedLocationSpec(null);
        return;
      }

      if (path === "/calculator" || path === "/calculator/") {
        setActivePage("calculator");
        setSelectedService(null);
        setSelectedLocationSpec(null);
        return;
      }

      if (path === "/about" || path === "/about/") {
        setActivePage("about");
        setSelectedService(null);
        setSelectedLocationSpec(null);
        return;
      }

      if (path === "/industries" || path === "/industries/") {
        setActivePage("industries");
        setSelectedService(null);
        setSelectedLocationSpec(null);
        return;
      }

      if (path === "/blog" || path === "/blog/") {
        setActivePage("blog");
        setSelectedService(null);
        setSelectedLocationSpec(null);
        return;
      }

      if (path === "/careers" || path === "/careers/") {
        setActivePage("careers");
        setSelectedService(null);
        setSelectedLocationSpec(null);
        return;
      }

      if (path === "/faqs" || path === "/faqs/") {
        setActivePage("faqs");
        setSelectedService(null);
        setSelectedLocationSpec(null);
        return;
      }

      if (path === "/contact" || path === "/contact/") {
        setActivePage("contact");
        setSelectedService(null);
        setSelectedLocationSpec(null);
        return;
      }

      if (path === "/portal" || path === "/portal/") {
        setActivePage("portal");
        setSelectedService(null);
        setSelectedLocationSpec(null);
        return;
      }

      if (path === "/themes" || path === "/themes/") {
        setActivePage("themes");
        setSelectedService(null);
        setSelectedLocationSpec(null);
        return;
      }

      // Check for Service Slugs
      const possibleServiceSlug = path.startsWith("/services/") ? path.replace("/services/", "") : path.replace("/", "");
      const matchedService = initialExtendedServices.find(s => s.slug === possibleServiceSlug);
      if (matchedService) {
        setActivePage("services");
        setSelectedService(matchedService as any);
        setSelectedLocationSpec(null);
        return;
      }

      // Check for Location Slugs
      const possibleLocationSlug = path.replace("/", "");
      const matchedLocation = initialLocationPages.find(l => l.slug === possibleLocationSlug);
      if (matchedLocation) {
        setActivePage("location");
        setSelectedService(null);
        setSelectedLocationSpec(matchedLocation);
        return;
      }
    };

    window.addEventListener("popstate", handleLocationRouting);
    handleLocationRouting();

    return () => {
      window.removeEventListener("popstate", handleLocationRouting);
    };
  }, []);

  // Navigation triggers that update state AND browser address bar
  const triggerServicePageNavigation = (slug: string) => {
    const matchedService = initialExtendedServices.find(s => s.slug === slug);
    if (matchedService) {
      setSelectedService(matchedService as any);
      setSelectedLocationSpec(null);
      setActivePage("services");
      navigateToLocalPath(`/${slug}`);
    } else {
      setSelectedService(null);
    }
  };

  const triggerLocationPageNavigation = (slug: string) => {
    const matchedLocation = initialLocationPages.find(l => l.slug === slug);
    if (matchedLocation) {
      setSelectedLocationSpec(matchedLocation);
      setSelectedService(null);
      setActivePage("location");
      navigateToLocalPath(`/${slug}`);
    }
  };

  const triggerPageNavigation = (page: typeof activePage) => {
    setActivePage(page);
    setSelectedService(null);
    setSelectedLocationSpec(null);
    navigateToLocalPath(page === "home" ? "/" : `/${page}`);
  };

  // Interactive Setup Calculator factors
  const [jurisdiction, setJurisdiction] = useState<"mainland" | "freezone">("mainland");
  const [visaCount, setVisaCount] = useState<number>(2);
  const [officeType, setOfficeType] = useState<"none" | "flexi" | "executive">("flexi");
  const [calculatedCost, setCalculatedCost] = useState(0);

  // Additional 4 calculators state variables
  // 1. VAT
  const [vatTaxable, setVatTaxable] = useState<number>(250000);
  const [vatType, setVatType] = useState<"standard" | "zero" | "exempt">("standard");
  const [vatMode, setVatMode] = useState<"exclusive" | "inclusive">("exclusive");
  
  // 2. Corporate Tax
  const [ctNetProfit, setCtNetProfit] = useState<number>(500000);
  const [ctIsFreezone, setCtIsFreezone] = useState<boolean>(false);

  // 3. Customs Duty
  const [customsCif, setCustomsCif] = useState<number>(150000);
  const [cargoClass, setCargoClass] = useState<"general" | "luxury" | "alcohol" | "exempt">("general");

  // 4. Employee Visa Cost Selector
  const [visaQtyField, setVisaQtyField] = useState<number>(3);
  const [visaOriginJurisdiction, setVisaOriginJurisdiction] = useState<"mainland" | "freezone">("mainland");
  const [visaProcessingSpeed, setVisaProcessingSpeed] = useState<"normal" | "express">("normal");

  const [portalAdvisor, setPortalAdvisor] = useState<{name: string, title: string, avatar: string, status: string}>({
    name: "Mr. Robert Vance",
    title: "Lead Director of Structural Tax",
    avatar: "RV",
    status: "Available"
  });

  // Client Portal interactive actions states
  const [portalActiveTab, setPortalActiveTab] = useState<"progress" | "visas" | "vault" | "financials" | "messages" | "bookings" | "scanner">("progress");
  const [portalActiveCompany, setPortalActiveCompany] = useState<string>("Nordic Capital UAE");
  const [msgInput, setMsgInput] = useState<string>("");
  const [vaultDocs, setVaultDocs] = useState([
    { id: "doc-1", name: "DED_Trade_License_EliteCore_Draft.pdf", category: 'Licenses', date: '2026-05-12', size: '1.4 MB', status: 'Verified', reviewReason: 'System cleared: DED Trade license approved by Economic Department.' },
    { id: "doc-2", name: "Memorandum_of_Association_Signed.pdf", category: 'MOA', date: '2026-05-10', size: '2.8 MB', status: 'Verified', reviewReason: 'System cleared: Digitally notarized MOA signed under UAE Pass ledger.' },
    { id: "doc-3", name: "Ejari_Office_408_Tenancy_Contract.pdf", category: 'Office Lease', date: '2026-05-18', size: '920 KB', status: 'Verified', reviewReason: 'System cleared: Ejari certificate registered with Dubai Land Department (DLD).' },
    { id: "doc-4", name: "Founder_Passport_Residency_Clearance.pdf", category: 'KYC', date: '2026-05-20', size: '4.1 MB', status: 'Under Review', reviewReason: 'Awaiting primary federal security screening check.' }
  ]);
  const [portalMessageThread, setPortalMessageThread] = useState([
    { sender: "advisor", text: "Welcome to Elite Core Advisory Boardroom Portal. Your trade license allocation is currently 65% complete. We are awaiting your ultimate beneficial owner (UBO) declaration document.", time: "10:15 AM" },
    { sender: "client", text: "Thank you for the premium setup speed. I have just uploaded our signed UBO declaration to the Vault. Please authorize.", time: "11:30 AM" },
    { sender: "advisor", text: "Understood. Our executive PRO has dispatched it to the Department of Economic Development. We expect approval in 24 hours.", time: "11:45 AM" }
  ]);
  const [uploadedFileName, setUploadedFileName] = useState("");
  const [uploadProgressStatus, setUploadProgressStatus] = useState<string>("");
  const [previewDoc, setPreviewDoc] = useState<any>(null);

  // Lead Generation Extra features
  const [showExitModal, setShowExitModal] = useState(false);
  const [exitModalActioned, setExitModalActioned] = useState(false);
  const [callbackRequestPhone, setCallbackRequestPhone] = useState("");
  const [callbackSuccessAlert, setCallbackSuccessAlert] = useState(false);
  const [chatOpened, setChatOpened] = useState(false);
  const [chatInputText, setChatInputText] = useState("");
  const [chatLog, setChatLog] = useState([
    { sender: "bot", text: "Greetings. I am your Elite Core digital assistant. Connect with our experts. Ask me about UAE setup costs or Golden Visas!" }
  ]);

  // Quick form state
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterSuccess, setNewsletterSuccess] = useState(false);
  const [contactForm, setContactForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [contactSuccess, setContactSuccess] = useState(false);

  // Modal Triggers
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [isAdminMode, setIsAdminMode] = useState(false);
  const [authenticatedAdmin, setAuthenticatedAdmin] = useState<any>(null);

  // Mobile navigation, sticky header auto-hide scroll mechanisms, and collapsible accordions
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showHeader, setShowHeader] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null);

  // Track scrolling coordinates to perform elegant header hiding/showing calculations
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY <= 80) {
        setShowHeader(true);
      } else if (currentScrollY > lastScrollY) {
        // Scrolling down hides the header smoothly
        setShowHeader(false);
      } else {
        // Scrolling up makes it reappear instantly
        setShowHeader(true);
      }
      setLastScrollY(currentScrollY);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  // Handle ESC keyboard key triggers to gracefully dismiss the mobile menu overlay
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsMobileMenuOpen(false);
      }
    };
    if (isMobileMenuOpen) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isMobileMenuOpen]);

  // Lock document body scroll when mobile menu drawer or modal overlays are actively rendering to avoid background displacement
  useEffect(() => {
    if (isMobileMenuOpen || showBookingModal || showExitModal) {
      document.body.style.overflow = "hidden";
      document.body.style.height = "100vh";
    } else {
      document.body.style.overflow = "";
      document.body.style.height = "";
    }
    return () => {
      document.body.style.overflow = "";
      document.body.style.height = "";
    };
  }, [isMobileMenuOpen, showBookingModal, showExitModal]);

  // Exit intent cursor tracking - specifically on the Setup Simulator page (calculator)
  useEffect(() => {
    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY < 15 && !exitModalActioned && !showExitModal && activePage === "calculator") {
        setShowExitModal(true);
        setExitModalActioned(true);
      }
    };
    document.addEventListener("mouseleave", handleMouseLeave);
    return () => document.removeEventListener("mouseleave", handleMouseLeave);
  }, [exitModalActioned, showExitModal, activePage]);

  // Sync data dynamically from backend express nodes
  const syncDataset = async () => {
    const fetchSafeJson = async (url: string, fallback: any = []) => {
      try {
        const res = await fetch(url);
        if (!res.ok) return fallback;
        const text = await res.text();
        if (!text || text.trim() === "") return fallback;
        return JSON.parse(text);
      } catch (e) {
        console.error(`Safe fetch failed for ${url}:`, e);
        return fallback;
      }
    };

    try {
      const [srvRes, blgRes, faqRes, tstRes, carRes, setRes, themeRes] = await Promise.all([
        fetchSafeJson("/api/services", []),
        fetchSafeJson("/api/blogs", []),
        fetchSafeJson("/api/faqs", []),
        fetchSafeJson("/api/testimonials", []),
        fetchSafeJson("/api/careers", []),
        fetchSafeJson("/api/settings", {}),
        fetchSafeJson("/api/theme", defaultTheme)
      ]);
      setServices(srvRes);
      setBlogs(blgRes);
      setFaqs(faqRes);
      setTestimonials(tstRes);
      setCareersList(carRes);
      setSettings(setRes);
      if (themeRes) setActiveTheme(themeRes);
    } catch (err) {
      console.warn("Failed to synchronize express state, falling back to local indices.", err);
    }
  };

  useEffect(() => {
    syncDataset();
  }, []);

  // Dynamically inject custom design token styles
  useEffect(() => {
    if (!activeTheme) return;
    const styleId = "dynamic-theme-customizations";
    let styleEl = document.getElementById(styleId) as HTMLStyleElement;
    if (!styleEl) {
      styleEl = document.createElement("style");
      styleEl.id = styleId;
      document.head.appendChild(styleEl);
    }

    // Determine typography families
    const fontDisplayStr = activeTheme.headingFont === "Cairo" ? "Cairo" : `"${activeTheme.headingFont}", "Cairo", serif`;
    const fontSansStr = activeTheme.bodyFont === "Cairo" ? "Cairo" : `"${activeTheme.bodyFont}", "Cairo", sans-serif`;
    
    // Inject actual variable overrides targeting root styles
    styleEl.innerHTML = `
      :root {
        --color-brand-blue: ${activeTheme.primaryColor} !important;
        --color-brand-slate: ${activeTheme.slateColor} !important;
        --color-brand-gold: ${activeTheme.secondaryColor} !important;
        --color-brand-amber: ${activeTheme.accentColor} !important;
        --color-brand-border: ${activeTheme.borderCardColor} !important;
        
        --font-sans: ${fontSansStr} !important;
        --font-display: ${fontDisplayStr} !important;
        
        --glass-radius: ${activeTheme.borderRadius} !important;
      }
      
      body {
        background-color: ${activeTheme.bgColor} !important;
        color: ${activeTheme.textColor} !important;
        font-family: ${lang === "ar" ? `"${activeTheme.arabicFont}"` : fontSansStr} !important;
        line-height: ${activeTheme.lineHeight === "loose" ? "2" : activeTheme.lineHeight === "snug" ? "1.4" : "1.65"} !important;
        letter-spacing: ${activeTheme.letterSpacing === "wide" ? "0.05em" : activeTheme.letterSpacing === "widest" ? "0.1em" : activeTheme.letterSpacing === "tight" ? "-0.025em" : "normal"} !important;
      }

      h1, h2, h3, h4, h5, h6 {
        font-family: ${lang === "ar" ? `"${activeTheme.arabicFont}"` : fontDisplayStr} !important;
        font-weight: ${activeTheme.headingWeight} !important;
      }

      /* Apply Border Radius & Shadows to interactive elements dynamically */
      .bg-white, .bg-slate-900, .border-slate-100, .rounded-lg, .rounded-xl, .rounded-2xl {
        border-radius: ${activeTheme.borderRadius} !important;
      }
      .shadow, .shadow-md, .shadow-lg, .shadow-2xl {
        box-shadow: ${activeTheme.shadowStyle} !important;
      }
    `;
    
    // Manage dark/light modes
    if (activeTheme.themeMode === "dark") {
      document.documentElement.classList.add("dark");
    } else if (activeTheme.themeMode === "light") {
      document.documentElement.classList.remove("dark");
    } else {
      // Auto mode
      const isSystemDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
      if (isSystemDark) {
        document.documentElement.classList.add("dark");
      } else {
        document.documentElement.classList.remove("dark");
      }
    }
  }, [activeTheme, lang]);

  // Recalculate UAE Setup price dynamically
  useEffect(() => {
    let base = jurisdiction === "mainland" ? 12000 : 8500;
    let visas = visaCount * 1850;
    let office = officeType === "none" ? 0 : officeType === "flexi" ? 3500 : 12000;
    setCalculatedCost(base + visas + office);
  }, [jurisdiction, visaCount, officeType]);

  const toggleLanguage = () => {
    setLang(prev => (prev === "en" ? "ar" : "en"));
  };

  const mapIconToComponent = (iconName: string) => {
    switch (iconName) {
      case "gold_csp": return <img src={goldCsp} alt="Corporate Services" referrerPolicy="no-referrer" className="w-6 h-6 object-cover rounded bg-transparent shrink-0" />;
      case "gold_clearing": return <img src={goldClearing} alt="Document Clearing" referrerPolicy="no-referrer" className="w-6 h-6 object-cover rounded bg-transparent shrink-0" />;
      case "gold_setup": return <img src={goldSetup} alt="Business Setup" referrerPolicy="no-referrer" className="w-6 h-6 object-cover rounded bg-transparent shrink-0" />;
      case "gold_pro": return <img src={goldPro} alt="PRO Services" referrerPolicy="no-referrer" className="w-6 h-6 object-cover rounded bg-transparent shrink-0" />;
      case "gold_banking": return <img src={goldBanking} alt="Banking Consultancy" referrerPolicy="no-referrer" className="w-6 h-6 object-cover rounded bg-transparent shrink-0" />;
      case "gold_accounting": return <img src={goldAccounting} alt="Accounting & Bookkeeping" referrerPolicy="no-referrer" className="w-6 h-6 object-cover rounded bg-transparent shrink-0" />;
      case "gold_vat": return <img src={goldVat} alt="VAT Registration" referrerPolicy="no-referrer" className="w-6 h-6 object-cover rounded bg-transparent shrink-0" />;
      case "gold_tax": return <img src={goldTax} alt="Corporate Tax" referrerPolicy="no-referrer" className="w-6 h-6 object-cover rounded bg-transparent shrink-0" />;
      case "gold_customs": return <img src={goldCustoms} alt="Customs Services" referrerPolicy="no-referrer" className="w-6 h-6 object-cover rounded bg-transparent shrink-0" />;
      case "gold_freight": return <img src={goldFreight} alt="Freight forwarding" referrerPolicy="no-referrer" className="w-6 h-6 object-cover rounded bg-transparent shrink-0" />;
      case "gold_management": return <img src={goldManagement} alt="Management consulting" referrerPolicy="no-referrer" className="w-6 h-6 object-cover rounded bg-transparent shrink-0" />;
      case "gold_it": return <img src={goldIt} alt="IT systems" referrerPolicy="no-referrer" className="w-6 h-6 object-cover rounded bg-transparent shrink-0" />;
      case "gold_ecommerce": return <img src={goldEcommerce} alt="E-commerce solutions" referrerPolicy="no-referrer" className="w-6 h-6 object-cover rounded bg-transparent shrink-0" />;
      case "gold_software": return <img src={goldSoftware} alt="Web development" referrerPolicy="no-referrer" className="w-6 h-6 object-cover rounded bg-transparent shrink-0" />;
      case "gold_digital": return <img src={goldDigital} alt="Digital Transformation" referrerPolicy="no-referrer" className="w-6 h-6 object-cover rounded bg-transparent shrink-0" />;
      case "gold_license": return <img src={goldLicense} alt="Trade license" referrerPolicy="no-referrer" className="w-6 h-6 object-cover rounded bg-transparent shrink-0" />;
      case "gold_visa": return <img src={goldVisa} alt="Visa and Immigration" referrerPolicy="no-referrer" className="w-6 h-6 object-cover rounded bg-transparent shrink-0" />;
      case "Briefcase": return <Briefcase className="text-brand-gold" size={24} />;
      case "Building2": return <Building2 className="text-brand-gold" size={24} />;
      case "FileCheck": return <FileCheck className="text-brand-gold" size={24} />;
      case "Ship": return <Ship className="text-brand-gold" size={24} />;
      case "Truck": return <Truck className="text-brand-gold" size={24} />;
      case "ArrowRightLeft": return <ArrowRightLeft className="text-brand-gold" size={24} />;
      case "BarChart3": return <BarChart3 className="text-brand-gold" size={24} />;
      case "Cpu": return <Cpu className="text-brand-gold" size={24} />;
      case "ShoppingBag": return <ShoppingBag className="text-brand-gold" size={24} />;
      case "Receipt": return <Receipt className="text-brand-gold" size={24} />;
      case "Coins": return <Coins className="text-brand-gold" size={24} />;
      case "Percent": return <Percent className="text-brand-gold" size={24} />;
      case "Code2": return <Code2 className="text-brand-gold" size={24} />;
      case "Users2": return <Users2 className="text-brand-gold" size={24} />;
      case "Award": return <Award className="text-brand-gold" size={24} />;
      case "Compass": return <Compass className="text-brand-gold" size={24} />;
      default: return <Briefcase className="text-brand-gold" size={24} />;
    }
  };

  // Submit quick contact form
  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: contactForm.name,
          email: contactForm.email,
          phone: contactForm.phone,
          message: contactForm.message,
          source: "Contact Form"
        })
      });
      if (response.ok) {
        setContactSuccess(true);
        setContactForm({ name: "", email: "", phone: "", message: "" });
        setTimeout(() => setContactSuccess(false), 5000);
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Submit newsletter signup
  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: "Newsletter Subscriber",
          email: newsletterEmail,
          phone: "00000",
          message: "Opted into international tax journals & corporate alerts.",
          source: "Newsletter"
        })
      });
      if (response.ok) {
        setNewsletterSuccess(true);
        setNewsletterEmail("");
        setTimeout(() => setNewsletterSuccess(false), 5000);
      }
    } catch (err) {
      console.error(err);
    }
  };

  if (isAdminMode) {
    if (!authenticatedAdmin) {
      return (
        <div dir={isAr ? "rtl" : "ltr"} className="min-h-screen bg-slate-950 flex flex-col">
          <div className="bg-slate-950 p-3 text-center text-xs text-slate-400 flex justify-between items-center px-6 border-b border-slate-800/80 z-20">
            <span className="font-mono text-slate-500">{isAr ? "نظام أمن البوابة العليا" : "Apex Sovereign Gateway Guard v3.0"}</span>
            <button
              id="exit_admin_btn"
              onClick={() => setIsAdminMode(false)}
              className="bg-brand-gold text-brand-blue font-bold px-3 py-1 rounded hover:bg-brand-amber transition text-[10px]"
            >
              {isAr ? "الرجوع للموقع الإلكتروني" : "Return to Public Website"}
            </button>
          </div>
          <div className="flex-1 flex items-center justify-center">
            <AdminAuthGateway isAr={isAr} onAuthenticated={(user) => setAuthenticatedAdmin(user)} />
          </div>
        </div>
      );
    }

    return (
      <div dir={isAr ? "rtl" : "ltr"} className="min-h-screen bg-slate-900">
        <div className="bg-slate-950 p-2 text-center text-xs text-slate-400 flex justify-between items-center px-6 border-b border-slate-800">
          <span>{isAr ? "أنت تتصفح لوحة التحكم التنفيذية" : "Viewing Sovereign Governance Workspace"}</span>
          <button
            id="exit_admin_btn"
            onClick={() => setIsAdminMode(false)}
            className="bg-brand-gold text-brand-blue font-bold px-3 py-1 rounded hover:bg-brand-amber transition text-[10px]"
          >
            {isAr ? "الرجوع للموقع الإلكتروني" : "Return to Public Website"}
          </button>
        </div>
        <AdminPanel 
          services={services} 
          activeLang={lang} 
          onRefreshData={syncDataset} 
          vaultDocs={vaultDocs} 
          onUpdateVaultDocs={setVaultDocs} 
          onThemeChanged={setActiveTheme}
          adminUser={authenticatedAdmin}
          onLogout={async () => {
            try {
              await fetch("/api/admin/logout", { method: "POST" });
            } catch (err) {
              console.error("Logout request failed:", err);
            }
            setAuthenticatedAdmin(null);
            setIsAdminMode(false);
          }}
        />
      </div>
    );
  }

  return (
    <div dir={isAr ? "rtl" : "ltr"} className="font-sans min-h-screen flex flex-col antialiased">
      
      {/* Dynamic Security compliance tag bar */}
      <div id="compliance_tag_bar" className="bg-brand-blue text-white text-[11px] py-2 px-6 flex justify-between items-center border-b border-slate-800 font-mono">
        <div className="flex gap-4 items-center">
          <span className="flex items-center gap-1"><ShieldCheck size={12} className="text-brand-gold" /> Jebel Ali Freezone (JAFZA) Authorized</span>
          <span className="hidden md:inline">● Sharjah Research & Tech Park Approved</span>
        </div>
        
        <div className="flex gap-4 items-center">
          <button 
            id="toggle_admin_panel_btn" 
            onClick={() => setIsAdminMode(true)}
            className="text-brand-gold hover:underline font-bold text-[10px] flex items-center gap-1 uppercase"
          >
            <Lock size={10} /> Boardroom Admin Login
          </button>
          
          <button 
            id="toggle_lang_switch" 
            onClick={toggleLanguage}
            className="flex items-center gap-1 font-bold text-slate-200 hover:text-brand-gold transition cursor-pointer"
          >
            <Globe size={12} /> {isAr ? "English" : "العربية"}
          </button>
        </div>
      </div>

      {/* Main Luxury Header Navigation */}
      <header 
        id="main_site_header" 
        className={`sticky top-0 bg-white/95 backdrop-blur-md z-40 border-b border-slate-100 shadow-sm px-6 py-4 flex justify-between items-center transition-transform duration-300 ${showHeader ? "translate-y-0" : "-translate-y-full"}`}
      >
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 bg-brand-blue rounded-xl border border-brand-gold overflow-hidden flex items-center justify-center relative shadow-sm shadow-brand-gold/10 hover:scale-105 transition-transform duration-300">
            <img 
              src={eliteLogo} 
              alt="Elite Core Logo Icon" 
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover" 
            />
          </div>
          <div>
            <h2 className="text-sm font-display font-bold tracking-tight text-brand-blue leading-tight uppercase">
              {isAr ? "إليت كور للاستشارات" : "Elite Core Advisory"}
            </h2>
            <span className="text-[9px] text-[#718096] uppercase tracking-wider block font-mono">
              {isAr ? "للخدمات الاستشارية وتأسيس الأعمال" : "Corporate Services & Advisory LLC"}
            </span>
          </div>
        </div>

        {/* Navigation Items Link Matrix */}
        <nav id="horizontal_nav" className="hidden lg:flex items-center gap-5 text-xs uppercase font-medium tracking-wide text-brand-blue/90">
          <button onClick={() => triggerPageNavigation("home")} className={`hover:text-brand-gold transition-all ${activePage === "home" ? "text-brand-gold font-bold" : ""}`}>
            {isAr ? "الرئيسية" : "Home"}
          </button>
          <button onClick={() => triggerPageNavigation("about")} className={`hover:text-brand-gold transition-all ${activePage === "about" ? "text-brand-gold font-bold" : ""}`}>
            {isAr ? "من نحن" : "About Us"}
          </button>
          <button onClick={() => triggerPageNavigation("services")} className={`hover:text-brand-gold transition-all ${activePage === "services" ? "text-brand-gold font-bold" : ""}`}>
            {isAr ? "دليل الخدمات" : "Services Directory"}
          </button>
          <button onClick={() => triggerPageNavigation("industries")} className={`hover:text-brand-gold transition-all ${activePage === "industries" ? "text-brand-gold font-bold" : ""}`}>
            {isAr ? "القطاعات" : "Industries"}
          </button>
          <button onClick={() => triggerPageNavigation("calculator")} className={`hover:text-brand-gold transition-all ${activePage === "calculator" ? "text-brand-gold font-bold" : ""}`}>
            {isAr ? "الحاسبات التفاعلية" : "Calculators"}
          </button>
          <button onClick={() => triggerPageNavigation("portal")} className={`hover:text-brand-gold transition-all ${activePage === "portal" ? "text-brand-gold font-bold text-brand-gold" : "text-brand-blue/80"}`}>
            <span className="flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
              {isAr ? "بوابة المستثمر" : "Client Portal"}
            </span>
          </button>
          <button onClick={() => triggerPageNavigation("blog")} className={`hover:text-brand-gold transition-all ${activePage === "blog" ? "text-brand-gold font-bold" : ""}`}>
            {isAr ? "مقالات النخبة" : "Executive Journal"}
          </button>
          <button onClick={() => triggerPageNavigation("careers")} className={`hover:text-brand-gold transition-all ${activePage === "careers" ? "text-brand-gold font-bold" : ""}`}>
            {isAr ? "فرص التوظيف" : "Careers"}
          </button>
          <button onClick={() => triggerPageNavigation("faqs")} className={`hover:text-brand-gold transition-all ${activePage === "faqs" ? "text-brand-gold font-bold" : ""}`}>
            {isAr ? "الأسئلة" : "FAQs"}
          </button>
          <button onClick={() => triggerPageNavigation("contact")} className={`hover:text-brand-gold transition-all ${activePage === "contact" ? "text-brand-gold font-bold" : ""}`}>
            {isAr ? "اتصل بنا" : "Contact"}
          </button>
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            id="header_share_btn"
            onClick={handleShareClick}
            className={`flex items-center gap-1.5 border px-3 py-2 rounded text-xs font-bold cursor-pointer transition-all duration-205 outline-none ${
              headerShareCopied 
                ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-600 shadow-sm animate-pulse"
                : "bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-800"
            }`}
            title={isAr ? "مشاركة بوابة إيليت كور أدفايزري" : "Share Elite Core Portal"}
          >
            <Share2 size={13} className={`${headerShareCopied ? "text-emerald-500 scale-110" : "text-brand-gold"} transition-transform`} />
            <span className="text-[10px] font-bold uppercase tracking-wider">
              {headerShareCopied ? (isAr ? "تم النسخ!" : "Copied!") : (isAr ? "مشاركة" : "Share")}
            </span>
          </button>

          <button
            id="header_cta_booking"
            onClick={() => setShowBookingModal(true)}
            className="hidden sm:block bg-brand-blue text-white text-xs font-bold py-2 px-5 rounded hover:bg-brand-slate transition-all shadow border border-brand-gold/30 cursor-pointer"
          >
            {isAr ? "حجز جلسة مجانية" : "Book Free Session"}
          </button>

          {/* Professional Animated Hamburger Menu Button */}
          <button
            id="mobile_hamburger_btn"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="relative w-8 h-8 flex flex-col justify-center items-center group lg:hidden focus:outline-none cursor-pointer z-50 text-brand-blue"
            aria-label="Toggle Mobile Menu"
            aria-expanded={isMobileMenuOpen}
          >
            <span className={`block absolute h-0.5 w-6 bg-current rounded-full transition-all duration-300 ease-in-out ${isMobileMenuOpen ? "rotate-45 translate-y-0 text-brand-blue" : "-translate-y-1.5"}`}></span>
            <span className={`block absolute h-0.5 w-6 bg-current rounded-full transition-all duration-300 ease-in-out ${isMobileMenuOpen ? "opacity-0" : "opacity-100"}`}></span>
            <span className={`block absolute h-0.5 w-6 bg-current rounded-full transition-all duration-300 ease-in-out ${isMobileMenuOpen ? "-rotate-45 translate-y-0 text-brand-blue" : "translate-y-1.5"}`}></span>
          </button>
        </div>
      </header>

      {/* Slide-in Mobile Drawer with separate AnimatePresence of motion.div */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop Overlay with smooth professional fade-in transition */}
            <motion.div
              initial={{ opacity: 0, backdropFilter: "blur(0px)" }}
              animate={{ opacity: 1, backdropFilter: "blur(4px)" }}
              exit={{ opacity: 0, backdropFilter: "blur(0px)" }}
              transition={{ duration: 0.35, ease: [0.25, 1, 0.5, 1] }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-slate-950/50 z-50 pointer-events-auto"
              aria-hidden="true"
            />

            {/* Mobile Drawer Slide Container */}
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={isAr ? "القائمة الرئيسية" : "Mobile Navigation System"}
              initial={{ x: isAr ? "-100%" : "100%", opacity: 0.95 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: isAr ? "-100%" : "100%", opacity: 0.95 }}
              transition={{ type: "spring", damping: 25, stiffness: 220 }}
              className={`fixed top-0 bottom-0 z-50 w-full max-w-sm bg-white shadow-2xl flex flex-col p-6 overflow-y-auto pointer-events-auto ${isAr ? "left-0" : "right-0"}`}
              dir={isAr ? "rtl" : "ltr"}
            >
              {/* Language Switcher, Brand Logo & Close Action Button */}
              <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-5">
                <div className="flex items-center gap-1.5 text-brand-blue">
                  <Compass size={18} className="text-brand-gold animate-spin-slow" />
                  <span className="text-xs font-display font-extrabold tracking-tight uppercase">Elite Core</span>
                </div>
                
                <div className="flex items-center gap-3">
                  <button 
                    id="mobile_lang_switch"
                    onClick={toggleLanguage}
                    className="flex items-center gap-1 text-[10px] uppercase font-bold text-brand-blue bg-brand-gold/10 hover:bg-brand-gold/20 px-2.5 py-1 rounded-full border border-brand-gold/20 transition cursor-pointer"
                  >
                    <Globe size={11} className="text-brand-blue" />
                    {isAr ? "English" : "العربية"}
                  </button>
                  <button
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="p-1 rounded-lg text-slate-400 hover:text-brand-blue hover:bg-slate-50 transition cursor-pointer"
                    aria-label={isAr ? "إغلاق القائمة" : "Close Menu"}
                  >
                    <X size={20} />
                  </button>
                </div>
              </div>

              {/* Primary Navigation link list */}
              <div className="flex-grow space-y-4 text-xs font-medium uppercase tracking-wide text-brand-blue/90 mb-6">
                
                {/* Home */}
                <button 
                  onClick={() => { triggerPageNavigation("home"); setIsMobileMenuOpen(false); }} 
                  className={`w-full text-start py-2 px-1 border-b border-transparent transition-all flex items-center justify-between ${activePage === "home" ? "text-brand-gold font-bold border-brand-gold/30 bg-slate-50 rounded" : "hover:text-brand-gold"}`}
                >
                  <span>{isAr ? "الرئيسية" : "Home"}</span>
                </button>

                {/* About Us */}
                <button 
                  onClick={() => { triggerPageNavigation("about"); setIsMobileMenuOpen(false); }} 
                  className={`w-full text-start py-2 px-1 border-b border-transparent transition-all flex items-center justify-between ${activePage === "about" ? "text-brand-gold font-bold border-brand-gold/30 bg-slate-50 rounded" : "hover:text-brand-gold"}`}
                >
                  <span>{isAr ? "من نحن" : "About Us"}</span>
                </button>

                {/* Services Mega Menu Convert into Collapsible Accordion sections */}
                <div className="space-y-1">
                  <div className="text-[10px] font-mono text-slate-400 font-bold uppercase tracking-widest px-1 pt-1">
                    {isAr ? "الخدمات الـ 16 المعتمدة" : "Advisory Service Matrix"}
                  </div>
                  
                  {["Government & PRO", "CSP", "Tax & Finance", "Logistics", "IT & Marketing"].map((category) => {
                    const isExpanded = expandedCategory === category;
                    const categoryLabel = getCategoryLabel(category, isAr);
                    const categoryServices = services.filter(s => s.category === category);

                    return (
                      <div key={category} className="border-b border-slate-100/60 py-1">
                        <button
                          onClick={() => setExpandedCategory(isExpanded ? null : category)}
                          className={`w-full flex justify-between items-center py-2 px-1 text-xs font-bold text-brand-blue/90 transition-colors uppercase cursor-pointer ${isExpanded ? "text-brand-gold" : "hover:text-brand-gold"}`}
                          aria-expanded={isExpanded}
                        >
                          <span className="truncate">{categoryLabel}</span>
                          <ChevronDown size={14} className={`transform transition-transform duration-200 ${isExpanded ? "rotate-180 text-brand-gold" : "text-slate-400"}`} />
                        </button>
                        
                        <AnimatePresence initial={false}>
                          {isExpanded && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.2 }}
                              className="overflow-hidden bg-slate-50/50 rounded-lg"
                            >
                              <div className={`py-1.5 space-y-2 flex flex-col border-slate-200 ${isAr ? "border-r-2 pr-4" : "border-l-2 pl-4"}`}>
                                {categoryServices.length === 0 ? (
                                  <span className="text-[11px] italic text-slate-400 py-1 font-mono">
                                    {isAr ? "جاري جلب القائمة..." : "Initializing services..."}
                                  </span>
                                ) : (
                                  categoryServices.map((srv) => (
                                    <button
                                      key={srv.id}
                                      onClick={() => {
                                        triggerServicePageNavigation(srv.slug);
                                        setIsMobileMenuOpen(false);
                                        window.scrollTo({ top: 0, behavior: "smooth" });
                                      }}
                                      className="text-start text-[11px] normal-case font-normal text-slate-600 hover:text-brand-gold py-1 transition flex items-center gap-1.5 cursor-pointer"
                                    >
                                      <span className="w-1 h-1 rounded-full bg-brand-gold shrink-0"></span>
                                      <span className="truncate">{isAr ? srv.titleAr : srv.titleEn}</span>
                                    </button>
                                  ))
                                )}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>

                {/* Industries */}
                <button 
                  onClick={() => { triggerPageNavigation("industries"); setIsMobileMenuOpen(false); }} 
                  className={`w-full text-start py-2 px-1 border-b border-transparent transition-all flex items-center justify-between ${activePage === "industries" ? "text-brand-gold font-bold border-brand-gold/30 bg-slate-50 rounded" : "hover:text-brand-gold"}`}
                >
                  <span>{isAr ? "القطاعات المشمولة" : "Industries"}</span>
                </button>

                {/* Calculators */}
                <button 
                  onClick={() => { triggerPageNavigation("calculator"); setIsMobileMenuOpen(false); }} 
                  className={`w-full text-start py-2 px-1 border-b border-transparent transition-all flex items-center justify-between ${activePage === "calculator" ? "text-brand-gold font-bold border-brand-gold/30 bg-slate-50 rounded" : "hover:text-brand-gold"}`}
                >
                  <span>{isAr ? "الحاسبات التفاعلية" : "Interactive Calculators"}</span>
                </button>

                {/* Client Portal with heartbeat indicator */}
                <button 
                  onClick={() => { triggerPageNavigation("portal"); setIsMobileMenuOpen(false); }} 
                  className={`w-full text-start py-2 px-1 border-b border-transparent transition-all flex items-center justify-between ${activePage === "portal" ? "text-brand-gold font-bold border-brand-gold/30 bg-slate-50 rounded" : "hover:text-brand-blue"}`}
                >
                  <span className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                    {isAr ? "بوابة المستثمر الرقمية" : "Boardroom Client Portal"}
                  </span>
                </button>

                {/* Executive Journal / Blog */}
                <button 
                  onClick={() => { triggerPageNavigation("blog"); setIsMobileMenuOpen(false); }} 
                  className={`w-full text-start py-2 px-1 border-b border-transparent transition-all flex items-center justify-between ${activePage === "blog" ? "text-brand-gold font-bold border-brand-gold/30 bg-slate-50 rounded" : "hover:text-brand-gold"}`}
                >
                  <span>{isAr ? "مجلة مقالات النخبة" : "Executive Journal (Blog)"}</span>
                </button>

                {/* Careers */}
                <button 
                  onClick={() => { triggerPageNavigation("careers"); setIsMobileMenuOpen(false); }} 
                  className={`w-full text-start py-2 px-1 border-b border-transparent transition-all flex items-center justify-between ${activePage === "careers" ? "text-brand-gold font-bold" : "hover:text-brand-gold"}`}
                >
                  <span>{isAr ? "فرص التوظيف" : "Careers"}</span>
                </button>

                {/* FAQs */}
                <button 
                  onClick={() => { triggerPageNavigation("faqs"); setIsMobileMenuOpen(false); }} 
                  className={`w-full text-start py-2 px-1 border-b border-transparent transition-all flex items-center justify-between ${activePage === "faqs" ? "text-brand-gold font-bold border-brand-gold/30 bg-slate-50 rounded" : "hover:text-brand-gold"}`}
                >
                  <span>{isAr ? "الأسئلة الشائعة" : "FAQs"}</span>
                </button>

                {/* Contact Us */}
                <button 
                  onClick={() => { triggerPageNavigation("contact"); setIsMobileMenuOpen(false); }} 
                  className={`w-full text-start py-2 px-1 border-b border-transparent transition-all flex items-center justify-between ${activePage === "contact" ? "text-brand-gold font-bold border-brand-gold/30 bg-slate-50 rounded" : "hover:text-brand-gold"}`}
                >
                  <span>{isAr ? "اتصل بنا" : "Contact Us"}</span>
                </button>
              </div>

              {/* Action Buttons & Quick CTAs */}
              <div className="mt-auto pt-6 border-t border-slate-100 space-y-3 font-medium">
                <button
                  id="mobile_drawer_cta_booking"
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    setShowBookingModal(true);
                  }}
                  className="w-full bg-brand-blue hover:bg-brand-slate text-white text-xs font-bold py-3 px-4 rounded-lg border border-brand-gold/30 flex items-center justify-center gap-2 transition cursor-pointer uppercase"
                >
                  <Calendar size={14} className="text-brand-gold shrink-0" />
                  {isAr ? "حجز جلسة استشارية مجانية" : "Book Free Consultation"}
                </button>
                
                <div className="grid grid-cols-2 gap-3 pb-2">
                  <a
                    href={`tel:${settings?.phone || "+97144567890"}`}
                    className="bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-800 text-[10px] font-bold py-2.5 px-3 rounded-lg flex items-center justify-center gap-1.5 transition text-center uppercase"
                  >
                    <Phone size={13} className="text-brand-blue shrink-0" />
                    <span>{isAr ? "اتصال مباشر" : "Call Now"}</span>
                  </a>
                  <a
                    href={`https://wa.me/${settings?.whatsappNumber || "971500000000"}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-emerald-500 hover:bg-emerald-600 text-white text-[10px] font-bold py-2.5 px-3 rounded-lg flex items-center justify-center gap-1.5 transition text-center uppercase"
                  >
                    <MessageSquare size={13} className="shrink-0" />
                    <span>{isAr ? "مراسلة واتساب" : "WhatsApp"}</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Main Public Render Scope */}
      <main className="flex-grow bg-[#fafbfc]">
        <AnimatePresence mode="wait">
          
          {/* VIEW: HOME PAGE */}
          {activePage === "home" && !selectedService && (
            <motion.div
              key="home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-16"
            >
              {(activeTheme?.sections || [
                { id: "hero", visible: true, order: 1 },
                { id: "about", visible: true, order: 2 },
                { id: "services", visible: true, order: 3 },
                { id: "calculator", visible: true, order: 4 },
                { id: "process", visible: true, order: 5 },
                { id: "testimonials", visible: true, order: 6 }
              ])
              .slice()
              .sort((a: any, b: any) => (a.order || 0) - (b.order || 0))
              .map((sec: any) => {
                if (sec.visible === false) return null;
                switch (sec.id) {
                  case "hero":
                    return (
                      <section key="hero" id="hero_section" className="bg-gradient-to-r from-brand-blue via-brand-slate to-[#0a1524] py-20 px-6 text-white relative overflow-hidden flex flex-col justify-center min-h-[500px]">
                        {/* Ambience patterns */}
                        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-slate-900/30 via-transparent to-transparent pointer-events-none" />
                        
                        <div className="max-w-4xl mx-auto text-center space-y-6 relative z-10">
                          <span className="text-xs text-brand-gold tracking-widest font-mono font-bold uppercase block">
                            {isAr ? "تأسيس الأعمال والاستشارات الضريبية المعاصرة في دبي" : "Acredited Corporate Registrars & Advisors in Dubai"}
                          </span>
                          
                          <h1 className="text-3xl md:text-5xl font-display font-extrabold tracking-tight text-white leading-tight">
                            {isAr ? "شريكك المعتمد لتأسيس أعمالك وتسيير معاملاتك in UAE" : "Premium Corporate Formations & Sovereign Business Structuring"}
                          </h1>
                          
                          <p className="text-sm md:text-md text-slate-300 max-w-2xl mx-auto leading-relaxed">
                            {isAr 
                              ? "نسهل تأسيس شركات البر الرئيسي والمناطق الحرة لرواد الأعمال والمستثمرين العالميين. حماية الأصول الرأسمالية والامتثال الضريبي تحت توجيه خبراء معتمدين."
                              : "Directly coordinating elite Mainland and Free Zone companies structure. Complete document clearing, corporate banking guidance, and corporate VAT compliant advisors in Dubai."}
                          </p>

                          <div className="flex flex-wrap gap-4 items-center justify-center pt-4">
                            <button
                              id="hero_primary_btn"
                              onClick={() => triggerPageNavigation("calculator")}
                              className="bg-brand-gold hover:bg-brand-amber text-brand-blue text-xs font-bold px-6 py-3 rounded-md shadow-lg font-display flex items-center gap-2"
                            >
                              {isAr ? "حاسبة تكلفة التأسيس الفورية" : "UAE Formation Fee Calculator"}
                              <ArrowUpRight size={16} />
                            </button>
                            
                            <button
                              id="hero_secondary_btn"
                              onClick={() => triggerPageNavigation("services")}
                              className="bg-white/10 hover:bg-white/20 text-white text-xs font-bold px-6 py-3 rounded-md transition-all flex items-center gap-2 border border-white/20"
                            >
                              {isAr ? "تصفح الـ 16 خدمة المعتمدة" : "Advisory Grid"}
                            </button>
                          </div>
                        </div>
                      </section>
                    );
                  case "about":
                    return (
                      <section key="about" id="introduction" className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
                        <div className="space-y-4">
                          <span className="text-[11px] text-brand-gold font-mono font-bold uppercase tracking-widest block">Core Company introduction</span>
                          <h2 className="text-2xl font-display font-bold text-brand-blue">
                            {isAr ? "أرقى معايير الريادة في تسهيل المعاملات والضرائب للدخول لسوق دبي" : "Securing Elite Entrances to the Dynamic UAE Economy"}
                          </h2>
                          <p className="text-xs text-slate-600 leading-relaxed">
                            {isAr 
                              ? "تساعد إيليت كور أدفايزري مئات المجموعات التجارية والمستثمرين في بدء وتوسيع عملياتهم بسلامة قانونية وثقة متناهية. نجمع بين التمثيل الحكومي عالي المستوى والحلول المالية الذكية والامتثال الضريبي تحت هيكل موحد."
                              : "Based in downtown Dubai, Elite Core Advisory LLC serves as an elite corporate conduit. We eliminate structural roadblocks from license setup configuration, document clears, multi-currency corporate banking liaisons, custom clearance, and international VAT optimization."}
                          </p>

                          <div className="grid grid-cols-2 gap-4 pt-2">
                            <div className="border-l-2 border-brand-gold pl-3 space-y-1">
                              <strong className="text-lg font-display text-brand-blue block">500+ Setup Clients</strong>
                              <span className="text-[10px] text-slate-500 block uppercase">Sovereign Enterprises</span>
                            </div>
                            <div className="border-l-2 border-brand-gold pl-3 space-y-1">
                              <strong className="text-lg font-display text-brand-blue block">100% Approval Rate</strong>
                              <span className="text-[10px] text-slate-500 block uppercase">On DED Licenses</span>
                            </div>
                          </div>
                        </div>

                        <div className="bg-gradient-to-tr from-brand-blue to-brand-slate p-8 text-white rounded-2xl relative shadow-lg">
                          <div className="absolute top-4 right-4 text-brand-gold/10 pointer-events-none">
                            <ShieldCheck size={120} />
                          </div>
                          
                          <span className="text-[10px] uppercase font-mono tracking-widest text-brand-gold font-bold">Advisory Guarantee</span>
                          <h3 className="text-lg font-bold font-display mt-2 mb-3">100% Bank Account Assistance</h3>
                          <p className="text-xs text-slate-300 leading-relaxed mb-4">
                            {isAr 
                              ? "نحن لا نكتفي بفتح الرخص بل نواكب شركتك في إعداد ملف التقييم المالي المتكامل لضمان فتح حساب جارٍ آمن ومتعدد العملات لدى البنوك القيادية في دبي."
                              : "We structure robust client dossiers to secure commercial cash accounts at tier-1 sovereign UAE institutions without administrative friction."}
                          </p>
                          
                          <button onClick={() => setShowBookingModal(true)} className="text-xs text-brand-gold font-bold hover:underline">
                            {isAr ? "ارتبط بمستشار مصرفي الآن" : "Schedule Bank Consultation"} &rarr;
                          </button>
                        </div>
                      </section>
                    );
                  case "services":
                    return (
                      <section key="services" id="services_overview" className="bg-slate-50 py-12 px-6">
                        <div className="max-w-6xl mx-auto space-y-10">
                          <div className="text-center space-y-2">
                            <span className="text-xs text-brand-gold uppercase tracking-widest font-mono font-bold block">Advisory Grid</span>
                            <h3 className="text-2xl font-display font-bold text-brand-blue">
                              {isAr ? "خدماتنا الاستشارية الـ 16 المتكاملة للشركات" : "Our 16 Core Premium Services"}
                            </h3>
                            <p className="text-xs text-slate-500 max-w-xl mx-auto">
                              {isAr ? "تغطي أعمالنا التأسيس والمستندات والخدمات اللوجستية وتكنولوجيا المعلومات لنضمن امتدادا آمنا لمؤسستك في دول الخليج." : "End-to-end administration backing your enterprise expansion smoothly."}
                            </p>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                            {services.slice(0, 8).map(s => (
                              <div key={s.id} className="bg-white p-5 rounded-xl border border-slate-100 shadow-sm hover:shadow-md transition-all group flex flex-col justify-between">
                                <div>
                                  <div className="w-10 h-10 bg-slate-50 rounded flex items-center justify-center mb-4 group-hover:bg-brand-gold/20 transition-all">
                                    {mapIconToComponent(s.icon)}
                                  </div>
                                  <h4 className="text-xs font-bold text-brand-blue group-hover:text-brand-gold transition-colors font-sans">
                                    {isAr ? s.titleAr : s.titleEn}
                                  </h4>
                                  <p className="text-[11px] text-slate-500 mt-2 line-clamp-3">
                                    {isAr ? s.descriptionAr : s.descriptionEn}
                                  </p>
                                </div>
                                
                                <div className="mt-4 pt-3 border-t border-slate-50 flex justify-between items-center text-[10px]">
                                  <span className="text-slate-400 font-mono">{isAr ? s.priceAr : s.priceEn}</span>
                                  <button
                                    id={`btn_service_view_${s.id}`}
                                    onClick={() => { triggerServicePageNavigation(s.slug); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                                    className="text-brand-blue hover:text-brand-gold font-bold flex items-center gap-1 uppercase tracking-wider"
                                  >
                                    {isAr ? "شرح وافي" : "Details"}
                                    <ArrowUpRight size={12} />
                                  </button>
                                </div>
                              </div>
                            ))}
                          </div>

                          <div className="text-center">
                            <button
                              id="view_all_services_btn"
                              onClick={() => triggerPageNavigation("services")}
                              className="text-xs text-brand-blue hover:text-brand-gold font-bold uppercase tracking-wider underline"
                            >
                              {isAr ? "عرض شبكة الـ 16 خدمة كاملة" : "Expose Complete Corporate Hub Matrix"} &rarr;
                            </button>
                          </div>
                        </div>
                      </section>
                    );
                  case "calculator":
                    return (
                      <section key="calculator" id="interactive_calculator_promo" className="max-w-5xl mx-auto px-6 bg-slate-900 text-white rounded-2xl p-8 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center border border-slate-800">
                        <div className="space-y-4">
                          <span className="text-[10px] uppercase font-mono tracking-widest text-brand-gold font-bold block">Cost estimator tools</span>
                          <h3 className="text-xl md:text-2xl font-display font-bold">
                            {isAr ? "احسب تكلفة رخصة شركتك في دبي فوراً وبكل شفافية" : "Calculate Dubai Trade License Setup Fees in Realtime"}
                          </h3>
                          <p className="text-xs text-slate-300">
                            {isAr 
                              ? "تخلص من غموض التكاليف المخفية. استخدم أداة المحاكاة التفاعلية لتقدير التكاليف الحكومية والأوراق والمكاتب للحصول على تقرير دقيق."
                              : "Eliminate downstream surprises. Structure Mainland or Free Zone trade parameters, add residency visa quota limits, and receive your legal baseline breakdown instantly."}
                          </p>
                          
                          <button
                            id="calc_promo_btn"
                            onClick={() => triggerPageNavigation("calculator")}
                            className="py-2.5 px-5 bg-brand-gold hover:bg-brand-amber text-brand-blue font-bold text-xs rounded transition-all shadow"
                          >
                            {isAr ? "تشغيل حاسبة التأسيس التفاعلية" : "Launch Cost Calculator Suite"}
                          </button>
                        </div>

                        <div className="bg-slate-950 p-6 rounded-xl border border-slate-800 font-mono text-center space-y-4">
                          <div className="text-slate-400 text-xs uppercase font-bold tracking-widest">Calculated Enterprise Baseline Estimate</div>
                          <strong className="text-4xl font-display text-brand-gold block">AED {calculatedCost.toLocaleString()}</strong>
                          <div className="text-[10px] text-slate-500 px-4">Includes Trade License, standard visa allocation, and flexi workspace facilities coordination models.</div>
                        </div>
                      </section>
                    );
                  case "process":
                    return (
                      <section key="process" id="process" className="max-w-6xl mx-auto px-6">
                        <div className="text-center space-y-2 mb-10">
                          <span className="text-xs text-brand-gold tracking-widest font-mono uppercase font-bold block">Step By Step Operations</span>
                          <h3 className="text-2xl font-display font-bold text-brand-blue">{isAr ? "رحلة إطلاق رخصتك التجارية الفخمة" : "Our Seamless Client Onboarding Roadmap"}</h3>
                          <p className="text-xs text-slate-500 max-w-lg mx-auto">{isAr ? "أطلق أعمالك خلال 10 أيام عمل متتالية تحت إشراف نخبة من المستشارين المعتمدين." : "Establishing deep corporate foundations with total administrative transparency."}</p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                          <div className="bg-white p-5 rounded-lg border border-slate-100 shadow-sm relative">
                            <span className="text-4xl font-display text-brand-gold/20 font-extrabold absolute top-2 right-4">01</span>
                            <h4 className="text-xs font-bold text-brand-blue mt-4">{isAr ? "حجز الاسم والموافقات" : "Trade Name & SOP Approval"}</h4>
                            <p className="text-[11px] text-slate-500 mt-2">{isAr ? "حجز الاسم التجاري والحصول على شهادة الموافقة المبدئية من دائرة التنمية الاقتصادية (DED)." : "Executing name availability scans and validating corporate activity codes."}</p>
                          </div>
                          <div className="bg-white p-5 rounded-lg border border-slate-100 shadow-sm relative">
                            <span className="text-4xl font-display text-brand-gold/20 font-extrabold absolute top-2 right-4">02</span>
                            <h4 className="text-xs font-bold text-brand-blue mt-4">{isAr ? "صياغة عقد التأسيس" : "Memorandum drafting (MoA)"}</h4>
                            <p className="text-[11px] text-slate-500 mt-2">{isAr ? "تحرير وصياغة عقد التأسيس وتوثيقه لدى الكاتب العدل وبحث هيكل الملاك بدقة." : "Drafting modern corporate bylaws and executing digital notarisation protocols."}</p>
                          </div>
                          <div className="bg-white p-5 rounded-lg border border-slate-100 shadow-sm relative">
                            <span className="text-4xl font-display text-brand-gold/20 font-extrabold absolute top-2 right-4">03</span>
                            <h4 className="text-xs font-bold text-brand-blue mt-4">{isAr ? "استصدار الرخصة ومقر العمل" : "Workspace and Trade License"}</h4>
                            <p className="text-[11px] text-slate-500 mt-2">{isAr ? "تجهيز عقد الموقع الجغرافي (إيجاري) واستلام شهادة التسجيل والترخيص متكاملة." : "Issuing Ejari legal address codes and distributing active trading certificates."}</p>
                          </div>
                          <div className="bg-white p-5 rounded-lg border border-slate-100 shadow-sm relative">
                            <span className="text-4xl font-display text-brand-gold/20 font-extrabold absolute top-2 right-4">04</span>
                            <h4 className="text-xs font-bold text-brand-blue mt-4">{isAr ? "علاقات البنوك والفيزا" : "Immigration & Banking Nodes"}</h4>
                            <p className="text-[11px] text-slate-500 mt-2">{isAr ? "إدارة تأشيرات المستثمرين والذهبية وتهيئة ملف فتح الحسابات المصرفية لدى بنك الإمارات الشهير." : "Liaising with commercial desk relations to activate custom banking."}</p>
                          </div>
                        </div>
                      </section>
                    );
                  case "testimonials":
                    return (
                      <section key="testimonials" id="testimonials_carousel" className="bg-[#f1f5f9] py-12 px-6">
                        <div className="max-w-6xl mx-auto space-y-10">
                          <div className="text-center space-y-2">
                            <span className="text-xs text-brand-gold tracking-widest font-mono uppercase font-bold block">Client Testimonials</span>
                            <h3 className="text-2xl font-display font-bold text-brand-blue">{isAr ? "شهادات رواد الأعمال والشركات العالمية" : "Validated Endorsements by Global Founders"}</h3>
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {testimonials.map(t => (
                              <div key={t.id} className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm flex flex-col justify-between">
                                <p className="text-xs text-slate-600 italic leading-relaxed">
                                  "{isAr ? t.reviewAr : t.reviewEn}"
                                </p>
                                
                                <div className="flex items-center gap-3 mt-6 pt-4 border-t border-slate-50">
                                  <img src={t.image} alt={t.nameEn} className="w-10 h-10 rounded-full object-cover border border-brand-gold/30" />
                                  <div>
                                    <strong className="text-xs text-slate-800 block">{isAr ? t.nameAr : t.nameEn}</strong>
                                    <span className="text-[10px] text-slate-400 block font-mono">{isAr ? t.roleAr : t.roleEn} - {isAr ? t.companyAr : t.companyEn}</span>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </section>
                    );
                  default:
                    return null;
                }
              })}
            </motion.div>
          )}

          {/* VIEW: SERVICES HUB GRID (16 Services) */}
          {activePage === "services" && !selectedService && (
            <motion.div
              key="services_grid"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="w-full"
            >
              <ServicesHub 
                services={services.length > 0 ? services : initialExtendedServices}
                isAr={isAr} 
                onNavigateToService={(slug) => triggerServicePageNavigation(slug)} 
                onBookImmediateMeeting={() => {
                  const element = document.getElementById("consultation-funnel");
                  if (element) {
                    element.scrollIntoView({ behavior: "smooth" });
                  } else {
                    triggerPageNavigation("contact");
                  }
                }}
              />
            </motion.div>
          )}

          {/* VIEW: EXPANDED SINGLE SERVICE DETAIL */}
          {selectedService && (
            <motion.div
              id="service_detail_view"
              key="service_expanded"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="w-full"
            >
              <ServicePage 
                service={selectedService} 
                isAr={isAr} 
                allServices={services.length > 0 ? services : initialExtendedServices}
                onNavigateToService={(slug) => triggerServicePageNavigation(slug)}
                onBookImmediateMeeting={() => {
                  const element = document.getElementById("consultation-funnel");
                  if (element) {
                    element.scrollIntoView({ behavior: "smooth" });
                  }
                }}
                onBackToHub={() => {
                  setSelectedService(null);
                  setActivePage("services");
                  navigateToLocalPath("/services");
                }}
                settings={settings}
              />
            </motion.div>
          )}

          {/* VIEW: LOCATION SPECIFIC LANDING PAGE */}
          {activePage === "location" && selectedLocationSpec && (
            <motion.div
              key="location_landing"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="w-full"
            >
              <LocationPage
                page={selectedLocationSpec}
                isAr={isAr}
                onNavigateToHub={() => {
                  setSelectedLocationSpec(null);
                  setActivePage("services");
                  navigateToLocalPath("/services");
                }}
                settings={settings}
              />
            </motion.div>
          )}

          {/* VIEW: SECTOR / INDUSTRIES */}
          {activePage === "industries" && !selectedService && (
            <motion.div
              key="industries"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="max-w-6xl mx-auto px-6 py-12 space-y-12"
            >
              <div className="text-center space-y-2 border-b border-slate-100 pb-5">
                <h1 className="text-2xl font-display font-bold text-brand-blue">{isAr ? "القطاعات والصناعات التي نخدمها بامتياز في الإمارات" : "Enterprise Sectors We Direct Internationally"}</h1>
                <p className="text-xs text-slate-500 max-w-xl mx-auto">
                  {isAr ? "نحن مجهزون لأرشفة الامتثال وتنظيم الأوراق للشركات في مجالات التجارة والمقاولات والحلول التقنية والمالية." : "We establish ironclad commercial routes tailored specifically for complex economic activities."}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-xl border border-slate-150 space-y-3 shadow-sm text-slate-800">
                  <div className="text-brand-gold font-bold font-mono text-xs uppercase text-left">[Sector 01]</div>
                  <h3 className="text-xs font-bold text-brand-blue uppercase">{isAr ? "تجارة التجزئة والتجارة الإلكترونية الرقمية" : "Retail & Digital E-Commerce Platforms"}</h3>
                  <p className="text-[11px] text-slate-500 leading-relaxed">{isAr ? "ترخيص المتجر الإلكتروني متزامن مع بوابات الدفع وقابل للتوسع اللوجستي مع دبي الاقتصادية." : "Complete licensing, storage models, and local UAE payout gateway integrations with multi-currency setups."}</p>
                </div>
                <div className="bg-white p-6 rounded-xl border border-slate-150 space-y-3 shadow-sm text-slate-800">
                  <div className="text-brand-gold font-bold font-mono text-xs uppercase text-left">[Sector 02]</div>
                  <h3 className="text-xs font-bold text-brand-blue uppercase">{isAr ? "الاستثمارات والتقنية والأنظمة الرقمية" : "Tech Ventures & Digital Systems"}</h3>
                  <p className="text-[11px] text-slate-500 leading-relaxed">{isAr ? "تنسيق مجمعات التكنولوجيا، ومناطق دبي الإعلامية الحرة لتوظيف الكفاءات ومطابقة لوائح الأمن السيبراني." : "Sovereign validation of software licensing structures inside Dubai Internet City, Silicon Oasis, or DIFC jurisdictions."}</p>
                </div>
                <div className="bg-white p-6 rounded-xl border border-slate-150 space-y-3 shadow-sm text-slate-800">
                  <div className="text-brand-gold font-bold font-mono text-xs uppercase text-left">[Sector 03]</div>
                  <h3 className="text-xs font-bold text-brand-blue uppercase">{isAr ? "الخدمات اللوجستية والشحن عبر الحدود" : "Cross-Border Logistics & Marine Trade"}</h3>
                  <p className="text-[11px] text-slate-500 leading-relaxed">{isAr ? "ترتيب رخص الشحن والتخليص وتواصل الجمارك في جبل علي وموانئ أبوظبي مع تتبع دقيق للمانيفست." : "Optimizing marine shipping permits, customs duty exemptions, and heavy logistics coordination networks."}</p>
                </div>
              </div>
            </motion.div>
          )}

          {/* VIEW: UAE DYNAMIC CALCULATORS HUB (10-IN-1 SUITE) */}
          {activePage === "calculator" && !selectedService && (
            <motion.div
              key="calculator_suite"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="max-w-6xl mx-auto px-6 py-12 space-y-10 text-slate-800"
            >
              {/* Heading Matrix */}
              <div className="text-center space-y-3 border-b border-slate-100 pb-6">
                <span className="text-xs px-3 py-1 bg-brand-gold/10 text-brand-gold rounded-full font-mono font-bold uppercase">
                  {isAr ? "مركز الحسابات والامتثال المالي بدولة الإمارات" : "UAE Regulatory & Tax Compliance Calculators Hub"}
                </span>
                <h1 className="text-2xl md:text-3.5xl font-display font-extrabold text-brand-blue tracking-tight">
                  {isAr ? "الحاسبات المالية والتنظيمية المعتمدة" : "Sovereign Executive Assessment Suite"}
                </h1>
                <p className="text-sm text-slate-500 max-w-2xl mx-auto">
                  {isAr 
                    ? "أدوات محاكاة تفاعلية فورية ومطابقة لأحدث القوانين الاتحادية الصادرة عن الهيئة الاتحادية للضرائب وجمارك دبي والـ PRO."
                    : "Real-time interactive legal tools aligned with active Federal Tax Authority, Dubai Customs, and Ministry of Human Resources (MoHRE) regulations."}
                </p>
              </div>

              <InteractiveToolsSuite isAr={isAr} onBookNow={() => setShowBookingModal(true)} />
            </motion.div>
          )}

          {/* DEPRECATED CALCULATORS BYPASSED */}
          {false && (
            <div>

              {/* Hub Tabs Navigation */}
              <div className="flex flex-wrap gap-2 justify-center border-b border-slate-200 pb-2">
                {[
                  { id: "setup", titleEn: "Business Setup Fees", titleAr: "رسوم تأسيس الشركات", icon: <Building size={16} /> },
                  { id: "vat", titleEn: "VAT Calculator", titleAr: "حساب ضريبة القيمة المضافة", icon: <Receipt size={16} /> },
                  { id: "tax", titleEn: "Corporate Tax Guide", titleAr: "ضريبة الشركات الاتحادية", icon: <Coins size={16} /> },
                  { id: "customs", titleEn: "Customs Duty & Tariff", titleAr: "التعرفة والجمارك", icon: <Ship size={16} /> },
                  { id: "visa", titleEn: "PRO Visa Allocator", titleAr: "تكلفة تسيير الفيزا والـ PRO", icon: <Users2 size={16} /> },
                ].map(tab => {
                  const isActive = (jurisdiction as any) === tab.id || (tab.id === "setup" && (jurisdiction === "mainland" || jurisdiction === "freezone"));
                  // Quick workaround to toggle tabs safely using existing state slots or client routing
                  return (
                    <button
                      id={`hub_tab_${tab.id}`}
                      key={tab.id}
                      onClick={() => {
                        // We repurpose the setup variables or use standard triggers
                        if (tab.id === "setup") setJurisdiction("mainland");
                        else setJurisdiction(tab.id as any);
                      }}
                      className={`px-4 py-2.5 rounded-lg text-xs font-semibold uppercase font-display flex items-center gap-2 transition-all cursor-pointer ${
                        ((jurisdiction as any) === tab.id || (tab.id === "setup" && (jurisdiction === "mainland" || jurisdiction === "freezone")))
                          ? "bg-brand-blue text-white shadow-md border-b-2 border-brand-gold"
                          : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50"
                      }`}
                    >
                      {tab.icon}
                      <span>{isAr ? tab.titleAr : tab.titleEn}</span>
                    </button>
                  );
                })}
              </div>

              {/* TAB CONTENT 1: BUSINESS SETUP CALCULATOR */}
              {(jurisdiction === "mainland" || jurisdiction === "freezone") && (
                <SetupSimulator
                  jurisdiction={jurisdiction}
                  setJurisdiction={setJurisdiction}
                  visaCount={visaCount}
                  setVisaCount={setVisaCount}
                  officeType={officeType}
                  setOfficeType={setOfficeType}
                  isAr={isAr}
                  onBookNow={() => setShowBookingModal(true)}
                />
              )}

              {/* TAB CONTENT 2: VAT CALCULATOR */}
              {(jurisdiction as any) === "vat" && (
                <div key="vat_tab_view" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  <div className="lg:col-span-8 bg-white rounded-xl shadow-sm border border-slate-150 p-6 space-y-6">
                    <h3 className="text-sm font-bold text-brand-blue uppercase border-b border-slate-100 pb-2 flex items-center gap-2">
                      <Receipt size={18} className="text-brand-gold" />
                      {isAr ? "أداة محاكاة احتساب كشوف ضريبة القيمة المضافة ومطابقتها" : "Federal VAT Compliance Calculator"}
                    </h3>

                    {/* Taxable Amount Selector */}
                    <div className="space-y-2">
                      <div className="flex justify-between text-xs font-bold items-center">
                        <div className="flex items-center gap-1.5">
                          <label className="text-slate-500 uppercase">{isAr ? "المبلغ الخاضع للضريبة (درهم)" : "Enter Net Value of Transaction (AED)"}</label>
                          <Tooltip 
                            contentEn="Enter the underlying net invoice/transaction amount. This is the baseline from which UAE VAT is calculated."
                            contentAr="أدخل قيمة الفاتورة أو المعاملة الصافية الأساسية الخاضعة للضريبة. هذا هو الأساس الذي يتم بناءً عليه احتساب ضريبة القيمة المضافة في دولة الإمارات."
                            isAr={isAr}
                            position="top"
                          />
                        </div>
                        <span className="font-mono text-brand-blue">AED {vatTaxable.toLocaleString()}</span>
                      </div>
                      <input
                        id="vat_taxable_slider"
                        type="range"
                        min={1000}
                        max={1000000}
                        step={5000}
                        value={vatTaxable}
                        onChange={e => setVatTaxable(Number(e.target.value))}
                        className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-brand-gold"
                      />
                      <div className="flex justify-between text-[10px] font-mono text-slate-400">
                        <span>1,000 AED</span>
                        <span>500,000 AED</span>
                        <span>1,000,000 AED</span>
                      </div>
                    </div>

                    {/* VAT Rate Selection */}
                    <div className="space-y-3 pt-2">
                      <div className="flex justify-between items-center text-xs font-bold">
                        <div className="flex items-center gap-1.5">
                          <label className="text-slate-500 uppercase">{isAr ? "فئات ضريبة القيمة المضافة الاتحادية" : "Federal VAT Rates Class"}</label>
                          <Tooltip 
                            contentEn="VAT is levied under three main classes: Standard (5%) for local onshore trade, Zero-Rated (0%) for exports/key services, and Exempt for bare land & specific finance."
                            contentAr="تُفرض ضريبة القيمة المضافة بموجب ثلاث فئات رئيسية: النسبة الأساسية (5٪) للتجارة المحلية، ونسبة الصفر (0٪) للتصنيفات مثل التصدير، والمعفاة تماماً للأراضي والخدمات المالية المحددة."
                            isAr={isAr}
                            position="top"
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-3 gap-3">
                        {[
                          { 
                            id: "standard", 
                            titleEn: "Standard Rate (5%)", 
                            titleAr: "النسبة الأساسية (5٪)", 
                            descEn: "Applicable on general onshore supply", 
                            descAr: "تسري على معظم المعاملات والتوريدات",
                            tooltipEn: "Standard 5% VAT applied on general supply of goods & services in the UAE, including workspace leasing, consulting, and merchant retail.",
                            tooltipAr: "ضريبة القيمة المضافة بنسبة 5٪ المطبقة على التوريد العام للسلع والخدمات في دولة الإمارات بما في ذلك المحاسبة والاستشارات وتأجير العقارات."
                          },
                          { 
                            id: "zero", 
                            titleEn: "Zero-Rated (0%)", 
                            titleAr: "نسبة الصفر (0٪)", 
                            descEn: "Exports, international transport", 
                            descAr: "صادرات السلع والخدمات النقل الدولي",
                            tooltipEn: "0% VAT class. Applies on export of goods & services outside GCC, international transport, and designated healthcare and school education sectors.",
                            tooltipAr: "ضريبة بنسبة صفر٪ تسري على صادرات السلع والخدمات خارج دول مجلس التعاون الخليجي، النقل الدولي، وخدمات التعليم الأساسي والرعاية الصحية المؤهلة."
                          },
                          { 
                            id: "exempt", 
                            titleEn: "Exempt Transactions", 
                            titleAr: "المعاملات المعفاة", 
                            descEn: "Financial services, residential lands", 
                            descAr: "الأراضي الفضاء والخدمات المالية المحددة",
                            tooltipEn: "Supplies exempt from VAT. No VAT is charged on supply, but the vendor cannot recover input VAT incurred on associated business expenses.",
                            tooltipAr: "توريدات معفاة تماماً من ضريبة القيمة المضافة. لا تُفرض ضريبة على التوريد، ولكن لا يمكن للخاضع للضريبة استرداد ضريبة المدخلات المرتبطة بمصاريفه."
                          }
                        ].map(rate => {
                          const isSel = vatType === rate.id;
                          return (
                            <button
                              id={`vat_rate_btn_${rate.id}`}
                              key={rate.id}
                              onClick={() => setVatType(rate.id as any)}
                              className={`p-3 rounded-lg border text-center transition cursor-pointer flex flex-col items-center justify-between min-h-[96px] ${
                                isSel 
                                  ? "bg-brand-blue text-white border-brand-blue shadow" 
                                  : "bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100"
                              }`}
                            >
                              <span className="text-xs font-bold flex items-center justify-center gap-1">
                                <span>{isAr ? rate.titleAr : rate.titleEn}</span>
                                <Tooltip 
                                  contentEn={rate.tooltipEn}
                                  contentAr={rate.tooltipAr}
                                  isAr={isAr}
                                  position="top"
                                  className={isSel ? "text-slate-200 hover:text-white" : "text-slate-400 hover:text-brand-blue"}
                                />
                              </span>
                              <span className="text-[9px] text-slate-400 block mt-1 leading-normal">{isAr ? rate.descAr : rate.descEn}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Exclusive vs Inclusive mode */}
                    <div className="space-y-3 pt-2 border-t border-slate-150">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">{isAr ? "طريقة احتساب الضريبة المعتمدة" : "Calculation Mode (FTA Complaint)"}</label>
                      <div className="grid grid-cols-2 gap-4">
                        <button
                          id="vat_mode_exclusive_trigger"
                          onClick={() => setVatMode("exclusive")}
                          className={`p-3 rounded-lg border text-center transition-all cursor-pointer text-xs font-semibold ${
                            vatMode === "exclusive" 
                              ? "bg-brand-blue/5 border-brand-blue text-brand-blue ring-1 ring-brand-blue/15" 
                              : "border-slate-200 text-slate-600 hover:bg-slate-50"
                          }`}
                        >
                          {isAr ? "المبلغ غير شامل الضريبة (Exclusive)" : "Excluding VAT (Exclusive)"}
                        </button>
                        <button
                          id="vat_mode_inclusive_trigger"
                          onClick={() => setVatMode("inclusive")}
                          className={`p-3 rounded-lg border text-center transition-all cursor-pointer text-xs font-semibold ${
                            vatMode === "inclusive" 
                              ? "bg-brand-blue/5 border-brand-blue text-brand-blue ring-1 ring-brand-blue/15" 
                              : "border-slate-200 text-slate-600 hover:bg-slate-50"
                          }`}
                        >
                          {isAr ? "المبلغ شامل الضريبة (Inclusive)" : "Including VAT (Inclusive)"}
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* VAT Summary Output */}
                  <div className="lg:col-span-4 bg-slate-900 border border-slate-800 p-6 rounded-xl text-white space-y-6 font-mono text-xs">
                    {(() => {
                      const computedVatRate = vatType === "standard" ? 0.05 : 0;
                      let finalVatAmount = 0;
                      let finalNetValue = vatTaxable;
                      let finalGrossValue = vatTaxable;

                      if (vatMode === "exclusive") {
                        finalVatAmount = vatTaxable * computedVatRate;
                        finalGrossValue = vatTaxable + finalVatAmount;
                      } else {
                        finalNetValue = vatTaxable / (1 + computedVatRate);
                        finalVatAmount = vatTaxable - finalNetValue;
                        finalGrossValue = vatTaxable;
                      }

                      return (
                        <>
                          <div className="border-b border-slate-800 pb-3 text-center">
                            <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">
                              {isAr ? "ضريبة القيمة المضافة المحتسبة (5٪)" : "Federal VAT Amount"}
                            </span>
                            <strong className="text-2xl md:text-3xl font-display text-brand-gold font-bold block mt-1">AED {finalVatAmount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</strong>
                          </div>

                          <div className="space-y-3 text-[11px]">
                            <div className="flex justify-between">
                              <span className="text-slate-400">{isAr ? "المبلغ الصافي (قبل الضريبة):" : "Net Suppliable Value:"}</span>
                              <span>AED {finalNetValue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-slate-400">{isAr ? "قيمة الضريبة:" : "VAT Value:"}</span>
                              <span>AED {finalVatAmount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                            </div>
                            <div className="flex justify-between border-t border-slate-800 pt-2 text-brand-gold font-bold">
                              <span>{isAr ? "المبلغ الإجمالي:" : "Gross Total Billable:"}</span>
                              <span>AED {finalGrossValue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                            </div>
                          </div>

                          <p className="text-[9px] text-[#a0aec0] leading-relaxed border-t border-slate-800 pt-3">
                            {isAr 
                              ? "*تنبيه: يتطابق هذا التقرير مع نموذج الإقرار الضريبي الرسمي الصادر عن الهيئة بموجب مرسوم ضريبة القيمة المضافة المطبق في دولة الإمارات."
                              : "*This calculations sheet replicates standard FTA filing returns, assuring high bookkeeping safety benchmarks for enterprise compliance audits."}
                          </p>

                          <button
                            id="download_vat_compliance_template"
                            onClick={() => setShowBookingModal(true)}
                            className="w-full py-3 px-4 bg-brand-gold hover:bg-brand-amber text-brand-blue font-bold tracking-widest text-[10px] rounded uppercase flex items-center justify-center gap-1.5 transition shadow cursor-pointer"
                          >
                            <Download size={14} /> {isAr ? "تحميل نموذج التسجيل والإقرارات" : "Get Official FTA Template"}
                          </button>
                        </>
                      );
                    })()}
                  </div>
                </div>
              )}

              {/* TAB CONTENT 3: CORPORATE TAX CALCULATOR */}
              {(jurisdiction as any) === "tax" && (
                <div key="ct_tab_view" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  <div className="lg:col-span-8 bg-white rounded-xl shadow-sm border border-slate-150 p-6 space-y-6">
                    <h3 className="text-sm font-bold text-brand-blue uppercase border-b border-slate-100 pb-2 flex items-center gap-2">
                      <Coins size={18} className="text-brand-gold" />
                      {isAr ? "حظر التعرض المالي: حاسبة ضريبة الشركات الاتحادية الجديدة 9٪" : "Corporate Tax Advisor & Profit Liability Model"}
                    </h3>

                    {/* Taxable Annual Profit */}
                    <div className="space-y-2">
                      <div className="flex justify-between text-xs font-bold items-center">
                        <div className="flex items-center gap-1.5">
                          <label className="text-slate-500 uppercase">{isAr ? "صافي الربح السنوي المبرهن للجهة القانونية (درهم)" : "Sovereign Taxable Net Annual Profit (AED)"}</label>
                          <Tooltip 
                            contentEn="Enter the certified net accounting profit of the taxable company. This is the starting point adjusted for tax exemptions and deductions."
                            contentAr="أدخل الأرباح المحاسبية الصافية المعتمدة للشركة الخاضعة للضريبة. تعد هذه نقطة البداية للمطابقة وتجرى عليها تسويات الإعفاءات والاستقطاعات."
                            isAr={isAr}
                            position="top"
                          />
                        </div>
                        <span className="font-mono text-brand-blue">AED {ctNetProfit.toLocaleString()}</span>
                      </div>
                      <input
                        id="ct_net_profit_slider"
                        type="range"
                        min={100000}
                        max={2000000}
                        step={25000}
                        value={ctNetProfit}
                        onChange={e => setCtNetProfit(Number(e.target.value))}
                        className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-brand-gold"
                      />
                      <div className="flex justify-between text-[10px] font-mono text-slate-400">
                        <span>100,000 AED</span>
                        <span>1,050,000 AED</span>
                        <span>2,000,000 AED</span>
                      </div>
                      <p className="text-[10px] text-slate-400 leading-normal italic">
                        {isAr 
                          ? "* تفرض ضريبة الشركات في الإمارات بنسبة 9٪ على الأرباح الصافية للشركات التي تتجاوز مبلغ 375,000 درهم سنوياً."
                          : "*An official 0% protective baseline covers all annual net profits below 375,000 AED, above which the 9% tax rates apply."}
                      </p>
                    </div>

                    {/* Free Zone Exemption Checkbox */}
                    <div className="p-4 bg-brand-blue/5 rounded-xl border border-brand-blue/20 flex items-start gap-3">
                      <input
                        id="ct_is_freezone_checkbox"
                        type="checkbox"
                        checked={ctIsFreezone}
                        onChange={e => setCtIsFreezone(e.target.checked)}
                        className="w-4 h-4 mt-0.5 accent-brand-gold cursor-pointer"
                      />
                      <div className="flex-1">
                        <label htmlFor="ct_is_freezone_checkbox" className="text-xs font-bold text-brand-blue flex items-center gap-1.5 cursor-pointer">
                          <span>{isAr ? "هل تستوفي الشركة معايير المنطقة الحرة المؤهلة؟" : "Company qualifies as a 'Qualifying Free Zone Person'"}</span>
                          <Tooltip 
                            contentEn="A Qualifying Freezone Person must maintain adequate physical substance in the UAE, derive qualifying income as specified by the Minister, audit accounts, and comply with standard corporate pricing."
                            contentAr="الشخص المؤهل في المنطقة الحرة يجب أن يحقق جوهراً مادياً وتجارياً كافياً في الدولة، ويحصل على دخل مؤهل، ويلتزم بمعايير التسعير والمبدأ المحايد للتدقيق."
                            isAr={isAr}
                            position="top"
                          />
                        </label>
                        <span className="text-[10px] text-slate-500 leading-relaxed block mt-0.5">
                          {isAr 
                            ? "تحتفظ الشركات المؤهلة في المناطق الحرة لمجلس التعاون الخليجي بمعدل تفضيلي يبلغ 0٪ على أرباحها المؤهلة الخاضعة للشروط."
                            : "Qualifying Free Zone Persons with adequate physical business substance enjoy 0% corporate tax rates on their qualifying international income streams."}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Tax Summary Layout */}
                  <div className="lg:col-span-4 bg-slate-900 border border-slate-800 p-6 rounded-xl text-white space-y-6 font-mono text-xs">
                    {(() => {
                      let taxableSovereignProfit = Math.max(0, ctNetProfit - 375000);
                      let finalCorporateTaxAmount = ctIsFreezone ? 0 : taxableSovereignProfit * 0.09;
                      let finalEffectiveRate = ctNetProfit > 0 && !ctIsFreezone ? (finalCorporateTaxAmount / ctNetProfit) * 100 : 0;
                      let finalNetRetainedProfits = ctNetProfit - finalCorporateTaxAmount;

                      return (
                        <>
                          <div className="border-b border-slate-800 pb-3 text-center">
                            <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">
                              {isAr ? "مبلغ ضريبة الشركات المستحقة" : "Estimated Corporate Tax"}
                            </span>
                            <strong className="text-2xl md:text-3xl font-display text-brand-gold font-bold block mt-1">AED {finalCorporateTaxAmount.toLocaleString(undefined, { maximumFractionDigits: 0 })}</strong>
                          </div>

                          <div className="space-y-3 text-[11px]">
                            <div className="flex justify-between">
                              <span className="text-slate-400">{isAr ? "الأرباح المعفاة من الضريبة:" : "0% Protected Income Volume:"}</span>
                              <span>AED {ctIsFreezone ? ctNetProfit.toLocaleString() : "375,000"}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-slate-400">{isAr ? "الأرباح الخاضعة لـ 9٪:" : "Taxable Income Balance:"}</span>
                              <span>AED {(ctIsFreezone ? 0 : taxableSovereignProfit).toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-slate-400">{isAr ? "معدل الضريبة الفعلي:" : "Effective Corporate Tax Rate:"}</span>
                              <span className="text-emerald-400 font-bold">{finalEffectiveRate.toFixed(2)} %</span>
                            </div>
                            <div className="flex justify-between border-t border-slate-800 pt-2 text-brand-gold font-bold">
                              <span>{isAr ? "صافي أرباح الشركة بعد الضرائب:" : "Post-Tax Corporate Reserves:"}</span>
                              <span>AED {finalNetRetainedProfits.toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
                            </div>
                          </div>

                          <p className="text-[9px] text-slate-400 leading-relaxed border-t border-slate-800 pt-3">
                            {isAr 
                              ? "*تنبيه: حاسبة تخطيط الأرباح تعتمد اللوائح السارية الصادرة بموجب القانون الاتحادي رقم 47 لسنة 2022 في شأن ضريبة الشركات بوزارة المالية."
                              : "*This compliance projection aligns directly with Federal Decree-Law No. 47 of 2022 on the Taxation of Corporations and Businesses in the United Arab Emirates."}
                          </p>

                          <button
                            id="book_corporate_tax_session"
                            onClick={() => setShowBookingModal(true)}
                            className="w-full py-3 px-4 bg-brand-gold hover:bg-brand-amber text-brand-blue font-bold tracking-widest text-[10px] rounded uppercase flex items-center justify-center gap-1.5 transition shadow cursor-pointer"
                          >
                            <Calendar size={14} /> {isAr ? "حجز استشارة مخرجات ضريبية" : "Book Advisory Session"}
                          </button>
                        </>
                      );
                    })()}
                  </div>
                </div>
              )}

              {/* TAB CONTENT 4: CUSTOMS DUTY */}
              {(jurisdiction as any) === "customs" && (
                <div key="customs_tab_view" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  <div className="lg:col-span-8 bg-white rounded-xl shadow-sm border border-slate-150 p-6 space-y-6">
                    <h3 className="text-sm font-bold text-brand-blue uppercase border-b border-slate-100 pb-2 flex items-center gap-2">
                      <Ship size={18} className="text-brand-gold" />
                      {isAr ? "التعرفة والتخليص: حاسبة الرسوم الجمركية الموحدة (موانئ دبي)" : "Customs Duty & Bill of Entry Tariff calculator"}
                    </h3>

                    {/* CIF Value Input Range */}
                    <div className="space-y-2">
                      <div className="flex justify-between text-xs font-bold">
                        <label className="text-slate-500 uppercase">{isAr ? "قيمة CIF للبضائع (تكلفة، تأمين، شحن درهم)" : "Enter CIF Shipment Value (Cost, Insurance & Freight - AED)"}</label>
                        <span className="font-mono text-brand-blue">AED {customsCif.toLocaleString()}</span>
                      </div>
                      <input
                        id="customs_cif_range"
                        type="range"
                        min={5000}
                        max={1500000}
                        step={5000}
                        value={customsCif}
                        onChange={e => setCustomsCif(Number(e.target.value))}
                        className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-brand-gold"
                      />
                      <div className="flex justify-between text-[10px] font-mono text-slate-400">
                        <span>5,000 AED</span>
                        <span>750,000 AED</span>
                        <span>1,500,000 AED</span>
                      </div>
                    </div>

                    {/* Cargo Tariff Class choice */}
                    <div className="space-y-3 pt-2">
                      <label className="text-xs font-bold text-slate-500 uppercase block">{isAr ? "تصنيف السلع والتعرفة الجمركية المطبقة" : "Harmonized Cargo Tariff Classification"}</label>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {[
                          { id: "general", labelEn: "General Cargo (5% Duty)", labelAr: "البضائع والسلع العامة (5٪)", descEn: "Clothing, electronics, building cargo, furniture", descAr: "الملابس، الأجهزة الإلكترونية ومستلزمات البناء" },
                          { id: "luxury", labelEn: "Luxury Goods (10% Tariff)", labelAr: "السلع والمنسوجات الفاخرة (10٪)", descEn: "Fine jewelry, elite timepieces, precious metals", descAr: "المجوهرات الفاخرة، الساعات الفخمة والسيارات الفارهة" },
                          { id: "alcohol", labelEn: "Special Tariff Commodities (50% Duty)", labelAr: "منتجات ذات تعرفة خاصة (50٪)", descEn: "Alcohol/Tobacco regulatory rates", descAr: "سلع خاصة خاضعة لرسوم تعرفة انتقائية عالية" },
                          { id: "exempt", labelEn: "Sovereign Exempt Cargo (0%)", labelAr: "شحنات معفاة بقوة القانون (0٪)", descEn: "Approved items imported inside Free Zones directly", descAr: "سلع المناطق الحرة المعفاة من الرسوم تمهيداً لإعادة التصدير" }
                        ].map(cargo => {
                          const isSel = cargoClass === cargo.id;
                          return (
                            <button
                              id={`customs_cargo_btn_${cargo.id}`}
                              key={cargo.id}
                              onClick={() => setCargoClass(cargo.id as any)}
                              className={`p-3 rounded-lg border text-left transition cursor-pointer ${
                                isSel 
                                  ? "bg-brand-blue/5 border-brand-blue text-brand-blue ring-1 ring-brand-blue/15" 
                                  : "border-slate-200 text-slate-600 hover:bg-slate-50"
                              }`}
                            >
                              <strong className="text-xs block font-bold">{isAr ? cargo.labelAr : cargo.labelEn}</strong>
                              <span className="text-[10px] text-slate-400 block mt-1 leading-normal">{isAr ? cargo.descAr : cargo.descEn}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {/* Customs Output Card */}
                  <div className="lg:col-span-4 bg-slate-900 border border-slate-800 p-6 rounded-xl text-white space-y-6 font-mono text-xs">
                    {(() => {
                      const tariffRateMap = { general: 0.05, luxury: 0.10, alcohol: 0.50, exempt: 0 };
                      const activeTariffRate = tariffRateMap[cargoClass] || 0;
                      const calculatedCustomsDutyAmount = customsCif * activeTariffRate;
                      const calculatedFtaBillOfEntryDocFee = 150; // Standard Dubai Customs Bill of Entry Doc filing fee
                      const finalImportGrossWithCustoms = customsCif + calculatedCustomsDutyAmount + calculatedFtaBillOfEntryDocFee;

                      return (
                        <>
                          <div className="border-b border-slate-800 pb-3 text-center">
                            <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">
                              {isAr ? "الرسوم الجمركية المقدرة للتخليص" : "Estimated Customs Duty"}
                            </span>
                            <strong className="text-2xl md:text-3xl font-display text-brand-gold font-bold block mt-1">AED {calculatedCustomsDutyAmount.toLocaleString(undefined, { maximumFractionDigits: 0 })}</strong>
                          </div>

                          <div className="space-y-3 text-[11px]">
                            <div className="flex justify-between">
                              <span className="text-slate-400">{isAr ? "تعرفة السلع المحددة:" : "Applied Tariff Class Rate:"}</span>
                              <span>{activeTariffRate * 100} %</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-slate-400">{isAr ? "رسوم الاستيراد الجمركية:" : "Import Duty Amount:"}</span>
                              <span>AED {calculatedCustomsDutyAmount.toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-slate-400">{isAr ? "رسوم إعداد الإقرار الجمركي:" : "Bill of Entry Document Fee:"}</span>
                              <span>AED {calculatedFtaBillOfEntryDocFee}</span>
                            </div>
                            <div className="flex justify-between border-t border-slate-800 pt-2 text-brand-gold font-bold">
                              <span>{isAr ? "إجمالي القيمة بعد الرسوم الجمركية:" : "Gross Imported Cost Basis:"}</span>
                              <span>AED {finalImportGrossWithCustoms.toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
                            </div>
                          </div>

                          <p className="text-[9px] text-[#a0aec0] leading-relaxed border-t border-slate-800 pt-3">
                            {isAr 
                              ? "*تنبيه: تخضع معايير الفرز لجمارك دبي والشارقة لقانون الجمارك الموحد لدول مجلس التعاون الخليجي مع تطبيق الإعفاءات المقررة للمناطق الحرة المعتمدة."
                              : "*This calculator simulates basic UAE and GCC unified Customs Law parameters. Subject to ultimate cargo security screening at Jebel Ali Port, DWC, or Port Khalid."}
                          </p>

                          <button
                            id="book_customs_clearance_advisor"
                            onClick={() => setShowBookingModal(true)}
                            className="w-full py-3 px-4 bg-brand-gold hover:bg-brand-amber text-brand-blue font-bold tracking-widest text-[10px] rounded uppercase flex items-center justify-center gap-1.5 transition shadow cursor-pointer"
                          >
                            <ArrowUpRight size={14} /> {isAr ? "تنسيق شحنة وتخليص جمركي" : "Coordinate Cargo Customs"}
                          </button>
                        </>
                      );
                    })()}
                  </div>
                </div>
              )}

              {/* TAB CONTENT 5: PRO EMPLOYEE VISA ALLOCATOR */}
              {(jurisdiction as any) === "visa" && (
                <div key="visa_tab_view" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  <div className="lg:col-span-8 bg-white rounded-xl shadow-sm border border-slate-150 p-6 space-y-6">
                    <h3 className="text-sm font-bold text-brand-blue uppercase border-b border-slate-100 pb-2 flex items-center gap-2">
                      <Users2 size={18} className="text-brand-gold" />
                      {isAr ? "مخدمات الإقامة: حاسبة تكاليف تأشيرات الموظفين وكفالتهم" : "Employee Visa Sponsorship & MoHRE Cost Allocator"}
                    </h3>

                    {/* Visa quantity input fields */}
                    <div className="space-y-2">
                      <div className="flex justify-between text-xs font-bold">
                        <label className="text-slate-500 uppercase">{isAr ? "عدد التأشيرات المطلوبة" : "Total Visa Allocation Count"}</label>
                        <span className="font-mono text-brand-blue">{visaQtyField} {isAr ? "تأشيرات موظفين" : "Employee Visas"}</span>
                      </div>
                      <input
                        id="visa_qty_field_slider"
                        type="range"
                        min={1}
                        max={15}
                        value={visaQtyField}
                        onChange={e => setVisaQtyField(Number(e.target.value))}
                        className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-brand-gold"
                      />
                      <div className="flex justify-between text-[10px] font-mono text-slate-400">
                        <span>1 {isAr ? "تأشيرة منفردة" : "Visa"}</span>
                        <span>8 {isAr ? "مؤسسة صغيرة" : "SME Team"}</span>
                        <span>15 {isAr ? "مؤسسة كبرى" : "Corporate Limit"}</span>
                      </div>
                    </div>

                    {/* Sponsor Jurisdiction Origin */}
                    <div className="space-y-3 pt-1">
                      <label className="text-xs font-bold text-slate-500 uppercase block">{isAr ? "بيئة الرخص والعمل الراعية" : "Sponsoring Licence Workspace Jurisdiction"}</label>
                      <div className="grid grid-cols-2 gap-4">
                        <button
                          id="visa_origin_mainland"
                          onClick={() => setVisaOriginJurisdiction("mainland")}
                          className={`p-4 rounded-xl border text-left transition-all cursor-pointer ${
                            visaOriginJurisdiction === "mainland" 
                              ? "bg-brand-blue/5 border-brand-blue text-brand-blue ring-2 ring-brand-blue/15" 
                              : "border-slate-200 text-slate-600 hover:bg-slate-50"
                          }`}
                        >
                          <strong className="text-xs block font-bold">{isAr ? "رخص البر الرئيسي دبي (MoHRE)" : "Onshore Mainland Sponsor"}</strong>
                          <span className="text-[10px] text-slate-400 block mt-1 leading-normal">
                            {isAr ? "تخضع لوزارة الموارد البشرية والتوطين. تشمل ضمانات عمالية وتسجيل رسمي في حماية الأجور (WPS)." : "MoHRE structured permits. Wage Protection System complying, standard labour regulations onshore."}
                          </span>
                        </button>

                        <button
                          id="visa_origin_freezone"
                          onClick={() => setVisaOriginJurisdiction("freezone")}
                          className={`p-4 rounded-xl border text-left transition-all cursor-pointer ${
                            visaOriginJurisdiction === "freezone" 
                              ? "bg-brand-blue/5 border-brand-blue text-brand-blue ring-2 ring-brand-blue/15" 
                              : "border-slate-200 text-slate-600 hover:bg-slate-50"
                          }`}
                        >
                          <strong className="text-xs block font-bold">{isAr ? "تأشيرات المناطق الحرة (Freezones)" : "Free Zone Sponsor License"}</strong>
                          <span className="text-[10px] text-slate-400 block mt-1 leading-normal">
                            {isAr ? "تسهيلات كبيرة وإجراءات كفالة مبسطة في دبي لإنجاز العمل بسلاسة مطلقة." : "Direct sponsorship with the specific Freezone Authority. Retains streamlined immigration structures."}
                          </span>
                        </button>
                      </div>
                    </div>

                    {/* Visa processing speed */}
                    <div className="space-y-3 pt-2 border-t border-slate-150">
                      <label className="text-xs font-bold text-slate-500 uppercase block">{isAr ? "سرعة إنجاز معاملات الهجرة والPRO" : "Immigration Clearance Priority"}</label>
                      <div className="grid grid-cols-2 gap-4">
                        <button
                          id="visa_speed_normal"
                          onClick={() => setVisaProcessingSpeed("normal")}
                          className={`p-3 rounded-lg border text-center transition-all cursor-pointer text-xs font-semibold ${
                            visaProcessingSpeed === "normal" 
                              ? "bg-brand-blue/5 border-brand-blue text-brand-blue ring-1 ring-brand-blue/15" 
                              : "border-slate-200 text-slate-600 hover:bg-slate-50"
                          }`}
                        >
                          {isAr ? "مسار عادي (10-14 يوم عمل)" : "Standard Priority (10-14 Working Days)"}
                        </button>
                        <button
                          id="visa_speed_express"
                          onClick={() => setVisaProcessingSpeed("express")}
                          className={`p-3 rounded-lg border text-center transition-all cursor-pointer text-xs font-semibold ${
                            visaProcessingSpeed === "express" 
                              ? "bg-brand-blue/5 border-brand-blue text-brand-blue ring-1 ring-brand-blue/15" 
                              : "border-slate-200 text-slate-600 hover:bg-slate-50"
                          }`}
                        >
                          {isAr ? "مسار النخبة المستعجل (48-72 ساعة)" : "Elite VIP Express Priority (48-72 Hours)"}
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Visa Output Receipt Panel */}
                  <div className="lg:col-span-4 bg-slate-900 border border-slate-800 p-6 rounded-xl text-white space-y-6 font-mono text-xs">
                    {(() => {
                      // Detailed MoHRE visa cost components in AED
                      const visaBaseCost = visaOriginJurisdiction === "mainland" ? 2850 : 2250;
                      const vipExpressPriorityPremium = visaProcessingSpeed === "express" ? 950 : 0;
                      
                      const costPerVisaFiling = visaBaseCost + vipExpressPriorityPremium;
                      const calculatedGrandTotalVisaAllocations = costPerVisaFiling * visaQtyField;

                      return (
                        <>
                          <div className="border-b border-slate-800 pb-3 text-center">
                            <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">
                              {isAr ? "إجمالي رسوم وزارة الموارد والهجرة" : "Total Visa MoHRE Allocation"}
                            </span>
                            <strong className="text-2xl md:text-3xl font-display text-brand-gold font-bold block mt-1">AED {calculatedGrandTotalVisaAllocations.toLocaleString()}</strong>
                          </div>

                          <div className="space-y-3 text-[11px]">
                            <div className="flex justify-between">
                              <span className="text-slate-400">{isAr ? "رسوم الطلب وتصريح العمل:" : "MoHRE Permit Base Cost:"}</span>
                              <span>AED {visaBaseCost.toLocaleString()} / {isAr ? "فيزا" : "permit"}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-slate-400">{isAr ? "عدد التأشيرات المخصصة:" : "Visas Allocated quantity:"}</span>
                              <span>{visaQtyField}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-slate-400">{isAr ? "رسوم المسار المستعجل وPRO:" : "Elite priority premium:"}</span>
                              <span>AED {vipExpressPriorityPremium.toLocaleString()} / {isAr ? "فيزا" : "permit"}</span>
                            </div>
                            <div className="flex justify-between border-t border-slate-800 pt-2 text-brand-gold font-bold">
                              <span>{isAr ? "رسوم تخليص الكفالة الإجمالية:" : "Gross Total Budget allocation:"}</span>
                              <span>AED {calculatedGrandTotalVisaAllocations.toLocaleString()}</span>
                            </div>
                          </div>

                          <p className="text-[9px] text-[#a0aec0] leading-relaxed border-t border-slate-800 pt-3">
                            {isAr 
                              ? "*تنبيه: يتضمن هذا العقد التقديري رسوم الفحص الطبي الفتنس، وبطاقة الهوية الإماراتية (3 سنوات)، وتسجيل العمل وضمان تأجير الملفات الإدارية."
                              : "*This estimation includes standard Medical fitness examination, Emirates ID registration (3-year valid structural card), visa status profiling, and immigration filings."}
                          </p>

                          <button
                            id="trigger_pro_processing_setup"
                            onClick={() => setShowBookingModal(true)}
                            className="w-full py-3 px-4 bg-brand-gold hover:bg-brand-amber text-brand-blue font-bold tracking-widest text-[10px] rounded uppercase flex items-center justify-center gap-1.5 transition shadow cursor-pointer"
                          >
                            <Calendar size={14} /> {isAr ? "تسيير وتخليص معاملات الموظفين" : "Initiate PRO Visa Stamping"}
                          </button>
                        </>
                      );
                    })()}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* VIEW: BLOG / RESOURCES ARCHIVE */}
          {activePage === "blog" && !selectedService && (
            <motion.div
              key="blog_archive"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="max-w-5xl mx-auto px-6 py-12 space-y-8"
            >
              <div className="text-center space-y-2 border-b border-slate-100 pb-5">
                <h1 className="text-2xl font-display font-bold text-brand-blue">{isAr ? "المقالات والتحليلات الضريبية لنخبة المستثمرين" : "Elite Core Advisory LLC Executive Journal"}</h1>
                <p className="text-xs text-slate-500">{isAr ? "مواكبة اللوائح الاتحادية، ومسارات التأسيس وتجنب الغرامات من خبراء مرخصين." : "Latest regulatory advisories mapping taxation rules, Free Zone changes, and golden visa eligibility across GCC."}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {blogs.map(post => (
                  <div key={post.id} className="bg-white rounded-xl border border-slate-150 overflow-hidden shadow-sm flex flex-col justify-between">
                    <div>
                      <img src={post.image} alt={post.title} className="w-full h-48 object-cover object-center" />
                      <div className="p-6 space-y-2 text-slate-800">
                        <div className="flex gap-2 items-center text-[10px] text-slate-400 font-mono">
                          <span>{post.publishedAt}</span> • <span>{post.author}</span> • <span className="text-brand-gold font-semibold">{post.category}</span>
                        </div>
                        
                        <h3 className="text-xs font-bold text-brand-blue tracking-tight leading-tight uppercase font-sans line-clamp-2">
                          {post.title}
                        </h3>
                        <p className="text-[11px] text-slate-500 leading-relaxed line-clamp-3">
                          {post.summary}
                        </p>
                      </div>
                    </div>

                    <div className="p-6 pt-0 mt-4 border-t border-slate-50 flex items-center justify-between">
                      <span className="text-[9px] font-mono tracking-wider font-semibold text-brand-gold bg-brand-gold/10 px-2 py-0.5 rounded">Keyword: {post.seo?.focusKeyword}</span>
                      
                      <button
                        onClick={() => {
                          setSelectedService({
                            id: post.id,
                            slug: post.slug,
                            titleEn: post.title,
                            titleAr: post.title,
                            descriptionEn: post.summary,
                            descriptionAr: post.summary,
                            fullContentEn: post.content,
                            fullContentAr: post.content,
                            category: "Tax & Finance",
                            icon: "FileText"
                          });
                        }}
                        className="text-brand-blue hover:text-brand-gold text-xs font-bold uppercase tracking-wider flex items-center gap-1"
                      >
                        {isAr ? "اقرأ التحليل كاملاً" : "Read Post"} &rarr;
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* VIEW: RECRUITMENT IMMIGRATION PORTAL */}
          {activePage === "careers" && !selectedService && (
            <motion.div
              key="careers_view"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="max-w-4xl mx-auto px-6 py-12 space-y-10"
            >
              <div className="text-center space-y-2 border-b border-slate-100 pb-5">
                <h1 className="text-2xl font-display font-bold text-brand-blue">{isAr ? "بوابة التوظيف المهني النخبوية والفيزا الذهبية" : "Accredited Careers Portal & Golden Visa Support"}</h1>
                <p className="text-xs text-slate-500">{isAr ? "انضم لفريق عمل المستشارين المعتمدين والمحاسبين الماليين في وسط مدينة دبي." : "Advance, scale, and deliver elite corporate capabilities among international teams inside Dubai."}</p>
              </div>

              <div className="space-y-6">
                {careersList.map(job => (
                  <div key={job.id} className="bg-white rounded-xl border border-slate-150 p-6 shadow-sm space-y-4 text-slate-800">
                    <div className="flex justify-between items-start">
                      <div>
                        <span className="text-[9px] bg-slate-100 text-slate-500 font-mono px-2 py-0.5 rounded font-bold uppercase">{isAr ? job.typeAr : job.typeEn}</span>
                        <h3 className="text-xs font-bold text-brand-blue mt-1.5">{isAr ? job.titleAr : job.titleEn}</h3>
                        <p className="text-[10px] text-brand-gold font-mono">{isAr ? job.departmentAr : job.departmentEn} • {isAr ? job.locationAr : job.locationEn}</p>
                      </div>

                      <strong className="text-xs text-brand-blue font-mono font-bold">{job.salaryRange || "Taxes Included Range"}</strong>
                    </div>

                    <p className="text-xs text-slate-600 font-sans leading-relaxed">
                      {isAr ? job.descriptionAr : job.descriptionEn}
                    </p>

                    <div>
                      <strong className="text-[10px] uppercase font-bold text-slate-400 tracking-wider block mb-1">Key Performance Criteria</strong>
                      <div className="space-y-1">
                        {(isAr ? job.requirementsAr : job.requirementsEn).map((req, idx) => (
                          <div key={idx} className="flex gap-2 text-xs text-slate-600 leading-normal">
                            <span className="text-brand-gold">✔</span>
                            <span>{req}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="border-t border-slate-50 pt-4 flex justify-between items-center">
                      <span className="text-[10px] text-slate-400">Apply quoting: CAREER-{job.id.slice(0,5).toUpperCase()}</span>
                      
                      <button
                        onClick={() => setShowBookingModal(true)}
                        className="bg-brand-blue text-white text-xs font-bold px-4 py-2 rounded shadow hover:bg-brand-slate transition-all"
                      >
                        {isAr ? "تقديم طلب الانضمام" : "Submit Visa Portal Application"}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* VIEW: FAQS ARCHIVE ACCORDION */}
          {activePage === "faqs" && !selectedService && (
            <motion.div
              key="faqs_accordion"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="max-w-4xl mx-auto px-6 py-12 space-y-8"
            >
              <div className="text-center space-y-2 border-b border-slate-100 pb-5">
                <h1 className="text-2xl font-display font-bold text-brand-blue">{isAr ? "الأسئلة الشائعة حول الضرائب وتأسيس الأعمال" : "Advisory FAQ Accorder Matrix"}</h1>
                <p className="text-xs text-slate-500">{isAr ? "أجوبة قانونية موثقة تهم المستثمرين ومجالس الإدارات الراغبة Scaling في دبي." : "Regulatory, compliance, and corporate updates resolved instantly."}</p>
              </div>

              <div className="space-y-4">
                {faqs.map(faq => (
                  <div key={faq.id} className="bg-white p-6 rounded-xl border border-slate-150 shadow-sm text-slate-800 space-y-2.5">
                    <span className="text-[9px] bg-brand-gold/10 text-brand-blue font-mono px-2 py-0.5 rounded w-fit block font-bold">Category: {faq.category}</span>
                    
                    <h3 className="text-xs font-bold text-brand-blue">
                      Q: {isAr ? faq.questionAr : faq.questionEn}
                    </h3>
                    
                    <p className="text-xs text-slate-600 leading-relaxed border-t border-slate-50 pt-2 text-justify">
                      A: {isAr ? faq.answerAr : faq.answerEn}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* VIEW: INVESTOR CLIENT PORTAL */}
          {activePage === "portal" && !selectedService && (
            <div className="w-full">
              {!isPortalLoggedIn ? (
                <PortalLoginScreen
                  isAr={isAr}
                  onLoginSuccess={(email, profile) => {
                    setIsPortalLoggedIn(true);
                    setPortalUserEmail(email);
                    setPortalRepName(profile.name);
                    setPortalRepTitle(profile.title);
                    setPortalActiveCompany(profile.company);
                    setPortalAdvisor(profile.advisor);
                    setPortalMessageThread(profile.messages);
                    setVaultDocs(profile.documents);
                    setPortalCompanyProgress(profile.progress || 85);
                  }}
                />
              ) : (
                <motion.div
                  key="investor_portal"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="max-w-6xl mx-auto px-6 py-12 space-y-8 text-slate-800"
                >
                  {/* Header Showcase with Interactive Session Info */}
                  <div className="bg-gradient-to-r from-brand-blue to-brand-slate p-6 md:p-8 rounded-2xl border border-brand-gold/30 text-white flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 shadow-lg relative overflow-hidden">
                    <div className="space-y-3 flex-grow">
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
                        <span className="text-[9px] tracking-widest font-mono font-bold text-brand-gold uppercase">
                          {isAr ? "بوابة النخبة لإدارة تأسيس الشركات" : "ELITE INVESTOR BOARDROOM PORTAL"}
                        </span>
                        <span className="text-slate-400 font-mono text-[9px] px-1.5 py-0.5 bg-white/5 rounded">
                          SESSION ID: EXP-{portalUserEmail.substring(0, 4).toUpperCase()}
                        </span>
                      </div>
                      <div className="space-y-1">
                        <h1 className="text-xl md:text-2xl font-display font-bold leading-tight">
                          {isAr 
                            ? `مرحباً بك، الشريك القيادي: ${portalRepName}` 
                            : `Welcome back, ${portalRepName}`}
                        </h1>
                        <p className="text-xs text-brand-gold font-medium font-mono text-left">
                          {portalRepTitle} • {portalActiveCompany}
                        </p>
                      </div>
                      <p className="text-xs text-slate-300 max-w-xl text-left">
                        {isAr 
                          ? `الملف التأسيسي الرقمي نشط حالياً. مستشارك المخصص للـ PRO هو: ${portalAdvisor.name}.`
                          : `Your secure digital ledger is active. Your assigned government PRO liaison advisor is ${portalAdvisor.name} (${portalAdvisor.status}).`}
                      </p>
                    </div>

                    {/* Integrated Visual, Color-Coded Progress Ring matching setup journey */}
                    {(() => {
                      const progress = portalCompanyProgress;
                      const isHigh = progress >= 80;
                      const isMed = progress >= 50 && progress < 80;

                      const strokeColor = isHigh ? "#10b981" : isMed ? "#fbbf24" : "#f87171";
                      const glowColor = isHigh ? "rgba(16,185,129,0.18)" : isMed ? "rgba(251,191,36,0.18)" : "rgba(248,113,113,0.18)";
                      const textColor = isHigh ? "text-emerald-400" : isMed ? "text-amber-400" : "text-rose-400";
                      const outlineColor = isHigh ? "border-emerald-500/25" : isMed ? "border-amber-500/25" : "border-rose-500/25";

                      const stageLabelEn = progress >= 90 ? "Final Certification" :
                                           progress >= 80 ? "Financial Audit" :
                                           progress >= 60 ? "Ejari Inspection" :
                                           progress >= 40 ? "Security Screening" : "MOA Design";

                      const stageLabelAr = progress >= 90 ? "الموافقة الموحدة" :
                                           progress >= 80 ? "التدقيق المالي" :
                                           progress >= 60 ? "عقد البلدية وإيجاري" :
                                           progress >= 40 ? "التفتيش والتدقيق الأمني" : "توثيق كاتب العدل";

                      return (
                        <div 
                          id="portal_header_progress_ring_card" 
                          className={`flex items-center gap-4 bg-white/5 border ${outlineColor} p-4 rounded-xl shrink-0 backdrop-blur-sm shadow-inner relative group transition hover:border-brand-gold/40 w-full lg:w-auto`}
                          style={{ boxShadow: `0 8px 30px ${glowColor}` }}
                        >
                          {/* SVG Progress Ring */}
                          <div className="relative w-16 h-16 flex items-center justify-center shrink-0">
                            {/* background track */}
                            <svg className="w-16 h-16 transform -rotate-90">
                              <circle
                                cx="32"
                                cy="32"
                                r="26"
                                className="stroke-white/10"
                                strokeWidth="4"
                                fill="transparent"
                              />
                              <circle
                                cx="32"
                                cy="32"
                                r="26"
                                stroke={strokeColor}
                                className="transition-all duration-1000 ease-out"
                                strokeWidth="4"
                                strokeDasharray={2 * Math.PI * 26}
                                strokeDashoffset={2 * Math.PI * 26 * (1 - progress / 100)}
                                strokeLinecap="round"
                                fill="transparent"
                              />
                            </svg>
                            {/* Central Percentage */}
                            <div className="absolute text-center flex flex-col items-center">
                              <span className={`text-[12px] font-mono font-bold leading-none ${textColor}`}>
                                {progress}%
                              </span>
                            </div>
                          </div>

                          {/* Metadata column next to the ring */}
                          <div className="space-y-0.5 font-sans text-left min-w-[140px] md:min-w-[160px]">
                            <div className="flex items-center gap-1">
                              <span className="w-1.5 h-1.5 rounded-full bg-brand-gold animate-pulse"></span>
                              <span className="text-[8px] tracking-widest font-mono font-bold text-brand-gold uppercase">
                                {isAr ? "مسار التأسيس الرقمي" : "SETUP PROGRESS"}
                              </span>
                            </div>
                            <h4 className="text-[11px] font-bold text-white leading-tight truncate">
                              {isAr ? stageLabelAr : stageLabelEn}
                            </h4>
                            <p className="text-[9px] text-slate-300 leading-normal">
                              {isAr 
                                ? `مكتمل بنسبة ${progress}% من الرحلة.` 
                                : `${progress}% corporate track established.`}
                            </p>
                          </div>

                          {/* Interactive live incrementers on hover */}
                          <div className="absolute -top-2 -right-2 opacity-0 group-hover:opacity-100 transition-all duration-300 flex gap-0.5 bg-slate-900/90 border border-slate-700/60 rounded-lg p-1 shadow-xl z-20">
                            <button 
                              id="btn_progress_down"
                              onClick={() => setPortalCompanyProgress(prev => Math.max(0, prev - 5))}
                              className="p-1 rounded bg-white/5 hover:bg-white/15 text-slate-300 font-mono text-[9px] font-bold cursor-pointer transition min-w-[18px] text-center"
                              title="Decrease"
                            >
                              -
                            </button>
                            <button 
                              id="btn_progress_up"
                              onClick={() => setPortalCompanyProgress(prev => Math.min(100, prev + 5))}
                              className="p-1 rounded bg-brand-gold hover:bg-brand-amber text-brand-blue font-mono text-[9px] font-bold cursor-pointer transition min-w-[18px] text-center"
                              title="Increase"
                            >
                              +
                            </button>
                          </div>
                        </div>
                      );
                    })()}

                    {/* Right side controls: Company Select + Logout Button */}
                    <div className="flex flex-col md:flex-row items-stretch lg:items-center gap-3 w-full lg:w-auto">
                      <div className="flex flex-col gap-1 bg-white/5 border border-white/10 p-3 rounded-xl font-mono text-xs text-left">
                        <span className="text-[9px] text-brand-gold uppercase font-bold">{isAr ? "المنشأة النشطة حالياً" : "Active UAE Corporate Entity"}</span>
                        <select 
                          id="portal_company_select"
                          value={portalActiveCompany} 
                          onChange={e => {
                            const nextCo = e.target.value;
                            setPortalActiveCompany(nextCo);
                            // Highlight different profiles in memory from PORTAL_PROFILES inside PortalLoginScreen
                            const lookupProfiles = [
                              {
                                name: "Dirk Sorenson",
                                title: "Securities Investment Lead",
                                company: "Nordic Capital UAE",
                                email: "investor@nordic.cap",
                                avatar: "DS",
                                progress: 85,
                                advisor: { name: "Mr. Robert Vance", title: "Lead Director of Structural Tax", avatar: "RV", status: "Available" },
                                documents: [
                                  { id: "doc-1", name: "DED_Trade_License_EliteCore_Draft.pdf", category: 'Licenses', date: '2026-05-12', size: '1.4 MB', status: 'Verified', reviewReason: 'System cleared: DED Trade license approved by Economic Department.' },
                                  { id: "doc-2", name: "Memorandum_of_Association_Signed.pdf", category: 'MOA', date: '2026-05-10', size: '2.8 MB', status: 'Verified', reviewReason: 'System cleared: Digitally notarized MOA signed under UAE Pass ledger.' },
                                  { id: "doc-3", name: "Ejari_Office_408_Tenancy_Contract.pdf", category: 'Office Lease', date: '2026-05-18', size: '920 KB', status: 'Verified', reviewReason: 'System cleared: Ejari certificate registered with Dubai Land Department (DLD).' },
                                  { id: "doc-4", name: "Founder_Passport_Residency_Clearance.pdf", category: 'KYC', date: '2026-05-20', size: '4.1 MB', status: 'Under Review', reviewReason: 'Awaiting primary federal security screening check.' }
                                ],
                                messages: [
                                  { sender: "advisor" as const, text: "Welcome to Elite Core Advisory Boardroom Portal. Your trade license allocation is currently 65% complete. We are awaiting your ultimate beneficial owner (UBO) declaration document.", time: "10:15 AM" },
                                  { sender: "client" as const, text: "Thank you for the premium setup speed. I have just uploaded our signed UBO declaration to the Vault. Please authorize.", time: "11:30 AM" },
                                  { sender: "advisor" as const, text: "Understood. Our executive PRO has dispatched it to the Department of Economic Development. We expect approval in 24 hours.", time: "11:45 AM" }
                                ]
                              },
                              {
                                name: "Hassan Al-Sayegh",
                                title: "Managing General Partner",
                                company: "Al-Sayegh Crossborder",
                                email: "sayegh@crossborder.ae",
                                avatar: "HA",
                                progress: 45,
                                advisor: { name: "Mrs. Fatima Al-Hashimi", title: "Deputy PRO Clearance Lead", avatar: "FH", status: "Available" },
                                documents: [
                                  { id: "doc-1", name: "Trade_Name_Approval_Certificate_DET.pdf", category: 'Licenses', date: '2026-05-02', size: '1.2 MB', status: 'Verified', reviewReason: 'Approved: trade name Al-Sayegh Crossborder reserved.' },
                                  { id: "doc-2", name: "General_Partnership_Arrangement_Draft.pdf", category: 'MOA', date: '2026-05-05', size: '1.9 MB', status: 'Under Review', reviewReason: 'Awaiting signature matching verification.' }
                                ],
                                messages: [
                                  { sender: "advisor" as const, text: "Marhaban Hassan, welcome. We have successfully registered your Trade Name 'Al-Sayegh Crossborder Holding'. Dubai Courts are ready to schedule the notarization of your MoA. Please confirm if you wish to use UAE Pass digital signature.", time: "09:00 AM" },
                                  { sender: "client" as const, text: "Yes, please. I will use UAE Pass. Let me know when the link is live.", time: "09:30 AM" },
                                  { sender: "advisor" as const, text: "Excellent. We have triggered the approval request. Check your UAE Pass app notification.", time: "09:40 AM" }
                                ]
                              },
                              {
                                name: "Maya Lin",
                                title: "Chief Executive Officer",
                                company: "Elite Tech Ventures",
                                email: "founder@elitetech.ae",
                                avatar: "ML",
                                progress: 95,
                                advisor: { name: "Mr. Salim Al-Mansoori", title: "VP of Ministerial Liaisons", avatar: "SM", status: "Online" },
                                documents: [
                                  { id: "doc-1", name: "Meydan_FZ_Reservation_Receipt.pdf", category: 'Licenses', date: '2026-05-15', size: '1.1 MB', status: 'Verified', reviewReason: 'Meydan Free Zone reservation established.' },
                                  { id: "doc-2", name: "Dual-License_Corporate_Affidavit.pdf", category: 'MOA', date: '2026-05-18', size: '2.4 MB', status: 'Verified', reviewReason: 'Dual corporate setup notarized.' },
                                  { id: "doc-3", name: "UBO_Registry_Declaration_Meydan.pdf", category: 'KYC', date: '2026-05-22', size: '3.1 MB', status: 'Verified', reviewReason: 'All Ultimate Beneficial Owners verified.' }
                                ],
                                messages: [
                                  { sender: "advisor" as const, text: "Hi Maya! Fantastic news: Meydan Freezone Authority has fully approved your consult license guidelines. We have uploaded your final fee voucher (AED 8,500) to the Financials Tab. Once cleared, we will dispatch the physical gold-embossed permit.", time: "02:15 PM" },
                                  { sender: "client" as const, text: "This is remarkable! I am reviewing the voucher now. Our CFO is executing the secure payment link.", time: "02:45 PM" },
                                  { sender: "advisor" as const, text: "Perfect. We will monitor the ledger and register your establishment card instantly.", time: "02:50 PM" }
                                ]
                              }
                            ];
                            let pFound = lookupProfiles.find(p => p.company === nextCo);
                            if (!pFound && nextCo === "Elite Global Expansion Corp") {
                              pFound = {
                                name: isAr ? "الشريك القيادي" : "Lead Executive Partner",
                                title: isAr ? "مستثمر مؤسس رقمي" : "Sovereign Shareholder Representative",
                                company: "Elite Global Expansion Corp",
                                progress: 55,
                                advisor: { name: "Mrs. Fatima Al-Hashimi", title: "Deputy PRO Clearance Lead", avatar: "FH", status: "Online" },
                                documents: [
                                  { id: "doc-c1", name: "Trade_Name_Approval_Certificate_DET.pdf", category: "Licenses", date: "2026-05-25", size: "1.1 MB", status: "Verified", reviewReason: "Automatically approved by DET registrar." },
                                  { id: "doc-c2", name: "Memorandum_of_Association_Initial_Filing.pdf", category: "MOA", date: "2026-05-28", size: "2.1 MB", status: "Under Review", reviewReason: "Awaiting final notarized courts ledger signatures." }
                                ],
                                messages: [
                                  { sender: "advisor" as const, text: "Ahlan, welcome to Elite Core Boardroom. We have successfully initialized your corporate ledger. Stage 2 of registration is active. Your local PRO Desk is ready. Please let us know if you require localized bank introductions.", time: "12:00 PM" }
                                ]
                              } as any;
                            }
                            if (pFound) {
                              setPortalRepName(pFound.name);
                              setPortalRepTitle(pFound.title);
                              setPortalAdvisor(pFound.advisor);
                              setPortalMessageThread(pFound.messages);
                              setVaultDocs(pFound.documents);
                              setPortalCompanyProgress(pFound.progress || 85);
                            }
                          }}
                          className="bg-transparent text-white font-bold text-xs focus:ring-0 focus:outline-none cursor-pointer pr-4"
                        >
                          <option className="text-slate-850" value="Nordic Capital UAE">Nordic Capital UAE Ltd</option>
                          <option className="text-slate-850" value="Al-Sayegh Crossborder">Al-Sayegh Crossborder Holding</option>
                          <option className="text-slate-850" value="Elite Tech Ventures">Elite Tech Ventures LLC</option>
                          {portalActiveCompany !== "Nordic Capital UAE" && portalActiveCompany !== "Al-Sayegh Crossborder" && portalActiveCompany !== "Elite Tech Ventures" && (
                            <option className="text-slate-850" value={portalActiveCompany}>{portalActiveCompany}</option>
                          )}
                        </select>
                      </div>

                      <button
                        id="portal_logout_btn"
                        onClick={() => {
                          setIsPortalLoggedIn(false);
                          setPortalUserEmail("");
                          setPortalRepName("");
                          setPortalRepTitle("");
                        }}
                        className="bg-brand-gold hover:bg-brand-amber text-brand-blue font-bold text-xs px-4 py-3 rounded-xl uppercase tracking-wider font-mono shadow-md transition cursor-pointer self-stretch text-center"
                      >
                        {isAr ? "خروج آمن" : "Secure Log Out"}
                      </button>
                    </div>
                  </div>

              {/* Portal Bento Grid Tabs Panel */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-3 space-y-2">
                  {[
                    { id: "progress", labelEn: "Setup Milestones", labelAr: "مراحل التأسيس", descEn: "Trade License Track", descAr: "تتبع حالة الملف", icon: <Layers size={14} /> },
                    { id: "visas", labelEn: "PRO Residency & Visas", labelAr: "تأشيرات الموظفين والـ PRO", descEn: "MoHRE Clearances", descAr: "تأشيرات الإقامة النشطة", icon: <Users2 size={14} /> },
                    { id: "scanner", labelEn: "Registry Scanner & OCR", labelAr: "ماسح التراخيص الذكي", descEn: "Gemini AI License Parser", descAr: "استخراج بيانات الرخصة", icon: <Camera size={14} /> },
                    { id: "vault", labelEn: "Document Vault", labelAr: "مستودع المستندات الفنية", descEn: "KYC & signed licenses", descAr: "مركز العقود والدراسات", icon: <Lock size={14} /> },
                    { id: "financials", labelEn: "Billing & Compliance", labelAr: "الامتثال والفوترة الموحدة", descEn: "VAT & corporate statements", descAr: "رسوم الهيئات والضرائب", icon: <Receipt size={14} /> },
                    { id: "messages", labelEn: "Direct Boardroom Advisor", labelAr: "المستشار التنفيذي المباشر", descEn: "PRO Liaison chat room", descAr: "غرفة الرسائل والمحاضر", icon: <MessageSquare size={14} /> },
                    { id: "bookings", labelEn: "Schedule Consultation", labelAr: "حجز موعد استثنائي", descEn: "Coordinate review boardroom", descAr: "حجز جلسات فحص الالتزام", icon: <Calendar size={14} /> },
                  ].map(tab => {
                    const isTabActive = portalActiveTab === tab.id;
                    return (
                      <button
                        id={`portal_sidebar_t_${tab.id}`}
                        key={tab.id}
                        onClick={() => setPortalActiveTab(tab.id as any)}
                        className={`w-full p-3.5 rounded-xl border text-left flex items-start gap-3 transition-all cursor-pointer ${
                          isTabActive 
                            ? "bg-brand-blue text-white border-brand-blue shadow-md ring-1 ring-brand-blue/30" 
                            : "bg-white text-slate-700 border-slate-150 hover:bg-slate-50"
                        }`}
                      >
                        <div className={`p-1.5 rounded ${isTabActive ? "bg-white/10 text-brand-gold font-bold" : "bg-slate-50 text-brand-blue"}`}>
                          {tab.icon}
                        </div>
                        <div>
                          <strong className="text-xs block font-bold">{isAr ? tab.labelAr : tab.labelEn}</strong>
                          <span className={`text-[10px] block mt-0.5 leading-tight ${isTabActive ? "text-slate-300" : "text-slate-400"}`}>{isAr ? tab.descAr : tab.descEn}</span>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Tab Window Boardroom Display */}
                <div className="lg:col-span-9 bg-white rounded-2xl border border-slate-150 p-6 shadow-sm min-h-[480px]">
                  
                  {/* TAB: PROGRESS PATH TRACKING */}
                  {portalActiveTab === "progress" && (
                    <div id="portal_tab_progress" className="space-y-6">
                      <SetupProgressionTimeline isAr={isAr} />
                    </div>
                  )}

                  {/* TAB: DOCUMENT OCR SCANNER */}
                  {portalActiveTab === "scanner" && (
                    <div id="portal_tab_scanner" className="space-y-6">
                      <DocumentScanner
                        isAr={isAr}
                        onSaveToVault={(newDoc) => {
                          setVaultDocs(prev => [
                            {
                              id: `doc-${Date.now()}`,
                              ...newDoc
                            },
                            ...prev
                          ]);
                        }}
                      />
                    </div>
                  )}

                  {/* TAB: RESIDENCY AND VISAS */}
                  {portalActiveTab === "visas" && (
                    <div id="portal_tab_visas" className="space-y-6">
                      <div className="border-b border-slate-100 pb-3 flex justify-between items-center">
                        <h2 className="text-sm font-extrabold uppercase text-brand-blue flex items-center gap-1.5">
                          <Users2 size={16} className="text-brand-gold" />
                          {isAr ? "كشف متابعة تأشيرات الموظفين والPRO وكفالة المستثمر" : "MoHRE Residency Visa Clearance Board"}
                        </h2>
                        <button
                          id="visa_urgent_pro_assist_btn"
                          onClick={() => alert("Urgent VIP PRO Support requested. An advisor will contact you within 30 minutes.")}
                          className="text-[9px] font-mono font-bold bg-rose-500 text-white px-2 py-1 rounded cursor-pointer uppercase hover:bg-rose-600"
                        >
                          {isAr ? "طلب دعم عاجل من الـ PRO VIP" : "Request Urgent PRO Sponsor Support"}
                        </button>
                      </div>

                      {/* Visas Grid Card Row */}
                      <div className="space-y-4">
                        {[
                          { name: "Johnathan Doe (Sovereign Partner)", type: "10-Year Golden Visa (Sponsor Elite)", progress: 100, statusEn: "Approved & Stamped", statusAr: "معتمد وتم الختم", detail: "Emirates ID Active" },
                          { name: "Sarah Jenkins (Senior Director)", type: "Executive Residency Permit (Mainland)", progress: 75, statusEn: "Medical Fitness Cleared", statusAr: "تم الفحص الطبي", detail: "Awaiting Biometrics Status" },
                          { name: "Ahmed Al-Mansoori (Public Officer)", type: "Commercial Employee Visa (MoHRE Bound)", progress: 45, statusEn: "Permit Issued", statusAr: "أصدر تصريح العمل", detail: "Status Change Scheduled" },
                          { name: "Yuki Tanaka (Global IT Architect)", type: "Specialist Consultant Visa (E-Commerce)", progress: 10, statusEn: "Awaiting UBO Review", statusAr: "مراجعة المستندات", detail: "Document Pending upload" }
                        ].map((visa, idx) => (
                          <div key={idx} className="p-4 rounded-xl border border-slate-150 space-y-3 bg-slate-50">
                            <div className="flex justify-between items-start">
                              <div>
                                <h4 className="text-xs font-bold text-brand-blue">{visa.name}</h4>
                                <span className="text-[10px] font-mono text-brand-gold block mt-0.5">{visa.type}</span>
                              </div>
                              <div className="text-right">
                                <span className="text-[10px] font-bold text-brand-blue block">{isAr ? visa.statusAr : visa.statusEn}</span>
                                <span className="text-[9px] font-mono text-slate-400 block mt-0.5">{visa.detail}</span>
                              </div>
                            </div>

                            {/* Live status bar progress indicator */}
                            <div className="space-y-1">
                              <div className="flex justify-between items-center text-[10px]">
                                <span className="font-mono text-slate-400">Clearance status</span>
                                <span className="font-mono font-bold text-brand-blue">{visa.progress} %</span>
                              </div>
                              <div className="w-full bg-slate-200 rounded-full h-1.5 overflow-hidden">
                                <div 
                                  className="bg-brand-gold h-full rounded-full transition-all duration-1000" 
                                  style={{ width: `${visa.progress}%` }}
                                ></div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* TAB: DOCUMENT VAULT WITH DYNAMIC SIMULATION */}
                  {portalActiveTab === "vault" && (
                    <div id="portal_tab_vault" className="space-y-6">
                      <div className="border-b border-slate-100 pb-3 flex justify-between items-center">
                        <h2 className="text-sm font-extrabold uppercase text-brand-blue flex items-center gap-1.5">
                          <Lock size={16} className="text-brand-gold" />
                          {isAr ? "مستودع المستندات والملفات الآمن المشفر" : "Interactive Sovereign Document Vault"}
                        </h2>
                        <span className="text-[9px] text-[#2d3748] font-mono bg-emerald-500/10 text-emerald-600 px-2.5 py-0.5 rounded font-bold uppercase">
                          AES-256 Encrypted
                        </span>
                      </div>

                      {/* Real Drag & Drop Simulated Input Panel */}
                      <div 
                        className="p-5 border-2 border-dashed border-slate-250 hover:border-brand-gold rounded-xl transition bg-slate-50/50 text-center space-y-3 cursor-pointer group"
                        onClick={() => {
                          setUploadProgressStatus("clearing");
                          setTimeout(() => {
                            setUploadProgressStatus("progress_40");
                            setTimeout(() => {
                              setUploadProgressStatus("progress_90");
                              setTimeout(() => {
                                const newDocId = `doc-${Date.now()}`;
                                const addedDoc = {
                                  id: newDocId,
                                  name: "Signed_UBO_Declaration_EliteCore_2026.pdf",
                                  category: "UBO Filing",
                                  date: "2026-05-31",
                                  size: "1.2 MB",
                                  status: "Pending",
                                  reviewReason: "Awaiting administrative review and security validation."
                                };
                                setVaultDocs([addedDoc, ...vaultDocs]);
                                setUploadedFileName("Signed_UBO_Declaration_EliteCore_2026.pdf");
                                setUploadProgressStatus("success");
                              }, 600);
                            }, 500);
                          }, 300);
                        }}
                      >
                        <div className="w-12 h-12 bg-white rounded-full border border-slate-150 flex items-center justify-center text-brand-blue mx-auto shadow-sm group-hover:scale-105 transition duration-300">
                          <UploadCloud size={20} className="text-brand-gold" />
                        </div>
                        <div className="text-xs space-y-1">
                          <strong className="block text-brand-blue group-hover:text-brand-gold transition">
                            {isAr ? "اضغط هنا لمحاكاة رفع مستند فني أو رخصة شركة" : "Click to simulate uploading a compliance file to the secure UAE Vault"}
                          </strong>
                          <span className="text-[10px] text-slate-400 block leading-normal">
                            Supports PDF, DOCX, XLS or Passport KYC scans. Files automatically parse security rules parameters.
                          </span>
                        </div>

                        {uploadProgressStatus === "clearing" && (
                          <div className="text-xs font-mono text-brand-blue animate-pulse font-bold">Scanning files for anti-money laundering and corporate compliance...</div>
                        )}
                        {uploadProgressStatus.startsWith("progress_") && (
                          <div className="space-y-1 max-w-xs mx-auto">
                            <div className="flex justify-between text-[10px] font-mono text-slate-500">
                              <span>Encrypting & staging...</span>
                              <span>{uploadProgressStatus === "progress_40" ? "40%" : "90%"}</span>
                            </div>
                            <div className="w-full h-1 bg-slate-200 rounded-full overflow-hidden">
                              <div className="bg-brand-gold h-full rounded-full transition-all" style={{ width: uploadProgressStatus === "progress_40" ? "40%" : "90%" }}></div>
                            </div>
                          </div>
                        )}
                        {uploadProgressStatus === "success" && (
                          <div className="p-2 bg-emerald-500/10 text-emerald-600 rounded text-xs font-bold w-fit mx-auto font-mono flex items-center gap-1.5">
                            ✔ Document parsed! &quot;{uploadedFileName}&quot; permanently appended.
                          </div>
                        )}
                      </div>

                      {/* Documents vault table */}
                      {vaultDocs.some(d => d.status !== "Verified") && (
                        <div className="bg-amber-500/10 border border-brand-gold/30 p-4 rounded-xl flex items-start gap-3 text-brand-blue">
                          <AlertCircle size={18} className="text-brand-gold shrink-0 mt-0.5 animate-pulse" />
                          <div className="space-y-1">
                            <h4 className="text-xs font-bold font-sans">
                              {isAr ? "مستندات معلقة بانتظار الاعتماد والمطابقة الفيدرالية" : "Staged Uploads Awaiting Executive Review"}
                            </h4>
                            <p className="text-[11px] text-slate-500 leading-normal max-w-2xl font-sans">
                              {isAr
                                ? "لديكم مستندات قيد التدقيق لدى المنصة. يمكنك الانتقال إلى 'لوحة التحكم التنفيذية' (أعلى اليسار) لمحاكاة وتصديق السجلات التأسيسية لتصبح معتمدة فوراً وتحديث الأسباب."
                                : "Your staged corporate records are undergoing compliance vetting. You can switch to the Admin Panel workspace (top-right of screen by clicking 'Corporate Ingress In' / Admin toggle) to act as administrative auditor and instantly verify or customize audit reasons."}
                            </p>
                          </div>
                        </div>
                      )}

                      <div className="overflow-x-auto">
                        <table className="w-full text-[11px] text-left border-collapse">
                          <thead>
                            <tr className="bg-slate-100 uppercase text-[9px] font-mono font-bold tracking-wider text-slate-500">
                              <th className="p-3">{isAr ? "اسم الملف" : "Sovereign Document Name"}</th>
                              <th className="p-3">{isAr ? "التصنيف" : "Class Category"}</th>
                              <th className="p-3">{isAr ? "تاريخ الرفع" : "Uploaded Stamp"}</th>
                              <th className="p-3">{isAr ? "الحجم" : "Size"}</th>
                              <th className="p-3">{isAr ? "الحالة والتدقيق" : "Verification Status & Notes"}</th>
                              <th className="p-3 text-right">{isAr ? "خيارات ومعاينة" : "Actions / Preview"}</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100">
                            {vaultDocs.map(doc => (
                              <tr key={doc.id} className="hover:bg-slate-50 transition font-sans">
                                <td className="p-3 text-brand-blue font-bold flex items-center gap-1.5 font-sans">
                                  <FileText size={14} className="text-slate-400" />
                                  {doc.name}
                                </td>
                                <td className="p-3 text-slate-500 uppercase font-mono text-[9px] font-extrabold">{doc.category}</td>
                                <td className="p-3 text-slate-400 font-mono">{doc.date}</td>
                                <td className="p-3 text-slate-400 font-mono">{doc.size}</td>
                                <td className="p-3 align-top">
                                  <div className="space-y-1">
                                    <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[9px] font-bold font-mono border ${
                                      doc.status === "Verified" 
                                        ? "bg-emerald-500/10 text-emerald-600 border-emerald-500/20" 
                                        : doc.status === "Under Review"
                                        ? "bg-purple-500/10 text-purple-600 border-purple-500/20"
                                        : "bg-amber-500/10 text-amber-600 border-amber-500/20"
                                    }`}>
                                      <span className={`w-1 h-1 rounded-full ${
                                        doc.status === "Verified" 
                                          ? "bg-emerald-500" 
                                          : doc.status === "Under Review"
                                          ? "bg-purple-500"
                                          : "bg-amber-500"
                                      }`}></span>
                                      {doc.status}
                                    </span>
                                    {doc.status !== "Verified" && doc.reviewReason && (
                                      <div className="text-[10px] bg-slate-50 border border-slate-150 rounded p-2 max-w-xs mt-1 shadow-sm flex items-start gap-1">
                                        <Clock size={11} className="text-brand-gold shrink-0 mt-0.5" />
                                        <div className="space-y-0.5">
                                          <strong className="block text-[8px] uppercase tracking-wider font-bold text-slate-400">
                                            {isAr ? "ملاحظة التدقيق:" : "Audit Insight Notes:"}
                                          </strong>
                                          <p className="leading-normal text-slate-500 italic font-sans font-medium text-[9px]">
                                            {doc.reviewReason}
                                          </p>
                                        </div>
                                      </div>
                                    )}
                                  </div>
                                </td>
                                <td className="p-3 text-right whitespace-nowrap align-middle">
                                  <button
                                    id={`preview_btn_${doc.id}`}
                                    onClick={() => setPreviewDoc(doc)}
                                    className="px-2.5 py-1.5 rounded bg-brand-blue hover:bg-brand-blue/90 text-white border border-brand-blue/10 text-[9px] font-mono font-bold uppercase transition inline-flex items-center gap-1.5 cursor-pointer shadow-sm hover:shadow"
                                  >
                                    <Eye size={11} />
                                    {isAr ? "معاينة الملف" : "Preview PDF"}
                                  </button>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}

                  {/* TAB: SECURE COMPLIANCE & BILLING */}
                  {portalActiveTab === "financials" && (
                    <div id="portal_tab_financials" className="space-y-6">
                      <div className="border-b border-slate-100 pb-3 flex justify-between items-center">
                        <h2 className="text-sm font-extrabold uppercase text-brand-blue flex items-center gap-1.5">
                          <Receipt size={16} className="text-brand-gold" />
                          {isAr ? "التقارير والمطالبات الضريبية والفوترة الموحدة للمنشأة" : "Federal Compliance, VAT & Boardroom Retainers"}
                        </h2>
                        <span className="text-[10px] font-mono bg-brand-gold/10 text-brand-blue px-2 py-0.5 rounded font-bold">2 Outstanding Invoices</span>
                      </div>

                      {/* Compliance grid item list */}
                      <div className="space-y-4">
                        {[
                          { id: "inv-110", item: "Trade License Annual DED Government Renewal Fee", qty: 1, cost: 12000, date: "Due: June 25, 2026", status: "Unpaid" },
                          { id: "inv-111", item: "Post-incorporation Corporate Tax Registered Advisory Retainer", qty: 1, cost: 3500, date: "Due: June 30, 2026", status: "Unpaid" },
                          { id: "inv-109", item: "Public Relations Officer (PRO) Notary Public Cleared Deposit", qty: 1, cost: 1250, date: "Paid: May 15, 2026", status: "Paid" }
                        ].map((invoice, i) => {
                          const isUnpaid = invoice.status === "Unpaid";
                          return (
                            <div key={i} className="p-4 border border-slate-150 rounded-xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-slate-50">
                              <div className="space-y-1">
                                <span className="text-[9px] bg-slate-200 text-slate-500 font-mono px-1.5 py-0.5 rounded">{invoice.id}</span>
                                <h4 className="text-xs font-bold text-brand-blue leading-tight">{invoice.item}</h4>
                                <span className="text-[10px] text-slate-400 font-mono">{invoice.date}</span>
                              </div>

                              <div className="flex items-center gap-4 text-right w-full md:w-auto justify-between md:justify-end">
                                <div className="font-mono text-left md:text-right">
                                  <strong className="text-xs font-bold text-brand-blue block">AED {invoice.cost.toLocaleString()}</strong>
                                  <span className="text-[9px] text-slate-400 block">{invoice.qty} {isAr ? "خدمات مخصصة" : "service slot"}</span>
                                </div>

                                {isUnpaid ? (
                                  <button
                                    id={`pay_secure_invoice_btn_${invoice.id}`}
                                    onClick={() => {
                                      alert(`Sovereign UAE payment gateway connected safely. Total AED ${invoice.cost.toLocaleString()} processed in standard escrow test successfully!`);
                                    }}
                                    className="bg-brand-gold hover:bg-brand-amber text-brand-blue font-bold px-3 py-1.5 rounded text-[10px] uppercase tracking-wider font-mono shadow cursor-pointer"
                                  >
                                    {isAr ? "سداد الآن" : "Pay Securely Online"}
                                  </button>
                                ) : (
                                  <span className="bg-emerald-500/10 text-emerald-600 font-bold px-3 py-1 rounded text-[10px] uppercase font-mono">
                                    {isAr ? "تم الدفع" : "Approved"}
                                  </span>
                                )}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* TAB: SECURE ADVISOR CHAT - WITH TEAM INTERACTION SCRIPT */}
                  {portalActiveTab === "messages" && (
                    <div id="portal_tab_messages" className="space-y-4">
                      <div className="border-b border-slate-100 pb-2 flex justify-between items-center">
                        <h2 className="text-sm font-extrabold uppercase text-brand-blue flex items-center gap-1.5">
                          <MessageSquare size={16} className="text-brand-gold animate-bounce" />
                          {isAr ? "التواصل الآمن والمشفر مع فريق العمل والاستشاريين" : "Encrypted Boardroom Chat Box"}
                        </h2>
                        <span className="text-[9px] text-[#2d3748] font-mono bg-teal-500/10 text-teal-600 px-2.5 py-0.5 rounded font-bold uppercase">
                          Dedicated Liaison Active
                        </span>
                      </div>

                      {/* Chat messages viewport */}
                      <div className="h-64 overflow-y-auto border border-slate-100 rounded-xl p-4 space-y-3 bg-slate-50 font-sans">
                        {portalMessageThread.map((msg, idx) => {
                          const isAdvisor = msg.sender === "advisor";
                          return (
                            <div 
                              key={idx} 
                              className={`flex flex-col max-w-[80%] ${isAdvisor ? "mr-auto items-start" : "ml-auto items-end"}`}
                            >
                              <span className="text-[9px] text-slate-400 font-mono mb-0.5 uppercase tracking-wider block">
                                {isAdvisor ? "Elite PRO Advisor Team" : "You (Client Partner)"}
                              </span>
                              <div className={`p-3 rounded-2xl text-xs leading-normal font-sans text-left ${
                                isAdvisor 
                                  ? "bg-brand-blue text-white rounded-tl-none" 
                                  : "bg-brand-gold text-brand-blue rounded-tr-none font-bold shadow-sm"
                              }`}>
                                {msg.text}
                              </div>
                              <span className="text-[8px] text-slate-400 font-mono block mt-1">{msg.time}</span>
                            </div>
                          );
                        })}
                      </div>

                      {/* Chat direct feedback action fields */}
                      <form 
                        id="portal_advisor_chat_form"
                        onSubmit={e => {
                          e.preventDefault();
                          if (!msgInput.trim()) return;

                          const newMsg = { sender: "client", text: msgInput, time: "Just Now" };
                          const currentThread = [...portalMessageThread, newMsg];
                          setPortalMessageThread(currentThread);
                          const userText = msgInput;
                          setMsgInput("");

                          // Dynamic instant advisor answers script matching profile status
                          setTimeout(() => {
                            let responseText = isAr 
                              ? `مرحباً، لقد تم استلام استفساركم: "${userText}". أقوم حالياً بتدقيق المعاملة مع الهيئات المختصة وسأوافيك بالتحديث مباشرة.`
                              : `Thank you for reaching out. We have logged your request securely. I am checking on this immediately with our ministerial liaison partners.`;
                            
                            const textLower = userText.toLowerCase();
                            const activeCoLower = portalActiveCompany.toLowerCase();
                            
                            if (activeCoLower.includes("nordic")) {
                              if (textLower.includes("ubo") || textLower.includes("owner")) {
                                responseText = isAr
                                  ? `مرحباً ديرك، لقد راجعت نموذج المستفيد الحقيقي (UBO) الخاص بـ Nordic Capital. البيانات مكتملة، وسيقوم ممثلنا في دائرة التنمية الاقتصادية باعتمادها قبل الساعة 5 مساءً.`
                                  : "Yes Dirk, I see you submitted the signed UBO form. I am reviewing the corporate structure file now. If verified, we will register it with the DED desk before 5 PM.";
                              } else if (textLower.includes("tax") || textLower.includes("aud") || textLower.includes("exempt")) {
                                responseText = isAr
                                  ? `بالنسبة لطلب الإعفاء من ضريبة الشركات لـ Nordic Capital، يرجى مراجعة علامة تبويب التقارير المالية لجدولة جلسة التدقيق مع الهيئة الاتحادية للضرائب.`
                                  : "Excellent inquiry. Regarding your corporate tax exemption status, we should submit your statement directly inside the Federal Tax Authority (FTA) portal. Let's arrange a brief review session.";
                              } else if (textLower.includes("ejari") || textLower.includes("lease") || textLower.includes("office")) {
                                responseText = isAr
                                  ? `عقد إيجاري الخاص بالمنشأة (مكتب 408) نشط وموثق لدى بلدية دبي. نحن نوظف هذا القيد لتسجيل ملاءة تأشيرات الموظفين الآن.`
                                  : "Your Ejari tenancy setup (Office 408) is secure and fully logged. We are currently mapping this tenancy coordinate to bypass MoHRE recruitment quota ceilings.";
                              } else {
                                responseText = isAr
                                    ? `أهلاً ديرك، لقد أرسلت طلبك إلى قسم المعاملات. نحن نتابع خطة تسجيل عقود تأجير المكاتب وحالة الموافقة سريعة. - المستشار ${portalAdvisor.name}`
                                    : `Hi Dirk, I have dispatched your request to our DED mainland liaison Desk. We expect stage 4 (Ejari office Tenancy contract) to clear shortly. Please let me know if you need anything else! - ${portalAdvisor.name}`;
                              }
                            } else if (activeCoLower.includes("sayegh")) {
                              if (textLower.includes("signature") || textLower.includes("sign") || textLower.includes("uae pass")) {
                                responseText = isAr
                                  ? `مرحباً حسن، لقد قمت بإرسال رابط توثيق عقد التأسيس من كاتب العدل مباشرة لهويتك الرقمية UAE Pass. يرجى مصادقة الطلب فوراً.`
                                  : "Marhaban Hassan. I've sent the MoA signature link directly to your UAE Pass. Please check your smartphone app and approve the request.";
                              } else if (textLower.includes("audit") || textLower.includes("security") || textLower.includes("aml")) {
                                responseText = isAr
                                  ? `أهلاً حسن. نجري حالياً تدقيق السجل الفيدرالي لمكافحة غسيل الأموال (AML) مع المكتب التنفيذي. العملية تستغرق عادة يومين عمل لتأمين الموافقة بالكامل.`
                                  : "We are currently conducting the Federal Security Audit and AML verification checks. The Executive Office typically resolves custom files in under 48 hours.";
                              } else {
                                responseText = isAr
                                  ? `أهلاً حسن، نحن نتابع تدقيق الموافقة الأمنية لشركة الصايغ بنشاط. سأرسل لك إشعاراً فور منح الموافقة الفيدرالية. - المستشارة ${portalAdvisor.name}`
                                  : `Ahlan Hassan, we are tracking your Federal Security Audit. I am personally overseeing the background AML review. I will ping you the moment security clearance is granted. - ${portalAdvisor.name}`;
                              }
                            } else if (activeCoLower.includes("tech")) {
                              if (textLower.includes("pay") || textLower.includes("fee") || textLower.includes("voucher") || textLower.includes("invoice")) {
                                responseText = isAr
                                  ? `أهلاً مايا، بمجرد أن يقوم المدير المالي بسداد قسيمة الرسوم المعلقة (بقيمة 8,500 درهم) في بوابة الدفع المؤمنة، ستصدر رخصة مدينة ميدان فوراً!`
                                  : "Great Maya, once your CFO completes the payment voucher check on the financials tab, the Meydan Freezone registry will instantly generate your digital gold license file! I will notify you as soon as it clears.";
                              } else if (textLower.includes("license") || textLower.includes("print")) {
                                responseText = isAr
                                  ? `الرخصة شبه جاهزة وصدرت الموافقة المبدئية من المنطقة الحرة. وبمجرد سداد الرسوم سنطبع الرخصة مع شهادة الانتساب للغرفة.`
                                  : "The preliminary freezone license has been approved. The system is just waiting for the voucher clearance to issue your gold-stamped digital credential.";
                              } else {
                                responseText = isAr
                                  ? `مرحباً مايا، نحن بصدد إنهاء الخطوات النهائية لـ Elite Tech Ventures. فريق الهجرة التابع لنا مستعد لإصدار بطاقة المنشأة وتأشيرات الموظفين الفورية. - المستشار ${portalAdvisor.name}`
                                  : `Hi Maya, Salim here. We are finalizing your Elite Tech setup procedures. Our PRO advisor team is standing by to deliver your physical license folder. Let me know if you have any questions! - ${portalAdvisor.name}`;
                              }
                            }
                            
                            setPortalMessageThread(prev => [...prev, {
                              sender: "advisor",
                              text: responseText,
                              time: "Just Now"
                            }]);
                          }, 1200);
                        }}
                        className="flex gap-2"
                      >
                        <input
                          id="portal_chat_message_input"
                          type="text"
                          value={msgInput}
                          onChange={e => setMsgInput(e.target.value)}
                          placeholder={isAr ? "اكتب استفساراً بخصوص الرخصة، التوطين، أو الفحص الأمني..." : "Message your dedicated corporate consultant advisor directly..."}
                          className="flex-grow p-3 rounded-xl border border-slate-200 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-brand-gold focus:ring-1 focus:ring-brand-gold"
                        />
                        <button
                          id="portal_chat_send_btn"
                          type="submit"
                          className="bg-brand-blue hover:bg-brand-slate text-white text-xs font-bold px-5 py-3 rounded-xl uppercase tracking-wider transition shadow cursor-pointer"
                        >
                          {isAr ? "إرسال" : "Dispatch"}
                        </button>
                      </form>
                    </div>
                  )}

                  {/* TAB: EXPERT CONSULTATION BOOKING TRACKER */}
                  {portalActiveTab === "bookings" && (
                    <div id="portal_tab_bookings" className="space-y-6">
                      <div className="border-b border-slate-100 pb-3 flex justify-between items-center font-display">
                        <h2 className="text-sm font-extrabold uppercase text-brand-blue flex items-center gap-1.5">
                          <Calendar size={16} className="text-brand-gold" />
                          {isAr ? "حجز جلسات مراجعة الحظر وفحص الهياكل الضريبية" : "Verified Executive Corporate Appointments"}
                        </h2>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="p-4 border border-brand-gold/30 bg-brand-blue/5 rounded-xl space-y-3">
                          <span className="text-[9px] bg-brand-gold text-brand-blue font-mono px-2 py-0.5 rounded font-bold uppercase">Corporate Strategy View</span>
                          <h4 className="text-xs font-bold text-brand-blue">{isAr ? "دراسة هيكل الشراكة الدولي والضرائب" : "DED Mainland Restructuring & Tax Review"}</h4>
                          <p className="text-[10px] text-slate-500 leading-relaxed font-sans">{isAr ? "جلسة مع كبير مستشاري الهيئة لضبط هيكلة الفروع وتجنب ضريبة الشركات 9٪." : "High-density legal review mapping cross-border tax exemption loops with certified advisers."}</p>
                          
                          <div className="border-t border-slate-100 pt-3 text-[10px] font-mono text-slate-400 space-y-1">
                            <div>Date: June 15, 2026 at 10:00 AM DST</div>
                            <div>Advisor: Mr. Robert Vance (Director of Corporate Structural Tax)</div>
                          </div>
                        </div>

                        <div className="p-4 border border-slate-150 rounded-xl space-y-3 bg-slate-50/50 flex flex-col justify-between">
                          <div className="space-y-1">
                            <h4 className="text-xs font-bold text-brand-blue">{isAr ? "تحتاج لحجز موعد استشاري جديد؟" : "Want to schedule an urgent boardroom review?"}</h4>
                            <p className="text-[10px] text-slate-500 leading-relaxed font-sans">{isAr ? "اختر موعداً يناسبك مع الـ PRO وفريق تيسير الهجرة للحصول على كشف التراخيص." : "Connect directly with our MoHRE or JAFZA ministerial desk liaison to clear complex files."}</p>
                          </div>

                          <button
                            id="portal_schedule_meeting_trigger"
                            onClick={() => setShowBookingModal(true)}
                            className="bg-brand-blue hover:bg-brand-slate text-white text-xs font-bold py-2 px-4 rounded w-fit transition shadow cursor-pointer uppercase"
                          >
                            {isAr ? "احجز جلسة استثنائية فوراً" : "Request Boardroom Access Slot"}
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                </div>
              </div>
            </motion.div>
          )}

          {/* VIEW: CONTACT US / CONSULTATION OFFICE */}
          {activePage === "contact" && !selectedService && (
            <motion.div
              key="contact_office"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="max-w-6xl mx-auto px-6 py-12 space-y-12"
            >
              <div className="text-center space-y-2 mb-8">
                <h1 className="text-2xl font-display font-bold text-brand-blue">{isAr ? "اتصل بمكتب الاستشارات الرئيسي لدينا بوسط دبي" : "Direct Corporate Communications Desk"}</h1>
                <p className="text-xs text-slate-500">{isAr ? "تكلم معنا هاتفياً أو قم بزيارة جناحنا بالقرب من شارع الشيخ زايد." : "Connect securely with our commercial advisors."}</p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                
                {/* Physical markers */}
                <div className="lg:col-span-4 space-y-6 text-[#1e293b]">
                  <div className="bg-white p-6 rounded-xl border border-slate-200 space-y-4">
                    <h3 className="text-sm font-bold font-display text-brand-blue">{isAr ? "الموقع ومعلومات الاتصال" : "Downtown Dubai Head Office"}</h3>
                    
                    <div className="space-y-4 text-xs">
                      <div className="flex gap-3">
                        <MapPin className="text-brand-gold shrink-0" size={18} />
                        <div>
                          <strong>{isAr ? "العنوان بالتفصيل:" : "Office coordinates:"}</strong>
                          <span className="block text-slate-500 mt-1 leading-relaxed">{isAr ? settings?.addressAr : settings?.addressEn}</span>
                        </div>
                      </div>

                      <div className="flex gap-3">
                        <Phone className="text-brand-gold shrink-0" size={18} />
                        <div>
                          <strong>{isAr ? "الخط الساخن:" : " Hotline Phone:"}</strong>
                          <span className="block text-slate-500 mt-1 font-mono">{settings?.phone}</span>
                        </div>
                      </div>

                      <div className="flex gap-3">
                        <Mail className="text-brand-gold shrink-0" size={18} />
                        <div>
                          <strong>{isAr ? "البريد الإلكتروني المباشر:" : "Corporate Inbox:"}</strong>
                          <span className="block text-slate-500 mt-1 font-mono">{settings?.email}</span>
                        </div>
                      </div>
                    </div>

                    {/* Dynamic WhatsApp QR Code section */}
                    <div 
                      id="contact_page_whatsapp_qr_block" 
                      className="border-t border-slate-150 pt-4 max-[375px]:pt-3 flex items-center gap-4 max-[375px]:gap-2.5 relative cursor-default"
                      onMouseEnter={() => setQrBlockHovered(true)}
                      onMouseLeave={() => setQrBlockHovered(false)}
                    >
                      {/* Success Toast Animation Overlay inside #contact_page_whatsapp_qr_block */}
                      <AnimatePresence>
                        {contactScanSuccess && (
                          <motion.div
                            initial={{ opacity: 0, scale: 0.9, y: 8 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: -8 }}
                            transition={{ duration: 0.2 }}
                            className="absolute right-0 bottom-full mb-2.5 p-2.5 bg-slate-900/95 dark:bg-emerald-950/95 border border-emerald-500/30 rounded-xl shadow-lg z-35 text-[10.5px] text-emerald-400 flex items-center gap-2 max-w-[240px] border-l-4 border-l-emerald-500"
                          >
                            <Check size={14} className="text-emerald-400 shrink-0 animate-bounce" />
                            <div>
                              <strong className="block text-slate-100 font-bold text-[10px] uppercase tracking-wide leading-none mb-0.5">
                                {isAr ? "تم تسجيل الاتصال ✓" : "Scan Registered ✓"}
                              </strong>
                              <span className="text-[8.5px] text-slate-400 block leading-tight">
                                {isAr ? "تم تشغيل الرنين بنجاح" : "Audio response played"}
                              </span>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>

                      {/* High-Visibility QR Scanning Instructional Overlay */}
                      <AnimatePresence>
                        {(qrBlockHovered || showScanHelp) && (
                          <motion.div
                            id="qr_scan_help_popover"
                            initial={{ opacity: 0, scale: 0.95, y: 10 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 10 }}
                            transition={{ duration: 0.2 }}
                            className="absolute left-0 right-0 bottom-full mb-3 p-4 bg-slate-900 text-white rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.3)] z-40 border border-slate-800 flex flex-col gap-3 border-l-4 border-l-brand-gold"
                          >
                            <div className="flex items-center justify-between border-b border-slate-850 pb-2">
                              <span className="font-bold text-brand-gold flex items-center gap-2 text-xs uppercase tracking-wider font-display">
                                <QrCode size={16} className="text-brand-gold animate-pulse shrink-0" />
                                {isAr ? "دليل مسح الرمز السريع" : "Quick QR Scanning Guide"}
                              </span>
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setShowScanHelp(false);
                                  setQrBlockHovered(false);
                                }}
                                className="text-slate-400 hover:text-white focus:outline-none cursor-pointer p-1 rounded hover:bg-slate-850 transition-colors"
                                aria-label="Close help"
                              >
                                <X size={14} />
                              </button>
                            </div>

                            <div className="space-y-2.5">
                              {/* Step 1 */}
                              <div className="flex items-start gap-3 p-2 bg-slate-850 rounded-xl border border-slate-800/60 hover:border-brand-gold/30 transition-all duration-200">
                                <div className="text-brand-gold bg-brand-gold/10 p-2 rounded-lg shrink-0 border border-brand-gold/20 flex items-center justify-center">
                                  <Camera size={18} className="text-brand-gold shrink-0" />
                                </div>
                                <div className="space-y-0.5">
                                  <h4 className="text-[11.5px] font-bold text-slate-100 font-sans">
                                    {isAr ? "١. افتح الكاميرا" : "1. Open Camera"}
                                  </h4>
                                  <p className="text-[10px] text-slate-400 leading-normal">
                                    {isAr ? "افتح تطبيق الكاميرا الافتراضي على هاتفك الذكي." : "Launch the standard camera application on your device."}
                                  </p>
                                </div>
                              </div>

                              {/* Step 2 */}
                              <div className="flex items-start gap-3 p-2 bg-slate-850 rounded-xl border border-slate-800/60 hover:border-cyan-400/30 transition-all duration-200">
                                <div className="text-cyan-400 bg-cyan-400/10 p-2 rounded-lg shrink-0 border border-cyan-400/20 flex items-center justify-center">
                                  <Smartphone size={18} className="text-cyan-400 shrink-0" />
                                </div>
                                <div className="space-y-0.5">
                                  <h4 className="text-[11.5px] font-bold text-slate-100 font-sans">
                                    {isAr ? "٢. وجّه العدسة" : "2. Point & Align"}
                                  </h4>
                                  <p className="text-[10px] text-slate-400 leading-normal">
                                    {isAr ? "وجّه الكاميرا مباشرة نحو الرمز المربع من مسافة مناسبة." : "Aim the lens clearly at the QR code from a comfortable distance."}
                                  </p>
                                </div>
                              </div>

                              {/* Step 3 */}
                              <div className="flex items-start gap-3 p-2 bg-slate-850 rounded-xl border border-slate-800/60 hover:border-emerald-400/30 transition-all duration-200">
                                <div className="text-emerald-400 bg-emerald-400/10 p-2 rounded-lg shrink-0 border border-emerald-400/20 flex items-center justify-center">
                                  <MessageSquare size={18} className="text-emerald-400 shrink-0" />
                                </div>
                                <div className="space-y-0.5">
                                  <h4 className="text-[11.5px] font-bold text-slate-100 font-sans">
                                    {isAr ? "٣. انقر للاتصال" : "3. Tap to Connect"}
                                  </h4>
                                  <p className="text-[10px] text-slate-400 leading-normal">
                                    {isAr ? "انقر على الرابط المنبثق على شاشتك لبدء محادثة فورية." : "Click the pop-up link to start your encrypted WhatsApp session."}
                                  </p>
                                </div>
                              </div>
                            </div>

                            <div className="pt-2 text-[9px] text-slate-400 font-mono text-center border-t border-slate-850 flex items-center justify-center gap-1.5">
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                              {isAr ? "يدعم جميع هواتف آبل وأندرويد الذكية تلقائياً" : "Standard support for iOS & Android without extra apps"}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>

                      <div className="relative shrink-0">
                        <div 
                          onMouseEnter={() => {
                            setQrCardHovered(true);
                            playLaserSweepSound();
                          }}
                          onMouseLeave={() => setQrCardHovered(false)}
                          onClick={handleContactScanMock}
                          title={isAr ? "انقر لمحاكاة مسح الكود واختبار الصوت" : "Click to simulate scan and test complete audio UX"}
                          className="bg-slate-50 p-1.5 max-[375px]:p-1 rounded-xl hover:rounded-2xl border border-slate-100 text-center relative shadow-sm shrink-0 cursor-pointer group hover:border-brand-gold/60 hover:shadow-[0_0_15px_rgba(197,160,89,0.35)] transition-all duration-300 overflow-hidden gold-pulse-animation flex flex-col items-center gap-1"
                        >
                          <img 
                            src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(whatsappUrl)}&color=0f172a&bgcolor=f8fafc`}
                            alt="Advisory Desk QR Code"
                            className="w-16 h-16 max-[375px]:w-12 max-[375px]:h-12 bg-white border border-slate-200 p-0.5 rounded object-contain transition-transform duration-300 group-hover:scale-105"
                            referrerPolicy="no-referrer"
                          />
                          
                          {/* Live Scan Verification Status Badge */}
                          <div id="live_scan_status_badge" className="mt-1 border-t border-slate-200/50 pt-1 w-full flex flex-col items-center pointer-events-none select-none">
                            <span className="text-[5.5px] text-slate-400 font-semibold tracking-wider uppercase scale-90 origin-center leading-none">
                              {isAr ? "حالة التحقق المباشر" : "Live Scan Status"}
                            </span>
                            <div className="flex items-center gap-1 mt-0.5">
                              <span className={`w-1 h-1 rounded-full ${qrCardHovered ? "bg-emerald-500 animate-ping" : "bg-slate-300"}`}></span>
                              <span className={`text-[6.5px] font-mono tracking-wider font-bold uppercase transition duration-200 ${qrCardHovered ? "text-emerald-500" : "text-slate-400"}`}>
                                {qrCardHovered ? (isAr ? "نشط" : "Active") : (isAr ? "استعداد" : "Standby")}
                              </span>
                            </div>
                          </div>
                          
                          {/* Interactive scanning laser line */}
                          <div className="scanner-laser" />
                          
                          {/* Audio scan completed prompt */}
                          <AnimatePresence>
                            {contactScanSuccess && (
                              <motion.div 
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                className="absolute inset-0 bg-emerald-500/95 flex flex-col items-center justify-center text-white"
                              >
                                <Volume2 size={16} className="animate-bounce mb-0.5 text-white" />
                                <span className="text-[7.5px] font-mono font-black tracking-wider uppercase text-white leading-none">
                                  {isAr ? "تم المسح!" : "SCANNED ✓"}
                                </span>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>

                        {/* Audio Feedback Quick Mute/Unmute Toggle */}
                        <button
                          type="button"
                          onClick={handleToggleAudioFeedback}
                          className={`absolute -bottom-1 -right-1 z-30 p-1 rounded-full border shadow-sm transition-all duration-200 cursor-pointer flex items-center justify-center ${
                            settings?.enableQrAudioFeedback !== false
                              ? "bg-white border-slate-200 text-slate-700 hover:text-brand-gold hover:border-brand-gold/50"
                              : "bg-rose-500 border-rose-500 text-white hover:bg-rose-600 hover:border-rose-600"
                          }`}
                          title={settings?.enableQrAudioFeedback !== false ? (isAr ? "كتم صوت مسح الرمز" : "Mute scan audio feedback") : (isAr ? "تشغيل صوت مسح الرمز" : "Unmute scan audio feedback")}
                        >
                          {settings?.enableQrAudioFeedback !== false ? (
                            <Volume2 size={9} className="animate-pulse" />
                          ) : (
                            <VolumeX size={9} />
                          )}
                        </button>
                      </div>
                      <div className="space-y-1 max-[375px]:space-y-0.5 text-xs">
                        <div className="flex items-center gap-1.5 relative">
                          <strong className="text-brand-blue text-[11px] max-[375px]:text-[10px] font-sans font-bold flex items-center gap-1.5 leading-none">
                            <span className={`${contactScanSuccess ? "bg-emerald-400 scale-[1.3] animate-ping" : "bg-emerald-500 animate-pulse"} w-1.5 h-1.5 rounded-full inline-block shrink-0 transition-transform`}></span>
                            {isAr ? "مستشار واتساب فوري" : "WhatsApp Quick Connect"}
                          </strong>
                          <button
                            id="btn_how_to_scan"
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setShowScanHelp(!showScanHelp);
                            }}
                            className="inline-flex items-center text-slate-400 hover:text-brand-gold transition-colors duration-150 focus:outline-none cursor-pointer"
                            title={isAr ? "كيفية مسح الرمز" : "How to scan this code"}
                          >
                            <HelpCircle size={12} className="shrink-0" />
                          </button>
                        </div>
                        <p className="text-[10px] max-[375px]:text-[9px] text-slate-500 leading-normal">
                          {contactScanSuccess 
                            ? (isAr ? "تم إرسال نغمة التشخيص الصوتي بنجاح!" : "Diagnostics audio chime synthesizer verified successfully!")
                            : (isAr ? "وجه الكاميرا لمسح الرمز والاستماع للرنين الفوري." : "Point camera to scan or click the code to simulate/test audio feedback.")
                          }
                        </p>
                        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 pt-0.5">
                          <a 
                            id="qr_whatsapp_action_link_clickable"
                            href={whatsappUrl}
                            target="_blank"
                            referrerPolicy="no-referrer"
                            onClick={handleContactScanMock}
                            className="text-[10px] max-[375px]:text-[9px] text-emerald-600 hover:text-emerald-700 font-semibold underline block font-mono"
                          >
                            {contactScanSuccess 
                              ? (isAr ? "جاري التوجيه للدردشة الموثقة... ✓" : "Advancing to direct liaison... ✓")
                              : (isAr ? "أو انقر للمتابعة المباشرة ←" : "Or tap to open directly ←")
                            }
                          </a>
                          <span className="text-[10px] text-slate-300 font-light select-none">|</span>
                          <button
                            id="btn_schedule_consultation"
                            type="button"
                            onClick={handleScheduleConsultation}
                            className="text-[10px] text-emerald-600 hover:text-emerald-700 font-semibold flex items-center gap-1 transition-colors duration-150 focus:outline-none cursor-pointer"
                            title={isAr ? "جدولة استشارة وإضافة للتقويم" : "Schedule direct consultation on your calendar"}
                          >
                            <Calendar size={11} className="shrink-0 text-emerald-600" />
                            <span>{isAr ? "جدولة استشارة" : "Schedule Consultation"}</span>
                          </button>
                          <span className="text-[10px] text-slate-300 font-light select-none">|</span>
                          <button
                            id="btn_copy_whatsapp_link"
                            type="button"
                            onClick={handleCopyWhatsappLink}
                            className="text-[10px] text-brand-gold hover:text-amber-500 font-semibold flex items-center gap-1 transition-colors duration-150 focus:outline-none cursor-pointer"
                            title={isAr ? "نسخ الرابط المباشر للدردشة" : "Copy direct chat link to clipboard"}
                          >
                            {linkCopied ? (
                              <>
                                <Check size={11} className="text-emerald-500 shrink-0" />
                                <span className="text-emerald-500 font-bold">{isAr ? "تم النسخ!" : "Link Copied!"}</span>
                              </>
                            ) : (
                              <>
                                <Copy size={11} className="shrink-0" />
                                <span>{isAr ? "نسخ الرابط" : "Copy Link"}</span>
                              </>
                            )}
                          </button>
                          <span className="text-[10px] text-slate-300 font-light select-none">|</span>
                          <button
                            id="btn_share_via_whatsapp"
                            type="button"
                            onClick={handleShareViaWhatsApp}
                            className="text-[10px] text-emerald-600 hover:text-emerald-700 font-semibold flex items-center gap-1 transition-colors duration-150 focus:outline-none cursor-pointer"
                            title={isAr ? "مشاركة الرابط والموقع عبر الواتساب للزملاء" : "Share current page details and link via WhatsApp with colleagues"}
                          >
                            <Share2 size={11} className="shrink-0 text-emerald-600" />
                            <span>{isAr ? "مشاركة عبر الواتساب" : "Share via WhatsApp"}</span>
                          </button>
                          <span className="text-[10px] text-slate-300 font-light select-none">|</span>
                          <button
                            id="btn_save_contact_vcard"
                            type="button"
                            onClick={handleDownloadVCard}
                            className="text-[10px] text-[#0f172a] hover:text-[#1e293b] dark:text-brand-gold dark:hover:text-amber-500 font-semibold flex items-center gap-1 transition-colors duration-150 focus:outline-none cursor-pointer"
                            title={isAr ? "حفظ بيانات الاتصال في الهاتف" : "Save contact details to phone"}
                          >
                            <UserPlus size={11} className="shrink-0 text-[#0f172a] dark:text-brand-gold" />
                            <span>{isAr ? "حفظ جهة الاتصال للهاتف" : "Save Contact to Phone"}</span>
                          </button>
                        </div>

                        {/* Social proof live counter with Scan History Link */}
                        <div className="text-[9px] text-slate-400 font-mono mt-1 flex flex-wrap items-center gap-1.5 pt-0.5 border-t border-slate-100">
                          <div className="flex items-center gap-1">
                            <span className="text-emerald-600 font-bold px-1.5 py-0.5 bg-emerald-500/10 rounded animate-pulse">
                              {scanCount.toLocaleString()}
                            </span>
                            <span>{isAr ? "استشارة موثقة للجوال نشطة الآن" : "successful connects logged"}</span>
                          </div>

                          <button
                            id="btn_view_scan_history"
                            type="button"
                            onClick={() => setShowScanHistoryModal(true)}
                            className="ml-auto text-[9px] text-emerald-600 hover:text-emerald-700 font-bold underline flex items-center gap-1 cursor-pointer focus:outline-none focus:ring-1 focus:ring-emerald-500/30 rounded px-1 py-0.5 transition-all duration-150"
                            title={isAr ? "عرض سجل الاتصال المحلي" : "View local connection log history"}
                          >
                            <History size={10} className="shrink-0" />
                            <span>{isAr ? "سجل الاتصالات" : "Scan History"}</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-slate-900 text-white p-6 rounded-xl border border-slate-800 text-center">
                    <Clock size={24} className="text-brand-gold mx-auto mb-2" />
                    <strong className="text-xs font-display block mb-1">Dubai Business Standard Hours</strong>
                    <span className="text-[10px] text-slate-400 font-mono block leading-relaxed">{isAr ? settings?.officeHoursAr : settings?.officeHoursEn}</span>
                  </div>
                </div>

                {/* Main Intake Form */}
                <div className="lg:col-span-8 bg-white rounded-xl shadow-sm border border-slate-200 p-8 space-y-6 text-[#1e293b]">
                  <h3 className="text-sm font-bold font-display text-brand-blue border-b border-slate-100 pb-2 flex items-center gap-2">
                    <Send size={16} className="text-brand-gold" /> {isAr ? "نموذج المعاملات والاستشارات السريع" : "Initiate Priority Corporate Request"}
                  </h3>

                  {contactSuccess ? (
                    <div className="bg-emerald-50 text-emerald-800 p-4 rounded-lg flex items-center gap-3 text-xs">
                      <Check size={18} />
                      <span>{isAr ? "تم إرسال رسالتك بسلامة تامة. سيقوم مدير علاقات العملاء بالواتساب بالتواصل معك." : "Request validated. Sovereign liaison officer will contact you."}</span>
                    </div>
                  ) : (
                    <form onSubmit={handleContactSubmit} className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-1">
                          <label className="text-[10px] font-bold text-slate-500 uppercase">Your Name</label>
                          <input
                            id="direct_form_name"
                            type="text"
                            required
                            value={contactForm.name}
                            onChange={e => setContactForm(p => ({ ...p, name: e.target.value }))}
                            className="w-full bg-slate-50 border border-slate-200 rounded p-2 text-xs"
                            placeholder="Murtada Al-Khalifa"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[10px] font-bold text-slate-500 uppercase">Your Mobile Phone</label>
                          <input
                            id="direct_form_phone"
                            type="tel"
                            required
                            value={contactForm.phone}
                            onChange={e => setContactForm(p => ({ ...p, phone: e.target.value }))}
                            className="w-full bg-slate-50 border border-slate-200 rounded p-2 text-xs"
                            placeholder="+971 50..."
                          />
                        </div>
                      </div>

                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-500 uppercase">Your Professional Email</label>
                        <input
                          id="direct_form_email"
                          type="email"
                          required
                          value={contactForm.email}
                          onChange={e => setContactForm(p => ({ ...p, email: e.target.value }))}
                          className="w-full bg-slate-50 border border-slate-200 rounded p-2 text-xs"
                          placeholder="murtada@venturepartners.com"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-500 uppercase">Advisory scope message</label>
                        <textarea
                          id="direct_form_message"
                          required
                          value={contactForm.message}
                          onChange={e => setContactForm(p => ({ ...p, message: e.target.value }))}
                          rows={4}
                          className="w-full bg-slate-50 border border-slate-200 rounded p-2 text-xs resize-none"
                          placeholder="Interested in Mainland DED setup with visa support..."
                        />
                      </div>

                      <button
                        id="direct_form_submit_btn"
                        type="submit"
                        className="bg-brand-blue hover:bg-brand-slate text-white font-bold text-xs px-6 py-2.5 rounded shadow"
                      >
                        {isAr ? "ارسال الطلب" : "Schedule Priority Call"}
                      </button>
                    </form>
                  )}
                </div>

              </div>
            </motion.div>
          )}
            </div>
          )}

          {/* VIEW: PREMIUM THEME CONCEPTS VISUALIZER */}
          {activePage === "themes" && !selectedService && (
            <motion.div
              key="theme_concepts_visualizer"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="max-w-7xl mx-auto px-6 py-4 space-y-12 animate-fade-in"
            >
              <ThemeShowcase />
            </motion.div>
          )}

        </AnimatePresence>
      </main>

      {/* Floating Action Triggers */}
      {/* Interactive AI Chat Liaison Widget */}
      <div id="ai_chat_container" className="fixed bottom-6 right-22 z-50">
        <AnimatePresence>
          {chatOpened && (
            <motion.div
              id="ai_chat_panel"
              initial={{ opacity: 0, scale: 0.9, y: 50 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 50 }}
              className="bg-slate-900 border border-brand-gold/30 w-80 md:w-96 rounded-2xl shadow-2xl overflow-hidden text-white font-sans flex flex-col h-[400px] mb-3"
            >
              {/* Header */}
              <div className="bg-brand-blue p-4 border-b border-brand-gold/20 flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-brand-gold animate-pulse"></span>
                  <div>
                    <h4 className="text-xs font-bold text-white uppercase tracking-wider">
                      {isAr ? "مستشار إيليت كور الذكي" : "Elite Core AI Boardroom Agent"}
                    </h4>
                    <span className="text-[9px] text-brand-gold block font-mono font-bold leading-none">Instant Corporate Counsel</span>
                  </div>
                </div>
                <button
                  id="close_ai_chat_panel_btn"
                  onClick={() => setChatOpened(false)}
                  className="text-slate-400 hover:text-white text-xs font-mono"
                >
                  ✕
                </button>
              </div>

              {/* Chat Viewport Logs */}
              <div className="p-4 flex-grow overflow-y-auto space-y-3 font-sans text-xs">
                {chatLog.map((log, idx) => {
                  const isBot = log.sender === "bot";
                  return (
                    <div key={idx} className={`flex flex-col ${isBot ? "items-start text-left" : "items-end text-right"}`}>
                      <span className="text-[8px] text-slate-500 font-mono mb-0.5 uppercase">
                        {isBot ? "Elite Core Assistant" : "You (Guest)"}
                      </span>
                      <div className={`p-2.5 rounded-xl max-w-[85%] ${
                        isBot 
                          ? "bg-slate-850 border border-slate-800 text-slate-200" 
                          : "bg-brand-gold text-brand-blue font-bold shadow-sm"
                      }`}>
                        {log.text}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Quick Prompt Suggestions */}
              <div className="px-4 py-2 border-t border-slate-850 flex gap-2 overflow-x-auto text-[9px] text-slate-300 whitespace-nowrap scrollbar-none">
                {[
                  { textEn: "Freezone vs Mainland?", textAr: "منطقة حرة أم بر رئيسي؟" },
                  { textEn: "Is CT rate 9%?", textAr: "هل ضريبة الشركات 9٪؟" },
                  { textEn: "Cost of employee visa?", textAr: "تكلفة فيزا الموظف؟" }
                ].map((item, i) => (
                  <button
                    id={`quick_chat_suggest_${i}`}
                    key={i}
                    onClick={() => {
                      const userTxt = isAr ? item.textAr : item.textEn;
                      const addedLogs = [...chatLog, { sender: "user", text: userTxt }];
                      setChatLog(addedLogs);
                      setChatInputText("");

                      let automatedReply = "";
                      if (userTxt.includes("Freezone") || userTxt.includes("حرة")) {
                        automatedReply = isAr 
                          ? "تبدأ تكلفة تأسيس المناطق الحرة من 8,500 درهم وتمنح تملكاً بنسبة 100٪. هل ترغب بإنشاء كشف تقديري مخصص؟"
                          : "Freezone formation starts from AED 8,500, granting 100% corporate ownership and repatriated returns. Shall we construct an estimate?";
                      } else if (userTxt.includes("CT") || userTxt.includes("9%")) {
                        automatedReply = isAr
                          ? "نعم، تفرض ضريبة الشركات الاتحادية بمعدل 9٪ على الأرباح التشغيلية التي تزيد عن 375,000 درهم، مع إعفاءات للمناطق الحرة المؤهلة."
                          : "Correct! The Federal Corporate Tax Rate is 9% on net annual profits exceeding 375,000 AED. Qualifying Freezone persons can retain 0% rates.";
                      } else {
                        automatedReply = isAr
                          ? "تبلغ تكلفة تأشيرة الإقامة وتصاريح الموظفين Onshore حوالي 2,850 درهم، بالإضافة لخدمات الـ VIP PRO وتخليص الهجرة."
                          : "Standard mainland visa filings range near AED 2,850, covering Medical and Emirates ID setups. Use our Premium calculator hub to simulate exact costs!";
                      }

                      setTimeout(() => {
                        setChatLog(prev => [...prev, { sender: "bot", text: automatedReply }]);
                      }, 850);
                    }}
                    className="bg-brand-blue/40 border border-brand-gold/15 hover:border-brand-gold px-2 py-1 rounded-full text-[9px] font-mono cursor-pointer transition"
                  >
                    {isAr ? item.textAr : item.textEn}
                  </button>
                ))}
              </div>

              {/* Chat Input Field Form */}
              <form
                id="ai_panel_chat_direct_form"
                onSubmit={e => {
                  e.preventDefault();
                  if (!chatInputText.trim()) return;

                  const userMsg = chatInputText;
                  setChatLog(prev => [...prev, { sender: "user", text: userMsg }]);
                  setChatInputText("");

                  // Automated generic liaison reply helper
                  setTimeout(() => {
                    const ans = isAr
                      ? "شكراً لك. نحن نتلقى استفساراتك القانونية حول تأسيس الشركات والPRO والضرائب في دولة الإمارات. يرجى تزويدنا برقم هاتفك ليرتب مدير العلاقات اتصالاً للنخبة."
                      : "We received your advice query. To help parse setup scopes, Golden Visa clearances, or custom cargo routes, please click 'Schedule Priority Call' above to secure official solutions.";
                    setChatLog(prev => [...prev, { sender: "bot", text: ans }]);
                  }, 800);
                }}
                className="p-3 border-t border-slate-800 bg-slate-950 flex items-center gap-2"
              >
                <input
                  id="direct_ai_chatbot_text_input"
                  type="text"
                  value={chatInputText}
                  onChange={e => setChatInputText(e.target.value)}
                  placeholder={isAr ? "اطرح سؤالاً حول التراخيص والضرائب..." : "Ask about setup fees, PRO laws, Golden Visas..."}
                  className="bg-slate-900 border border-slate-800 text-xs px-3 py-2 rounded-xl flex-grow outline-none text-white focus:border-brand-gold/50"
                />
                <VoiceInputButton
                  id="chatbot_speech_mic_btn"
                  isAr={isAr}
                  onTranscript={(text) => {
                    setChatInputText(prev => prev ? `${prev} ${text}` : text);
                  }}
                  className="bg-slate-900 hover:bg-slate-800 border-slate-800 text-slate-300 rounded-xl"
                />
                <button
                  id="direct_ai_chatbot_submit_btn"
                  type="submit"
                  className="bg-brand-gold text-brand-blue text-[10px] font-bold px-3 py-2 rounded-xl uppercase tracking-wider shrink-0"
                >
                  {isAr ? "إرسال" : "Send"}
                </button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Chat Toggle Button Trigger */}
        <button
          id="toggle_ai_floating_adv_btn"
          onClick={() => setChatOpened(!chatOpened)}
          className={`p-3.5 rounded-full shadow-2xl flex items-center justify-center transition-all cursor-pointer ${
            chatOpened ? "bg-brand-blue text-brand-gold ring-2 ring-brand-gold/30" : "bg-slate-950 text-white hover:bg-slate-850"
          }`}
          title="Direct AI Boardroom Adviser"
        >
          <MessageSquare size={22} className={chatOpened ? "rotate-90 transition duration-300" : ""} />
        </button>
      </div>

      {/* Floating WhatsApp secure widget */}
      <a
        id="floating_whatsapp_widget"
        href={whatsappUrl}
        target="_blank"
        referrerPolicy="no-referrer"
        className="fixed bottom-6 right-6 bg-emerald-500 text-white p-3.5 rounded-full shadow-2xl flex items-center justify-center hover:bg-emerald-600 transition-all z-40 float-animation"
        title="Direct WhatsApp Corporate liaison"
      >
        <MessageSquare size={22} />
      </a>

      {/* Premium Footer */}
      <footer id="app_footer" className="bg-[#0b1a30] text-slate-300 py-12 px-6 border-t border-slate-800 font-sans">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          
          <div className="space-y-3">
            <h4 className="text-white font-display font-bold text-xs uppercase tracking-wider flex items-center gap-2">
              <img 
                src={eliteLogo} 
                alt="Elite Core Logo" 
                referrerPolicy="no-referrer"
                className="w-5 h-5 rounded object-cover border border-brand-gold/40 shadow-sm" 
              />
              <span>{isAr ? "إيليت كور دبي" : "Elite Core Advisory LLC"}</span>
            </h4>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              {isAr ? "تسهيلات استشارية تتبع أقر قوانين الهيئة الاتحادية للضرائب وتحت رعاية معيدي دبي لتثبيت الاستثمارات العالمية." : "High-end corporate development coordinates backed by top regulatory substance across all GCC parameters."}
            </p>

            {/* Dynamic Social Links */}
            {(settings?.linkedinUrl || settings?.twitterUrl || settings?.facebookUrl || settings?.instagramUrl) && (
              <div id="footer_social_links_container" className="flex items-center gap-2 pt-1 flex-wrap">
                {settings?.linkedinUrl && (
                  <a
                    id="footer_social_linkedin"
                    href={settings.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-1.5 bg-slate-900/60 hover:bg-brand-gold text-slate-400 hover:text-brand-blue rounded border border-slate-800 transition-all duration-200"
                    title="LinkedIn"
                  >
                    <Linkedin size={12} />
                  </a>
                )}
                {settings?.twitterUrl && (
                  <a
                    id="footer_social_twitter"
                    href={settings.twitterUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-1.5 bg-slate-900/60 hover:bg-brand-gold text-slate-400 hover:text-brand-blue rounded border border-slate-800 transition-all duration-200"
                    title="Twitter / X"
                  >
                    <Twitter size={12} />
                  </a>
                )}
                {settings?.facebookUrl && (
                  <a
                    id="footer_social_facebook"
                    href={settings.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-1.5 bg-slate-900/60 hover:bg-brand-gold text-slate-400 hover:text-brand-blue rounded border border-slate-800 transition-all duration-200"
                    title="Facebook"
                  >
                    <Facebook size={12} />
                  </a>
                )}
                {settings?.instagramUrl && (
                  <a
                    id="footer_social_instagram"
                    href={settings.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-1.5 bg-slate-900/60 hover:bg-brand-gold text-slate-400 hover:text-brand-blue rounded border border-slate-800 transition-all duration-200"
                    title="Instagram"
                  >
                    <Instagram size={12} />
                  </a>
                )}
              </div>
            )}

            {/* Dynamic WhatsApp QR code */}
            <div id="footer_whatsapp_qr_container" className="pt-2 block">
              <div 
                onMouseEnter={playLaserSweepSound}
                onClick={handleFooterScanMock}
                title=""
                className="bg-[#081324] border border-slate-800 p-2.5 rounded-xl flex items-center gap-3 transition hover:border-brand-gold/40 hover:bg-[#0c1e36] cursor-pointer relative group"
              >
                {/* Floating Premium Tooltip */}
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 w-[260px] bg-[#0c1e36] border border-brand-gold/40 rounded-xl p-3 shadow-2xl transition-all duration-300 opacity-0 translate-y-2 pointer-events-none scale-95 group-hover:opacity-100 group-hover:translate-y-0 group-hover:scale-100 z-50 flex flex-col gap-1 text-[10px] leading-relaxed text-slate-200">
                  <div className="flex items-center gap-1.5 text-brand-gold font-bold uppercase tracking-wider font-mono text-[9px]">
                    <Sparkles size={11} className="text-brand-gold animate-pulse shrink-0" />
                    <span>{isAr ? "المنفعة الاستشارية للنخبة" : "Sovereign Scan Benefits"}</span>
                  </div>
                  <p className="text-slate-300">
                    {isAr 
                      ? "تواصل فوري محمي مع كبار مستشاري التأسيس المعتمدين والمكاتب التنفيذية في دبي للبدء فوراً." 
                      : "Access a direct, secure channel to prime Dubai advisory leads with instant response capability."}
                  </p>
                  <div className="flex items-center gap-1 pt-1 border-t border-slate-800 mt-1 justify-between text-[8px] text-slate-400 font-mono">
                    <span>💡 {isAr ? "امسح بهاتفك" : "Scan via mobile camera"}</span>
                    <span className="text-brand-gold">{isAr ? "دعم مباشر" : "Direct Support"}</span>
                  </div>
                  {/* Tooltip Arrow */}
                  <div className="w-2 h-2 bg-[#0c1e36] border-r border-b border-brand-gold/40 rotate-45 absolute top-full left-1/2 -translate-x-1/2 -translate-y-1" />
                </div>

                <div className="bg-white p-1 rounded shadow-sm shrink-0 relative transition-transform duration-300 group-hover:scale-105 overflow-hidden">
                  <img 
                    src={`https://api.qrserver.com/v1/create-qr-code/?size=100x100&data=${encodeURIComponent(whatsappUrl)}&color=0b1a30&bgcolor=ffffff`}
                    alt="WhatsApp QR Code"
                    className="w-12 h-12 rounded object-contain"
                    referrerPolicy="no-referrer"
                    id="footer_whatsapp_qr_img"
                  />
                  
                  {/* Interactive scanning laser line */}
                  <div className="scanner-laser" />
                  
                  {/* Micro Scan Success Check Overlay */}
                  <AnimatePresence>
                    {footerScanSuccess && (
                      <motion.div 
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        className="absolute inset-0 bg-emerald-500 rounded flex items-center justify-center text-white"
                      >
                        <Check size={12} className="stroke-[3]" />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
                <div className="space-y-0.5 min-w-0">
                  <span className="text-[9px] tracking-wider font-mono font-bold text-brand-gold uppercase block flex items-center gap-1">
                    <span className={`w-1 h-1 rounded-full ${footerScanSuccess ? "bg-emerald-400 scale-[1.3] animate-ping" : "bg-emerald-500 animate-pulse"} shrink-0`}></span>
                    {isAr ? "استشارة واتساب الفورية" : "WhatsApp Advisory Desk"}
                  </span>
                  <a 
                    id="footer_whatsapp_qr_link"
                    href={whatsappUrl}
                    target="_blank"
                    referrerPolicy="no-referrer"
                    onClick={(e) => { e.stopPropagation(); playScanCompleteSound(); }}
                    className="text-[9px] text-slate-300 hover:text-brand-gold underline block leading-tight font-medium"
                  >
                    {footerScanSuccess ? (
                      <span className="text-emerald-400 font-bold transition-all duration-300 animate-pulse">
                        {isAr ? "رنين المسح فعال! ✓" : "Scan chime active! ✓"}
                      </span>
                    ) : (
                      isAr ? "امسح أو انقر للدردشة ←" : "Scan or tap to connect ←"
                    )}
                  </a>

                  {/* Scan engagement counter badge */}
                  <div className="text-[8.5px] text-slate-400 font-mono mt-0.5 flex items-center gap-1">
                    <span className="text-brand-gold font-bold px-1 py-0.2 bg-brand-gold/10 rounded border border-brand-gold/20 leading-none">
                      {scanCount.toLocaleString()}
                    </span>
                    <span className="truncate">{isAr ? "استشارة جوالة نشطة اليوم" : "scans registered"}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="text-white font-display font-medium text-xs uppercase">{isAr ? "صفحات النخبة" : "Executive Assets"}</h4>
            <div className="flex flex-col gap-2 text-[11px]">
              <button type="button" onClick={() => triggerPageNavigation("about")} className="hover:text-brand-gold text-left">{isAr ? "قصتنا ودبي" : "Heritage / Operations"}</button>
              <button type="button" onClick={() => triggerPageNavigation("services")} className="hover:text-brand-gold text-left">{isAr ? "دليل الخدمات الـ 16" : "The 16 Services Matrix"}</button>
              <button type="button" onClick={() => triggerPageNavigation("calculator")} className="hover:text-brand-gold text-left">{isAr ? "حاسبة تكاليف دبي" : "Cost Simulation Estimate"}</button>
              <button type="button" onClick={() => triggerPageNavigation("faqs")} className="hover:text-brand-gold text-left">{isAr ? "الدعم الشائع" : "Compliance FAQs Accordion"}</button>
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="text-white font-display font-medium text-xs uppercase">{isAr ? "المناطق والدوائر المحلية" : "Elite Jurisdictions"}</h4>
            <div className="flex flex-col gap-2 text-[11px] text-slate-400">
              <button type="button" onClick={() => triggerLocationPageNavigation("dubai-business-setup")} className="hover:text-brand-gold text-left text-xs font-serif italic text-brand-gold/90">{isAr ? "تأسيس الشركات في دبي" : "Dubai Business Setup"}</button>
              <button type="button" onClick={() => triggerLocationPageNavigation("abu-dhabi-business-setup")} className="hover:text-brand-gold text-left">{isAr ? "تأسيس الشركات في أبوظبي" : "Abu Dhabi Business Setup"}</button>
              <button type="button" onClick={() => triggerLocationPageNavigation("sharjah-business-setup")} className="hover:text-brand-gold text-left">{isAr ? "تأسيس الشركات في الشارقة" : "Sharjah Business Setup"}</button>
              <button type="button" onClick={() => triggerLocationPageNavigation("dubai-corporate-tax-consultant")} className="hover:text-brand-gold text-left">{isAr ? "مستشار ضريبة الشركات في دبي" : "Dubai Corporate Tax Consultant"}</button>
              <button type="button" onClick={() => triggerLocationPageNavigation("dubai-accounting-services")} className="hover:text-brand-gold text-left">{isAr ? "خدمات المحاسبة المعتمدة في دبي" : "Dubai Accounting Services"}</button>
              <button type="button" onClick={() => triggerLocationPageNavigation("dubai-bank-account-opening")} className="hover:text-brand-gold text-left">{isAr ? "فتح حساب بنكي للشركات في دبي" : "Corporate Banking opening"}</button>
            </div>
          </div>

          {/* Newsletter section */}
          {activeTheme?.showNewsletter !== false && (
            <div className="space-y-3">
              <h4 className="text-white font-display font-medium text-xs uppercase">{isAr ? "مجلة الاستثمارات الاتحادية" : "Sovereign Executive Alert"}</h4>
              <p className="text-[11px] text-slate-400">
                {isAr ? "اشترك للحصول على نشرة الضرائب والقوانين الاتحادية فور تعديلها." : "Subscribe to receive direct updates regarding Federal Tax audits and setups modifications."}
              </p>
              
              {newsletterSuccess ? (
                <span className="text-emerald-400 text-[10px] font-bold block">✔ Subscription registered successfully.</span>
              ) : (
                <form onSubmit={handleNewsletterSubmit} className="flex gap-2">
                  <input
                    id="newsletter_email_input"
                    type="email"
                    required
                    placeholder="executive@investment.com"
                    value={newsletterEmail}
                    onChange={e => setNewsletterEmail(e.target.value)}
                    className="bg-slate-900 border border-slate-800 text-xs px-3 py-1.5 rounded w-full outline-none focus:border-brand-gold text-slate-200"
                  />
                  <button
                    id="newsletter_submit_btn"
                    type="submit"
                    className="bg-brand-gold text-brand-blue text-[10px] font-bold px-3 py-1.5 rounded"
                  >
                    Join
                  </button>
                </form>
              )}
            </div>
          )}
        </div>

        <div className="max-w-6xl mx-auto pt-8 border-t border-slate-850 flex flex-col md:flex-row justify-between items-center text-[10px] text-slate-500 gap-4">
          <span>{isAr ? (activeTheme?.copyrightTextAr || "© 2026 إيليت كور للاستشارات. جميع الحقوق محفوظة.") : (activeTheme?.copyrightText || "© 2026 Elite Core Advisory LLC. All registered credentials reserved. Board of Directors under UAE Sovereign Wealth & Formations limits.")}</span>
          <div className="flex gap-4">
            <button type="button" onClick={() => { triggerPageNavigation("faqs"); }} className="hover:underline">{isAr ? "سياسة الخصوصية" : "Privacy Policy"}</button>
            <span>|</span>
            <button type="button" onClick={() => { triggerPageNavigation("faqs"); }} className="hover:underline">{isAr ? "شروط الخدمة والأوراق" : "Terms & Conditions"}</button>
          </div>
        </div>
      </footer>

      {/* Multi-step Priority Consultation modal */}
      {showBookingModal && (
        <div id="booking_modal_overflow" className="fixed inset-0 bg-slate-950/70 py-10 px-4 flex items-center justify-center z-50 overflow-y-auto">
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="w-full max-w-lg"
          >
            <LeadBooking 
              services={services} 
              activeLang={lang} 
              onSuccess={syncDataset} 
              onClose={() => setShowBookingModal(false)} 
            />
          </motion.div>
        </div>
      )}

      {/* Dynamic Bilingual Exit Intent Modal */}
      {showExitModal && (
        <div id="exit_intent_overlay" className="fixed inset-0 bg-slate-950/80 p-4 flex items-center justify-center z-50 animate-fade-in font-sans">
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 30 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            className="bg-slate-900 border-2 border-brand-gold max-w-md w-full rounded-2xl p-6 relative font-sans text-white shadow-2xl"
          >
            {/* Close button */}
            <button
              id="close_exit_modal_btn"
              onClick={() => setShowExitModal(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white transition text-xs font-mono tracking-widest uppercase cursor-pointer"
            >
              ✕ {isAr ? "إغلاق" : "Close"}
            </button>

            <div className="space-y-4 text-center">
              <span className="text-[10px] bg-brand-gold text-brand-blue font-mono font-extrabold px-3 py-1 rounded uppercase tracking-widest">
                {isAr ? "عرض محدود لنخبة الشركاء" : "ELITE PARTNER BOARD OFFER"}
              </span>

              <h3 className="text-sm font-bold uppercase tracking-tight text-white font-sans">
                {isAr ? "تمهّل! احصل على خصم 15٪ على رسوم تأسيس المنشأة" : "Wait! Unlock 15% VIP Setup Discount"}
              </h3>

              <p className="text-xs text-slate-400 leading-relaxed text-justify">
                {isAr 
                  ? "لا تدع الفرصة تفوتك. احصل على خصم حصري بنسبة 15٪ على رسوم خدمات تخليص المعاملات والـ PRO لكفالة الموظفين وسجل غرف التجارة في دبي، بالإضافة لاستشارة حرة مع مدير العلاقات العامة الشريك."
                  : "Secure immediate premium advantages. Register your corporate file directly with our chief PRO officer to lock down an official 15% Service Fee Credit valid for the next 60 days."}
              </p>

              {callbackSuccessAlert ? (
                <div className="p-4 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 rounded-xl space-y-1 text-center">
                  <strong className="text-xs block font-bold">✔ {isAr ? "تم تسجيل رمز خصم النخبة!" : "VIP Discount Registered!"}</strong>
                  <span className="text-[10px] block leading-normal text-slate-300">
                    {isAr 
                      ? "يسري الرمز حالياً. سيتواصل معك مستشار إيليت كور أدفايزري لترتيب معاملة التأسيس خلال 15 دقيقة."
                      : "Verification completed. One of our lead liaisons is dispatched to phone you at your registered schedule priority."}
                  </span>
                </div>
              ) : (
                <form 
                  id="exit_intent_lead_form"
                  onSubmit={e => {
                    e.preventDefault();
                    if (!callbackRequestPhone.trim()) return;
                    setCallbackSuccessAlert(true);
                  }}
                  className="space-y-3 pt-2"
                >
                  <div className="space-y-1">
                    <label className="text-[10px] text-brand-gold font-mono font-bold tracking-wider uppercase block text-left">
                      {isAr ? "رقم الهاتف للتواصل المباشر مع المدير" : "Your Direct Mobile Number (with country code)"}
                    </label>
                    <input
                      id="exit_intent_phone_input"
                      type="tel"
                      required
                      placeholder="+971 50 123 4567"
                      value={callbackRequestPhone}
                      onChange={e => setCallbackRequestPhone(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 text-xs text-slate-200 px-4 py-3 rounded-lg outline-none focus:border-brand-gold text-center font-mono placeholder-slate-600"
                    />
                  </div>

                  <button
                    id="exit_intent_apply_btn"
                    type="submit"
                    className="w-full py-3 bg-brand-gold hover:bg-brand-amber text-brand-blue font-extrabold text-[11px] uppercase tracking-widest rounded-lg transition shadow-md cursor-pointer text-center font-sans"
                  >
                    {isAr ? "تفعيل قسيمة الخصم للاستثمار" : "Claim VIP 15% Service Credit"}
                  </button>
                </form>
              )}

              <span className="text-[9px] text-slate-500 block font-mono">
                *Valid strictly for mainland partnerships, Golden Visa PRO filings, & JAFZA/IFZA setups.
              </span>
            </div>
          </motion.div>
        </div>
      )}

      {/* Sovereign Document Vault Preview Modal */}
      {previewDoc && (
        <div id="pdf_preview_overlay" className="fixed inset-0 bg-slate-950/80 p-4 flex items-center justify-center z-50 animate-fade-in font-sans">
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 15 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            className="bg-white max-w-3xl w-full rounded-2xl flex flex-col overflow-hidden text-slate-800 shadow-2xl border border-slate-200"
            style={{ maxHeight: "88vh" }}
          >
            {/* Header */}
            <div className="bg-slate-900 text-white px-5 py-4 flex justify-between items-center shrink-0 font-sans">
              <div className="flex items-center gap-2">
                <div className="p-1.5 bg-brand-gold/10 rounded-lg text-brand-gold">
                  <FileText size={18} />
                </div>
                <div>
                  <h3 className="text-xs font-extrabold uppercase tracking-widest text-white flex items-center gap-2 leading-none">
                    {previewDoc.name}
                  </h3>
                  <p className="text-[10px] text-slate-400 font-mono font-medium mt-1 leading-none">
                    {previewDoc.category} • {previewDoc.size} • {isAr ? "نظام المعاينة الفيدرالي الآمن" : "Secure System PDF Render Engine"}
                  </p>
                </div>
              </div>
              <button
                id="close_preview_btn"
                onClick={() => setPreviewDoc(null)}
                className="w-8 h-8 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition flex items-center justify-center text-sm cursor-pointer border-none"
                title="Exit reader"
              >
                ✕
              </button>
            </div>

            {/* Document Body (Physical Paper Simulation) */}
            <div className="p-6 bg-slate-100 flex-1 overflow-y-auto leading-relaxed text-sm select-none relative scrollbar-thin">
              <div className="mx-auto max-w-2xl bg-white border border-slate-300 shadow-lg rounded-lg p-8 relative min-h-[550px] flex flex-col justify-between overflow-hidden">
                
                {/* Watermark/Seal based on Status */}
                <div className="absolute inset-0 flex items-center justify-center opacity-[0.04] pointer-events-none select-none">
                  <span className="text-[120px] font-black tracking-widest font-mono uppercase rotate-12 select-none">
                    ELITE CORE
                  </span>
                </div>

                {/* Main Paper Content Grid */}
                <div className="space-y-6">
                  {/* Government Header Style */}
                  <div className="text-center border-b-2 border-slate-900 pb-5 space-y-1 relative font-sans">
                    <div className="flex justify-between items-start">
                      <span className="text-[8px] font-mono text-slate-400">SERIAL: EC-{previewDoc.id.toUpperCase()}</span>
                      <span className="text-[8px] font-mono bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded font-bold">{previewDoc.status}</span>
                    </div>
                    <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 leading-tight">
                      {isAr ? "دولة الإمارات العربية المتحدة" : "United Arab Emirates"}
                    </h2>
                    <p className="text-[10px] text-slate-600 font-serif italic">
                      {isAr ? "بوابة الخدمات القضائية والتأسيسية للفدرالية العامة" : "Federal Directorate of Corporate Regulation & Sovereign Registration"}
                    </p>
                    <div className="text-[8px] font-mono text-slate-500 uppercase tracking-widest font-bold">
                      {isAr ? "مستند مشفر ومحكم - للاستخدام المهني" : "AES-256 Verified Ledger Record"}
                    </div>
                  </div>

                  {/* Render content based on document details */}
                  {previewDoc.category === 'Licenses' ? (
                    <div className="space-y-4 text-xs text-slate-950 font-sans text-left">
                      <div className="bg-brand-gold/5 p-3 rounded border border-brand-gold/20 flex justify-between items-center">
                        <div>
                          <strong className="block text-[8px] uppercase tracking-wider text-slate-400">License Authority</strong>
                          <span className="font-bold text-[10px] text-slate-800">Dubai Department of Economy & Tourism (DET)</span>
                        </div>
                        <span className="text-[9px] font-mono bg-emerald-500/10 text-emerald-600 px-2 py-0.5 rounded font-black">ACTIVE TRADE RECORD</span>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <strong className="block text-[8px] uppercase tracking-wider text-slate-400">Trade/Corporate Name</strong>
                          <span className="font-bold text-slate-900">Nordic Capital UAE Limited</span>
                        </div>
                        <div>
                          <strong className="block text-[8px] uppercase tracking-wider text-slate-400">Government Registry No.</strong>
                          <span className="font-mono text-slate-900">DET-RL-90425 / DUBAI</span>
                        </div>
                        <div>
                          <strong className="block text-[8px] uppercase tracking-wider text-slate-400">Activity Class</strong>
                          <span className="text-slate-950 font-medium">Global Capital Investment & Corporate Advisory</span>
                        </div>
                        <div>
                          <strong className="block text-[8px] uppercase tracking-wider text-slate-400">Legal Entity Type</strong>
                          <span className="text-slate-950">Limited Liability Company (LLC)</span>
                        </div>
                        <div>
                          <strong className="block text-[8px] uppercase tracking-wider text-slate-400">Audited Registered Capital</strong>
                          <span className="font-bold text-slate-900 font-mono">AED 1,000,000.00 (Fully Paid)</span>
                        </div>
                        <div>
                          <strong className="block text-[8px] uppercase tracking-wider text-slate-400">Expiry / Renewal Anniversary</strong>
                          <span className="font-mono text-slate-900">2027-05-12</span>
                        </div>
                      </div>

                      <div className="border border-slate-150 p-2.5 rounded bg-slate-50 text-[10px] text-slate-500 leading-normal font-sans text-left">
                        <strong className="text-slate-705 block text-[9px] uppercase font-bold mb-1">Registered Partners:</strong>
                        <div className="flex justify-between">
                          <span>1. Elite Founders Holdings Inc. (51%)</span>
                          <span className="font-mono">AED 510,000</span>
                        </div>
                        <div className="flex justify-between text-slate-500">
                          <span>2. Nordic Capital Nordic AB (49%)</span>
                          <span className="font-mono">AED 490,000</span>
                        </div>
                      </div>
                    </div>
                  ) : previewDoc.category === 'MOA' ? (
                    <div className="space-y-4 text-xs text-slate-950 font-sans text-left">
                      <div className="bg-slate-50 p-3 rounded border border-slate-200 flex justify-between items-center">
                        <div>
                          <strong className="block text-[8px] uppercase tracking-wider text-slate-400 font-sans font-bold">NOTARISATION FILING STAMP</strong>
                          <span className="font-bold text-[10px] text-slate-800 font-semibold">Ministry of Justice Notary Public - Dubai Courts</span>
                          <p className="text-[9px] text-slate-400 font-mono mt-0.5">Digitally Approved via UAE Pass ID on {previewDoc.date}</p>
                        </div>
                      </div>

                      <div className="space-y-3 pt-1">
                        <div>
                          <h4 className="font-bold text-[10px] uppercase text-slate-900">Section 1: Establishment & Registered Office</h4>
                          <p className="text-[10px] text-slate-600 leading-normal">
                            The contracting parties hereby agree to establish a Limited Liability Company under UAE Decree-Law No. (32) of 2021. The principal office shall be registered as Office 408, Elite Core Towers, Business Bay, Dubai.
                          </p>
                        </div>
                        <div>
                          <h4 className="font-bold text-[10px] uppercase text-slate-900">Section 2: Capital Structuring Clauses</h4>
                          <p className="text-[10px] text-slate-600 leading-normal">
                            The total corporate share capital is fixed at AED 1,000,000 divided into 1,000 equal indivisible shares. Each partner declares that the shares are fully paid and backed by matching bank securities clearance.
                          </p>
                        </div>
                        <div>
                          <h4 className="font-bold text-[10px] uppercase text-slate-900">Section 3: Executive Sovereign Management</h4>
                          <p className="text-[10px] text-slate-600 leading-normal">
                            Operational control, federal representation, bank dispatch authorizations, and general assembly votes shall reside with the designated Chief Director appointed at the annual board alignment.
                          </p>
                        </div>
                      </div>
                    </div>
                  ) : previewDoc.category === 'Office Lease' ? (
                    <div className="space-y-4 text-xs text-slate-950 font-sans text-left">
                      <div className="bg-emerald-500/5 p-3 rounded border border-emerald-500/20 flex justify-between items-center">
                        <div>
                          <strong className="block text-[8px] uppercase tracking-wider text-slate-400">Certificate Authority</strong>
                          <span className="font-bold text-[10px] text-slate-800">Dubai Land Department (Ejari Service)</span>
                        </div>
                        <span className="text-[9px] font-mono text-emerald-600 font-bold bg-emerald-50 px-2 py-0.5 rounded border border-emerald-100">REGISTERED & CLEAR</span>
                      </div>

                      <div className="grid grid-cols-2 gap-4 pt-1">
                        <div>
                          <strong className="block text-[8px] uppercase tracking-wider text-slate-400">Tenancy Contract Number</strong>
                          <span className="font-mono font-bold text-slate-900">EJ-40912-25920</span>
                        </div>
                        <div>
                          <strong className="block text-[8px] uppercase tracking-wider text-slate-400">Property DEWA Premise No.</strong>
                          <span className="font-mono text-slate-900">291040854</span>
                        </div>
                        <div>
                          <strong className="block text-[8px] uppercase tracking-wider text-slate-400">Landlord Lessor Name</strong>
                          <span className="text-slate-950">Elite Core Commercial Properties UAE PLC</span>
                        </div>
                        <div>
                          <strong className="block text-[8px] uppercase tracking-wider text-slate-400">Tenant Lessee Name</strong>
                          <span className="font-bold text-slate-900">Nordic Capital UAE Limited</span>
                        </div>
                        <div>
                          <strong className="block text-[8px] uppercase tracking-wider text-slate-400">Premises Location</strong>
                          <span className="text-slate-950">Unit 408, Elite Core Corporate Building, Business Bay, Dubai</span>
                        </div>
                        <div>
                          <strong className="block text-[8px] uppercase tracking-wider text-slate-400">Lease Value</strong>
                          <span className="font-mono font-bold text-slate-900">AED 85,000.00 / Annually</span>
                        </div>
                      </div>

                      <div className="border border-slate-150 p-2.5 rounded bg-slate-50 text-[9px] text-slate-500 leading-normal">
                        Certified as compliant under standard Dubai municipality commercial tenancy regulations. Permits direct DED trade license allocation and visual PRO site checks.
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-4 text-xs text-slate-950 font-sans text-left">
                      <div className="bg-slate-50 p-3 rounded border border-slate-200">
                        <strong className="block text-[8px] uppercase tracking-wider text-slate-400 font-sans font-bold">LEGAL DOCUMENT SPECIFICS</strong>
                        <span className="font-bold text-[10px] text-slate-800">{previewDoc.name}</span>
                        <p className="text-[9px] text-slate-400 font-mono mt-0.5">Asset integrity key: SHA-256 verified sandbox upload</p>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <strong className="block text-[8px] uppercase tracking-wider text-slate-400">Document Type Class</strong>
                          <span className="font-bold text-slate-900">{previewDoc.category}</span>
                        </div>
                        <div>
                          <strong className="block text-[8px] uppercase tracking-wider text-slate-400">Verified File Size</strong>
                          <span className="font-mono text-slate-900">{previewDoc.size}</span>
                        </div>
                        <div>
                          <strong className="block text-[8px] uppercase tracking-wider text-slate-400">Staging Archive Timestamp</strong>
                          <span className="font-mono text-slate-900">{previewDoc.date}</span>
                        </div>
                        <div>
                          <strong className="block text-[8px] uppercase tracking-wider text-slate-400">Verification Lifecycle</strong>
                          <span className="text-slate-950 font-bold">{previewDoc.status}</span>
                        </div>
                      </div>

                      <div className="border border-amber-200 p-3 rounded bg-amber-500/5 text-[10px] text-slate-600 leading-relaxed">
                        <strong className="text-brand-blue block text-[9px] uppercase tracking-wide font-bold">Verification Staff Notes:</strong>
                        <p className="font-sans italic">
                          {previewDoc.reviewReason || "Awaiting central review. If you are simulating testing, you can open the Executive Ingress (Admin Panel) to instantly toggle documents from 'Under Review' / 'Pending' into 'Verified' and enter dynamic notes."}
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Signatures & Stamps section */}
                  <div className="border-t border-slate-200 pt-5 flex justify-between items-end">
                    <div className="space-y-1.5 text-left font-sans">
                      <strong className="block text-[7px] uppercase tracking-wider text-slate-400 font-mono font-bold">Federal Registrar Seal</strong>
                      <div className="flex items-center gap-2">
                        <div className="w-10 h-10 rounded-full border-2 border-brand-blue flex items-center justify-center p-0.5 pointer-events-none select-none shrink-0">
                          <div className="w-full h-full rounded-full border border-dashed border-brand-blue flex flex-col items-center justify-center text-[5px] font-black leading-none text-center uppercase tracking-tighter text-brand-blue font-sans">
                            <span>FEDERAL</span>
                            <span className="text-[4px] font-normal text-slate-450">REG</span>
                            <span>COMPLY</span>
                          </div>
                        </div>
                        <div>
                          <span className="font-serif block text-[9px] text-slate-800 italic leading-none mb-0.5">Signature of Legal Registrar</span>
                          <span className="text-[7px] block font-mono text-slate-400">SYSTEM STAMP SECURED • Dubai Executive Unit</span>
                        </div>
                      </div>
                    </div>

                    {/* stamp */}
                    <div className="text-right">
                      {previewDoc.status === "Verified" ? (
                        <div className="inline-block border-2 border-emerald-500 p-1 rounded bg-emerald-500/5 font-mono text-right transform uppercase rotate-[-2deg] select-none text-[8px] font-bold text-emerald-600">
                          <span className="block border border-dashed border-emerald-500 px-2 py-0.5">
                            ✔ VERIFIED OK • UAE DET
                            <span className="block text-[6px] normal-case font-normal text-slate-450 font-sans font-medium">Registered Corporate Copy</span>
                          </span>
                        </div>
                      ) : previewDoc.status === "Under Review" ? (
                        <div className="inline-block border-2 border-purple-500 p-1 rounded bg-purple-500/5 font-mono text-right transform uppercase rotate-[-1deg] select-none text-[8px] font-bold text-purple-600">
                          <span className="block border border-dashed border-purple-500 px-2 py-0.5">
                            ⚠️ AUDIT ACTIVE • MOJ-DUBAI
                            <span className="block text-[6px] normal-case font-normal text-slate-450 font-sans font-medium">Verification in Progress</span>
                          </span>
                        </div>
                      ) : (
                        <div className="inline-block border-2 border-amber-500 p-1 rounded bg-amber-500/5 font-mono text-right transform uppercase rotate-[1deg] select-none text-[8px] font-bold text-amber-600">
                          <span className="block border border-dashed border-amber-500 px-2 py-0.5">
                            ⏳ STAGED COPY • PENDING REVIEW
                            <span className="block text-[6px] normal-case font-normal text-slate-455 font-sans font-medium">Awaiting Executive Sign-Off</span>
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Actions Bar */}
                  <div className="border-t border-slate-200 mt-5 pt-4 flex justify-between gap-3 font-sans">
                    <button
                      id="btn_download_registered_doc"
                      onClick={() => {
                        appendScanToHistory("contact", `Downloaded verified PDF: ${previewDoc.name}`);
                        const link = document.createElement("a");
                        link.href = "#";
                        link.setAttribute("download", `${previewDoc.name.replace(/\s+/g, "_")}.pdf`);
                        document.body.appendChild(link);
                        link.click();
                        document.body.removeChild(link);
                      }}
                      className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white hover:text-brand-gold text-xs rounded-xl transition duration-300 font-bold uppercase tracking-wider font-mono flex items-center gap-1.5 cursor-pointer shadow"
                    >
                      <Download size={12} />
                      {isAr ? "تحميل نسخة معتمدة" : "Get Cert Copy"}
                    </button>
                    <button
                      onClick={() => setPreviewDoc(null)}
                      className="px-4 py-2 bg-slate-205 hover:bg-slate-300 text-slate-705 text-xs rounded-xl transition duration-300 font-bold uppercase tracking-wider font-mono cursor-pointer"
                    >
                      {isAr ? "إغلاق المعاينة" : "Close Reader"}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
      {/* WhatsApp Scan Connection History Modal */}
      {showScanHistoryModal && (() => {
        const filteredScanHistory = scanHistory.filter((log) => {
          if (!scanHistorySearchQuery.trim()) return true;
          const query = scanHistorySearchQuery.toLowerCase();
          const actionMatch = log.action?.toLowerCase().includes(query);
          const pageMatch = log.page?.toLowerCase().includes(query);
          const typeLabelEn = log.type === "contact" ? "contact qr" : "footer link";
          const typeLabelAr = log.type === "contact" ? "المستشار الفوري" : "رابط الفوتر";
          const typeMatch = typeLabelEn.includes(query) || typeLabelAr.includes(query);
          const locationSlugMatch = log.locationSlug?.toLowerCase().includes(query);
          const locationTitleMatchEn = log.locationTitleEn?.toLowerCase().includes(query);
          const locationTitleMatchAr = log.locationTitleAr?.toLowerCase().includes(query);
          const locationKeywordMatch = log.locationKeywords?.some(kw => kw.toLowerCase().includes(query));
          return actionMatch || pageMatch || typeMatch || locationSlugMatch || locationTitleMatchEn || locationTitleMatchAr || locationKeywordMatch;
        });

        // Calculate the 7-day engagement trend of a specific log context
        const getRow7DayTrend = (log: typeof scanHistory[0]) => {
          const counts: number[] = [];
          const engagementTimes: number[] = []; // In ms
          const now = new Date();
          
          for (let i = 6; i >= 0; i--) {
            const targetDate = new Date();
            targetDate.setDate(now.getDate() - i);
            
            const startOfDay = new Date(
              targetDate.getFullYear(),
              targetDate.getMonth(),
              targetDate.getDate(),
              0, 0, 0, 0
            ).getTime();
            
            const endOfDay = new Date(
              targetDate.getFullYear(),
              targetDate.getMonth(),
              targetDate.getDate(),
              23, 59, 59, 999
            ).getTime();
            
            const logsForDay = scanHistory.filter((item) => {
              const isWithinDay = item.eventTimestampMills >= startOfDay && item.eventTimestampMills <= endOfDay;
              if (!isWithinDay) return false;
              
              const isPageMatch = item.page === log.page;
              const isTypeMatch = item.type === log.type;
              const isLocationMatch = item.locationSlug === log.locationSlug;
              return isPageMatch && isTypeMatch && isLocationMatch;
            });
            
            counts.push(logsForDay.length);

            const engagementLogs = logsForDay.filter(item => item.engagement_time !== undefined && item.engagement_time > 0);
            const avgTime = engagementLogs.length > 0
              ? engagementLogs.reduce((acc, curr) => acc + (curr.engagement_time || 0), 0) / engagementLogs.length
              : 0;
            engagementTimes.push(avgTime);
          }
          return { counts, engagementTimes };
        };

        const renderRowSparkline = (log: typeof scanHistory[0]) => {
          const { counts, engagementTimes } = getRow7DayTrend(log);
          const maxCount = Math.max(...counts, 1);
          const maxEngagement = Math.max(...engagementTimes, 1000); // Minimum 1s baseline for scaling
          
          const width = 60;
          const height = 18;
          const padding = 2;
          
          // Calculate SVG points for counts
          const countPoints = counts.map((val, index) => {
            const x = padding + (index / 6) * (width - 2 * padding);
            const y = height - padding - (val / maxCount) * (height - 2 * padding);
            return `${x},${y}`;
          }).join(" ");

          // Calculate SVG points for engagement times
          const engagementPoints = engagementTimes.map((val, index) => {
            const x = padding + (index / 6) * (width - 2 * padding);
            const y = height - padding - (val / maxEngagement) * (height - 2 * padding);
            return `${x},${y}`;
          }).join(" ");

          const lastVal = counts[6];
          const lastX = padding + (6 / 6) * (width - 2 * padding);
          const lastY = height - padding - (lastVal / maxCount) * (height - 2 * padding);
          const isUpward = counts[6] >= counts[0] && counts[6] > 0;

          const lastEngagement = engagementTimes[6];
          const lastEngagementY = height - padding - (lastEngagement / maxEngagement) * (height - 2 * padding);

          // Compute tooltip information for hover state
          const tooltipContent = counts.map((v, idx) => {
            const d = new Date();
            d.setDate(d.getDate() - (6 - idx));
            const dayLabel = d.toLocaleDateString(isAr ? "ar" : "en", { weekday: 'short' });
            const et = engagementTimes[idx];
            const formattedET = et > 0 ? formatDuration(et, isAr) : (isAr ? "لا يوجد" : "0s");
            return `${dayLabel}: ${v} ${isAr ? "تفاعل" : "events"} (${isAr ? "متوسط التفاعل" : "Avg"}: ${formattedET})`;
          }).join(" | ");

          return (
            <div 
              className="flex items-center gap-1.5 shrink-0 select-none group/spark relative px-1.5 py-1 bg-slate-100/40 hover:bg-slate-100/80 rounded-lg border border-slate-200/40 transition duration-150 cursor-help"
              title={`${isAr ? "سجل التفاعل والأداء لآخر ٧ أيام:" : "7-Day performance benchmark (scan count & avg engagement time):"}\n${tooltipContent}`}
            >
              <div className="flex flex-col text-[6.5px] text-slate-400 font-mono scale-[0.85] origin-right leading-none shrink-0 min-w-[22px] text-right">
                <div className="flex items-center gap-0.5 justify-end" title={isAr ? "أقصى عدد تفاعلات في يوم" : "Max interactions count in 7 days"}>
                  <span className="text-slate-600 font-bold">{Math.max(...counts)}</span>
                  <span className="w-1 h-1 rounded-full bg-emerald-500 shrink-0"></span>
                </div>
                <div className="flex items-center gap-0.5 justify-end mt-0.5" title={isAr ? "أقصى متوسط وقت تفاعل في يوم" : "Max average engagement time in 7 days"}>
                  <span className="text-blue-500 font-bold">{maxEngagement > 1000 ? formatDuration(maxEngagement, isAr) : "0s"}</span>
                  <span className="w-1 h-0.5 bg-blue-500 shrink-0"></span>
                </div>
              </div>
              <div className="relative w-[60px] h-[18px] flex items-center justify-center">
                <svg width={width} height={height} className="overflow-visible">
                  {/* Fill below primary count line */}
                  <path
                    d={`M${padding},${height - padding} ${counts.map((val, index) => {
                      const x = padding + (index / 6) * (width - 2 * padding);
                      const y = height - padding - (val / maxCount) * (height - 2 * padding);
                      return `L${x},${y}`;
                    }).join(" ")} L${width - padding},${height - padding} Z`}
                    fill={isUpward ? "rgba(16, 185, 129, 0.04)" : "rgba(197, 168, 92, 0.03)"}
                    className="transition duration-150"
                  />
                  
                  {/* Secondary Line: Average Engagement Time Baseline (dashed blue line) */}
                  <polyline
                    fill="none"
                    stroke="#3b82f6"
                    strokeWidth="1.1"
                    strokeDasharray="2,1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    points={engagementPoints}
                    className="opacity-70 group-hover/spark:opacity-100 transition duration-150"
                  />

                  {/* Primary Line: Event Frequency Count */}
                  <polyline
                    fill="none"
                    stroke={isUpward ? "#10b981" : "#C5A85C"}
                    strokeWidth="1.3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    points={countPoints}
                    className="transition duration-150"
                  />
                  
                  {/* Indicator for today engagement */}
                  {lastEngagement > 0 && (
                    <circle
                      cx={lastX}
                      cy={lastEngagementY}
                      r="1.2"
                      fill="#3b82f6"
                      className="opacity-90"
                    />
                  )}

                  {/* Today Count indicator pulse */}
                  <circle
                    cx={lastX}
                    cy={lastY}
                    r="1.6"
                    fill={isUpward ? "#10b981" : "#C5A85C"}
                    className="animate-pulse"
                  />
                </svg>
              </div>
            </div>
          );
        };

        return (
          <div id="scan_history_modal_overlay" className="fixed inset-0 bg-slate-950/80 p-4 flex items-center justify-center z-50 animate-fade-in font-sans">
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              className="bg-white max-w-lg w-full rounded-2xl flex flex-col overflow-hidden text-slate-800 shadow-2xl border border-slate-200"
              style={{ maxHeight: "80vh" }}
            >
              {/* Header */}
              <div className="bg-slate-900 text-white px-5 py-4 flex justify-between items-center shrink-0">
                <div className="flex items-center gap-2">
                  <div className="p-1.5 bg-brand-gold/10 rounded-lg text-brand-gold">
                    <History size={18} />
                  </div>
                  <div>
                    <h3 className="text-xs font-extrabold uppercase tracking-widest text-white font-sans">
                      {isAr ? "سجل اتصالات الرمز المباشر" : "Scan Connection History"}
                    </h3>
                    <p className="text-[10px] text-slate-400 font-mono font-medium">
                      {isAr ? "مسار اتصالات رمز الاستجابة السريعة المسجلة محلياً" : "Locally recorded connection and scan event history logs"}
                    </p>
                  </div>
                </div>
                <button
                  id="close_scan_history_btn"
                  onClick={() => {
                    setShowScanHistoryModal(false);
                    setShowConfirmClearHistory(false);
                  }}
                  className="w-8 h-8 rounded-full bg-slate-800 hover:bg-slate-705 text-slate-300 hover:text-white transition flex items-center justify-center text-sm cursor-pointer border-none"
                  title="Close logs"
                >
                  ✕
                </button>
              </div>

              {/* Modal Body */}
              <div className="p-5 flex-1 overflow-y-auto space-y-4">
                {showConfirmClearHistory ? (
                  /* Clear Confirmation view */
                  <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-center space-y-3">
                    <div className="w-10 h-10 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center mx-auto">
                      <Trash2 size={20} />
                    </div>
                    <div className="space-y-1">
                      <h4 className="text-xs font-bold text-slate-900 uppercase">
                        {isAr ? "هل أنت متأكد من رغبتك بالمسح؟" : "Confirm Log Purge"}
                      </h4>
                      <p className="text-[11px] text-slate-600 leading-normal">
                        {isAr 
                          ? "هل أنت متأكد من حذف جميع مسارات الاتصال والمسح المخزنة مؤقتاً؟ هذا الإجراء فوري وغير قابل للاسترداد."
                          : "Are you sure you want to permanently delete your local scan history logs? This action cannot be undone."}
                      </p>
                    </div>
                    <div className="flex justify-center gap-2.5 pt-1.5">
                      <button
                        id="btn_confirm_clear_history_yes"
                        onClick={handleClearHistory}
                        className="px-4 py-1.5 bg-red-600 hover:bg-red-700 text-white font-bold text-[10px] uppercase tracking-wide rounded-lg cursor-pointer transition border-none"
                      >
                        {isAr ? "نعم، احذف الكل" : "Yes, Clear All"}
                      </button>
                      <button
                        id="btn_confirm_clear_history_no"
                        onClick={() => setShowConfirmClearHistory(false)}
                        className="px-4 py-1.5 bg-slate-250 hover:bg-slate-300 text-slate-700 font-bold text-[10px] uppercase tracking-wide rounded-lg cursor-pointer transition border-none"
                      >
                        {isAr ? "إلغاء الإجراء" : "Cancel"}
                      </button>
                    </div>
                  </div>
                ) : (
                  /* Regular list representation */
                  <div className="space-y-3 font-sans">
                    {/* Corporate Executive Email Reporting Desk */}
                    {scanHistory.length > 0 && (
                      <div id="corporate_reporting_desk" className="bg-slate-900 border border-brand-gold/25 p-4 rounded-xl text-white space-y-3 relative overflow-hidden shadow-lg">
                        {/* Decorative background flare */}
                        <div className="absolute top-0 right-0 w-32 h-32 bg-brand-gold/5 rounded-full blur-2xl pointer-events-none" />
                        
                        <div className="flex items-center gap-2 relative">
                          <div className="p-1 bg-brand-gold/15 rounded text-brand-gold shrink-0">
                            <Mail size={13} />
                          </div>
                          <div>
                            <h4 className="text-[10px] font-black uppercase tracking-wider text-brand-gold">
                              {isAr ? "منصة إرسال التقارير التنفيذية للمؤسسات" : "Corporate Client Executive Reporting Desk"}
                            </h4>
                            <p className="text-[8.5px] text-slate-400 font-mono">
                              {isAr ? "تصدير وإرسال سجل تفاعل معتمد بصيغة HTML مخصصة" : "Synthesize and dispatch a certified compliance summary report"}
                            </p>
                          </div>
                        </div>

                        {/* Form Inputs */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1 relative">
                          <div className="space-y-1">
                            <label className="text-[8px] font-bold uppercase tracking-wider text-slate-400 block animate-none" htmlFor="acc_report_recipient_email">
                              {isAr ? "البريد الإلكتروني للمستلم *" : "Recipient Email address *"}
                            </label>
                            <input
                              id="acc_report_recipient_email"
                              type="email"
                              placeholder="executive-board@client.com"
                              value={reportEmail}
                              onChange={(e) => setReportEmail(e.target.value)}
                              className="w-full bg-slate-950 border border-slate-800 focus:border-brand-gold/70 p-2 rounded-lg text-[10.5px] text-white focus:outline-none transition font-sans"
                            />
                          </div>
                          <div className="space-y-1">
                            <label className="text-[8px] font-bold uppercase tracking-wider text-slate-400 block animate-none" htmlFor="acc_report_reference">
                              {isAr ? "المرجع التنظيمي / الشركة" : "Corporate Client / Reference"}
                            </label>
                            <input
                              id="acc_report_reference"
                              type="text"
                              placeholder="e.g. Apex Sovereign Q2 Audit"
                              value={reportReference}
                              onChange={(e) => setReportReference(e.target.value)}
                              className="w-full bg-slate-950 border border-slate-800 focus:border-brand-gold/70 p-2 rounded-lg text-[10.5px] text-white focus:outline-none transition font-sans"
                            />
                          </div>
                        </div>

                        {/* Message state block */}
                        {reportStatus && (
                          <div className={`p-2.5 rounded-lg text-[9px] flex items-start gap-1.5 leading-relaxed font-sans ${
                            reportStatus.type === "success" 
                              ? "bg-emerald-950/40 border border-emerald-500/20 text-emerald-300" 
                              : "bg-red-950/40 border border-red-500/20 text-red-300"
                          }`}>
                            <span className="shrink-0 font-bold uppercase">{reportStatus.type === "success" ? "✓" : "⚠"}</span>
                            <div className="flex-1">
                              <p className="font-bold uppercase tracking-tight text-[8px] mb-0.5">
                                {reportStatus.type === "success" 
                                  ? (isAr ? "تم إرسال التقرير والتحليلات بنجاح" : "Report Dispatched Successfully") 
                                  : (isAr ? "فشل الإرسال" : "Report Error")}
                              </p>
                              <p className="opacity-90 text-[8.5px]">{reportStatus.message}</p>
                              {reportStatus.executiveSummary && (
                                <div className="mt-1.5 p-2 bg-slate-950/60 rounded border border-slate-800 text-[8px] italic text-slate-300">
                                  <strong>{isAr ? "الملخص التنفيذي لـ (AI):" : "AI Executive Summary:"}</strong> "{reportStatus.executiveSummary}"
                                </div>
                              )}
                            </div>
                          </div>
                        )}

                        {/* Buttons Action */}
                        <div className="flex justify-end gap-2 pt-1">
                          {reportStatus && reportStatus.htmlPreview && (
                            <button
                              id="btn_preview_report_html"
                              type="button"
                              onClick={() => {
                                const win = window.open();
                                if (win) {
                                  win.document.write(reportStatus.htmlPreview);
                                  win.document.close();
                                } else {
                                  alert(isAr ? "يرجى السماح بالنوافذ المنبثقة لرؤية المعاينة الكاملة." : "Please allow popups to view the complete HTML report preview.");
                                }
                              }}
                              className="px-2.5 py-1 bg-slate-800 hover:bg-slate-750 text-slate-300 font-bold text-[8.5px] rounded transition uppercase tracking-wider font-mono flex items-center gap-1 cursor-pointer border-none"
                            >
                              <Eye size={10} />
                              {isAr ? "معاينة التقرير" : "View HTML Preview"}
                            </button>
                          )}

                          <button
                            id="btn_send_history_report"
                            type="button"
                            disabled={sendingReport || !reportEmail}
                            onClick={handleSendHistoryEmail}
                            className="px-3 py-1 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 disabled:opacity-40 text-white font-extrabold text-[8.5px] uppercase tracking-wider rounded shadow-sm transition duration-150 cursor-pointer border-none flex items-center gap-1"
                          >
                            {sendingReport ? (
                              <>
                                <span className="w-2.5 h-2.5 border-2 border-white border-t-transparent rounded-full animate-spin shrink-0" />
                                {isAr ? "جاري الإرسال والمواءمة..." : "Dispatching..."}
                              </>
                            ) : (
                              <>
                                <Send size={10} />
                                {isAr ? "إرسال التقرير الفوري" : "Send Executive Report"}
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    )}

                    {/* Interactive Search Bar */}
                    {scanHistory.length > 0 && (
                      <div id="scan_history_search_wrapper" className="relative flex items-center shrink-0">
                        <div className={`absolute pointer-events-none text-slate-400 ${isAr ? "right-3" : "left-3"}`}>
                          <Search size={13} />
                        </div>
                        <input
                          id="scan_history_search_input"
                          type="text"
                          value={scanHistorySearchQuery}
                          onChange={(e) => setScanHistorySearchQuery(e.target.value)}
                          placeholder={
                            isAr 
                              ? "البحث بالصفحة، المعرف، الإجراء، موقع الهبوط أو الكلمة المفتاحية..." 
                              : "Filter logs by page, action, location slug, tags..."
                          }
                          className={`w-full text-xs py-2 rounded-xl border border-slate-200 bg-slate-50/55 focus:outline-none focus:ring-1.5 focus:ring-brand-gold/60 focus:border-brand-gold focus:bg-white transition-all text-slate-800 ${
                            isAr ? "pr-9 pl-8 text-right" : "pl-9 pr-8 text-left"
                          }`}
                        />
                        {scanHistorySearchQuery && (
                          <button
                            id="btn_clear_scan_search"
                            onClick={() => setScanHistorySearchQuery("")}
                            className={`absolute text-[11px] text-slate-400 hover:text-slate-650 transition-colors cursor-pointer w-5 h-5 flex items-center justify-center rounded-full hover:bg-slate-100 ${
                              isAr ? "left-2.5" : "right-2.5"
                            }`}
                            title={isAr ? "مسح البحث" : "Clear search"}
                          >
                            ✕
                          </button>
                        )}
                      </div>
                    )}

                    {scanHistory.length > 0 && (() => {
                      const trendData = [];
                      const daysCount = trendDaysRange;
                      for (let i = daysCount - 1; i >= 0; i--) {
                        const targetDate = new Date();
                        targetDate.setDate(targetDate.getDate() - i);
                        
                        const startOfDay = new Date(
                          targetDate.getFullYear(),
                          targetDate.getMonth(),
                          targetDate.getDate(),
                          0, 0, 0, 0
                        ).getTime();
                        
                        const endOfDay = new Date(
                          targetDate.getFullYear(),
                          targetDate.getMonth(),
                          targetDate.getDate(),
                          23, 59, 59, 999
                        ).getTime();
                        
                        const countForDay = scanHistory.filter((log) => {
                          const logTime = log.eventTimestampMills;
                          return logTime >= startOfDay && logTime <= endOfDay;
                        }).length;
                        
                        const labelPart = targetDate.toLocaleDateString(isAr ? "ar-EG" : "en-US", {
                          month: "short",
                          day: "numeric"
                        });
                        
                        const dayPart = targetDate.toLocaleDateString(isAr ? "ar-EG" : "en-US", {
                          weekday: "short"
                        });
                        
                        trendData.push({
                          date: labelPart,
                          day: dayPart,
                          count: countForDay
                        });
                      }

                      const totalScansForRange = trendData.reduce((acc, curr) => acc + curr.count, 0);

                      return (
                        <div id="scan_trend_chart_container" className="bg-slate-50 border border-slate-150 rounded-xl p-3 space-y-2">
                          <div className="flex justify-between items-center px-1">
                            <div className="space-y-0.5">
                              <h4 className="text-[10px] font-extrabold uppercase tracking-wider text-slate-900 flex items-center gap-1.5 font-sans">
                                <span className="w-1.5 h-1.5 rounded-full bg-brand-gold animate-pulse" />
                                {isAr ? `مسار التفاعل والاتصال (${trendDaysRange} يوم)` : `Scan Trends (${trendDaysRange} Days)`}
                              </h4>
                              <p className="text-[8.5px] text-slate-400 font-mono">
                                {isAr ? "إحصائيات عمليات مسح الرمز والاتصالات اليومية" : "Daily logs of scan frequency count metrics"}
                              </p>
                            </div>
                            <div className="flex items-center gap-2.5">
                              <select 
                                value={trendDaysRange}
                                onChange={(e) => setTrendDaysRange(Number(e.target.value))}
                                className="text-[9.5px] font-bold font-mono uppercase bg-white border border-slate-200 rounded px-2 py-0.5 text-slate-700 focus:outline-none focus:ring-1 focus:ring-brand-gold focus:border-brand-gold cursor-pointer transition-all hover:bg-slate-50"
                              >
                                <option value={7}>{isAr ? "٧ أيام" : "7 Days"}</option>
                                <option value={30}>{isAr ? "٣٠ يوماً" : "30 Days"}</option>
                                <option value={90}>{isAr ? "٩٠ يوماً" : "90 Days"}</option>
                              </select>

                              <div className="text-right">
                                <span className="text-xs font-black text-brand-blue block font-mono leading-none">
                                  {totalScansForRange}
                                </span>
                                <span className="text-[8px] text-slate-400 uppercase tracking-widest font-mono block mt-0.5">
                                  {isAr ? "إجمالي المسح" : "Total Scans"}
                                </span>
                              </div>
                            </div>
                          </div>

                          <div className="h-[95px] w-full mt-1 overflow-hidden" id="trend_chart_recharts_stage">
                            <ResponsiveContainer width="100%" height="100%">
                              <AreaChart
                                data={trendData}
                                margin={{ top: 5, right: 10, left: -32, bottom: 0 }}
                              >
                                <defs>
                                  <linearGradient id="colorScans" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#C5A85C" stopOpacity={0.3} />
                                    <stop offset="95%" stopColor="#C5A85C" stopOpacity={0.0} />
                                  </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                                <XAxis 
                                  dataKey="date" 
                                  stroke="#94a3b8" 
                                  fontSize={8}
                                  tickLine={false}
                                  axisLine={false}
                                  dy={4}
                                  interval={daysCount > 30 ? 14 : daysCount > 7 ? 4 : 0}
                                />
                                <YAxis 
                                  stroke="#94a3b8" 
                                  fontSize={8}
                                  tickLine={false}
                                  axisLine={false}
                                  allowDecimals={false}
                                />
                                <RechartsTooltip
                                  content={({ active, payload }) => {
                                    if (active && payload && payload.length) {
                                      const dataPoint = payload[0].payload;
                                      return (
                                        <div className="bg-slate-900 border border-slate-750 p-2 rounded-lg text-white shadow-xl text-[10px] font-sans space-y-0.5">
                                          <p className="font-bold text-[8.5px] text-slate-300 font-mono uppercase">{dataPoint.day} ({dataPoint.date})</p>
                                          <p className="text-brand-gold font-extrabold flex items-center gap-1">
                                            <span>{dataPoint.count}</span>
                                            <span className="text-[8px] text-slate-400 uppercase font-normal">{isAr ? "مسح" : "scans"}</span>
                                          </p>
                                        </div>
                                      );
                                    }
                                    return null;
                                  }}
                                />
                                <Area 
                                  type="monotone" 
                                  dataKey="count" 
                                  stroke="#C5A85C" 
                                  strokeWidth={1.5}
                                  fillOpacity={1} 
                                  fill="url(#colorScans)" 
                                />
                              </AreaChart>
                            </ResponsiveContainer>
                          </div>
                        </div>
                      );
                    })()}

                    {filteredScanHistory.length === 0 ? (
                      <div className="text-center py-10 space-y-2">
                        <div className="w-12 h-12 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center mx-auto text-slate-400">
                          <History size={24} />
                        </div>
                        <p className="text-[11px] text-slate-500">
                          {scanHistorySearchQuery ? (
                            isAr
                              ? "لا توجد نتائج تطابق بحثك الحالي."
                              : "No matching logs found for your search query."
                          ) : (
                            isAr ? "لا توجد مساحات مسجلة محلياً في الجلسة حتى الآن." : "No local scan history logs registered."
                          )}
                        </p>
                      </div>
                    ) : (
                      <div className="space-y-2 max-h-[22vh] overflow-y-auto pr-1">
                        {filteredScanHistory.map((log) => (
                          <div 
                            key={log.id} 
                            className="p-3 bg-slate-55 hover:bg-slate-100 border border-slate-150 rounded-xl transition duration-150 flex justify-between items-center gap-3 text-left"
                          >
                            <div className="space-y-1 min-w-0 flex-1">
                              <span className="text-[10px] font-bold text-brand-blue block leading-tight">
                                {log.action}
                              </span>
                              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[8.5px] text-slate-400 font-mono">
                                <span className="bg-slate-200/60 px-1 py-0.2 rounded font-sans uppercase text-[7.5px] font-bold shrink-0">
                                  {log.type === "contact" ? (isAr ? "المستشار الفوري" : "Contact QR") : (isAr ? "رابط الفوتر" : "Footer link")}
                                </span>
                                <span>•</span>
                                <span>{log.page?.toUpperCase() || "PORTAL"} Page</span>
                              </div>
                              {log.locationSlug && (
                                <div className="flex flex-wrap items-center gap-1.5 mt-1 pt-0.5">
                                  <span className="bg-amber-500/10 text-amber-700 border border-amber-500/15 px-1.5 py-0.5 rounded text-[7.5px] font-sans font-bold flex items-center gap-0.5 shrink-0">
                                    <MapPin size={8} className="translate-y-[-0.5px]" />
                                    <span>{log.locationSlug}</span>
                                  </span>
                                  {log.locationKeywords && log.locationKeywords.length > 0 && (
                                    <div className="flex items-center gap-1 overflow-hidden shrink-0">
                                      <Tag size={8} className="text-slate-400" />
                                      <span className="text-[7.5px] text-slate-500 font-sans max-w-[150px] truncate">
                                        {log.locationKeywords.slice(0, 2).join(", ")}
                                      </span>
                                    </div>
                                  )}
                                </div>
                              )}
                            </div>
                            
                            {/* 7-day engagement trend sparkline graph specifically for this context */}
                            {renderRowSparkline(log)}

                            <div className="flex flex-col items-end gap-1.5 shrink-0 text-right">
                              <span className="text-[8.5px] text-slate-400 font-mono whitespace-nowrap">
                                {log.timestamp}
                              </span>
                              <div className="flex items-center gap-1">
                                <span className="text-[8.5px] font-mono text-slate-400">
                                  {isAr ? "التفاعل:" : "Engaged:"}
                                </span>
                                <span className={`text-[8.5px] font-mono font-bold px-1.5 py-0.5 rounded flex items-center gap-0.5 ${
                                  log.engagement_time !== undefined 
                                    ? "bg-emerald-500/10 text-emerald-600 border border-emerald-500/20" 
                                    : "bg-amber-500/10 text-amber-600 border border-amber-500/20 animate-pulse"
                                }`}>
                                  <Clock size={8} />
                                  {log.engagement_time !== undefined 
                                    ? formatDuration(log.engagement_time, isAr) 
                                    : (isAr ? "نشط" : "Active")}
                                </span>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Actions Footer */}
              <div className="bg-slate-50 px-5 py-4 flex justify-between items-center border-t border-slate-200 shrink-0 font-sans">
                <span className="text-[9.5px] text-slate-400 font-mono flex items-center gap-1">
                  <Check size={11} className="text-emerald-500 shrink-0 animate-pulse" />
                  {filteredScanHistory.length === scanHistory.length ? (
                    `${scanHistory.length} ${isAr ? "اتصال مخزن محلياً" : "connection events stored"}`
                  ) : (
                    isAr 
                      ? `${filteredScanHistory.length} من أصل ${scanHistory.length} مطابق` 
                      : `${filteredScanHistory.length} of ${scanHistory.length} logs matched`
                  )}
                </span>

                <div className="flex gap-2">
                  {!showConfirmClearHistory && scanHistory.length > 0 && (
                    <>
                      <button
                        id="btn_download_csv_log"
                        onClick={handleDownloadCSVLog}
                        className="px-3 py-1.5 bg-brand-gold hover:bg-amber-500 text-brand-blue font-bold text-[10px] rounded-lg transition duration-200 uppercase tracking-wider font-mono flex items-center gap-1.5 cursor-pointer border-none shadow-sm text-slate-900"
                        title={isAr ? "تصدير السجل بالكامل بصيغة ملف اكسل كـ CSV" : "Download complete connection log as a CSV for reporting"}
                      >
                        <Download size={11} />
                        {isAr ? "تحميل سجل CSV" : "Download CSV Log"}
                      </button>
                      <button
                        id="btn_clear_all_scan_history"
                        onClick={() => setShowConfirmClearHistory(true)}
                        className="px-3 py-1.5 bg-red-50 hover:bg-red-100 text-red-600 hover:text-red-750 text-[10px] rounded-lg transition duration-200 font-bold uppercase tracking-wider font-mono flex items-center gap-1.5 cursor-pointer border border-red-200/50"
                        title={isAr ? "تصفير جميع السجلات" : "Reset your local scan history logs permanently"}
                      >
                        <Trash2 size={11} />
                        {isAr ? "مسح السجل" : "Clear All"}
                      </button>
                    </>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      setShowScanHistoryModal(false);
                      setShowConfirmClearHistory(false);
                    }}
                    className="px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-white hover:text-brand-gold text-[10px] rounded-lg transition duration-200 font-bold uppercase tracking-wider font-mono cursor-pointer border-none shadow"
                  >
                    {isAr ? "إغلاق" : "Return"}
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        );
      })()}

      {/* Dynamic Style Block Injector for Text Scaling and Accessibility Aids */}
      <style id="accessibility-scaling-overrides">
        {`
          :root {
            --accessibility-text-scale: 1;
            --accessibility-ui-scale: 1;
            --accessibility-touch-padding: 0px;
          }

          /* standard LTR/RTL font-scaling */
          html {
            font-size: calc(100% * var(--accessibility-text-scale, 1)) !important;
          }

          /* UI scale rule for scaling borders, panels, and forms dynamically to fit layouts */
          html.acc-autofit-ui-mode button,
          html.acc-autofit-ui-mode select,
          html.acc-autofit-ui-mode input,
          html.acc-autofit-ui-mode textarea,
          html.acc-autofit-ui-mode [role="button"],
          html.acc-autofit-ui-mode .dynamic-panel,
          html.acc-autofit-ui-mode .dynamic-card {
            transform: scale(var(--accessibility-ui-scale, 1));
            transform-origin: center center;
            transition: transform 0.2s cubic-bezier(0.16, 1, 0.3, 1);
          }

          /* Touch targets padding rule to expand tap sizes */
          html.acc-autofit-touch-mode button,
          html.acc-autofit-touch-mode [role="button"],
          html.acc-autofit-touch-mode a.interactive-btn,
          html.acc-autofit-touch-mode input[type="button"],
          html.acc-autofit-touch-mode input[type="submit"] {
            padding-top: calc(12px + var(--accessibility-touch-padding, 0px)) !important;
            padding-bottom: calc(12px + var(--accessibility-touch-padding, 0px)) !important;
            padding-left: calc(18px + var(--accessibility-touch-padding, 0px)) !important;
            padding-right: calc(18px + var(--accessibility-touch-padding, 0px)) !important;
            min-height: 44px !important;
            min-width: 44px !important;
          }

          html.acc-autofit-touch-mode input[type="text"],
          html.acc-autofit-touch-mode input[type="email"],
          html.acc-autofit-touch-mode input[type="tel"],
          html.acc-autofit-touch-mode select {
            padding-top: calc(10px + var(--accessibility-touch-padding, 0px)) !important;
            padding-bottom: calc(10px + var(--accessibility-touch-padding, 0px)) !important;
            min-height: 44px !important;
          }

          /* Force and scale absolute tailwind pixel definitions relative to the multiplier style */
          html .text-\\[7px\\] { font-size: calc(7px * var(--accessibility-text-scale, 1)) !important; }
          html .text-\\[8px\\] { font-size: calc(8px * var(--accessibility-text-scale, 1)) !important; }
          html .text-\\[8\\.5px\\] { font-size: calc(8.5px * var(--accessibility-text-scale, 1)) !important; }
          html .text-\\[9px\\] { font-size: calc(9px * var(--accessibility-text-scale, 1)) !important; }
          html .text-\\[9\\.5px\\] { font-size: calc(9.5px * var(--accessibility-text-scale, 1)) !important; }
          html .text-\\[10px\\] { font-size: calc(10px * var(--accessibility-text-scale, 1)) !important; }
          html .text-\\[10\\.5px\\] { font-size: calc(10.5px * var(--accessibility-text-scale, 1)) !important; }
          html .text-\\[11px\\] { font-size: calc(11px * var(--accessibility-text-scale, 1)) !important; }
          html .text-\\[12px\\] { font-size: calc(12px * var(--accessibility-text-scale, 1)) !important; }
          html .text-\\[13px\\] { font-size: calc(13px * var(--accessibility-text-scale, 1)) !important; }
          html .text-\\[14px\\] { font-size: calc(14px * var(--accessibility-text-scale, 1)) !important; }
          html .text-\\[15px\\] { font-size: calc(15px * var(--accessibility-text-scale, 1)) !important; }
          html .text-\\[16px\\] { font-size: calc(16px * var(--accessibility-text-scale, 1)) !important; }
          html .text-\\[18px\\] { font-size: calc(18px * var(--accessibility-text-scale, 1)) !important; }
          html .text-\\[20px\\] { font-size: calc(20px * var(--accessibility-text-scale, 1)) !important; }
          html .text-\\[22px\\] { font-size: calc(22px * var(--accessibility-text-scale, 1)) !important; }
          html .text-\\[24px\\] { font-size: calc(24px * var(--accessibility-text-scale, 1)) !important; }
          html .text-\\[28px\\] { font-size: calc(28px * var(--accessibility-text-scale, 1)) !important; }
          html .text-\\[32px\\] { font-size: calc(32px * var(--accessibility-text-scale, 1)) !important; }
          html .text-\\[40px\\] { font-size: calc(40px * var(--accessibility-text-scale, 1)) !important; }

          /* Motion reduction rules */
          html.acc-reduce-motion *, 
          html.acc-reduce-motion ::before, 
          html.acc-reduce-motion ::after {
            animation-duration: 0.001ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.001ms !important;
            scroll-behavior: auto !important;
          }

          /* High contrast enhanced parameters */
          html.acc-high-contrast {
            filter: contrast(1.25) saturate(1.1);
          }
          html.acc-high-contrast body {
            background-color: #ffffff !important;
            color: #000000 !important;
          }
          html.acc-high-contrast .dark body {
            background-color: #000000 !important;
            color: #ffffff !important;
          }
          html.acc-high-contrast p, 
          html.acc-high-contrast span, 
          html.acc-high-contrast li, 
          html.acc-high-contrast td {
            color: currentColor !important;
            font-weight: 500 !important;
          }
          html.acc-high-contrast a, 
          html.acc-high-contrast button {
            outline: 2px solid currentColor !important;
            outline-offset: 1px !important;
          }

          /* Warm reading view mode */
          html.acc-reading-mode body {
            background-color: #f4ecd8 !important;
            color: #3b2a1a !important;
          }
          html.acc-reading-mode p, 
          html.acc-reading-mode span, 
          html.acc-reading-mode li, 
          html.acc-reading-mode td {
            font-family: "Playfair Display", "Cairo", Georgia, Georgia, serif !important;
            line-height: 1.85 !important;
            color: #4a341e !important;
          }
          html.acc-reading-mode h1, 
          html.acc-reading-mode h2, 
          html.acc-reading-mode h3, 
          html.acc-reading-mode h4, 
          html.acc-reading-mode h5, 
          html.acc-reading-mode h6 {
            font-family: "Playfair Display", "Cairo", Georgia, Georgia, serif !important;
            color: #271607 !important;
          }

          /* Dyslexic friendly support */
          html.acc-dyslexic, 
          html.acc-dyslexic * {
            font-family: "Comic Sans MS", "Cairo", sans-serif !important;
            letter-spacing: 0.12em !important;
            word-spacing: 0.25em !important;
            line-height: 1.65 !important;
          }
        `}
      </style>

      {/* Floating Accessibility Trigger Button FAB (Bottom-Left) */}
      <button
        id="accessibility_trigger_fab"
        onClick={() => {
          setShowAccessibilityPanel(true);
          const escClose = (e: KeyboardEvent) => {
            if (e.key === "Escape") {
              setShowAccessibilityPanel(false);
              window.removeEventListener("keydown", escClose);
            }
          };
          window.addEventListener("keydown", escClose);
        }}
        className="fixed bottom-6 left-6 z-50 bg-slate-900 border border-slate-800 text-white p-3.5 rounded-full shadow-2xl hover:bg-brand-gold dark:hover:bg-brand-gold hover:text-slate-950 hover:scale-110 active:scale-95 transition-all duration-300 flex items-center justify-center cursor-pointer outline-none focus:ring-2 focus:ring-emerald-500/50"
        title={isAr ? "لوحة تيسير الوصول الرقمي" : "Accessibility & Reading Options"}
        aria-label={isAr ? "فتح لوحة تيسير الوصول" : "Open accessibility panel drawer"}
        role="button"
      >
        <AccessibilityIcon size={20} className="shrink-0" />
      </button>

      {/* Slide-out Accessibility Control Panel (Drawer) */}
      <AnimatePresence>
        {showAccessibilityPanel && (
          <div 
            id="accessibility_panel_overlay"
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs z-55 flex items-stretch cursor-default"
            onClick={() => setShowAccessibilityPanel(false)}
          >
            <div className={`flex-1 flex ${isAr ? "justify-start" : "justify-end"}`}>
              <motion.div
                initial={{ x: isAr ? "-100%" : "100%", opacity: 0.8 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: isAr ? "-100%" : "100%", opacity: 0.8 }}
                transition={{ type: "spring", damping: 28, stiffness: 220 }}
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-sm bg-white dark:bg-slate-900 border-l border-slate-200 dark:border-slate-800 shadow-3xl h-full flex flex-col text-slate-800 dark:text-slate-100 font-sans"
              >
                {/* Header block */}
                <div className="bg-slate-950 text-white p-5 border-b border-slate-800 flex justify-between items-center shrink-0">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-brand-gold/15 text-brand-gold rounded-xl font-bold">
                      <AccessibilityIcon size={20} />
                    </div>
                    <div>
                      <h3 className="text-xs font-extrabold uppercase tracking-widest text-white leading-none font-sans">
                        {isAr ? "تيسير الوصول الرقمي" : "Accessibility Hub"}
                      </h3>
                      <p className="text-[10px] text-slate-400 mt-1 leading-tight font-mono">
                        {isAr ? "خيارات مساعدة القراءة البصرية" : "WCAG 2.1 AA Compliant Display Aids"}
                      </p>
                    </div>
                  </div>
                  <button
                    id="btn_close_acc_panel"
                    type="button"
                    onClick={() => setShowAccessibilityPanel(false)}
                    className="w-8 h-8 rounded-full bg-slate-800 hover:bg-slate-705 text-slate-300 hover:text-white transition flex items-center justify-center text-xs shadow-inner cursor-pointer border-none"
                    title={isAr ? "إغلاق اللوحة" : "Close panel"}
                  >
                    ✕
                  </button>
                </div>

                {/* Dashboard Scrollable Body */}
                <div className="p-5 flex-1 overflow-y-auto space-y-6 scrollbar-thin">
                  
                  {/* Intelligent Screen Auto-Fit Panel */}
                  <div className="space-y-3 pb-4 border-b border-slate-150 dark:border-slate-800/60">
                    <label className="text-[11px] font-extrabold uppercase tracking-wider text-slate-900 dark:text-white flex items-center gap-2">
                      <Sparkles size={14} className="text-brand-gold" />
                      {isAr ? "الملاءمة التلقائية الذكية للشاشة" : "Neural Auto-Fit Engine"}
                    </label>

                    {/* Detected Metrics Real-Time Display */}
                    <div className="p-3 bg-slate-950 text-slate-200 border border-slate-800 rounded-xl space-y-1.5 font-mono text-[9px] leading-relaxed">
                      <div className="flex justify-between border-b border-slate-900 pb-1 text-[8.5px]">
                        <span className="text-slate-400 uppercase font-bold">{isAr ? "ملف الجهاز النشط" : "Device Profile:"}</span>
                        <span className="text-brand-gold font-bold uppercase">{screenMetrics.deviceType}</span>
                      </div>
                      <div className="grid grid-cols-2 gap-2 text-[8px] pt-0.5">
                        <div className="flex justify-between">
                          <span className="text-slate-400">{isAr ? "الأبعاد:" : "View size:"}</span>
                          <span className="text-white font-bold">{screenMetrics.width}x{screenMetrics.height}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-400">{isAr ? "التقريب:" : "Zoom level:"}</span>
                          <span className="text-white font-bold">{screenMetrics.zoom}%</span>
                        </div>
                      </div>
                      <div className="flex justify-between border-t border-slate-900 pt-1 text-[8.5px]">
                        <span className="text-emerald-400 uppercase font-bold">{isAr ? "مقياس النص المحتسب:" : "Computed text scale:"}</span>
                        <span className="text-emerald-400 font-bold">{screenMetrics.calculatedTextScale}%</span>
                      </div>
                      <div className="flex justify-between text-[8px]">
                        <span className="text-blue-400 uppercase font-bold">{isAr ? "مقياس الواجهة المحتسب:" : "Computed UI scale:"}</span>
                        <span className="text-blue-400 font-bold">{screenMetrics.calculatedInterfaceScale}%</span>
                      </div>
                    </div>

                    {/* Independent Toggle Buttons */}
                    <div className="space-y-2.5 pt-1.5 font-sans">
                      {/* Auto Fit Text Size Toggle */}
                      <div className="flex items-center justify-between p-2.5 bg-slate-50 dark:bg-slate-800/30 border border-slate-100 dark:border-slate-800 rounded-xl">
                        <div>
                          <span className="text-[9.5px] font-extrabold text-slate-900 dark:text-white uppercase block leading-none">
                            {isAr ? "ملاءمة حجم النص تلقائياً" : "Auto Fit Text Size"}
                          </span>
                          <span className="text-[8px] text-slate-400 dark:text-slate-500 block mt-0.5 leading-tight">
                            {isAr ? "ضبط تلقائي للخط وفقاً للشاشة والزوم" : "Optimizes typography dynamically for screen spacing"}
                          </span>
                        </div>
                        <button
                          id="btn_autofit_text"
                          type="button"
                          onClick={() => setAccAutoFitText(!accAutoFitText)}
                          className={`w-9 h-5 rounded-full relative transition-colors duration-200 outline-none cursor-pointer border-none ${
                            accAutoFitText ? "bg-emerald-500" : "bg-slate-300 dark:bg-slate-700"
                          }`}
                          role="switch"
                          aria-checked={accAutoFitText}
                          aria-label="Auto-fit text scale"
                        >
                          <span className={`block w-3.5 h-3.5 rounded-full bg-white absolute top-0.7 transition-transform duration-200 ${
                            isAr 
                              ? (accAutoFitText ? "-translate-x-4.5" : "-translate-x-0.5") 
                              : (accAutoFitText ? "translate-x-4.5" : "translate-x-0.5")
                          }`} />
                        </button>
                      </div>

                      {/* Auto Fit Interface Size Toggle */}
                      <div className="flex items-center justify-between p-2.5 bg-slate-50 dark:bg-slate-800/30 border border-slate-100 dark:border-slate-800 rounded-xl">
                        <div>
                          <span className="text-[9.5px] font-extrabold text-slate-900 dark:text-white uppercase block leading-none font-sans">
                            {isAr ? "ملاءمة حجم الواجهة تلقائياً" : "Auto Fit Interface Size"}
                          </span>
                          <span className="text-[8px] text-slate-400 dark:text-slate-500 block mt-0.5 leading-tight font-sans">
                            {isAr ? "تناسب أحجام الأزرار والبطاقات" : "Scales layouts, cards, and modal nodes proportionally"}
                          </span>
                        </div>
                        <button
                          id="btn_autofit_interface"
                          type="button"
                          onClick={() => setAccAutoFitInterface(!accAutoFitInterface)}
                          className={`w-9 h-5 rounded-full relative transition-colors duration-200 outline-none cursor-pointer border-none ${
                            accAutoFitInterface ? "bg-emerald-500" : "bg-slate-300 dark:bg-slate-700"
                          }`}
                          role="switch"
                          aria-checked={accAutoFitInterface}
                          aria-label="Auto-fit interface scale"
                        >
                          <span className={`block w-3.5 h-3.5 rounded-full bg-white absolute top-0.7 transition-transform duration-200 ${
                            isAr 
                              ? (accAutoFitInterface ? "-translate-x-4.5" : "-translate-x-0.5") 
                              : (accAutoFitInterface ? "translate-x-4.5" : "translate-x-0.5")
                          }`} />
                        </button>
                      </div>

                      {/* Auto Fit Reading Mode Toggle */}
                      <div className="flex items-center justify-between p-2.5 bg-slate-50 dark:bg-slate-800/30 border border-slate-100 dark:border-slate-800 rounded-xl">
                        <div>
                          <span className="text-[9.5px] font-extrabold text-slate-900 dark:text-white uppercase block leading-none font-sans">
                            {isAr ? "ملاءمة وضع القراءة" : "Auto Fit Reading Mode"}
                          </span>
                          <span className="text-[8px] text-slate-400 dark:text-slate-500 block mt-0.5 leading-tight font-sans">
                            {isAr ? "تحول دافئ ذكي للمحتوى وفقاً للجهاز أو الوقت" : "Automatically loads warm sepia ambient filters on mobiles"}
                          </span>
                        </div>
                        <button
                          id="btn_autofit_reading"
                          type="button"
                          onClick={() => setAccAutoFitReading(!accAutoFitReading)}
                          className={`w-9 h-5 rounded-full relative transition-colors duration-200 outline-none cursor-pointer border-none ${
                            accAutoFitReading ? "bg-emerald-500" : "bg-slate-300 dark:bg-slate-700"
                          }`}
                          role="switch"
                          aria-checked={accAutoFitReading}
                          aria-label="Auto-fit reading mode"
                        >
                          <span className={`block w-3.5 h-3.5 rounded-full bg-white absolute top-0.7 transition-transform duration-200 ${
                            isAr 
                              ? (accAutoFitReading ? "-translate-x-4.5" : "-translate-x-0.5") 
                              : (accAutoFitReading ? "translate-x-4.5" : "translate-x-0.5")
                          }`} />
                        </button>
                      </div>

                      {/* Auto Fit Touch Targets Toggle */}
                      <div className="flex items-center justify-between p-2.5 bg-slate-50 dark:bg-slate-800/30 border border-slate-100 dark:border-slate-800 rounded-xl">
                        <div>
                          <span className="text-[9.5px] font-extrabold text-slate-900 dark:text-white uppercase block leading-none font-sans">
                            {isAr ? "ملاءمة أهداف اللمس النشط" : "Auto Fit Touch Targets"}
                          </span>
                          <span className="text-[8px] text-slate-400 dark:text-slate-500 block mt-0.5 leading-tight font-sans font-sans">
                            {isAr ? "توسيع مساحات النقر في الهواتف تلقائياً" : "Expands target dimensions to 44px+ on touchscreen views"}
                          </span>
                        </div>
                        <button
                          id="btn_autofit_touch"
                          type="button"
                          onClick={() => setAccAutoFitTouch(!accAutoFitTouch)}
                          className={`w-9 h-5 rounded-full relative transition-colors duration-200 outline-none cursor-pointer border-none ${
                            accAutoFitTouch ? "bg-emerald-500" : "bg-slate-300 dark:bg-slate-700"
                          }`}
                          role="switch"
                          aria-checked={accAutoFitTouch}
                          aria-label="Auto-fit touch targets"
                        >
                          <span className={`block w-3.5 h-3.5 rounded-full bg-white absolute top-0.7 transition-transform duration-200 ${
                            isAr 
                              ? (accAutoFitTouch ? "-translate-x-4.5" : "-translate-x-0.5") 
                              : (accAutoFitTouch ? "translate-x-4.5" : "translate-x-0.5")
                          }`} />
                        </button>
                      </div>
                    </div>

                    {/* Auto Fit Principal Button */}
                    <div className="pt-1.5">
                      <button
                        id="btn_auto_fit_text_size"
                        type="button"
                        onClick={handleResetToSystemRecommended}
                        className="w-full py-2 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-extrabold text-[9px] uppercase tracking-wider rounded-xl shadow-md transition duration-150 cursor-pointer border-none text-center flex items-center justify-center gap-1.5 focus:ring-2 focus:ring-emerald-500/50"
                      >
                        <Sparkles size={11} className="text-white shrink-0" />
                        {isAr ? "تلمس وضبط حجم الخط التلقائي" : "Auto Fit Text Size"}
                      </button>
                    </div>
                  </div>

                  {/* Text Size adjust container */}
                  <div className="space-y-3 pb-4 border-b border-slate-100 dark:border-slate-800/60">
                    <div className="flex justify-between items-center">
                      <label className="text-[11px] font-extrabold uppercase tracking-wider text-slate-900 dark:text-white flex items-center gap-2 font-sans">
                        <Type size={14} className="text-brand-gold" />
                        {isAr ? "حجم نصوص الموقع" : "Adjust Text Size"}
                      </label>
                      <span className="text-xs font-bold font-mono text-emerald-600 bg-emerald-500/10 px-2 py-0.5 rounded-full">
                        {accAutoFitText ? screenMetrics.calculatedTextScale : accTextScale}%
                        {accAutoFitText && <span className="text-[7.5px] text-emerald-600 dark:text-emerald-400 font-bold ml-1 uppercase">(Auto)</span>}
                      </span>
                    </div>

                    {/* Step controls */}
                    <div className="flex items-center gap-2">
                      <button
                        id="btn_dec_text_size"
                        onClick={() => {
                          setAccAutoFitText(false);
                          setAccTextScale(prev => Math.max(80, prev - 10));
                        }}
                        disabled={accTextScale <= 80 && !accAutoFitText}
                        className="flex-1 py-1 px-3 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 disabled:opacity-40 text-slate-700 dark:text-slate-300 font-bold text-xs rounded-lg transition duration-150 cursor-pointer border-none select-none"
                        title={isAr ? "تصغير حجم الخط" : "Decrease text size"}
                      >
                        A- (-)
                      </button>
                      <button
                        id="btn_reset_text_size_only"
                        onClick={() => {
                          setAccAutoFitText(false);
                          setAccTextScale(100);
                        }}
                        className="p-1 px-2.5 bg-brand-gold/10 hover:bg-brand-gold/20 text-brand-gold font-bold text-[10px] uppercase tracking-wider font-mono rounded-lg transition cursor-pointer border-none"
                        title={isAr ? "إعادة تعيين الحجم الافتراضي" : "Reset sizing to 100%"}
                      >
                        {isAr ? "مسح" : "100%"}
                      </button>
                      <button
                        id="btn_inc_text_size"
                        onClick={() => {
                          setAccAutoFitText(false);
                          setAccTextScale(prev => Math.min(200, prev + 10));
                        }}
                        disabled={accTextScale >= 200 && !accAutoFitText}
                        className="flex-1 py-1 px-3 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 disabled:opacity-40 text-slate-700 dark:text-slate-300 font-bold text-xs rounded-lg transition duration-150 cursor-pointer border-none select-none"
                        title={isAr ? "تكبير حجم الخط" : "Increase text size"}
                      >
                        A+ (+)
                      </button>
                    </div>

                    {/* Dynamic Sizing Slider range control */}
                    <div className="space-y-1 pt-1">
                      <input
                        id="acc_range_slider"
                        type="range"
                        min="80"
                        max="200"
                        step="5"
                        value={accAutoFitText ? screenMetrics.calculatedTextScale : accTextScale}
                        onChange={(e) => {
                          setAccAutoFitText(false);
                          setAccTextScale(Number(e.target.value));
                        }}
                        className="w-full h-1.5 bg-slate-150 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500/50"
                        aria-valuemin={80}
                        aria-valuemax={200}
                        aria-valuenow={accAutoFitText ? screenMetrics.calculatedTextScale : accTextScale}
                        aria-label={isAr ? "مؤشر تعديل حجم الخط" : "Text size scale slider"}
                      />
                      <div className="flex justify-between text-[8px] text-slate-400 font-mono">
                        <span>80%</span>
                        <span>{isAr ? "الافتراضي" : "Default"} (100%)</span>
                        <span>200%</span>
                      </div>
                    </div>

                    {/* Size Presets Grid */}
                    <div className="pt-2">
                      <span className="text-[9px] font-bold text-slate-400 block uppercase tracking-wide mb-1.5">
                        {isAr ? "الأحجام السريعة الجاهزة" : "Scale Presets"}
                      </span>
                      <div className="grid grid-cols-4 gap-1.5">
                        {[
                          { val: 80, labelEn: "Small", labelAr: "صغير" },
                          { val: 100, labelEn: "Medium", labelAr: "افتراضي" },
                          { val: 125, labelEn: "Large", labelAr: "كبير" },
                          { val: 150, labelEn: "X-Large", labelAr: "ضخم" }
                        ].map((p) => {
                          const isSelected = !accAutoFitText && accTextScale === p.val;
                          return (
                            <button
                              key={p.val}
                              id={`btn_preset_${p.val}`}
                              onClick={() => {
                                setAccAutoFitText(false);
                                setAccTextScale(p.val);
                              }}
                              className={`py-1 text-[8px] font-bold rounded-md transition duration-150 uppercase tracking-tight cursor-pointer border ${
                                isSelected 
                                  ? "bg-emerald-600 border-emerald-600 text-white" 
                                  : "bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-650 dark:text-slate-350 hover:bg-slate-100 dark:hover:bg-slate-750"
                              }`}
                            >
                              <span>{isAr ? p.labelAr : p.labelEn}</span>
                              <span className="block text-[7px] opacity-80 mt-0.2 font-mono">{p.val}%</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {/* Interactive Live Preview Box */}
                  <div className="p-3 bg-slate-50 dark:bg-slate-950/60 border border-slate-150 dark:border-slate-805 rounded-xl space-y-1.5 overflow-hidden">
                    <span className="text-[8.5px] font-bold text-slate-400 dark:text-slate-500 uppercase font-mono block">
                      {isAr ? "معاينة حية فورية" : "Live Real-Time Preview"}
                    </span>
                    <div className="border-l-2 border-brand-gold pl-2.5 rtl:border-l-0 rtl:border-r-2 rtl:pr-2.5">
                      <p className="text-[10px] font-extrabold text-slate-900 dark:text-white leading-tight font-sans">
                        {isAr ? "الهيئة السيادية للاستشارات وتأسيس الشركات" : "Corporate Sovereignty Advisory Group"}
                      </p>
                      <p className="text-[9px] text-slate-500 dark:text-slate-400 leading-snug mt-1 font-sans">
                        {isAr 
                          ? "تمكين الشركات وتأسيسها بأفضل الممارسات التنظيمية والمهنية المتكاملة." 
                          : "High legibility text scaling works dynamically. Experience elegant layout spacing without overlays."}
                      </p>
                    </div>
                  </div>

                  {/* Visual Display Toggle Aids switches */}
                  <div className="space-y-3.5 pt-2">
                    <label className="text-[11px] font-extrabold uppercase tracking-wider text-slate-900 dark:text-white flex items-center gap-2">
                      <Sliders size={14} className="text-brand-gold" />
                      {isAr ? "مساعدات الرؤية البصرية والقراءة" : "Visual & Display Aids"}
                    </label>

                    <div className="space-y-2.5">
                      {/* High Contrast */}
                      <div className="flex items-center justify-between p-3.5 bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800 rounded-xl">
                        <div>
                          <span className="text-[10px] font-extrabold text-slate-900 dark:text-white uppercase block leading-none">
                            {isAr ? "وضع التباين العالي" : "High Contrast"}
                          </span>
                          <span className="text-[8.5px] text-slate-400 dark:text-slate-500 block mt-0.5 leading-tight">
                            {isAr ? "تحسين وضوح الأحرف والحدود بصرياً" : "Sharpen letter edges and force high luminance borders"}
                          </span>
                        </div>
                        <button
                          id="btn_toggle_high_contrast"
                          type="button"
                          onClick={() => setAccHighContrast(!accHighContrast)}
                          className={`w-10 h-5.5 rounded-full relative transition-colors duration-200 outline-none cursor-pointer border-none ${
                            accHighContrast ? "bg-emerald-500" : "bg-slate-300 dark:bg-slate-700"
                          }`}
                          role="switch"
                          aria-checked={accHighContrast}
                          aria-label="High contrast mode switch"
                        >
                          <span className={`block w-4 h-4 rounded-full bg-white absolute top-0.8 transition-transform duration-200 ${
                            isAr 
                              ? (accHighContrast ? "-translate-x-5" : "-translate-x-1") 
                              : (accHighContrast ? "translate-x-5" : "translate-x-1")
                          }`} />
                        </button>
                      </div>

                      {/* Dark Mode toggle */}
                      <div className="flex items-center justify-between p-3.5 bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800 rounded-xl">
                        <div>
                          <span className="text-[10px] font-extrabold text-slate-900 dark:text-white uppercase block leading-none">
                            {isAr ? "الوضع الداكن المتناسق" : "Advanced Dark Mode"}
                          </span>
                          <span className="text-[8.5px] text-slate-400 dark:text-slate-500 block mt-0.5 leading-tight">
                            {isAr ? "تحويل الشاشات للون داكن لراحة العين" : "Switch site canvas colors to eye-safe dark themes"}
                          </span>
                        </div>
                        <button
                          id="btn_toggle_dark_mode"
                          type="button"
                          onClick={() => setAccDarkMode(!accDarkMode)}
                          className={`w-10 h-5.5 rounded-full relative transition-colors duration-200 outline-none cursor-pointer border-none ${
                            accDarkMode ? "bg-emerald-500" : "bg-slate-300 dark:bg-slate-700"
                          }`}
                          role="switch"
                          aria-checked={accDarkMode}
                          aria-label="Dark mode switch"
                        >
                          <span className={`block w-4 h-4 rounded-full bg-white absolute top-0.8 transition-transform duration-200 ${
                            isAr 
                              ? (accDarkMode ? "-translate-x-5" : "-translate-x-1") 
                              : (accDarkMode ? "translate-x-5" : "translate-x-1")
                          }`} />
                        </button>
                      </div>

                      {/* Warm Reading Mode */}
                      <div className="flex items-center justify-between p-3.5 bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800 rounded-xl">
                        <div>
                          <span className="text-[10px] font-extrabold text-slate-900 dark:text-white uppercase block leading-none">
                            {isAr ? "وضع القراءة الدافئ (سيبيا)" : "Warm Reading Mode"}
                          </span>
                          <span className="text-[8.5px] text-slate-400 dark:text-slate-500 block mt-0.5 leading-tight">
                            {isAr ? "شاشات دافئة بخطوط مخصصة للقراءة الطويلة" : "Kindle style warm sepia with luxury editorial serif fonts"}
                          </span>
                        </div>
                        <button
                          id="btn_toggle_reading_mode"
                          type="button"
                          onClick={() => setAccReadingMode(!accReadingMode)}
                          className={`w-10 h-5.5 rounded-full relative transition-colors duration-200 outline-none cursor-pointer border-none ${
                            accReadingMode ? "bg-emerald-500" : "bg-slate-300 dark:bg-slate-700"
                          }`}
                          role="switch"
                          aria-checked={accReadingMode}
                          aria-label="Reading mode switch"
                        >
                          <span className={`block w-4 h-4 rounded-full bg-white absolute top-0.8 transition-transform duration-200 ${
                            isAr 
                              ? (accReadingMode ? "-translate-x-5" : "-translate-x-1") 
                              : (accReadingMode ? "translate-x-5" : "translate-x-1")
                          }`} />
                        </button>
                      </div>

                      {/* Dyslexia font helper */}
                      <div className="flex items-center justify-between p-3.5 bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800 rounded-xl">
                        <div>
                          <span className="text-[10px] font-extrabold text-slate-900 dark:text-white uppercase block leading-none">
                            {isAr ? "خيار تيسير عسر القراءة" : "Dyslexia-Friendly Layout"}
                          </span>
                          <span className="text-[8.5px] text-slate-400 dark:text-slate-500 block mt-0.5 leading-tight">
                            {isAr ? "استبدال الخطوط بتباعد مريح للحروف وسهل الفهم" : "Increases letter spacing & shifts default fonts to high legibility types"}
                          </span>
                        </div>
                        <button
                          id="btn_toggle_dyslexia"
                          type="button"
                          onClick={() => setAccDyslexiaFont(!accDyslexiaFont)}
                          className={`w-10 h-5.5 rounded-full relative transition-colors duration-200 outline-none cursor-pointer border-none ${
                            accDyslexiaFont ? "bg-emerald-500" : "bg-slate-300 dark:bg-slate-700"
                          }`}
                          role="switch"
                          aria-checked={accDyslexiaFont}
                          aria-label="Dyslexia friendly layout switch"
                        >
                          <span className={`block w-4 h-4 rounded-full bg-white absolute top-0.8 transition-transform duration-200 ${
                            isAr 
                              ? (accDyslexiaFont ? "-translate-x-5" : "-translate-x-1") 
                              : (accDyslexiaFont ? "translate-x-5" : "translate-x-1")
                          }`} />
                        </button>
                      </div>

                      {/* Reduce Motion */}
                      <div className="flex items-center justify-between p-3.5 bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800 rounded-xl">
                        <div>
                          <span className="text-[10px] font-extrabold text-slate-900 dark:text-white uppercase block leading-none">
                            {isAr ? "تقليل الحركات والتأثيرات" : "Reduce Motion Mode"}
                          </span>
                          <span className="text-[8.5px] text-slate-400 dark:text-slate-500 block mt-0.5 leading-tight">
                            {isAr ? "تعطيل حركات انتقال للمستخدمين ذوي الحساسية" : "Stop animated layers and transitions dynamic sweeps"}
                          </span>
                        </div>
                        <button
                          id="btn_toggle_reduce_motion"
                          type="button"
                          onClick={() => setAccReduceMotion(!accReduceMotion)}
                          className={`w-10 h-5.5 rounded-full relative transition-colors duration-200 outline-none cursor-pointer border-none ${
                            accReduceMotion ? "bg-emerald-500" : "bg-slate-300 dark:bg-slate-700"
                          }`}
                          role="switch"
                          aria-checked={accReduceMotion}
                          aria-label="Reduce motion switch"
                        >
                          <span className={`block w-4 h-4 rounded-full bg-white absolute top-0.8 transition-transform duration-200 ${
                            isAr 
                              ? (accReduceMotion ? "-translate-x-5" : "-translate-x-1") 
                              : (accReduceMotion ? "translate-x-5" : "translate-x-1")
                          }`} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Reset and Action footer */}
                <div className="bg-slate-950 p-5 border-t border-slate-800 flex justify-between gap-3 shrink-0">
                  <button
                    id="btn_reset_all_acc"
                    onClick={handleResetAccessibility}
                    className="flex-1 py-1.5 px-3 bg-red-950/40 hover:bg-red-950/80 text-red-400 border border-red-900/30 font-bold text-[10px] uppercase tracking-wider font-mono rounded-xl transition duration-150 flex items-center justify-center gap-1.5 cursor-pointer"
                    title={isAr ? "إعادة تعيين كافة الأوضاع" : "Clear all overrides to default states"}
                  >
                    <RotateCcw size={12} />
                    {isAr ? "إعادة ضبط الوصول" : "Reset All"}
                  </button>
                  <button
                    id="btn_close_drawer_acc"
                    onClick={() => setShowAccessibilityPanel(false)}
                    className="flex-1 py-1.5 px-3 bg-brand-gold hover:bg-brand-amber text-slate-950 font-extrabold text-[10px] uppercase tracking-wider rounded-xl transition duration-150 cursor-pointer border-none text-center shadow"
                  >
                    {isAr ? "العودة وتأكيد الإغلاق" : "Confirm & Close"}
                  </button>
                </div>
              </motion.div>
            </div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
