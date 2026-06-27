import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, Send, FileText, Briefcase, Mail, Cpu, Check, Copy, HelpCircle, RefreshCw } from "lucide-react";

export default function CmsAdminAiAssistant() {
  const [promptInput, setPromptInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [aiOutput, setAiOutput] = useState("");
  const [actionCategory, setActionCategory] = useState<"blog" | "service" | "faq" | "translate" | "general">("general");
  const [copied, setCopied] = useState(false);

  // Quick prompt presets
  const presets = [
    {
      id: "preset-1",
      label: "VATCompliance Report",
      category: "service" as const,
      topic: "UAE 9% Corporate Federal Tax compliance rules & filing schedule",
      prompt: "Draft an authoritative executive brief clarifying the compliance guidelines, exemption categories, and filing deadlines under the domestic UAE 9% federal corporate tax structure."
    },
    {
      id: "preset-2",
      label: "Golden Visa SDR Pitch",
      category: "translate" as const, // Uses translate or service layout
      topic: "10-Year Golden Visa VIP residency program",
      prompt: "Compose a personalized strategic email pitch targeting high-net-worth real estate investors, articulating why our VIP PRO concierge service represents the most private and seamless golden pathway."
    },
    {
      id: "preset-3",
      label: "DET License Classifiers",
      category: "service" as const,
      topic: "Dubai Department of Economy and Tourism (DET) multi-license structures",
      prompt: "Recommend suitable activity licensing codes and structural entity models for an international holding enterprise wishing to register both onshore and freezone units."
    }
  ];

  const handleRunPreset = async (preset: typeof presets[0]) => {
    setPromptInput(preset.prompt);
    setActionCategory(preset.category);
    await triggerAIBackend(preset.category, preset.topic, preset.prompt);
  };

  const triggerAIBackend = async (action: string, topic: string, customPromptText: string) => {
    setLoading(true);
    setAiOutput("");
    
    try {
      const payload: any = {
        action: action === "general" ? "service" : action, // server.ts supports service/translate/blog/faq/seo
        topic: customPromptText,
        language: "en"
      };

      const response = await fetch("/api/ai/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      if (response.ok) {
        const data = await response.json();
        
        // Handle json response structures or raw text returned (from server.ts)
        if (data.simulated) {
          setAiOutput(data.text);
        } else if (data.text) {
          setAiOutput(data.text);
        } else if (data.content) {
          setAiOutput(data.content);
        } else if (data.question && data.answer) {
          setAiOutput(`QUESTION: ${data.question}\n\nANSWER: ${data.answer}`);
        } else {
          // Fallback if data is a raw string
          setAiOutput(typeof data === "string" ? data : JSON.stringify(data, null, 2));
        }
      } else {
        setAiOutput("Error communicating with Google Gen AI server-side gateway. Confirm .env secret key.");
      }
    } catch (err) {
      console.error(err);
      setAiOutput("API call exception. Working in sandbox offline fallbacks.");
    } finally {
      setLoading(false);
    }
  };

  const handleCustomSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!promptInput.trim()) return;
    await triggerAIBackend("service", promptInput, promptInput);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(aiOutput);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div id="cms_ai_advisor_workspace" className="space-y-6 text-slate-100 text-left">
      
      {/* Dynamic Header */}
      <div className="border-b border-slate-800 pb-3 flex justify-between items-center bg-slate-950/20 p-4 rounded-xl">
        <div>
          <h3 className="text-sm font-extrabold uppercase text-white flex items-center gap-1.5 font-display tracking-widest">
            <Sparkles className="text-brand-gold animate-pulse" size={16} /> SOVEREIGN INTELLIGENCE AI ADVOCATE
          </h3>
          <p className="text-xs text-slate-400">Context-aware boardroom co-author for regulatory audits, legal drafts, CRM outreaches and expansion plans.</p>
        </div>
        <span className="text-[10px] uppercase font-mono text-slate-300 bg-slate-800 px-3 py-1 rounded border border-slate-700">
          Model: Gemini 1.5 Flash Active
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* LEFT CARD: Prompt triggers presets (5 cols) */}
        <div className="lg:col-span-4 bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-4">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300 font-mono flex items-center gap-1.5 border-b border-slate-800 pb-2">
            <Cpu size={14} className="text-brand-gold" /> Boardroom Prompt Presets
          </h4>

          <div className="space-y-3">
            {presets.map(item => (
              <button
                id={`ai_preset_btn_${item.id}`}
                key={item.id}
                onClick={() => handleRunPreset(item)}
                className="w-full p-4 rounded-lg bg-slate-950/60 hover:bg-slate-800 border border-slate-850 hover:border-brand-gold/40 text-left transition space-y-1.5 group cursor-pointer"
              >
                <div className="flex justify-between items-center">
                  <span className="text-[10px] font-mono font-bold text-brand-gold uppercase tracking-wider">
                    {item.label}
                  </span>
                  <ArrowRightIcon className="w-3 h-3 text-slate-500 group-hover:text-brand-gold group-hover:translate-x-1 transition" />
                </div>
                <p className="text-[11px] text-slate-400 font-sans line-clamp-3">
                  "{item.prompt}"
                </p>
              </button>
            ))}
          </div>

          <div className="p-3 bg-brand-gold/5 border border-brand-gold/10 rounded-lg text-[11px] text-slate-400 space-y-1">
            <strong className="text-brand-gold uppercase tracking-wider block">Context grounding notice</strong>
            <p className="leading-relaxed">All AI queries pass secure local grounding layers regarding United Arab Emirates corporate legislations.</p>
          </div>
        </div>

        {/* RIGHT CARD: Stream output terminal / editor (8 cols) */}
        <div className="lg:col-span-8 bg-slate-900 border border-slate-800 rounded-xl p-5 flex flex-col h-[520px] overflow-hidden">
          <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-[#cbd5e1] border-b border-slate-800 pb-2 flex justify-between items-center">
            <span>Co-Author Output Terminal</span>
            {aiOutput && (
              <button
                id="btn_copy_ai_output"
                onClick={handleCopy}
                className="text-[10px] uppercase font-mono text-brand-gold flex items-center gap-1 hover:text-white"
              >
                {copied ? <Check size={12} className="text-emerald-400" /> : <Copy size={12} />}
                {copied ? "Copied" : "Copy to Clipboard"}
              </button>
            )}
          </h4>

          {/* Prompt typing box and terminal */}
          <div className="flex-1 flex flex-col justify-between p-2 pt-4 overflow-hidden">
            
            {/* Terminal screen text */}
            <div className="flex-1 overflow-y-auto bg-slate-950 p-4 rounded-xl border border-slate-850 font-mono text-xs text-slate-300 space-y-4">
              {loading ? (
                <div className="flex items-center gap-2.5 text-brand-gold animate-pulse text-[11px]">
                  <RefreshCw className="animate-spin" size={14} /> Evaluating regulatory clauses, preparing structured response...
                </div>
              ) : aiOutput ? (
                <textarea
                  id="ai_terminal_result"
                  value={aiOutput}
                  onChange={e => setAiOutput(e.target.value)}
                  className="w-full h-full bg-transparent text-slate-200 resize-none outline-none focus:ring-0 leading-relaxed font-mono"
                />
              ) : (
                <div className="text-slate-500 italic text-center py-20">
                  ⚡ Terminal idle. Custom prompt or choose a preset to authorize co-authoring workspace routines.
                </div>
              )}
            </div>

            {/* Custom Input prompt bar */}
            <form onSubmit={handleCustomSubmit} className="flex gap-2 mt-4">
              <input
                id="ai_custom_prompt_input"
                type="text"
                placeholder="Ask any advisory question, legal structure clause, or SDR email pitch instructions..."
                value={promptInput}
                onChange={e => setPromptInput(e.target.value)}
                className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-slate-300 placeholder-slate-500 outline-none focus:border-brand-gold"
              />
              <button
                id="btn_submit_ai_advisor"
                type="submit"
                disabled={loading || !promptInput.trim()}
                className="bg-brand-gold hover:bg-brand-amber font-bold text-brand-blue uppercase font-mono text-xs px-5 py-2.5 rounded-xl transition flex items-center gap-1 tracking-widest h-[40px]"
              >
                <Send size={13} /> Ask AI
              </button>
            </form>

          </div>
        </div>

      </div>

    </div>
  );
}

// Minimal arrow icon helper
function ArrowRightIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={2}
      stroke="currentColor"
      {...props}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
    </svg>
  );
}
