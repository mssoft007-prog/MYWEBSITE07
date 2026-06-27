import { Webpage, GlobalContent, PageRevision, UserRole, ActivityLog, CmsSection, CmsBlock } from "../types/cms";

// Pre-seeded multi-channel landing pages
export const preseededPages: Webpage[] = [
  {
    id: "page-dubai-setup",
    titleEn: "Dubai Mainland Business Setup",
    titleAr: "تأسيس الشركات بر دبي",
    slug: "dubai-mainland-business-setup",
    status: "published",
    author: "Amr Selim",
    language: "bilingual",
    createdAt: "2026-03-10T08:00:00.000Z",
    updatedAt: "2026-06-10T14:30:00.000Z",
    pageViews: 14820,
    bounceRate: 38.4,
    conversionRate: 4.8,
    leadsGenerated: 711,
    seo: {
      focusKeyword: "dubai mainland",
      metaTitle: "Dubai Mainland Business Setup & Company Formation | Elite Core",
      metaDescription: "Establish your mainland company in Dubai with customized legal structures, fast-track trade licenses, and dedicated PRO coordination.",
      canonicalUrl: "https://elitecore.ae/dubai-mainland-business-setup",
      ogTitle: "Elite Dubai Mainland Company Setup Advisory",
      ogDescription: "Fast-track corporate registration, trade licenses, and local local sponsorship in downtown Dubai mainland.",
      schemaMarkup: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Service",
        "name": "Dubai Mainland Business Setup Advisory",
        "provider": { "@type": "LocalBusiness", "name": "Elite Core Advisory LLC" },
        "areaServed": "Dubai UAE"
      }, null, 2),
      seoScore: 92
    },
    sections: [
      {
        id: "sec-hero-1",
        type: "hero",
        titleEn: "Instant Dubai Mainland Company Registration",
        titleAr: "تأسيس فوري وسريع للشركات في بر دبي الرئيسي",
        isVisible: true,
        blocks: [
          {
            id: "b-hero-h",
            type: "heading",
            contentEn: "Premium Corporate Entry Into the Dubai Mainland Market",
            contentAr: "البوابة التنفيذية الأكثر أماناً لأسواق إمارة دبي",
            props: { subtitleEn: "Establish a 100% foreign-owned UAE business in Downtown Dubai with Elite PRO representation.", subtitleAr: "تأسيس شركات مملوكة بنسبة 100% للأجانب ببر دبي الرئيسي مع تمثيل PRO متكامل" }
          },
          {
            id: "b-hero-c",
            type: "cta",
            contentEn: "Download Formation Setup Guide PDF",
            contentAr: "تحميل الدليل الاسترشادي المتكامل مجاناً",
            props: { type: "download", link: "#", secondaryTextEn: "Or book a live virtual call", secondaryTextAr: "أو احجز موعداً إرشادياً مباشراً" }
          }
        ]
      },
      {
        id: "sec-about-1",
        type: "about",
        titleEn: "Why Establish on Dubai Mainland?",
        titleAr: "لماذا تختار التأسيس ببر دبي؟",
        isVisible: true,
        blocks: [
          {
            id: "b-about-t",
            type: "text",
            contentEn: "Dubai Mainland entities are licensed under the Department of Economy and Tourism (DET). They offer unlimited scope of business activities, freedom to trade worldwide, and robust options to secure prime commercial office spaces.",
            contentAr: "تخضع شركات بر دبي لتراخيص دائرة الاقتصاد والسياحة (DET) بدبي. تتيح لك نطاقاً واسعاً غير محدود للتعاملات التجارية وتملك الأصول مع حرية تامة في التداول حول العالم واستئجار المكاتب التجارية الفخمة."
          }
        ]
      },
      {
        id: "sec-pricing-1",
        type: "pricing",
        titleEn: "Corporate Formation Packages",
        titleAr: "باقات التأسيس والترخيص التجاري",
        isVisible: true,
        blocks: [
          {
            id: "b-pricing-box",
            type: "pricing",
            contentEn: "Mainland Elite Setup Package: AED 14,999",
            contentAr: "باقة النخبة لتأسيس بر دبي: 14,999 درهم إماراتي",
            props: {
              featuresEn: ["DET Mainland Trade License", "Corporate MOA & AOA Drafting", "Local Service Agent Alignment", "First Year VAT Strategy Consultation"],
              featuresAr: ["رخصة دائرة الاقتصاد والسياحة", "صياغة المذكرة التأسيسية والعقد", "تنسيق وكيل الخدمات المحلي", "جلسة مجانية لتخطيط ضريبة القيمة المضافة"]
            }
          }
        ]
      },
      {
        id: "sec-faq-1",
        type: "faq",
        titleEn: "Mainland Setup FAQs",
        titleAr: "الأسئلة الشائعة حول بر دبي",
        isVisible: true,
        blocks: [
          {
            id: "b-faq-box",
            type: "faq",
            contentEn: "Do I need a local UAE partner?",
            contentAr: "هل أحتاج إلى شريك مواطن ببر دبي؟",
            props: {
              answerEn: "No, under current UAE regulations, foreign investors can retain 100% ownership for thousands of commercial and professional activities on the mainland.",
              answerAr: "كلا، وفقاً للقوانين واللوائح الاتحادية الحالية، تتيح الدولة ملكية بنسبة 100% للمستثمرين الأجانب في آلاف الأنشطة التجارية والمهنية."
            }
          }
        ]
      }
    ]
  },
  {
    id: "page-corporate-tax-landing",
    titleEn: "UAE 9% Corporate Tax Campaign",
    titleAr: "الامتثال لضريبة الشركات الاتحادية 9%",
    slug: "uae-corporate-tax-compliance",
    status: "published",
    author: "Mohammed Al-Sudais",
    language: "en",
    createdAt: "2026-04-15T10:00:00.000Z",
    updatedAt: "2026-06-08T11:22:00.000Z",
    pageViews: 8940,
    bounceRate: 41.2,
    conversionRate: 6.2,
    leadsGenerated: 554,
    seo: {
      focusKeyword: "corporate tax uae",
      metaTitle: "UAE Federal Corporate Tax 9% Structuring | Elite Advisory",
      metaDescription: "Register under the UAE FTA and optimize tax rates. Complete advisory on qualifying freezone zero rates and transfer pricing filings.",
      canonicalUrl: "https://elitecore.ae/uae-corporate-tax-compliance",
      ogTitle: "UAE Corporate Tax 9% Advisory Desk",
      ogDescription: "Professional FTA tax representations, corporate assessments, and transfer pricing audits.",
      schemaMarkup: "",
      seoScore: 88
    },
    sections: [
      {
        id: "sec-tax-hero",
        type: "hero",
        titleEn: "Qualifying Corporate Tax Advisory UAE",
        titleAr: "استشارات ضريبة الشركات الاتحادية بمعدل 9%",
        isVisible: true,
        blocks: [
          {
            id: "b-tax-heading",
            type: "heading",
            contentEn: "Restructuring Businesses to Align with standard 9% FTA Corporate Tax",
            contentAr: "إعادة هيكلة الشركات لتتطابق بدقة مع ضريبة الشركات 9%",
            props: { subtitleEn: "Ensure zero-percent qualifying exempt status for free zone subsidiaries.", subtitleAr: "ضمان تطبيق النسبة الصفرية لشركات المناطق الحرة المؤهلة." }
          }
        ]
      },
      {
        id: "sec-tax-timeline",
        type: "timeline",
        titleEn: "Chronology of Tax Filings",
        titleAr: "الجدول الزمني لتقديم الإقرارات والالتزام الضريبي",
        isVisible: true,
        blocks: [
          {
            id: "b-tax-time",
            type: "text",
            contentEn: "Step 1: FTA Portal Tax Registration\nStep 2: Transfer pricing and relative transaction scoping\nStep 3: Quarterly pre-auditing checks\nStep 4: Formal annual tax return filing.",
            contentAr: "الخطوة ١: التسجيل عبر بوابة الهيئة الرقمية\nالخطوة ٢: مطابقة أسعار التحويل والمعاملات المرتبطة\nالخطوة ٣: المراجعة ربع السنوية للمستندات والدفاتر\nالخطوة ٤: تقديم الإقرار السنوي الرسمي."
          }
        ]
      }
    ]
  }
];

// Default Global Content settings
export const defaultGlobalContent: GlobalContent = {
  companyNameEn: "Elite Core Advisory LLC",
  companyNameAr: "إليت كور للخدمات الاستشارية ذ.م.م",
  phone: "+971 4 840 9321",
  email: "executive@elitecore.ae",
  whatsapp: "+971 52 987 6543",
  officeAddressEn: "Executive Suite 1804, Prime Tower, Business Bay, Dubai, United Arab Emirates",
  officeAddressAr: "جناح تنفيذي 1804، برج برايم، الخليج التجاري، دبي، الإمارات العربية المتحدة",
  linkedin: "https://linkedin.com/company/elite-core-advisory-ae",
  twitter: "https://twitter.com/elitecoredu",
  facebook: "https://facebook.com/elitecore.ae"
};

// User Roles Simulation for CMS workflow
export const preseededRoles: UserRole[] = [
  { id: "role-1", name: "Mohammed Alsubai", role: "super_admin", email: "mohammed@elitecore.ae", avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80" },
  { id: "role-2", name: "Sarah Jenkins", role: "seo_manager", email: "sarah.j@elitecore.ae", avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80" },
  { id: "role-3", name: "Tariq Mansour", role: "content_manager", email: "tariq.m@elitecore.ae", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80" },
  { id: "role-4", name: "Zainab Al-Mansoori", role: "editor", email: "zainab@elitecore.ae", avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80" }
];

// Activity logging for multi-user transparency
export const preseededActivityLogs: ActivityLog[] = [
  { id: "act-1", timestamp: "2026-06-11T13:45:00.000Z", user: "Mohammed Alsubai", role: "Super Admin", action: "Published Page Revision", itemTitle: "Dubai Mainland Business Setup", status: "approved" },
  { id: "act-2", timestamp: "2026-06-11T12:30:00.000Z", user: "Sarah Jenkins", role: "SEO Manager", action: "Updated Focus Keywords", itemTitle: "UAE 9% Corporate Tax Campaign", status: "approved" },
  { id: "act-3", timestamp: "2026-06-11T11:20:00.000Z", user: "Zainab Al-Mansoori", role: "Editor", action: "Cloned Campaign Lander", itemTitle: "Dubai Trade License Freezone", status: "pending_review" },
  { id: "act-4", timestamp: "2026-06-11T10:15:00.000Z", user: "Tariq Mansour", role: "Content Manager", action: "Generated AI FAQs Blocks", itemTitle: "UAE 9% Corporate Tax Campaign", status: "approved" }
];

// Saved block library template
export const savedBlockTemplates: CmsBlock[] = [
  {
    id: "lib-block-cta",
    type: "cta",
    contentEn: "Unlock Instant Business Setup Session",
    contentAr: "احجز جلسة استشارية فورية لتأسيس شركتك",
    isSavedBlock: true,
    savedLabel: "Gold VIP Interactive CTA Button Block",
    props: { link: "#", scheme: "vip-gold" }
  },
  {
    id: "lib-block-pricing",
    type: "pricing",
    contentEn: "Elite Freezone Startup Package starting at AED 9,500 only",
    contentAr: "باقة المناطق الحرة الفائقة للمستشارين تبدأ من 9,500 درهم إماراتي",
    isSavedBlock: true,
    savedLabel: "Premium Starter Price Deck",
    props: { featuresEn: ["Zero Sponsorship Partner", "Includes 1 Resident Visa Allocation", "Approved Bank Account introductions"], featuresAr: ["ملكية ١٠٠٪ بدون كفيل محلي", "تخصيص فيزا إقامة واحدة للمستثمر", "تسهيل فتح حساب بنكي معتمد"] }
  }
];
