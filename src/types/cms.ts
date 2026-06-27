export type PageStatus = "published" | "draft" | "scheduled" | "archived" | "deleted";

export interface SEOData {
  focusKeyword: string;
  metaTitle: string;
  metaDescription: string;
  canonicalUrl: string;
  ogTitle: string;
  ogDescription: string;
  schemaMarkup: string;
  seoScore: number;
}

export interface CmsBlock {
  id: string;
  type: "text" | "heading" | "image" | "video" | "gallery" | "faq" | "testimonial" | "team" | "pricing" | "cta" | "form" | "map" | "customHtml";
  contentEn: string;
  contentAr: string;
  props?: Record<string, any>;
  isSavedBlock?: boolean;
  savedLabel?: string;
}

export interface CmsSection {
  id: string;
  type: "hero" | "about" | "services" | "testimonials" | "faq" | "cta" | "contact" | "statistics" | "timeline" | "team" | "blog" | "pricing" | "custom";
  titleEn: string;
  titleAr: string;
  isVisible: boolean;
  isScheduled?: boolean;
  scheduledTime?: string;
  blocks: CmsBlock[];
}

export interface Webpage {
  id: string;
  titleEn: string;
  titleAr: string;
  slug: string;
  status: PageStatus;
  scheduledPublishDate?: string;
  expiryDate?: string;
  author: string;
  language: "en" | "ar" | "bilingual";
  createdAt: string;
  updatedAt: string;
  sections: CmsSection[];
  seo: SEOData;
  pageViews: number;
  bounceRate: number;
  conversionRate: number;
  leadsGenerated: number;
  // Content Staging Extension fields
  liveSections?: CmsSection[];
  liveSeo?: SEOData;
  liveTitleEn?: string;
  liveTitleAr?: string;
  liveSlug?: string;
  liveStatus?: string;
  hasStagedChanges?: boolean;
  lastStagedAt?: string;
  stagedBy?: string;
}

export interface GlobalContent {
  companyNameEn: string;
  companyNameAr: string;
  phone: string;
  email: string;
  whatsapp: string;
  officeAddressEn: string;
  officeAddressAr: string;
  linkedin: string;
  twitter: string;
  facebook: string;
}

export interface PageRevision {
  id: string;
  pageId: string;
  version: number;
  updatedAt: string;
  updatedBy: string;
  changeSummary: string;
  sectionsSnapshot: CmsSection[];
  seoSnapshot: SEOData;
}

export interface UserRole {
  id: string;
  name: string;
  role: "super_admin" | "admin" | "editor" | "author" | "seo_manager" | "content_manager";
  avatar: string;
  email: string;
}

export interface ActivityLog {
  id: string;
  timestamp: string;
  user: string;
  role: string;
  action: string;
  itemTitle: string;
  status: "success" | "pending_review" | "approved";
}
