import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Zap, Play, Check, Trash2, Plus, ArrowRight, ToggleLeft, ToggleRight, Settings, Info, RefreshCw } from "lucide-react";

interface AutomationRule {
  id: string;
  name: string;
  triggerType: string;
  triggerEvent: string;
  actionType: string;
  actionEvent: string;
  isActive: boolean;
  executions: number;
  lastExecuted: string;
}

const preseededAutomations: AutomationRule[] = [
  { id: "auto-1", name: "DED Lead Submission Sync", triggerType: "Form Submission", triggerEvent: "Any Quote Request form", actionType: "CRM Ledger Create", actionEvent: "Instantly create & assign Advisor", isActive: true, executions: 42, lastExecuted: "2026-06-12 11:15" },
  { id: "auto-2", name: "Corporate Tax Warning SMS", triggerType: "Database Flag", triggerEvent: "VAT Expiring under 30 days", actionType: "WhatsApp Broadcaster", actionEvent: "Send Tax Schedule warning document", isActive: true, executions: 18, lastExecuted: "2026-06-11 09:30" },
  { id: "auto-3", name: "Golden Visa Ministerial Liaison Notify", triggerType: "Sovereign Intake", triggerEvent: "HNW Investor lead qualified", actionType: "Slack/Email Dispatch", actionEvent: "Trigger Salim Mansoori instant briefing", isActive: false, executions: 5, lastExecuted: "2026-06-05 14:02" }
];

interface ExecutionLog {
  id: string;
  ruleName: string;
  status: "success" | "warning";
  timestamp: string;
  details: string;
}

const initialLogs: ExecutionLog[] = [
  { id: "el-1", ruleName: "DED Lead Submission Sync", status: "success", timestamp: "10 mins ago", details: "Onboarded client Hassan Al-Sayegh, matched with Fatima Al-Hashimi PRO team." },
  { id: "el-2", ruleName: "Corporate Tax Warning SMS", status: "success", timestamp: "1 hour ago", details: "Dispatched automated VAT return reminder to Nordic Capital financial office." },
  { id: "el-3", ruleName: "Golden Visa Ministerial Liaison Notify", status: "warning", timestamp: "Yesterday", details: "Vetted investor passport scan. Ministerial prompt checklist generated." }
];

export default function CmsAdminAutomations() {
  const [rules, setRules] = useState<AutomationRule[]>(preseededAutomations);
  const [logs, setLogs] = useState<ExecutionLog[]>(initialLogs);
  const [showAddFlow, setShowAddFlow] = useState(false);
  
  // Custom Flow Form temporary inputs
  const [flowName, setFlowName] = useState("");
  const [flowTrigger, setFlowTrigger] = useState("Form Submission");
  const [flowTriggerDetail, setFlowTriggerDetail] = useState("Website Consultation booking");
  const [flowAction, setFlowAction] = useState("CRM Ledger Create");
  const [flowActionDetail, setFlowActionDetail] = useState("Provision secure Cabinet file drawer");

  const [activeVisualRule, setActiveVisualRule] = useState<AutomationRule | null>(rules[0] || null);
  const [pulsingNode, setPulsingNode] = useState<"trigger" | "action" | null>(null);

  const toggleRuleActive = (id: string) => {
    setRules(rules.map(r => {
      if (r.id === id) {
        const nextState = !r.isActive;
        // Inject a log trace
        const newLog: ExecutionLog = {
          id: `el-${Date.now()}`,
          ruleName: r.name,
          status: "success",
          timestamp: "Just now",
          details: `Manual status adjustment: Flow set to: [${nextState ? "ACTIVE" : "PAUSED"}].`
        };
        setLogs([newLog, ...logs]);
        return { ...r, isActive: nextState };
      }
      return r;
    }));
  };

  const handleCreateFlow = (e: React.FormEvent) => {
    e.preventDefault();
    if (!flowName.trim()) return;

    const created: AutomationRule = {
      id: `auto-${Date.now()}`,
      name: flowName.trim(),
      triggerType: flowTrigger,
      triggerEvent: flowTriggerDetail,
      actionType: flowAction,
      actionEvent: flowActionDetail,
      isActive: true,
      executions: 0,
      lastExecuted: "Never executed"
    };

    setRules([...rules, created]);
    setActiveVisualRule(created);
    setShowAddFlow(false);
    
    // Add execution logs
    const newLog: ExecutionLog = {
      id: `el-${Date.now()}`,
      ruleName: created.name,
      status: "success",
      timestamp: "Just now",
      details: "Database structural rule successfully generated. Hot reload completed."
    };
    setLogs([newLog, ...logs]);

    // reset
    setFlowName("");
  };

  const deleteRule = (id: string) => {
    setRules(rules.filter(r => r.id !== id));
    if (activeVisualRule?.id === id) {
      setActiveVisualRule(null);
    }
  };

  const runVisualSimulation = (rule: AutomationRule) => {
    // Pulse trigger, then arrow, then action
    setPulsingNode("trigger");
    setTimeout(() => {
      setPulsingNode("action");
      setTimeout(() => {
        setPulsingNode(null);
        // Add execution mock increase
        setRules(rules.map(r => r.id === rule.id ? { ...r, executions: r.executions + 1, lastExecuted: new Date().toISOString().substring(0, 16).replace("T", " ") } : r));
        const newLog: ExecutionLog = {
          id: `el-${Date.now()}`,
          ruleName: rule.name,
          status: "success",
          timestamp: "Just now",
          details: `Manual dry-run simulated: Successfully routed [${rule.triggerType}] to [${rule.actionType}] node.`
        };
        setLogs([newLog, ...logs]);
      }, 1000);
    }, 1000);
  };

  return (
    <div id="automations_enterprise_builder" className="space-y-6 text-slate-100 text-left">
      
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-800 pb-3">
        <div>
          <h3 className="text-sm font-extrabold uppercase text-white flex items-center gap-1.5 font-display tracking-wider">
            <Zap className="text-brand-gold animate-bounce" size={16} /> Elite Automation Engine
          </h3>
          <p className="text-xs text-slate-400">Map custom business workflows by wiring dynamic triggers to instant actions.</p>
        </div>
        
        <button
          id="btn_create_automation_zap"
          onClick={() => setShowAddFlow(true)}
          className="bg-brand-gold hover:bg-brand-amber text-brand-blue font-bold text-xs uppercase font-mono tracking-widest px-4 py-2 rounded-lg transition-all flex items-center gap-1.5 shadow"
        >
          <Plus size={14} /> Create New Automation Rule
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* LEFT COMPONENT: Rules listing Panel (6 cols) */}
        <div className="lg:col-span-6 bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-4">
          <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-[#cbd5e1] border-b border-slate-800 pb-2">
            Active Automation Rules
          </h4>

          <div className="space-y-3.5 max-h-[480px] overflow-y-auto pr-1">
            {rules.map(rule => {
              const matchesSelected = activeVisualRule?.id === rule.id;
              return (
                <div
                  id={`auto_rule_card_${rule.id}`}
                  key={rule.id}
                  onClick={() => setActiveVisualRule(rule)}
                  className={`p-4 rounded-xl border transition cursor-pointer flex justify-between items-start gap-3 ${
                    matchesSelected 
                      ? "bg-slate-800 border-brand-gold/80 shadow" 
                      : "bg-slate-950/60 border-slate-850 hover:bg-slate-800/40"
                  }`}
                >
                  <div className="space-y-1.5 flex-1 select-none">
                    <div className="flex items-center gap-2">
                      <div className={`p-1 rounded ${rule.isActive ? "bg-brand-gold/10 text-brand-gold" : "bg-slate-800 text-slate-500"}`}>
                        <Zap size={14} />
                      </div>
                      <span className="text-xs font-bold text-white block">{rule.name}</span>
                    </div>

                    <p className="text-[11px] text-slate-400">
                      IF <span className="text-emerald-400 font-mono">{rule.triggerType}</span> ({rule.triggerEvent}) <br />
                      THEN <span className="text-amber-400 font-mono">{rule.actionType}</span> ({rule.actionEvent})
                    </p>

                    <div className="flex items-center gap-3 text-[10px] text-slate-500 font-mono">
                      <span>Runs: <strong className="text-white">{rule.executions}</strong></span>
                      <span>Last: {rule.lastExecuted}</span>
                    </div>
                  </div>

                  {/* Actions column */}
                  <div className="flex flex-col items-end gap-3 min-w-[80px]">
                    <button
                      id={`toggle_rule_${rule.id}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleRuleActive(rule.id);
                      }}
                      className="text-slate-400 hover:text-white"
                    >
                      {rule.isActive ? (
                        <div className="flex items-center gap-1 text-[10px] uppercase font-bold text-emerald-400 font-mono">
                          Active <ToggleRight size={22} className="text-emerald-500" />
                        </div>
                      ) : (
                        <div className="flex items-center gap-1 text-[10px] uppercase font-bold text-slate-500 font-mono">
                          Paused <ToggleLeft size={22} className="text-slate-600" />
                        </div>
                      )}
                    </button>

                    <div className="flex gap-2">
                      <button
                        id={`simulate_rule_run_${rule.id}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          runVisualSimulation(rule);
                        }}
                        className="p-1 px-2.5 bg-slate-900 border border-slate-800 hover:bg-slate-800 rounded font-mono text-[9px] uppercase hover:text-brand-gold font-bold text-slate-300"
                        title="Simulate instant execution run"
                      >
                        Dry Run
                      </button>
                      
                      <button
                        id={`delete_rule_btn_${rule.id}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          deleteRule(rule.id);
                        }}
                        className="p-1.5 bg-red-500/10 hover:bg-red-500/25 text-red-400 rounded transition"
                      >
                        <Trash2 size={12} />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* RIGHT COMPONENT: Visual node design editor Workspace (6 cols) */}
        <div className="lg:col-span-6 bg-slate-900 border border-slate-800 rounded-xl p-5 flex flex-col h-[550px] overflow-hidden">
          <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-[#cbd5e1] border-b border-slate-800 pb-2">
            Visual Node Wiring Canvas
          </h4>

          {activeVisualRule ? (
            <div className="flex-1 flex flex-col justify-between p-3">
              
              {/* Wiring canvas container mapping */}
              <div className="flex-1 flex flex-col items-center justify-center space-y-8 relative">
                
                {/* Node 1: Trigger */}
                <motion.div
                  animate={pulsingNode === "trigger" ? { scale: [1, 1.05, 1], borderColor: "#f59e0b" } : {}}
                  transition={{ duration: 0.5, repeat: pulsingNode === "trigger" ? Infinity : 0 }}
                  className={`w-64 p-4 border rounded-xl text-center select-none ${
                    activeVisualRule.isActive ? "bg-slate-950 border-emerald-500/30 text-white" : "bg-slate-950/60 border-slate-800 text-slate-500"
                  }`}
                >
                  <span className="text-[9px] font-mono uppercase tracking-widest text-emerald-400 font-bold block mb-1">
                    Event Trigger Node
                  </span>
                  <strong className="text-xs block font-display">{activeVisualRule.triggerType}</strong>
                  <span className="text-[10px] text-slate-400 block font-mono mt-0.5">{activeVisualRule.triggerEvent}</span>
                </motion.div>

                {/* Flow Wire Arrow */}
                <div className="flex flex-col items-center select-none">
                  <ArrowRight size={24} className="text-brand-gold rotate-90 animate-pulse" />
                </div>

                {/* Node 2: Action */}
                <motion.div
                  animate={pulsingNode === "action" ? { scale: [1, 1.05, 1], borderColor: "#3b82f6" } : {}}
                  transition={{ duration: 0.5, repeat: pulsingNode === "action" ? Infinity : 0 }}
                  className={`w-64 p-4 border rounded-xl text-center select-none ${
                    activeVisualRule.isActive ? "bg-slate-950 border-amber-500/30 text-white" : "bg-slate-950/60 border-slate-800 text-slate-500"
                  }`}
                >
                  <span className="text-[9px] font-mono uppercase tracking-widest text-amber-500 font-bold block mb-1">
                    Outcome Action Node
                  </span>
                  <strong className="text-xs block font-display">{activeVisualRule.actionType}</strong>
                  <span className="text-[10px] text-slate-400 block font-mono mt-0.5">{activeVisualRule.actionEvent}</span>
                </motion.div>

              </div>

              {/* Automation operational logs */}
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-850 space-y-2">
                <span className="text-[9px] uppercase font-mono tracking-widest text-slate-500 block">Workflow Engine Output Log (UTC)</span>
                
                <div className="space-y-1.5 max-h-[140px] overflow-y-auto">
                  {logs.filter(l => l.ruleName === activeVisualRule.name).map(l => (
                    <div key={l.id} className="text-[10.5px] font-mono flex gap-2 text-slate-300">
                      <span className="text-emerald-400 font-bold">●</span>
                      <span className="text-slate-500 font-sans">[{l.timestamp}]</span>
                      <p className="flex-1">{l.details}</p>
                    </div>
                  ))}
                  {logs.filter(l => l.ruleName === activeVisualRule.name).length === 0 && (
                    <div className="text-[11px] text-slate-500 italic font-mono">No actions filed to this rule yet. Trigger a dry-run.</div>
                  )}
                </div>
              </div>

            </div>
          ) : (
            <div className="m-auto text-center text-slate-500 text-xs italic">
              Select or deploy a rule schema to inspect visual wiring paths.
            </div>
          )}
        </div>

      </div>

      {/* POPUP: Add Rule Flow Form */}
      {showAddFlow && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex justify-center items-center p-4 z-50">
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-slate-900 border border-brand-gold/40 p-6 rounded-2xl w-full max-w-md space-y-4"
          >
            <div className="flex justify-between items-center border-b border-slate-800 pb-2">
              <h3 className="text-xs uppercase font-mono tracking-widest text-brand-gold font-bold">
                Configure Custom Trigger Flow Blueprint
              </h3>
              <button onClick={() => setShowAddFlow(false)} className="text-slate-400 hover:text-white">
                ✕
              </button>
            </div>

            <form onSubmit={handleCreateFlow} className="space-y-4 text-xs text-left">
              <div className="space-y-1">
                <label className="text-[10px] uppercase font-mono text-slate-400">Workflow Name Identifier</label>
                <input
                  id="flow_name_input"
                  type="text"
                  required
                  placeholder="e.g. DED Trade License Email Auto-response"
                  value={flowName}
                  onChange={e => setFlowName(e.target.value)}
                  className="w-full bg-slate-950 p-2 border border-slate-700 rounded text-white outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-mono text-slate-400">Trigger Type</label>
                  <select
                    id="flow_trigger_type"
                    value={flowTrigger}
                    onChange={e => setFlowTrigger(e.target.value)}
                    className="w-full bg-slate-950 p-2 rounded border border-slate-700 text-slate-200"
                  >
                    <option value="Form Submission">Form Submission</option>
                    <option value="Database Flag">Database Flag</option>
                    <option value="Schedule Timer">Schedule Timer</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-mono text-slate-400">Trigger Event parameters</label>
                  <input
                    id="flow_trigger_detail"
                    type="text"
                    value={flowTriggerDetail}
                    onChange={e => setFlowTriggerDetail(e.target.value)}
                    placeholder="e.g. Any contact form with HNW person filter"
                    className="w-full bg-slate-950 p-2 border border-slate-700 rounded text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-mono text-slate-400">Outcome Action Type</label>
                  <select
                    id="flow_action_type"
                    value={flowAction}
                    onChange={e => setFlowAction(e.target.value)}
                    className="w-full bg-slate-950 p-2 rounded border border-slate-700 text-slate-200"
                  >
                    <option value="CRM Ledger Create">CRM Ledger Create</option>
                    <option value="WhatsApp Broadcaster">WhatsApp Broadcaster</option>
                    <option value="Slack/Email Dispatch">Slack/Email Dispatch</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-mono text-slate-400">Action parameters</label>
                  <input
                    id="flow_action_detail"
                    type="text"
                    value={flowActionDetail}
                    onChange={e => setFlowActionDetail(e.target.value)}
                    placeholder="e.g. Trigger WhatsApp dispatch with Golden Visa details"
                    className="w-full bg-slate-950 p-2 border border-slate-700 text-white rounded"
                  />
                </div>
              </div>

              <button
                id="btn_submit_automation_flow"
                type="submit"
                className="w-full py-2 bg-brand-gold hover:bg-brand-amber text-brand-blue uppercase font-bold text-xs tracking-widest font-mono rounded transition shadow"
              >
                Wire Automation Rule
              </button>
            </form>
          </motion.div>
        </div>
      )}

    </div>
  );
}
