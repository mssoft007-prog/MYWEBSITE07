import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Users, DollarSign, Target, Award, ArrowRight, ShieldCheck, CheckSquare, 
  Trash2, Plus, Calendar, Clock, Phone, Mail, FileText, CheckCircle2, Star, Filter, MessageSquare
} from "lucide-react";
import { Lead } from "../types";

interface CmsAdminCrmProps {
  initialLeads?: Lead[];
  onLeadsUpdated?: (leads: Lead[]) => void;
  isAr: boolean;
}

interface CrmLead extends Lead {
  dealValue: number;
  leadScore: number;
  assignedAdvisor: string;
  notes: string[];
  tasks: { id: string; text: string; done: boolean }[];
  meetings: { id: string; subject: string; date: string; time: string; notes: string }[];
}

const fallbackGenericLeads: Lead[] = [
  { id: "lead-1", name: "Hassan Al-Sayegh", email: "hassan@sayegh-capital.com", phone: "+971 50 123 4567", companyName: "Sayegh Crossborder Group", serviceId: "business-setup", serviceName: "Mainland LLC Formation", message: "Planning a multi-licensing setup in Dubai Downtown this quarter.", status: "qualified", source: "Quote Request", createdAt: "2026-06-01T10:00:00.000Z" },
  { id: "lead-2", name: "Dirk Sorenson", email: "dirk@nordictrade.dk", phone: "+45 40 987654", companyName: "Nordic Capital UAE Ltd", serviceId: "corporate-tax", serviceName: "Corporate Tax Registration", message: "Need advisory on compliance limits under the 9% domestic tax regime.", status: "new", source: "Consultation Booker", createdAt: "2026-06-11T12:30:00.000Z" }
];

export default function CmsAdminCrm({ initialLeads, onLeadsUpdated, isAr }: CmsAdminCrmProps) {
  // Map standard leads to deeper CRM records
  const [crmLeads, setCrmLeads] = useState<CrmLead[]>(() => {
    const list = initialLeads && initialLeads.length > 0 ? initialLeads : fallbackGenericLeads;
    return list.map((lead, idx) => ({
      ...lead,
      dealValue: lead.serviceId === "business-setup" ? 35000 : lead.serviceId === "corporate-tax" ? 18000 : 12000 + (idx * 5000),
      leadScore: lead.status === "new" ? 85 : lead.status === "contacted" ? 92 : lead.status === "qualified" ? 98 : 100,
      assignedAdvisor: idx % 3 === 0 ? "Robert Vance" : idx % 3 === 1 ? "Fatima Al-Hashimi" : "Salim Al-Mansoori",
      notes: [
        `Initialized lead record source: ${lead.source || "System Admin Onboarding"}.`,
        `Client expressed interest in premium GCC regional expansion packages.`
      ],
      tasks: [
        { id: "t1", text: "Validate corporate entity name availability in DET registry", done: lead.status !== "new" },
        { id: "t2", text: "Dispatch customized corporate structure draft proposal", done: lead.status === "qualified" || lead.status === "closed" },
        { id: "t3", text: "Receive beneficiary UBO declaration & passport KYC copies", done: lead.status === "closed" }
      ],
      meetings: [
        { id: "m1", subject: "Initial Boardroom Screening", date: "2026-06-15", time: "11:00 AM", notes: "Review residency timeline and freezone options." }
      ]
    }));
  });

  // Keep state updated in case we get loaded from API latter
  useEffect(() => {
    if (initialLeads && initialLeads.length > 0) {
      setCrmLeads(initialLeads.map((lead, idx) => ({
        ...lead,
        dealValue: lead.serviceId === "business-setup" ? 35000 : lead.serviceId === "corporate-tax" ? 18000 : 12000 + (idx * 5000),
        leadScore: lead.status === "new" ? 85 : lead.status === "contacted" ? 92 : lead.status === "qualified" ? 98 : 100,
        assignedAdvisor: idx % 3 === 0 ? "Robert Vance" : idx % 3 === 1 ? "Fatima Al-Hashimi" : "Salim Al-Mansoori",
        notes: [
          `Initialized lead record source: ${lead.source || "System Admin Onboarding"}.`,
          `Client expressed interest in GCC regional expansion packages.`
        ],
        tasks: [
          { id: "t1", text: "Validate corporate entity name availability in DET registry", done: lead.status !== "new" },
          { id: "t2", text: "Dispatch customized corporate structure draft proposal", done: lead.status === "qualified" || lead.status === "closed" },
          { id: "t3", text: "Receive beneficiary UBO declaration & passport KYC copies", done: lead.status === "closed" }
        ],
        meetings: [
          { id: "m1", subject: "Initial Boardroom Screening", date: "2026-06-15", time: "11:00 AM", notes: "Review residency timeline and freezone options." }
        ]
      })));
    }
  }, [initialLeads]);

  const [selectedLeadId, setSelectedLeadId] = useState<string | null>(crmLeads[0]?.id || null);
  const [filterService, setFilterService] = useState<string>("all");
  const [filterAssignee, setFilterAssignee] = useState<string>("all");
  const [searchTerm, setSearchTerm] = useState<string>("");

  // Quick inputs
  const [newNote, setNewNote] = useState("");
  const [newTaskText, setNewTaskText] = useState("");
  const [showAddLeadModal, setShowAddLeadModal] = useState(false);
  const [tempLead, setTempLead] = useState({
    name: "",
    email: "",
    phone: "",
    companyName: "",
    serviceName: "Business Setup & Company Formation",
    serviceId: "business-setup",
    dealValue: 25000,
    assignedAdvisor: "Robert Vance",
    message: ""
  });

  const selectedLead = crmLeads.find(l => l.id === selectedLeadId);

  const updateLeadStage = (leadId: string, nextStatus: Lead["status"]) => {
    const updated = crmLeads.map(l => {
      if (l.id === leadId) {
        return { 
          ...l, 
          status: nextStatus,
          notes: [...l.notes, `Stage manual transition to: [${nextStatus.toUpperCase()}] at 2026-06-12 UT.`] 
        };
      }
      return l;
    });
    setCrmLeads(updated);
    if (onLeadsUpdated) onLeadsUpdated(updated);
  };

  const handleAddLead = (e: React.FormEvent) => {
    e.preventDefault();
    if (!tempLead.name || !tempLead.email) return;

    const created: CrmLead = {
      id: `lead-${Date.now()}`,
      name: tempLead.name,
      email: tempLead.email,
      phone: tempLead.phone || "+971 50 000 0000",
      companyName: tempLead.companyName || "Custom Enterprise Startup Entity",
      serviceId: tempLead.serviceId,
      serviceName: tempLead.serviceName,
      message: tempLead.message || "Manual corporate record entry.",
      status: "new",
      createdAt: new Date().toISOString(),
      source: "Contact Form",
      dealValue: Number(tempLead.dealValue),
      leadScore: 78,
      assignedAdvisor: tempLead.assignedAdvisor,
      notes: [`Lead manually provisioned into Super Admin Control Center.`],
      tasks: [
        { id: "t1", text: "Perform preliminary background check", done: false },
        { id: "t2", text: "Contact representative", done: false }
      ],
      meetings: []
    };

    setCrmLeads([created, ...crmLeads]);
    setSelectedLeadId(created.id);
    setShowAddLeadModal(false);
    // Reset
    setTempLead({
      name: "",
      email: "",
      phone: "",
      companyName: "",
      serviceName: "Business Setup & Company Formation",
      serviceId: "business-setup",
      dealValue: 25000,
      assignedAdvisor: "Robert Vance",
      message: ""
    });
  };

  const handleAddNote = () => {
    if (!newNote.trim() || !selectedLeadId) return;
    setCrmLeads(crmLeads.map(l => {
      if (l.id === selectedLeadId) {
        return { ...l, notes: [`[Note adding]: ${newNote.trim()}`, ...l.notes] };
      }
      return l;
    }));
    setNewNote("");
  };

  const handleAddTask = () => {
    if (!newTaskText.trim() || !selectedLeadId) return;
    setCrmLeads(crmLeads.map(l => {
      if (l.id === selectedLeadId) {
        const added = { id: `task-${Date.now()}`, text: newTaskText.trim(), done: false };
        return { ...l, tasks: [...l.tasks, added] };
      }
      return l;
    }));
    setNewTaskText("");
  };

  const toggleTask = (taskId: string) => {
    setCrmLeads(crmLeads.map(l => {
      if (l.id === selectedLeadId) {
        return {
          ...l,
          tasks: l.tasks.map(t => t.id === taskId ? { ...t, done: !t.done } : t)
        };
      }
      return l;
    }));
  };

  const deleteLead = (id: string) => {
    const filtered = crmLeads.filter(l => l.id !== id);
    setCrmLeads(filtered);
    if (filtered.length > 0) setSelectedLeadId(filtered[0].id);
    else setSelectedLeadId(null);
  };

  // Pipeline summary indicators
  const totalPipelineValue = crmLeads.reduce((acc, l) => acc + l.dealValue, 0);
  const activeNegCount = crmLeads.filter(l => l.status !== "closed").length;
  const winRatePercent = Math.round((crmLeads.filter(l => l.status === "closed").length / Math.max(crmLeads.length, 1)) * 100);

  // Filtered entries
  const filteredLeads = crmLeads.filter(lead => {
    const matchesSearch = lead.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          (lead.companyName && lead.companyName.toLowerCase().includes(searchTerm.toLowerCase())) ||
                          lead.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesService = filterService === "all" || lead.serviceId === filterService;
    const matchesAssignee = filterAssignee === "all" || lead.assignedAdvisor === filterAssignee;
    return matchesSearch && matchesService && matchesAssignee;
  });

  return (
    <div id="crm_enterprise_workspace" className="space-y-6 text-slate-100">
      
      {/* Top statistics banners */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-slate-800/80 p-5 rounded-xl border border-slate-700/50 shadow flex items-center gap-4">
          <div className="p-3 bg-brand-gold/10 text-brand-gold rounded-lg">
            <DollarSign size={20} />
          </div>
          <div>
            <span className="text-[10px] uppercase tracking-wider text-slate-400 block font-mono">Gross Active Pipeline</span>
            <strong className="text-xl font-display font-black text-white block">AED {totalPipelineValue.toLocaleString()}</strong>
          </div>
        </div>

        <div className="bg-slate-800/80 p-5 rounded-xl border border-slate-700/50 shadow flex items-center gap-4">
          <div className="p-3 bg-sky-500/10 text-sky-400 rounded-lg">
            <Target size={20} />
          </div>
          <div>
            <span className="text-[10px] uppercase tracking-wider text-slate-400 block font-mono">Active Negotiations</span>
            <strong className="text-xl font-display font-black text-white block">{activeNegCount} companies</strong>
          </div>
        </div>

        <div className="bg-slate-800/80 p-5 rounded-xl border border-slate-700/50 shadow flex items-center gap-4">
          <div className="p-3 bg-emerald-500/10 text-emerald-400 rounded-lg">
            <Award size={20} />
          </div>
          <div>
            <span className="text-[10px] uppercase tracking-wider text-slate-400 block font-mono">Contract Conversion Rate</span>
            <strong className="text-xl font-display font-black text-white block">{winRatePercent}% closed</strong>
          </div>
        </div>

        <div className="bg-slate-800/80 p-5 rounded-xl border border-slate-700/50 shadow flex items-center gap-4">
          <div className="p-3 bg-indigo-500/10 text-indigo-400 rounded-lg">
            <Users size={20} />
          </div>
          <div>
            <span className="text-[10px] uppercase tracking-wider text-slate-400 block font-mono">Sovereign Lead Score</span>
            <strong className="text-xl font-display font-black text-white block">89% Avg Qual</strong>
          </div>
        </div>
      </div>

      {/* CRM Main control interface */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* LEFT COLUMN: Leads Search & Filters index (5 cols) */}
        <div className="lg:col-span-5 bg-slate-900 border border-slate-800 rounded-xl overflow-hidden flex flex-col h-[650px]">
          
          <div className="p-4 bg-slate-950 border-b border-slate-800 space-y-3">
            <div className="flex justify-between items-center">
              <h4 className="text-xs uppercase font-mono tracking-widest text-slate-300 font-bold flex items-center gap-1.5">
                <Users size={14} className="text-brand-gold" /> Active Portfolio Matrix ({filteredLeads.length})
              </h4>
              <button
                id="crm_add_manual_lead_btn"
                onClick={() => setShowAddLeadModal(true)}
                className="bg-brand-gold hover:bg-brand-amber text-brand-blue font-bold text-[10px] px-2.5 py-1.5 uppercase font-mono tracking-widest rounded transition flex items-center gap-1"
              >
                <Plus size={12} /> Add Prospect
              </button>
            </div>

            {/* Quick search input */}
            <div className="relative">
              <input
                id="crm_search_leads"
                type="text"
                placeholder="Search by name, company, email..."
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                className="w-full bg-slate-900 border border-slate-700 text-xs px-3 py-2 rounded text-slate-300 placeholder-slate-500 focus:outline-none focus:border-brand-gold"
              />
            </div>

            {/* Filter selectors */}
            <div className="grid grid-cols-2 gap-2 text-[10px]">
              <div>
                <span className="block text-slate-500 uppercase tracking-widest font-mono text-[8px] mb-1">Service category</span>
                <select
                  id="crm_filter_service"
                  value={filterService}
                  onChange={e => setFilterService(e.target.value)}
                  className="w-full bg-slate-900 text-slate-300 border border-slate-700 rounded p-1"
                >
                  <option value="all">All Services</option>
                  <option value="business-setup">Business Setup</option>
                  <option value="corporate-tax">Tax & VAT</option>
                  <option value="ecommerce">E-Commerce</option>
                </select>
              </div>
              <div>
                <span className="block text-slate-500 uppercase tracking-widest font-mono text-[8px] mb-1">Assignee liaison</span>
                <select
                  id="crm_filter_advisor"
                  value={filterAssignee}
                  onChange={e => setFilterAssignee(e.target.value)}
                  className="w-full bg-slate-900 text-slate-300 border border-slate-700 rounded p-1"
                >
                  <option value="all">All Advisors</option>
                  <option value="Robert Vance">Robert Vance</option>
                  <option value="Fatima Al-Hashimi">Fatima Al-Hashimi</option>
                  <option value="Salim Al-Mansoori">Salim Al-Mansoori</option>
                </select>
              </div>
            </div>
          </div>

          {/* List panel */}
          <div className="flex-1 overflow-y-auto divide-y divide-slate-850 p-2 space-y-1 bg-slate-900/40">
            {filteredLeads.map(lead => {
              const matchesSelected = lead.id === selectedLeadId;
              let statusColor = "bg-rose-500/10 text-rose-400";
              if (lead.status === "contacted") statusColor = "bg-sky-500/10 text-sky-400";
              else if (lead.status === "qualified") statusColor = "bg-brand-gold/10 text-brand-gold";
              else if (lead.status === "closed") statusColor = "bg-emerald-500/10 text-emerald-400";

              return (
                <div
                  id={`crm_lead_card_${lead.id}`}
                  key={lead.id}
                  onClick={() => setSelectedLeadId(lead.id)}
                  className={`p-3.5 rounded-lg cursor-pointer border transition text-left space-y-2 ${
                    matchesSelected 
                      ? "bg-slate-800 border-brand-gold shadow" 
                      : "bg-slate-900/60 border-transparent hover:bg-slate-800/40 hover:border-slate-800"
                  }`}
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="text-xs font-bold text-white leading-normal">{lead.name}</h4>
                      <p className="text-[10px] text-slate-400 font-mono italic">{lead.companyName || "N/A Corporation"}</p>
                    </div>
                    <span className="text-[10px] font-extrabold text-white font-mono bg-slate-950 px-2 py-0.5 rounded border border-slate-800">
                      AED {lead.dealValue.toLocaleString()}
                    </span>
                  </div>

                  <div className="flex justify-between items-center text-[9px] text-slate-400 font-mono pt-1">
                    <span className="flex items-center gap-1">
                      <Star size={10} className="text-brand-gold fill-brand-gold" /> Score: <strong className="text-brand-gold">{lead.leadScore}</strong>
                    </span>
                    <span>Admin: {lead.assignedAdvisor.split(" ")[0]}</span>
                    <span className={`px-2 py-0.5 rounded uppercase font-bold tracking-wider text-[8px] ${statusColor}`}>
                      {lead.status}
                    </span>
                  </div>
                </div>
              );
            })}
            
            {filteredLeads.length === 0 && (
              <div className="p-8 text-center text-xs text-slate-500 italic">
                No matching leads currently registered.
              </div>
            )}
          </div>
        </div>

        {/* RIGHT COLUMN: Lead Detailed Workspace Panel (7 cols) */}
        <div className="lg:col-span-7 bg-slate-900 border border-slate-800 rounded-xl flex flex-col h-[650px] overflow-hidden">
          {selectedLead ? (
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedLead.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                tabIndex={0}
                className="flex flex-col h-full overflow-hidden text-left"
              >
                
                {/* Header detail */}
                <div className="p-5 bg-slate-950 border-b border-slate-800 space-y-3.5">
                  <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-3">
                    <div>
                      <h3 className="text-base font-extrabold text-white">{selectedLead.name}</h3>
                      <p className="text-xs text-slate-400">{selectedLead.companyName} • {selectedLead.serviceName}</p>
                    </div>
                    
                    <div className="flex gap-1.5">
                      {(["new", "contacted", "qualified", "closed"] as const).map(stage => {
                        const isCurrent = selectedLead.status === stage;
                        return (
                          <button
                            id={`crm_stage_btn_${selectedLead.id}_${stage}`}
                            key={stage}
                            onClick={() => updateLeadStage(selectedLead.id, stage)}
                            className={`text-[9.5px] uppercase font-bold tracking-widest px-2.5 py-1.5 rounded-md transition ${
                              isCurrent 
                                ? "bg-brand-gold text-brand-blue font-black" 
                                : "bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800"
                            }`}
                          >
                            {stage === "new" ? "New Intake" : stage === "contacted" ? "In Contact" : stage === "qualified" ? "Qualified" : "Closed Deal"}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Operational parameters */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 bg-slate-900 p-3 rounded-lg border border-slate-850 text-[10px] text-slate-300 font-mono">
                    <div>
                      <span className="text-slate-500 block">EMAIL PARAMETER</span>
                      <strong className="text-white font-sans">{selectedLead.email}</strong>
                    </div>
                    <div>
                      <span className="text-slate-500 block">TELEPHONE CONSOLE</span>
                      <strong className="text-white">{selectedLead.phone}</strong>
                    </div>
                    <div>
                      <span className="text-slate-500 block">ASSIGNED PRO</span>
                      <strong className="text-brand-gold">{selectedLead.assignedAdvisor}</strong>
                    </div>
                    <div>
                      <span className="text-slate-500 block">DEAL PIPELINE VALUE</span>
                      <strong className="text-emerald-400">AED {selectedLead.dealValue.toLocaleString()}</strong>
                    </div>
                  </div>
                </div>

                {/* Body areas tab/scrollable */}
                <div className="flex-1 overflow-y-auto p-5 space-y-6">
                  
                  {/* Prospect initial description */}
                  <div className="space-y-1.5">
                    <h5 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block font-mono">Initial Client Request Brief</h5>
                    <p className="text-xs bg-slate-950 p-3.5 rounded-lg border border-slate-850 italic leading-relaxed text-slate-300 quote">
                      "{selectedLead.message}"
                    </p>
                  </div>

                  {/* Task checklist Manager */}
                  <div className="space-y-3">
                    <h5 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block font-mono">Service Delivery Checklist</h5>
                    
                    <div className="space-y-2">
                      {selectedLead.tasks.map(task => (
                        <div
                          key={task.id}
                          onClick={() => toggleTask(task.id)}
                          className="flex items-center gap-3 p-2.5 bg-slate-900 border border-slate-850 rounded hover:border-slate-850 cursor-pointer"
                        >
                          <CheckCircle2 size={15} className={task.done ? "text-emerald-400" : "text-slate-600"} />
                          <span className={`text-xs ${task.done ? "text-slate-500 line-through" : "text-slate-300"}`}>{task.text}</span>
                        </div>
                      ))}
                    </div>

                    {/* Quick add task form */}
                    <div className="flex gap-2">
                      <input
                        id="new_task_input"
                        type="text"
                        placeholder="Define next custom compliance task milestone..."
                        value={newTaskText}
                        onChange={e => setNewTaskText(e.target.value)}
                        className="flex-1 bg-slate-950 border border-slate-800 text-xs px-3 py-2 rounded text-slate-300 placeholder-slate-500 outline-none focus:border-brand-gold"
                      />
                      <button
                        id="btn_add_crm_task"
                        onClick={handleAddTask}
                        className="bg-slate-800 hover:bg-slate-700 px-3.5 py-1 text-xs font-bold text-white rounded transition"
                      >
                        Add Task
                      </button>
                    </div>
                  </div>

                  {/* Advisor Board history notes */}
                  <div className="space-y-3">
                    <h5 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block font-mono">Advisor Boardroom Timeline Notes</h5>
                    
                    <div className="space-y-2 max-h-[140px] overflow-y-auto">
                      {selectedLead.notes.map((note, index) => (
                        <div key={index} className="bg-slate-950 border-l-2 border-brand-gold p-2.5 rounded text-[11px] text-slate-300">
                          {note}
                        </div>
                      ))}
                    </div>

                    <div className="flex gap-2">
                      <input
                        id="new_note_input"
                        type="text"
                        placeholder="Log new phone call notes or meeting minutes..."
                        value={newNote}
                        onChange={e => setNewNote(e.target.value)}
                        className="flex-1 bg-slate-950 border border-slate-800 text-xs px-3 py-2 rounded text-slate-300 placeholder-slate-500 outline-none focus:border-brand-gold"
                      />
                      <button
                        id="btn_add_crm_note"
                        onClick={handleAddNote}
                        className="bg-brand-gold hover:bg-brand-amber px-3.5 py-1 text-xs font-bold text-brand-blue rounded transition animate-pulse"
                      >
                        Add Note
                      </button>
                    </div>
                  </div>
                </div>

                {/* Footer Controls: Delete */}
                <div className="p-4 bg-slate-950 border-t border-slate-850 flex justify-between items-center text-[10px] text-slate-500 font-mono">
                  <span>Intake registered: {new Date(selectedLead.createdAt).toLocaleString()}</span>
                  
                  <button
                    id={`btn_delete_prospect_${selectedLead.id}`}
                    onClick={() => {
                      if(confirm("Confirm secure elimination of prospect from direct memory?")) {
                        deleteLead(selectedLead.id);
                      }
                    }}
                    className="text-red-400 hover:text-red-500 flex items-center gap-1 hover:bg-red-500/10 px-2 py-1 rounded"
                  >
                    <Trash2 size={12} /> Eliminate Profile
                  </button>
                </div>

              </motion.div>
            </AnimatePresence>
          ) : (
            <div className="m-auto text-center p-8 space-y-2 text-slate-500">
              <Users size={32} className="mx-auto block" />
              <p className="text-xs">Select a prospect from the active portfolio list to manage their corporate ledger workflow.</p>
            </div>
          )}
        </div>
      </div>

      {/* POPUP MODAL: Add Prospect Manual Registration */}
      {showAddLeadModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex justify-center items-center p-4 z-50">
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-slate-900 border border-brand-gold/40 p-6 rounded-2xl w-full max-w-lg space-y-4"
          >
            <div className="flex justify-between items-center border-b border-slate-800 pb-2">
              <h3 className="text-xs bg-brand-gold/10 text-brand-gold px-2.5 py-1 rounded font-mono uppercase tracking-widest font-black">
                Manual Prospect Onboarding Console
              </h3>
              <button onClick={() => setShowAddLeadModal(false)} className="text-slate-400 hover:text-white">
                ✕
              </button>
            </div>

            <form onSubmit={handleAddLead} className="space-y-3.5 text-left text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[10px] text-slate-400 uppercase tracking-wider block font-mono">Contact Name</label>
                  <input
                    id="add_lead_name"
                    type="text"
                    required
                    placeholder="Mr. Jonathan Vance"
                    value={tempLead.name}
                    onChange={e => setTempLead({ ...tempLead, name: e.target.value })}
                    className="w-full bg-slate-950 p-2.5 rounded border border-slate-700 text-white outline-none focus:border-brand-gold"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] text-slate-400 uppercase tracking-wider block font-mono">Entity Corporate Name</label>
                  <input
                    id="add_lead_company"
                    type="text"
                    placeholder="Hyperion UAE Ltd"
                    value={tempLead.companyName}
                    onChange={e => setTempLead({ ...tempLead, companyName: e.target.value })}
                    className="w-full bg-slate-950 p-2.5 rounded border border-slate-700 text-white outline-none focus:border-brand-gold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[10px] text-slate-400 uppercase tracking-wider block font-mono">E-Mail Address</label>
                  <input
                    id="add_lead_email"
                    type="email"
                    required
                    placeholder="vance@hyperion.ae"
                    value={tempLead.email}
                    onChange={e => setTempLead({ ...tempLead, email: e.target.value })}
                    className="w-full bg-slate-950 p-2.5 rounded border border-slate-700 text-white outline-none focus:border-brand-gold"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] text-slate-400 uppercase tracking-wider block font-mono">Direct Telephone</label>
                  <input
                    id="add_lead_phone"
                    type="text"
                    placeholder="+971 52 000 0000"
                    value={tempLead.phone}
                    onChange={e => setTempLead({ ...tempLead, phone: e.target.value })}
                    className="w-full bg-slate-950 p-2.5 rounded border border-slate-700 text-white outline-none focus:border-brand-gold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[10px] text-slate-400 uppercase tracking-wider block font-mono">Consultation Intended Service</label>
                  <select
                    id="add_lead_service"
                    value={tempLead.serviceId}
                    onChange={e => {
                      const sel = e.target.value;
                      const label = sel === "business-setup" ? "Business Setup & Company Formation" : sel === "corporate-tax" ? "Corporate Tax Advisory" : "E-Commerce Solutions";
                      setTempLead({ ...tempLead, serviceId: sel, serviceName: label });
                    }}
                    className="w-full bg-slate-950 p-2.5 rounded border border-slate-700 text-white font-mono"
                  >
                    <option value="business-setup">Business Setup & Formation</option>
                    <option value="corporate-tax">Corporate Tax Advisory</option>
                    <option value="ecommerce">E-Commerce Licensing</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] text-slate-400 uppercase tracking-wider block font-mono">Deal Opportunity Size (AED)</label>
                  <input
                    id="add_lead_dealvalue"
                    type="number"
                    value={tempLead.dealValue}
                    onChange={e => setTempLead({ ...tempLead, dealValue: Number(e.target.value) })}
                    className="w-full bg-slate-950 p-2.5 rounded border border-slate-700 text-white font-mono outline-none"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] text-slate-400 uppercase tracking-wider block font-mono">Initial Request / Project Scope Notes</label>
                <textarea
                  id="add_lead_message"
                  rows={3}
                  placeholder="Review specific tax structure issues or visa clearances..."
                  value={tempLead.message}
                  onChange={e => setTempLead({ ...tempLead, message: e.target.value })}
                  className="w-full bg-slate-950 p-2 rounded border border-slate-700 text-white outline-none focus:border-brand-gold"
                />
              </div>

              <button
                id="btn_submit_manual_lead"
                type="submit"
                className="w-full py-2.5 bg-brand-gold hover:bg-brand-amber font-bold font-mono uppercase text-brand-blue tracking-widest text-xs rounded transition"
              >
                Onboard Prospect Into CRM Ledger
              </button>
            </form>
          </motion.div>
        </div>
      )}

    </div>
  );
}
