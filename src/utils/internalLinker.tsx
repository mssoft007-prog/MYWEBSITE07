import React from "react";

export interface LinkRule {
  id: string;
  keyword: string;
  slug: string; // Target service slug or page name
  isEnabled: boolean;
  priority: "High" | "Medium" | "Low";
}

// Pre-populated default linking rules matching services list and key GCC compliance sectors
export const defaultLinkRules: LinkRule[] = [
  { id: "r1", keyword: "corporate services", slug: "corporate-services-provider", isEnabled: true, priority: "High" },
  { id: "r2", keyword: "document clearing", slug: "document-clearing-services", isEnabled: true, priority: "Medium" },
  { id: "r3", keyword: "company setup", slug: "business-setup-company-formation", isEnabled: true, priority: "High" },
  { id: "r4", keyword: "business setup", slug: "business-setup-company-formation", isEnabled: true, priority: "High" },
  { id: "r5", keyword: "company formation", slug: "business-setup-company-formation", isEnabled: true, priority: "High" },
  { id: "r6", keyword: "mainland LLC", slug: "business-setup-company-formation", isEnabled: true, priority: "High" },
  { id: "r7", keyword: "PRO services", slug: "pro-services", isEnabled: true, priority: "Medium" },
  { id: "r8", keyword: "banking consultancy", slug: "banking-consultancy", isEnabled: true, priority: "Medium" },
  { id: "r9", keyword: "bank account", slug: "banking-consultancy", isEnabled: true, priority: "High" },
  { id: "r10", keyword: "accounting", slug: "accounting-bookkeeping", isEnabled: true, priority: "High" },
  { id: "r11", keyword: "bookkeeping", slug: "accounting-bookkeeping", isEnabled: true, priority: "Medium" },
  { id: "r12", keyword: "VAT registration", slug: "vat-registration-filing", isEnabled: true, priority: "Medium" },
  { id: "r13", keyword: "VAT", slug: "vat-registration-filing", isEnabled: true, priority: "Low" },
  { id: "r14", keyword: "corporate tax", slug: "corporate-tax-consultancy", isEnabled: true, priority: "High" },
  { id: "r15", keyword: "FTA", slug: "corporate-tax-consultancy", isEnabled: true, priority: "High" },
  { id: "r16", keyword: "Federal Tax Authority", slug: "corporate-tax-consultancy", isEnabled: true, priority: "High" },
  { id: "r17", keyword: "customs clearance", slug: "customs-clearance-services", isEnabled: true, priority: "Medium" },
  { id: "r18", keyword: "e-commerce", slug: "ecommerce-solutions", isEnabled: true, priority: "Medium" },
  { id: "r19", keyword: "web design", slug: "web-design-development", isEnabled: true, priority: "Low" },
  { id: "r20", keyword: "web development", slug: "web-design-development", isEnabled: true, priority: "Low" },
  { id: "r21", keyword: "trade license", slug: "trade-license-services", isEnabled: true, priority: "High" },
  { id: "r22", keyword: "Golden Visa", slug: "visa-immigration-services", isEnabled: true, priority: "High" },
  
  // Arabic rules matching local corporate lexicon
  { id: "r23", keyword: "تأسيس الشركات", slug: "business-setup-company-formation", isEnabled: true, priority: "High" },
  { id: "r24", keyword: "ضريبة الشركات", slug: "corporate-tax-consultancy", isEnabled: true, priority: "High" },
  { id: "r25", keyword: "الإقامة الذهبية", slug: "visa-immigration-services", isEnabled: true, priority: "High" },
  { id: "r26", keyword: "الهيئة الاتحادية للضرائب", slug: "corporate-tax-consultancy", isEnabled: true, priority: "High" },
  { id: "r27", keyword: "حساب بنكي", slug: "banking-consultancy", isEnabled: true, priority: "Medium" },
  { id: "r28", keyword: "تخليص المعاملات", slug: "document-clearing-services", isEnabled: true, priority: "Medium" },
  { id: "r29", keyword: "خدمات تيسير", slug: "pro-services", isEnabled: true, priority: "Medium" },
  { id: "r30", keyword: "ضريبة القيمة المضافة", slug: "vat-registration-filing", isEnabled: true, priority: "Medium" }
];

/**
 * Scans content for relevant keywords and compiles them into React.ReactNode segments.
 * Avoids looking inside styled React elements that are already constructed to prevent nesting links.
 */
export function parseTextWithRules(
  text: string,
  rules: LinkRule[],
  onLinkClick: (slug: string) => void
): React.ReactNode[] {
  if (!text) return [];
  
  let segments: (string | React.ReactElement)[] = [text];

  // Sort rules by keyword length in descending order to avoid matching nested words/substrings
  const activeRules = [...rules]
    .filter(r => r.isEnabled)
    .sort((a, b) => b.keyword.length - a.keyword.length);

  for (const rule of activeRules) {
    const newSegments: (string | React.ReactElement)[] = [];
    
    // Escaping special characters
    const escapedKeyword = rule.keyword.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&');
    const isLatin = /^[a-zA-Z0-9]/.test(rule.keyword);
    
    // Boundary matching supporting both Latin word boundary (\b) and Arabic edge checks
    const regexStr = isLatin 
      ? `\\b(${escapedKeyword})\\b` 
      : `(^|\\s|[,.!?;:()""''])(${escapedKeyword})(?=$|\\s|[,.!?;:()""''])`;
    const regex = new RegExp(regexStr, 'i');

    for (const seg of segments) {
      if (typeof seg !== 'string') {
        newSegments.push(seg);
        continue;
      }

      let currentText = seg;
      let securityCheckLimit = 0; // Safeguard against infinite loops in string manipulation
      
      while (currentText && securityCheckLimit < 100) {
        securityCheckLimit++;
        const match = currentText.match(regex);
        if (!match) {
          newSegments.push(currentText);
          break;
        }

        const matchText = match[isLatin ? 1 : 2];
        const matchIndex = match.index! + (isLatin ? 0 : match[1].length);
        const before = currentText.substring(0, matchIndex);
        const after = currentText.substring(matchIndex + matchText.length);

        if (before) {
          newSegments.push(before);
        }

        // Generate context-aware link component mapped to app actions
        const linkEl = (
          <button
            key={`${rule.id}-${matchIndex}-${securityCheckLimit}`}
            type="button"
            onClick={(e: React.MouseEvent) => {
              e.preventDefault();
              e.stopPropagation();
              onLinkClick(rule.slug);
            }}
            className="inline text-brand-gold hover:text-brand-amber font-semibold underline decoration-dotted decoration-brand-gold hover:decoration-solid underline-offset-4 cursor-pointer hover:bg-brand-gold/10 px-1 rounded transition-all duration-200"
            title={`Elite OS Context Links: ${rule.keyword} → /services/${rule.slug}`}
          >
            {matchText}
          </button>
        );

        newSegments.push(linkEl);
        currentText = after;
      }
      
      if (securityCheckLimit >= 100) {
        newSegments.push(currentText);
      }
    }
    
    segments = newSegments;
  }

  return segments;
}

interface InternalLinkedTextProps {
  text: string;
  rules: LinkRule[];
  onLinkClick: (slug: string) => void;
  isEnabled?: boolean;
}

/**
 * React Component to render parsed text with automated internal links
 */
export const InternalLinkedText: React.FC<InternalLinkedTextProps> = ({
  text,
  rules,
  onLinkClick,
  isEnabled = true
}) => {
  if (!isEnabled) {
    return <>{text}</>;
  }
  
  const parsedNodes = parseTextWithRules(text, rules, onLinkClick);
  return <>{parsedNodes}</>;
};
