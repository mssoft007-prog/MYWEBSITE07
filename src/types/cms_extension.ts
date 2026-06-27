import { CmsSection } from "./cms";

export interface CollectionItem {
  id: string;
  collectionType: "testimonials" | "faqs" | "partners" | "services";
  titleEn: string;
  titleAr: string;
  descriptionEn: string;
  descriptionAr: string;
  category?: string;
  metadata?: Record<string, string | number>;
}

export interface SmartRule {
  id: string;
  name: string;
  triggerType: "page_url" | "audience_persona" | "scroll_depth" | "visitor_location";
  triggerCondition: string; // e.g. "contains_tax", "HNW_investor", "arabic_nlp"
  appliedCtaEn: string;
  appliedCtaAr: string;
  actionType: "inject_calculator" | "vip_banner" | "rtl_auto" | "service_promotion";
  isActive: boolean;
}

export interface ReusableTemplate {
  id: string;
  name: string;
  category: "hero" | "features" | "reviews" | "pricing" | "faqs";
  sections: CmsSection[];
  usageCount: number;
}

export interface BusinessGlossaryTerm {
  english: string;
  arabic: string;
  context: string;
}
