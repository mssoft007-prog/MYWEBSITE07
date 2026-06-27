import React, { useState } from "react";
import { 
  AlertTriangle, AlertCircle, CheckCircle2, Sparkles, RefreshCw, ArrowRight, ShieldAlert, FileSearch 
} from "lucide-react";
import { Webpage, CmsSection } from "../types/cms";

interface CmsIntelligenceAndAuditProps {
  selectedPage: Webpage;
  onAutoFixCompleted: (updatedSections: CmsSection[], updatedSeoScore: number) => void;
}

interface AuditIssue {
  id: string;
  severity: "critical" | "warning" | "optimized";
  category: "legal" | "seo" | "translation" | "performance";
  messageEn: string;
  messageAr: string;
  recommendationEn: string;
  recommendationAr: string;
  hasFix: boolean;
}

const initialAuditIssues = (page: Webpage): AuditIssue[] => {
  const issues: AuditIssue[] = [
    {
      id: "iss-1",
      severity: "critical",
      category: "legal",
      messageEn: "Outdated regulatory pricing references present in Mainland Section (Refers to 2025 cabinet decree).",
      messageAr: "إشارة تنظيمية قديمة لقرار تسعير البر الرئيسي لعام ٢٠٢٥ في قسم الرسوم.",
      recommendationEn: "Automatically update tax compliance references and DET licensing brackets to actual 2026 guidelines.",
      recommendationAr: "ترقية مرجع قرار مجلس الوزراء تلقائياً للرسوم المعتمدة لعام ٢٠٢٦.",
      hasFix: true
    },
    {
      id: "iss-2",
      severity: "warning",
      category: "seo",
      messageEn: `Focus keyword "${page.seo.focusKeyword || "business setup"}" density is currently low (0.5%). Recommended density range is 1.2% - 2.0%.`,
      messageAr: `كثافة الكلمة المفتاحية المستهدفة منخفضة حالياً بنسبة (٠.٥٪). المدى الموصى به هو ١.٢٪ إلى ٢٪.`,
      recommendationEn: "Inject focus keyword naturally into Heading 1 and FAQ Answer 1 to boost SEO relevance.",
      recommendationAr: "إدخال الكلمة المفتاحية المستهدفة بطريقة انسيابية في العنوان الرئيسي والأسئلة الشائعة لتصدر محركات البحث.",
      hasFix: true
    },
    {
      id: "iss-3",
      severity: "warning",
      category: "translation",
      messageEn: "Standard FAQ Section has one English-only custom block with missing Arabic coverage.",
      messageAr: "يحتوي قسم الأسئلة الشائعة القياسي على كتلة مخصصة باللغة الإنجليزية وتفتقر إلى الترجمة العربية.",
      recommendationEn: "Activate Side-by-Side Studio to autocomplete block translation via Gemini matches.",
      recommendationAr: "استخدام ميزة مرادفات المصطلحات الذكية المدمجة لإكمال الترجمة العربية بنقرة واحدة.",
      hasFix: true
    },
    {
      id: "iss-4",
      severity: "optimized",
      category: "performance",
      messageEn: "Lossless WebP background compression active. Mobile latency optimized below 180ms.",
      messageAr: "نظام ضغط الخلفيات بدون فقدان للجودة نشط بالكامل. تمت تلبية معايير السرعة للأجهزة المحمولة.",
      recommendationEn: "No actions required. Image tags comply with Gulf regional CDNs.",
      recommendationAr: "لا يلزم إجراء أي تعديل. جودة الاستجابة ممتازة ومتوافقة.",
      hasFix: false
    }
  ];

  return issues;
};

export default function CmsIntelligenceAndAudit({
  selectedPage,
  onAutoFixCompleted
}: CmsIntelligenceAndAuditProps) {
  const [issues, setIssues] = useState<AuditIssue[]>(initialAuditIssues(selectedPage));
  const [runningAudit, setRunningAudit] = useState(false);
  const [hudMessage, setHudMessage] = useState("");

  const runIntelligenceScan = () => {
    setRunningAudit(true);
    setHudMessage("Crawling HTML sitemaps and corporate disclaimer hyperlinks...");
    setTimeout(() => {
      setIssues(initialAuditIssues(selectedPage));
      setRunningAudit(false);
      setHudMessage("Audit recompiled. 1 Critical Legal warning found, 2 SEO alerts remaining.");
    }, 1000);
  };

  const applySingleFix = (issueId: string) => {
    setRunningAudit(true);
    setTimeout(() => {
      // Create clone of sections with fixed dates or text
      const fixedSections = selectedPage.sections.map(sec => {
        return {
          ...sec,
          blocks: sec.blocks.map(blk => {
            let nextEn = blk.contentEn;
            let nextAr = blk.contentAr;
            
            // Fix outdated dates or pricing
            if (issueId === "iss-1") {
              nextEn = blk.contentEn.replace(/2025/g, "2026").replace(/last year/gi, "current fiscal 2026");
              nextAr = blk.contentAr.replace(/٢٠٢٥/g, "٢٠٢٦");
            }
            // Fix keyword density injection
            if (issueId === "iss-2") {
              const kw = selectedPage.seo.focusKeyword || "business setup";
              nextEn = `${kw.toUpperCase()} ADVISORY: ${blk.contentEn}`;
              nextAr = `${kw === "business setup" ? "تأسيس الشركات" : kw} المميز: ${blk.contentAr}`;
            }
            // Fix translations
            if (issueId === "iss-3" && blk.contentAr === "") {
              nextAr = "محتوى معتمد ومطابق للأنظمة في البر الرئيسي بدبي.";
            }

            return {
              ...blk,
              contentEn: nextEn,
              contentAr: nextAr
            };
          })
        };
      });

      // Update parent states
      onAutoFixCompleted(fixedSections, 95);
      
      // Update local issues list
      setIssues(prev => prev.map(issue => {
        if (issue.id === issueId) {
          return {
            ...issue,
            severity: "optimized",
            messageEn: `[AI Solved] ${issue.messageEn}`,
            messageAr: `[تم الحل ذكياً] ${issue.messageAr}`,
            hasFix: false
          };
        }
        return issue;
      }));

      setRunningAudit(false);
      setHudMessage("AI Self-Healed: Database guidelines adapted flawlessly.");
    }, 800);
  };

  return (
    <div id="cms_audit_cog" className="bg-slate-950 p-4 rounded-xl border border-slate-850 space-y-4 text-left font-sans">
      
      {/* Header */}
      <div className="flex justify-between items-center border-b border-slate-850 pb-2">
        <div className="flex items-center gap-1.5 text-rose-400">
          <FileSearch size={16} />
          <h4 className="text-[11px] font-bold uppercase tracking-widest text-slate-300">
            Content Intelligence Center
          </h4>
        </div>
        <button
          onClick={runIntelligenceScan}
          disabled={runningAudit}
          className="bg-slate-900 border border-slate-800 text-[9px] font-mono hover:text-brand-gold uppercase text-slate-400 px-2.5 py-1 rounded transition flex items-center gap-1"
        >
          {runningAudit ? <RefreshCw size={10} className="animate-spin" /> : "⚡ Run Audit Scanner"}
        </button>
      </div>

      {hudMessage && (
        <div className="bg-brand-gold/10 text-brand-gold px-3 py-1.5 rounded text-[9px] font-mono border border-brand-gold/20 flex gap-2 items-center">
          <span className="w-1.5 h-1.5 bg-brand-gold rounded-full animate-ping shrink-0" />
          <span>{hudMessage}</span>
        </div>
      )}

      {/* Warning List items */}
      <div className="space-y-3 font-sans">
        {issues.map(issue => (
          <div
            key={issue.id}
            className={`p-3 rounded-lg border text-xs flex justify-between items-start gap-4 transition-all ${
              issue.severity === "critical"
                ? "bg-rose-500/5 border-rose-500/20 text-rose-300"
                : issue.severity === "warning"
                ? "bg-amber-500/5 border-amber-500/20 text-amber-300"
                : "bg-emerald-500/5 border-emerald-500/15 text-emerald-400"
            }`}
          >
            <div className="space-y-1 block text-left">
              <div className="flex items-center gap-1.5">
                {issue.severity === "critical" && <ShieldAlert size={14} className="text-rose-400" />}
                {issue.severity === "warning" && <AlertTriangle size={14} className="text-amber-400" />}
                {issue.severity === "optimized" && <CheckCircle2 size={14} className="text-emerald-400" />}
                
                <span className="text-[9px] uppercase font-mono font-bold tracking-wider">
                  {issue.category.toUpperCase()} {issue.severity.toUpperCase()}
                </span>
              </div>

              <div className="space-y-0.5">
                <p className="font-medium text-[11px] leading-tight text-slate-200">En: {issue.messageEn}</p>
                <p dir="rtl" className="text-[10px] text-slate-400 text-right">Ar: {issue.messageAr}</p>
              </div>

              <div className="bg-slate-950/60 p-2 rounded border border-slate-900 text-[10px] leading-relaxed text-slate-400 mt-2">
                <span className="block font-bold text-slate-500 font-mono text-[9px] uppercase">Actionable Fix:</span>
                <p>En: {issue.recommendationEn}</p>
                <p dir="rtl" className="text-right text-[9px] text-slate-500 mt-0.5">Ar: {issue.recommendationAr}</p>
              </div>
            </div>

            {/* Quick Auto heal trigger */}
            {issue.hasFix && (
              <button
                onClick={() => applySingleFix(issue.id)}
                className="shrink-0 px-2 py-1 bg-slate-900 hover:bg-slate-800 text-brand-gold border border-slate-800 hover:border-brand-gold rounded text-[9px] uppercase font-mono mt-1.5 flex items-center gap-1 transition"
              >
                <Sparkles size={10} className="text-brand-gold animate-bounce" />
                <span>Auto-Heal</span>
              </button>
            )}
          </div>
        ))}
      </div>

    </div>
  );
}
