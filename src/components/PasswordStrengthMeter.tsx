import React from "react";
import zxcvbn from "zxcvbn";
import { Shield, ShieldAlert, ShieldCheck, Check, AlertTriangle, Info } from "lucide-react";

interface PasswordStrengthMeterProps {
  password: string;
  isAr: boolean;
  // Specific compliance rules to show alongside zxcvbn feedback
  rules?: {
    length: boolean;
    uppercase: boolean;
    number: boolean;
    special: boolean;
    notWeak: boolean;
  };
}

export default function PasswordStrengthMeter({ password, isAr, rules }: PasswordStrengthMeterProps) {
  if (!password) return null;

  // Run zxcvbn evaluation
  const evaluation = zxcvbn(password);
  const zxcvbnScore = evaluation.score; // 0 to 4

  // Determine overall score and status
  // We can maps zxcvbn score (0-4) to categories: Weak (0-1), Fair (2), Strong (3), Excellent (4)
  let statusKey: "weak" | "fair" | "strong" | "excellent" = "weak";
  let barColor = "bg-rose-500";
  let strokeColor = "border-rose-500/30";
  let textColor = "text-rose-400";
  let activeSegments = 1;

  if (zxcvbnScore <= 1) {
    statusKey = "weak";
    barColor = "bg-rose-500";
    strokeColor = "border-rose-500/20";
    textColor = "text-rose-400";
    activeSegments = 1;
  } else if (zxcvbnScore === 2) {
    statusKey = "fair";
    barColor = "bg-amber-500";
    strokeColor = "border-amber-500/20";
    textColor = "text-amber-400";
    activeSegments = 2;
  } else if (zxcvbnScore === 3) {
    statusKey = "strong";
    barColor = "bg-blue-500";
    strokeColor = "border-blue-500/20";
    textColor = "text-blue-400";
    activeSegments = 3;
  } else if (zxcvbnScore === 4) {
    statusKey = "excellent";
    barColor = "bg-emerald-500";
    strokeColor = "border-emerald-500/20";
    textColor = "text-emerald-400";
    activeSegments = 4;
  }

  // Check compliance overlap
  const meetsAllRules = rules ? Object.values(rules).every(Boolean) : true;

  // Labels dictionary
  const labels = {
    weak: {
      en: "Weak",
      ar: "ضعيفة"
    },
    fair: {
      en: "Fair",
      ar: "مقبولة"
    },
    strong: {
      en: "Strong",
      ar: "قوية"
    },
    excellent: {
      en: "Exceptional / Compliant",
      ar: "ممتازة / مطابقة للمواصفات"
    }
  };

  // Convert zxcvbn feedback warnings/suggestions to readable text (optionally translate standard ones to Arabic)
  const getFeedbackMessage = () => {
    let warningText = evaluation.feedback.warning || "";
    let suggestions = [...(evaluation.feedback.suggestions || [])];

    if (!warningText && suggestions.length === 0) {
      if (zxcvbnScore >= 3) {
        return {
          warning: "",
          suggestion: isAr ? "كلمة المرور هذه ممتازة وتوفر أمانًا عاليًا." : "This password is highly secure and offers excellent defense."
        };
      }
      return null;
    }

    // Dynamic localization of common zxcvbn terms for maximum UAE sovereign aesthetic
    if (isAr) {
      if (warningText.includes("common")) warningText = "كلمة مرور شائعة جدًا وسهلة التخمين";
      else if (warningText.includes("straight row")) warningText = "تجنب استخدام أنماط لوحة المفاتيح المتتالية";
      else if (warningText.includes("short")) warningText = "كلمة المرور قصيرة جدًا";
      else if (warningText.includes("dates")) warningText = "تجنب استخدام التواريخ أو السنوات";
      else if (warningText.includes("names")) warningText = "تجنب استخدام الأسماء الشخصية";

      suggestions = suggestions.map(s => {
        if (s.includes("Add another word")) return "أضف كلمة أو كلمتين عشوائيتين لزيادة الطول";
        if (s.includes("Avoid predictable")) return "تجنب الأنماط المتكررة أو المتوقعة";
        if (s.includes("capitalization")) return "استخدم مزيجًا من الأحرف الكبيرة والصغيرة";
        if (s.includes("special characters")) return "أضف رموزًا خاصة أو أرقامًا غير متتالية";
        return s;
      });
    }

    return {
      warning: warningText,
      suggestion: suggestions[0] || ""
    };
  };

  const feedback = getFeedbackMessage();

  // Calculate estimated time to crack
  const crackTime = String(evaluation.crack_times_display.offline_fast_hashing_1e10_per_second);
  const getCrackTimeTranslation = (timeStr: string) => {
    if (!isAr) return `Est. crack time: ${timeStr}`;
    
    // Arabic translation map of common zxcvbn time periods
    let arTime = timeStr;
    if (timeStr.includes("less than a second")) arTime = "أقل من ثانية واحدة";
    else if (timeStr.includes("seconds")) arTime = "ثوانٍ معدودة";
    else if (timeStr.includes("minutes")) arTime = "دقائق معدودة";
    else if (timeStr.includes("hours")) arTime = "ساعات قليلة";
    else if (timeStr.includes("days")) arTime = "أيام";
    else if (timeStr.includes("months")) arTime = "أشهر";
    else if (timeStr.includes("years")) arTime = "سنوات";
    else if (timeStr.includes("centuries")) arTime = "قرون طويلة";
    
    return `الوقت المقدر للاختراق: ${arTime}`;
  };

  return (
    <div id="password_strength_widget" className={`p-3 rounded-lg bg-slate-950/90 border ${strokeColor} space-y-2.5 transition-all duration-300`}>
      {/* Header Info */}
      <div className="flex justify-between items-center text-[11px]">
        <div className="flex items-center gap-1.5">
          {zxcvbnScore <= 1 ? (
            <ShieldAlert className="text-rose-500 shrink-0" size={14} />
          ) : zxcvbnScore <= 3 ? (
            <Shield className="text-amber-500 shrink-0" size={14} />
          ) : (
            <ShieldCheck className="text-emerald-400 shrink-0" size={14} />
          )}
          <span className="font-mono text-slate-400 uppercase tracking-wider font-semibold">
            {isAr ? "مقياس قوة الحماية" : "Entropy Strength Assessment"}
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className={`font-mono text-[10px] uppercase font-black px-1.5 py-0.5 rounded bg-slate-900 border border-slate-800 ${textColor}`}>
            {isAr ? labels[statusKey].ar : labels[statusKey].en}
          </span>
          {rules && !meetsAllRules && (
            <span className="bg-rose-500/15 text-rose-400 text-[8.5px] px-1 rounded border border-rose-500/20 font-bold uppercase tracking-wider">
              {isAr ? "غير مطابق" : "NON-COMPLIANT"}
            </span>
          )}
        </div>
      </div>

      {/* Segmented Strength Bar */}
      <div className="grid grid-cols-4 gap-1.5 h-1.5 w-full">
        {[1, 2, 3, 4].map((seg) => {
          const isActive = seg <= activeSegments;
          return (
            <div
              key={seg}
              className={`h-full rounded-sm transition-all duration-500 ${
                isActive ? barColor : "bg-slate-850"
              }`}
            />
          );
        })}
      </div>

      {/* Warnings & Suggestions block from zxcvbn */}
      {feedback && (
        <div className="text-[10px] space-y-1 bg-slate-900/50 p-2 rounded border border-slate-900 leading-relaxed text-left">
          {feedback.warning && (
            <div className="flex items-start gap-1 text-rose-400">
              <AlertTriangle className="shrink-0 mt-0.5" size={11} />
              <span>{feedback.warning}</span>
            </div>
          )}
          {feedback.suggestion && (
            <div className="flex items-start gap-1 text-slate-300">
              <Info className="shrink-0 mt-0.5 text-brand-gold" size={11} />
              <span>{feedback.suggestion}</span>
            </div>
          )}
        </div>
      )}

      {/* estimated offline crack time */}
      <div className="flex justify-between items-center text-[9px] font-mono text-slate-500 border-t border-slate-900 pt-1.5">
        <span>{getCrackTimeTranslation(crackTime)}</span>
        <span>Score: {zxcvbnScore}/4</span>
      </div>
    </div>
  );
}
