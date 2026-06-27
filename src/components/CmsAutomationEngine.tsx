import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Zap, ToggleLeft, ToggleRight, User, Globe, FileText, Sliders, Play, 
  HelpCircle, Plus, Trash2, Check, Sparkles, Smile, ArrowRight
} from "lucide-react";
import { SmartRule } from "../types/cms_extension";

interface CmsAutomationEngineProps {
  onApplyPersonalizedCta: (rule: SmartRule | null) => void;
  activeLanguage: "en" | "ar";
}

const preseededRules: SmartRule[] = [
  {
    id: "rule-1",
    name: "Golden Visa CTA Injection for Sovereign Investors",
    triggerType: "audience_persona",
    triggerCondition: "HNW_investor",
    appliedCtaEn: "Apply for 10-Year UAE Golden Visa VIP Concierge",
    appliedCtaAr: "التقديم على الإقامة الذهبية ١٠ سنوات بنظام كونسيرج كبار الشخصيات",
    actionType: "vip_banner",
    isActive: true
  },
  {
    id: "rule-2",
    name: "VAT Tax Compliance Calculator mount",
    triggerType: "page_url",
    triggerCondition: "tax",
    appliedCtaEn: "Launch UAE 9% Corporate Federal Tax Estimator",
    appliedCtaAr: "تشغيل حاسبة ضريبة الشركات الاتحادية ٩٪ في الإمارات",
    actionType: "inject_calculator",
    isActive: true
  },
  {
    id: "rule-3",
    name: "Bilingual GCC Localizer on Arabic User",
    triggerType: "visitor_location",
    triggerCondition: "GCC_region",
    appliedCtaEn: "Sovereign Executive Mainland Setup Support",
    appliedCtaAr: "دعم تأسيس الشركات الفوري لرواد الأعمال العرب في دبي",
    actionType: "rtl_auto",
    isActive: false
  }
];

export default function CmsAutomationEngine({
  onApplyPersonalizedCta,
  activeLanguage
}: CmsAutomationEngineProps) {
  const [rules, setRules] = useState<SmartRule[]>(preseededRules);
  const [selectedPersona, setSelectedPersona] = useState<string>("standard");
  const [showAddRule, setShowAddRule] = useState(false);
  const [activeTriggerRule, setActiveTriggerRule] = useState<SmartRule | null>(null);

  // New Rule Temporary Inputs
  const [newRule, setNewRule] = useState({
    name: "",
    triggerType: "audience_persona" as SmartRule["triggerType"],
    triggerCondition: "HNW_investor",
    appliedCtaEn: "",
    appliedCtaAr: "",
    actionType: "vip_banner" as SmartRule["actionType"]
  });

  const handlePersonaTrigger = (persona: string) => {
    setSelectedPersona(persona);
    
    // Check which rule triggers
    let matchingRule: SmartRule | null = null;
    if (persona === "hnw") {
      matchingRule = rules.find(r => r.triggerCondition === "HNW_investor" && r.isActive) || null;
    } else if (persona === "tax") {
      matchingRule = rules.find(r => r.triggerCondition === "tax" && r.isActive) || null;
    } else if (persona === "arabic") {
      matchingRule = rules.find(r => r.triggerCondition === "GCC_region" && r.isActive) || null;
    }

    setActiveTriggerRule(matchingRule);
    onApplyPersonalizedCta(matchingRule);
  };

  const handleCreateRule = () => {
    if (!newRule.name || !newRule.appliedCtaEn) {
      alert("Please fill out Name and Applied CTA copy.");
      return;
    }
    const created: SmartRule = {
      id: `rule-${Date.now()}`,
      name: newRule.name,
      triggerType: newRule.triggerType,
      triggerCondition: newRule.triggerCondition,
      appliedCtaEn: newRule.appliedCtaEn,
      appliedCtaAr: newRule.appliedCtaAr || newRule.appliedCtaEn,
      actionType: newRule.actionType,
      isActive: true
    };
    setRules(prev => [...prev, created]);
    setShowAddRule(false);
    // Reset fields
    setNewRule({
      name: "",
      triggerType: "audience_persona",
      triggerCondition: "HNW_investor",
      appliedCtaEn: "",
      appliedCtaAr: "",
      actionType: "vip_banner"
    });
  };

  return (
    <div className="bg-slate-950 p-4 rounded-xl border border-slate-850 text-left space-y-4">
      {/* Header */}
      <div className="flex justify-between items-center border-b border-slate-850 pb-2">
        <div className="flex items-center gap-1.5 text-brand-gold">
          <Zap size={16} />
          <h4 className="text-[11px] font-bold uppercase tracking-widest text-slate-300">
            Smart Content Automation
          </h4>
        </div>
        <span className="text-[9px] bg-emerald-500/10 text-emerald-400 font-mono px-2 py-0.5 rounded border border-emerald-500/20">
          Smart Rules Live
        </span>
      </div>

      {/* Persona simulator */}
      <div className="bg-slate-900 p-3 rounded-lg border border-slate-850/60 space-y-2">
        <div className="flex justify-between items-center">
          <span className="text-[10px] font-bold uppercase text-slate-400 font-mono flex items-center gap-1">
            <Smile size={12} className="text-brand-gold" />
            Visitor Profile Simulator
          </span>
          <span className="text-[9px] text-slate-500 italic">Dynamic AB triggers</span>
        </div>
        
        <div className="grid grid-cols-4 gap-1.5">
          {[
            { id: "standard", name: "Standard SME", desc: "Local Business Founder" },
            { id: "hnw", name: "HNW VIP", desc: "Corporate Investor" },
            { id: "tax", name: "Tax Officer", desc: "Compliance Manager" },
            { id: "arabic", name: "GCC Sheikh", desc: "Arabic High Value Lead" }
          ].map(p => (
            <button
              key={p.id}
              onClick={() => handlePersonaTrigger(p.id)}
              className={`p-2 rounded text-center border font-sans hover:border-slate-700 transition ${
                selectedPersona === p.id
                  ? "bg-brand-gold/10 border-brand-gold text-brand-gold"
                  : "bg-slate-950/50 border-slate-900 text-slate-400"
              }`}
            >
              <strong className="text-[9px] block truncate font-bold">{p.name}</strong>
              <span className="text-[7px] text-slate-500 block truncate">{p.desc}</span>
            </button>
          ))}
        </div>

        {/* Diagnostic Simulator Output */}
        <div className="bg-slate-950 p-2 rounded border border-slate-900 flex justify-between items-center text-[10px] font-mono">
          <span className="text-slate-500 font-medium">Auto personalization CTA:</span>
          {activeTriggerRule ? (
            <span className="text-brand-gold/90 font-bold animate-pulse">
              ⚡ Selected: "{activeLanguage === 'ar' ? activeTriggerRule.appliedCtaAr : activeTriggerRule.appliedCtaEn}"
            </span>
          ) : (
            <span className="text-slate-500 italic">No segment matches (Default active)</span>
          )}
        </div>
      </div>

      {/* Rules list */}
      <div className="space-y-2 text-xs">
        <div className="flex justify-between items-center">
          <span className="text-[10px] uppercase font-mono font-bold text-slate-400">Rules Catalog ({rules.length})</span>
          <button
            onClick={() => setShowAddRule(!showAddRule)}
            className="text-brand-gold hover:underline font-mono text-[9px] font-bold uppercase flex items-center gap-1"
          >
            <Plus size={10} /> Add smart Rule
          </button>
        </div>

        {/* Add rule inline form */}
        <AnimatePresence>
          {showAddRule && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="bg-slate-900 p-3 rounded-lg border border-slate-800 space-y-2.5 overflow-hidden text-[10px] font-sans"
            >
              <div className="space-y-1">
                <span className="block font-bold text-slate-400 uppercase text-[9px] font-mono">Rule Label</span>
                <input
                  type="text"
                  placeholder="e.g. Dubai trade license prompt discount"
                  value={newRule.name}
                  onChange={(e) => setNewRule(prev => ({ ...prev, name: e.target.value }))}
                  className="w-full bg-slate-950 border border-slate-800 p-1.5 rounded text-white text-[10px]"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1">
                  <span className="block font-bold text-slate-400 uppercase text-[9px] font-mono">Trigger</span>
                  <select
                    value={newRule.triggerType}
                    onChange={(e: any) => setNewRule(prev => ({ ...prev, triggerType: e.target.value }))}
                    className="w-full bg-slate-950 border border-slate-800 p-1.5 rounded text-white text-[10px]"
                  >
                    <option value="audience_persona">Audience Segment</option>
                    <option value="page_url">Page URL Slug</option>
                    <option value="visitor_location">Visitor Zone/GCC</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <span className="block font-bold text-slate-400 uppercase text-[9px] font-mono">Condition Value</span>
                  <select
                    value={newRule.triggerCondition}
                    onChange={(e: any) => setNewRule(prev => ({ ...prev, triggerCondition: e.target.value }))}
                    className="w-full bg-slate-950 border border-slate-800 p-1.5 rounded text-white text-[10px]"
                  >
                    <option value="HNW_investor">HNW/VIP Client Profile</option>
                    <option value="tax">Slug contains 'tax'</option>
                    <option value="GCC_region">GCC Arabic Speaker</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <span className="block font-bold text-slate-400 uppercase text-[9px] font-mono">Personalized CTA EN</span>
                <input
                  type="text"
                  placeholder="Button label shown on match"
                  value={newRule.appliedCtaEn}
                  onChange={(e) => setNewRule(prev => ({ ...prev, appliedCtaEn: e.target.value }))}
                  className="w-full bg-slate-950 border border-slate-800 p-1.5 rounded text-white text-[10px]"
                />
              </div>

              <div className="space-y-1">
                <span className="block font-bold text-slate-400 uppercase text-[9px] font-mono">Personalized CTA AR</span>
                <input
                  type="text"
                  placeholder="Arabic button translation label"
                  value={newRule.appliedCtaAr}
                  onChange={(e) => setNewRule(prev => ({ ...prev, appliedCtaAr: e.target.value }))}
                  className="w-full bg-slate-950 border border-slate-800 p-1.5 rounded text-white text-[10px]"
                />
              </div>

              <button
                onClick={handleCreateRule}
                className="w-full py-1.5 bg-brand-gold text-brand-blue font-bold uppercase rounded text-[9px]"
              >
                Save Intelligent Rule Triggers
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="space-y-2">
          {rules.map(rule => (
            <div
              key={rule.id}
              className="bg-slate-950 p-2.5 rounded border border-slate-850 flex justify-between items-start gap-4 hover:border-slate-800 transition"
            >
              <div className="space-y-1.5 block">
                <strong className="text-white text-[10px] font-bold block leading-snug">{rule.name}</strong>
                <div className="flex flex-wrap gap-1 font-mono text-[8px]">
                  <span className="bg-slate-900 border border-slate-800 px-1.5 py-0.5 rounded text-slate-400">
                    TYPE: {rule.triggerType.toUpperCase()}
                  </span>
                  <span className="bg-slate-900 border border-slate-800 px-1.5 py-0.5 rounded text-brand-gold">
                    IF {rule.triggerCondition}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    const updated = rules.map(r => r.id === rule.id ? { ...r, isActive: !r.isActive } : r);
                    setRules(updated);
                  }}
                  title={rule.isActive ? "Deactivate Intelligent Trigger" : "Activate Intelligent Trigger"}
                  className="text-slate-400 hover:text-white"
                >
                  {rule.isActive ? (
                    <span className="text-[9px] uppercase font-mono font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">Active</span>
                  ) : (
                    <span className="text-[9px] uppercase font-mono font-bold text-slate-500 bg-slate-900 px-2 py-0.5 rounded">Paused</span>
                  )}
                </button>

                <button
                  onClick={() => {
                    setRules(prev => prev.filter(r => r.id !== rule.id));
                  }}
                  className="text-slate-500 hover:text-red-400 p-0.5"
                >
                  <Trash2 size={11} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
