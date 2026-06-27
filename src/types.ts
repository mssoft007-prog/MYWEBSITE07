export type Language = "en" | "ar";

export interface Service {
  id: string;
  slug: string;
  titleEn: string;
  titleAr: string;
  descriptionEn: string;
  descriptionAr: string;
  fullContentEn: string;
  fullContentAr: string;
  category: "CSP" | "Tax & Finance" | "Logistics" | "IT & Marketing" | "Government & PRO";
  icon: string; // Lucide icon name
  priceEn?: string;
  priceAr?: string;
}

export interface ServiceFAQ {
  qEn: string;
  qAr: string;
  aEn: string;
  aAr: string;
}

export interface ServiceTimelineStep {
  titleEn: string;
  titleAr: string;
  descEn: string;
  descAr: string;
  durationEn?: string;
  durationAr?: string;
}

export interface ServicePackage {
  nameEn: string;
  nameAr: string;
  priceEn: string;
  priceAr: string;
  featuresEn: string[];
  featuresAr: string[];
}

export interface ServiceCaseStudy {
  titleEn: string;
  titleAr: string;
  challengeEn: string;
  challengeAr: string;
  solutionEn: string;
  solutionAr: string;
  resultEn: string;
  resultAr: string;
}

export interface ServiceSEOData {
  focusKeywords: string[];
  metaTitle: string;
  metaDescription: string;
  canonicalUrl: string;
  breadcrumbs: string[];
  ogTitle: string;
  ogDescription: string;
  twitterTitle: string;
  twitterDescription: string;
  schemas: {
    breadcrumbSchema: string; // JSON-LD string or object
    serviceSchema: string;
    faqSchema: string;
    localBusinessSchema: string;
  };
}

export interface ExtendedService extends Service {
  heroTitleEn?: string;
  heroTitleAr?: string;
  heroSubtitleEn?: string;
  heroSubtitleAr?: string;
  overviewEn?: string;
  overviewAr?: string;
  benefitsEn?: string[];
  benefitsAr?: string[];
  whyChooseEn?: string[];
  whyChooseAr?: string[];
  timeline?: ServiceTimelineStep[];
  requiredDocsEn?: string[];
  requiredDocsAr?: string[];
  pricingPackages?: ServicePackage[];
  industriesEn?: string[];
  industriesAr?: string[];
  faqsList?: ServiceFAQ[];
  relatedSlugs?: string[];
  caseStudies?: ServiceCaseStudy[];
  seoData?: ServiceSEOData;
}

export interface LocationSEOPage {
  slug: string; // e.g. "dubai-business-setup"
  titleEn: string;
  titleAr: string;
  metaTitleEn: string;
  metaTitleAr: string;
  metaDescriptionEn: string;
  metaDescriptionAr: string;
  focusKeywords: string[];
  heroTitleEn: string;
  heroTitleAr: string;
  heroSubtitleEn: string;
  heroSubtitleAr: string;
  contentEn: string; // rich content 1500+ words
  contentAr: string;
  faqEn: { q: string; a: string }[];
  faqAr: { q: string; a: string }[];
  schemas: {
    localBusinessSchema: string;
    breadcrumbSchema: string;
  };
}

export interface SEOMetadata {
  focusKeyword: string;
  metaTitle: string;
  metaDescription: string;
  canonicalUrl: string;
  ogTitle: string;
  ogDescription: string;
  twitterTitle: string;
  twitterDescription: string;
  robotsMeta: string; // "index, follow" | "noindex, nofollow"
  seoScore: number;
  keywordDensity: number;
  readabilityScore: number;
  aiSuggestions: string[];
  internalLinksCount: number;
}

export interface Blog {
  id: string;
  slug: string;
  title: string;
  content: string; // HTML or Markdown
  summary: string;
  language: Language;
  author: string;
  category: string;
  publishedAt: string;
  image: string;
  status: "draft" | "published";
  seo: SEOMetadata;
}

export interface Lead {
  id: string;
  name: string;
  email: string;
  phone: string;
  companyName?: string;
  serviceId?: string; // Links to a service
  serviceName?: string;
  message: string;
  status: "new" | "contacted" | "qualified" | "closed";
  createdAt: string;
  source: "Contact Form" | "Quote Request" | "Consultation Booker" | "Newsletter";
  preferredDate?: string;
  preferredTime?: string;
}

export interface FAQ {
  id: string;
  category: "General" | "Business Setup" | "Tax & VAT" | "Immigration";
  questionEn: string;
  questionAr: string;
  answerEn: string;
  answerAr: string;
}

export interface Testimonial {
  id: string;
  nameEn: string;
  nameAr: string;
  companyEn: string;
  companyAr: string;
  roleEn: string;
  roleAr: string;
  reviewEn: string;
  reviewAr: string;
  rating: number;
  image: string;
}

export interface Career {
  id: string;
  titleEn: string;
  titleAr: string;
  departmentEn: string;
  departmentAr: string;
  locationEn: string;
  locationAr: string;
  typeEn: string; // e.g. "Full-time"
  typeAr: string;
  salaryRange?: string;
  requirementsEn: string[];
  requirementsAr: string[];
  descriptionEn: string;
  descriptionAr: string;
  status: "active" | "closed";
}

export interface GeneralSettings {
  siteNameEn: string;
  siteNameAr: string;
  taglineEn: string;
  taglineAr: string;
  phone: string;
  email: string;
  addressEn: string;
  addressAr: string;
  whatsappNumber: string;
  officeHoursEn: string;
  officeHoursAr: string;
  metaKeywordsEn: string;
  metaKeywordsAr: string;
  enableQrAudioFeedback: boolean;
  qrAudioSoundscape?: "chime" | "ping" | "voice";
  linkedinUrl?: string;
  twitterUrl?: string;
  facebookUrl?: string;
  instagramUrl?: string;
}

export interface AuditLog {
  id: string;
  timestamp: string;
  user: string;
  action: string;
  details: string;
  ip: string;
}

export interface ThemeSection {
  id: string;
  nameEn: string;
  nameAr: string;
  order: number;
  visible: boolean;
}

export interface ThemeConfig {
  id: string;
  name: string;
  nameAr: string;
  tagline: string;
  philosophy: string;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  slateColor: string;
  bgColor: string;
  textColor: string;
  borderCardColor: string;
  borderRadius: string;
  shadowStyle: string;
  headingFont: string;
  bodyFont: string;
  arabicFont: string;
  headingWeight: string;
  letterSpacing: string;
  lineHeight: string;
  stickyHeader: boolean;
  transparentHeader: boolean;
  megaMenu: boolean;
  navigationCTA: boolean;
  showLangSwitcher: boolean;
  showSearchBar: boolean;
  mobileHeaderLayout: "compact" | "centered" | "minimal";
  mobileMenuSticky: boolean;
  mobileButtonRadius: string;
  footerLayout: "classic" | "corporate" | "minimal" | "split";
  showNewsletter: boolean;
  showCertifications: boolean;
  showSocialLinks: boolean;
  copyrightText: string;
  copyrightTextAr: string;
  enableScrollAnimations: boolean;
  enableHoverEffects: boolean;
  enablePageTransitions: boolean;
  enableCounters: boolean;
  enableBackgroundEffects: boolean;
  themeMode: "light" | "dark" | "auto";
  sections: ThemeSection[];
}

