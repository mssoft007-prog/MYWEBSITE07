import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Briefcase, Clock, User, CheckCircle, AlertTriangle, Plus, Trash2, Smile, ArrowRight } from "lucide-react";

interface ServiceTicket {
  id: string;
  clientName: string;
  companyName: string;
  serviceType: string;
  assignee: string;
  priority: "High" | "Medium" | "Low";
  status: "Assigned" | "In-Progress" | "Document Clearance" | "Completed";
  targetDate: string;
  checklists: { id: string; name: string; done: boolean }[];
  internalNotes: string[];
}

const preseededTickets: ServiceTicket[] = [
  {
    id: "ticket-101",
    clientName: "Dirk Sorenson",
    companyName: "Nordic Capital UAE",
    serviceType: "Mainland Multi-Trade Setup",
    assignee: "Mr. Robert Vance",
    priority: "High",
    status: "In-Progress",
    targetDate: "2026-06-18",
    checklists: [
      { id: "c1", name: "DED Initial Name Reservation", done: true },
      { id: "c2", name: "Drafting Articles of Association (MoA)", done: true },
      { id: "c3", name: "Coordinate Bank Account opening dossier", done: false }
    ],
    internalNotes: [
      "Client is extremely cooperative. MoA signed via UAE Pass.",
      "Vance: Proceeding with Ejari office lease documentation checking."
    ]
  },
  {
    id: "ticket-102",
    clientName: "Maya Lin",
    companyName: "Elite Tech Ventures",
    serviceType: "Meydan Free Zone Setup",
    assignee: "Mrs. Fatima Al-Hashimi",
    priority: "High",
    status: "Document Clearance",
    targetDate: "2026-06-22",
    checklists: [
      { id: "c1", name: "Upload board resolution", done: true },
      { id: "c2", name: "Obtain lease contract from Meydan Authority", done: false }
    ],
    internalNotes: [
      "Fatima: Awaiting official invoice clearance from client CFO."
    ]
  },
  {
    id: "ticket-103",
    clientName: "Hassan Al-Sayegh",
    companyName: "Al-Sayegh Crossborder",
    serviceType: "Corporate Tax Retainer",
    assignee: "Mr. Salim Al-Mansoori",
    priority: "Medium",
    status: "Completed",
    targetDate: "2026-06-02",
    checklists: [
      { id: "c1", name: "Re-index historical journal accounts", done: true },
      { id: "c2", name: "9% VAT filing layout setup", done: true }
    ],
    internalNotes: [
      "Salim: Archive generated and fully delivered. 100% compliant."
    ]
  }
];

export default function CmsAdminServiceDesk() {
  const [tickets, setTickets] = useState<ServiceTicket[]>(preseededTickets);
  const [selectedTicketId, setSelectedTicketId] = useState<string | null>(tickets[0]?.id || null);
  
  // Forms inputs
  const [newNote, setNewNote] = useState("");
  const [showAddTicket, setShowAddTicket] = useState(false);
  const [tempTicket, setTempTicket] = useState({
    clientName: "",
    companyName: "",
    serviceType: "Business Formation",
    assignee: "Mr. Robert Vance",
    priority: "High" as const,
    targetDate: "2026-06-30"
  });

  const selectedTicket = tickets.find(t => t.id === selectedTicketId);

  const updateTicketStatus = (id: string, status: ServiceTicket["status"]) => {
    setTickets(tickets.map(t => {
      if (t.id === id) {
        return { 
          ...t, 
          status,
          internalNotes: [...t.internalNotes, `System note: Status updated manually to [${status.toUpperCase()}]`]
        };
      }
      return t;
    }));
  };

  const handleAddNote = () => {
    if (!newNote.trim() || !selectedTicketId) return;
    setTickets(tickets.map(t => {
      if (t.id === selectedTicketId) {
        return { ...t, internalNotes: [`Staff Note: ${newNote}`, ...t.internalNotes] };
      }
      return t;
    }));
    setNewNote("");
  };

  const toggleCheck = (id: string, checkId: string) => {
    setTickets(tickets.map(t => {
      if (t.id === id) {
        return {
          ...t,
          checklists: t.checklists.map(c => c.id === checkId ? { ...c, done: !c.done } : c)
        };
      }
      return t;
    }));
  };

  const createTicket = (e: React.FormEvent) => {
    e.preventDefault();
    if (!tempTicket.clientName || !tempTicket.companyName) return;

    const created: ServiceTicket = {
      id: `ticket-${Date.now()}`,
      clientName: tempTicket.clientName,
      companyName: tempTicket.companyName,
      serviceType: tempTicket.serviceType,
      assignee: tempTicket.assignee,
      priority: tempTicket.priority,
      status: "Assigned",
      targetDate: tempTicket.targetDate,
      checklists: [
        { id: "c1", name: "Verify passport KYC scan details", done: false },
        { id: "c2", name: "Process regulatory fee collection", done: false }
      ],
      internalNotes: ["Ticket initialized by Super Admin workflow."]
    };

    setTickets([...tickets, created]);
    setSelectedTicketId(created.id);
    setShowAddTicket(false);

    // reset
    setTempTicket({
      clientName: "",
      companyName: "",
      serviceType: "Business Formation",
      assignee: "Mr. Robert Vance",
      priority: "High",
      targetDate: "2026-06-30"
    });
  };

  return (
    <div id="service_desk_enterprise_panel" className="space-y-6 text-slate-100 text-left">
      
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-800 pb-3">
        <div>
          <h3 className="text-sm font-extrabold uppercase text-white flex items-center gap-1.5 font-display tracking-wider">
            <Briefcase size={16} className="text-brand-gold" /> Pro Specialist Service Desk
          </h3>
          <p className="text-xs text-slate-400">Track company filings, residency stamping and tax clearances through the internal desk.</p>
        </div>

        <button
          id="btn_create_service_ticket"
          onClick={() => setShowAddTicket(true)}
          className="bg-brand-gold hover:bg-brand-amber text-brand-blue font-bold text-xs uppercase font-mono tracking-widest px-4 py-2 rounded-lg transition"
        >
          Initialize Service Ticket
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* LEFT COLUMN: Ticket matrix listing (5 cols) */}
        <div className="lg:col-span-4 bg-slate-900 border border-slate-800 rounded-xl p-4 flex flex-col h-[520px] overflow-hidden">
          <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-[#94a3b8] mb-3 border-b border-slate-800 pb-2">
            Active Filings queue ({tickets.length})
          </h4>

          <div className="flex-1 overflow-y-auto space-y-2.5 pr-1">
            {tickets.map(ticket => {
              const worksSelected = ticket.id === selectedTicketId;
              let priorityColor = "bg-rose-500/10 text-rose-400 border border-rose-500/20";
              if (ticket.priority === "Medium") priorityColor = "bg-amber-500/10 text-amber-400 border border-amber-500/20";
              else if (ticket.priority === "Low") priorityColor = "bg-slate-800 text-slate-400";

              return (
                <div
                  id={`service_ticket_tab_${ticket.id}`}
                  key={ticket.id}
                  onClick={() => setSelectedTicketId(ticket.id)}
                  className={`p-3.5 rounded-lg border cursor-pointer text-left transition select-none ${
                    worksSelected 
                      ? "bg-slate-850 border-brand-gold/80" 
                      : "bg-slate-950/40 border-slate-850 hover:bg-slate-850/40"
                  }`}
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <strong className="text-xs block text-white">{ticket.clientName}</strong>
                      <span className="text-[10px] text-slate-400 font-mono italic">{ticket.companyName}</span>
                    </div>
                    <span className={`text-[8.5px] uppercase font-mono px-2 py-0.5 rounded ${priorityColor}`}>
                      {ticket.priority}
                    </span>
                  </div>

                  <p className="text-[10.5px] text-slate-300 font-sans mt-2">{ticket.serviceType}</p>
                  
                  <div className="flex justify-between items-center text-[9px] text-slate-500 font-mono pt-2.5 border-t border-slate-850 mt-2">
                    <span>Admin: {ticket.assignee.split(" ")[1]}</span>
                    <span className="text-brand-gold font-bold">{ticket.status}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* RIGHT COLUMN: Ticket dynamic progress workspace (8 cols) */}
        <div className="lg:col-span-8 bg-slate-900 border border-slate-800 rounded-xl p-5 flex flex-col h-[520px] overflow-hidden">
          {selectedTicket ? (
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedTicket.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex flex-col h-full overflow-hidden text-left"
              >
                {/* Header status */}
                <div className="border-b border-slate-800 pb-4 space-y-3">
                  <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-2">
                    <div>
                      <h4 className="text-base font-extrabold text-white">{selectedTicket.clientName}</h4>
                      <p className="text-xs text-brand-gold font-mono">{selectedTicket.companyName} • {selectedTicket.serviceType}</p>
                    </div>

                    <div className="flex gap-1.5 font-mono text-[9.5px]">
                      {(["Assigned", "In-Progress", "Document Clearance", "Completed"] as const).map(step => {
                        const worksActive = selectedTicket.status === step;
                        return (
                          <button
                            id={`ticket_status_btn_${selectedTicket.id}_${step}`}
                            key={step}
                            onClick={() => updateTicketStatus(selectedTicket.id, step)}
                            className={`px-2.5 py-1.5 rounded font-black uppercase tracking-wider transition ${
                              worksActive 
                                ? "bg-brand-gold text-brand-blue" 
                                : "bg-slate-950 text-slate-400 border border-slate-800 hover:text-slate-200"
                            }`}
                          >
                            {step}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Target parameters */}
                  <div className="grid grid-cols-3 gap-3 bg-slate-950 p-3 rounded text-[10px] text-slate-300 font-mono border border-slate-850">
                    <div>
                      <span className="text-slate-500 block">LIAISON OFFICER</span>
                      <strong className="text-white">{selectedTicket.assignee}</strong>
                    </div>
                    <div>
                      <span className="text-slate-500 block">TARGET SETTLEMENT</span>
                      <strong className="text-white">{selectedTicket.targetDate}</strong>
                    </div>
                    <div>
                      <span className="text-slate-500 block text-right">TICKET ID</span>
                      <strong className="text-brand-gold block text-right">EC-{selectedTicket.id.split("-")[1]}</strong>
                    </div>
                  </div>
                </div>

                {/* Body checklist scrollable */}
                <div className="flex-1 overflow-y-auto py-4 space-y-5 pr-1">
                  
                  {/* Task list checklists */}
                  <div className="space-y-2">
                    <h5 className="text-[9.5px] font-mono font-bold uppercase tracking-wider text-slate-500">Milestone clearance checklist</h5>
                    <div className="space-y-2">
                      {selectedTicket.checklists.map(chk => (
                        <div
                          key={chk.id}
                          onClick={() => toggleCheck(selectedTicket.id, chk.id)}
                          className="flex items-center gap-3 p-2.5 bg-slate-950 border border-slate-850 rounded hover:border-slate-800 cursor-pointer"
                        >
                          <input
                            id={`chk_ticket_${selectedTicket.id}_${chk.id}`}
                            type="checkbox"
                            checked={chk.done}
                            onChange={() => {}} // Toggle handled by click on div block
                            className="bg-transparent border-slate-700 text-brand-gold focus:ring-0 cursor-pointer"
                          />
                          <span className={`text-xs ${chk.done ? "text-slate-500 line-through" : "text-slate-200"}`}>{chk.name}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Team notes discussions */}
                  <div className="space-y-2">
                    <h5 className="text-[9.5px] font-mono font-bold uppercase tracking-wider text-slate-500">Internal Specialists discussion log</h5>
                    
                    <div className="space-y-2 max-h-[140px] overflow-y-auto">
                      {selectedTicket.internalNotes.map((note, idx) => (
                        <div key={idx} className="bg-slate-950 border-l-2 border-emerald-500 p-2.5 rounded text-[11px] text-slate-300">
                          {note}
                        </div>
                      ))}
                    </div>

                    <div className="flex gap-2">
                      <input
                        id="new_desk_note_input"
                        type="text"
                        placeholder="Log internal filing notes or advisory clearance notes..."
                        value={newNote}
                        onChange={e => setNewNote(e.target.value)}
                        className="flex-1 bg-slate-950 border border-slate-800 rounded p-2 text-xs text-white placeholder-slate-500 outline-none focus:border-brand-gold"
                      />
                      <button
                        id="btn_add_desk_note"
                        onClick={handleAddNote}
                        className="bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold px-4 py-1 rounded text-xs transition"
                      >
                        Submit
                      </button>
                    </div>
                  </div>

                </div>

              </motion.div>
            </AnimatePresence>
          ) : (
            <div className="m-auto text-center text-slate-500 text-xs italic">
              Select or generate a service ticket queue from the filing matrix board.
            </div>
          )}
        </div>

      </div>

      {/* MODAL: Launch filing ticket */}
      {showAddTicket && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex justify-center items-center p-4 z-50">
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-slate-900 border border-brand-gold/40 p-6 rounded-2xl w-full max-w-md space-y-4 text-xs"
          >
            <div className="flex justify-between items-center border-b border-slate-800 pb-2">
              <h3 className="font-mono font-bold uppercase tracking-wider text-brand-gold">
                Initialize Government Filing Ticket
              </h3>
              <button onClick={() => setShowAddTicket(false)} className="text-slate-400 hover:text-white">✕</button>
            </div>

            <form onSubmit={createTicket} className="space-y-4 text-left">
              <div className="space-y-1">
                <label className="text-[10px] uppercase font-mono text-slate-400">Client Contact Representative Name</label>
                <input
                  id="ticket_client_name"
                  type="text"
                  required
                  placeholder="Dirk Sorenson"
                  value={tempTicket.clientName}
                  onChange={e => setTempTicket({ ...tempTicket, clientName: e.target.value })}
                  className="w-full bg-slate-950 p-2.5 rounded border border-slate-700 text-white outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] uppercase font-mono text-slate-400">Target Entity Corporate Name</label>
                <input
                  id="ticket_company_name"
                  type="text"
                  required
                  placeholder="Nordic Capital UAE Ltd"
                  value={tempTicket.companyName}
                  onChange={e => setTempTicket({ ...tempTicket, companyName: e.target.value })}
                  className="w-full bg-slate-950 p-2.5 rounded border border-slate-700 text-white outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-mono text-slate-400">Specialist Assignee</label>
                  <select
                    id="ticket_assignee"
                    value={tempTicket.assignee}
                    onChange={e => setTempTicket({ ...tempTicket, assignee: e.target.value })}
                    className="w-full bg-slate-950 p-2 text-slate-200 border border-slate-700 rounded"
                  >
                    <option value="Mr. Robert Vance">Mr. Robert Vance</option>
                    <option value="Mrs. Fatima Al-Hashimi">Mrs. Fatima Al-Hashimi</option>
                    <option value="Mr. Salim Al-Mansoori">Mr. Salim Al-Mansoori</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-mono text-slate-400">Filing Priority</label>
                  <select
                    id="ticket_priority"
                    value={tempTicket.priority}
                    onChange={e => setTempTicket({ ...tempTicket, priority: e.target.value as any })}
                    className="w-full bg-slate-950 p-2 text-slate-200 border border-slate-700 rounded"
                  >
                    <option value="High">High Priority</option>
                    <option value="Medium">Medium priority</option>
                    <option value="Low">Low Priority</option>
                  </select>
                </div>
              </div>

              <button
                id="btn_submit_service_ticket"
                type="submit"
                className="w-full py-2.5 bg-brand-gold hover:bg-brand-amber text-brand-blue uppercase font-bold font-mono tracking-widest text-xs rounded transition shadow"
              >
                Initiate Filing Record
              </button>
            </form>
          </motion.div>
        </div>
      )}

    </div>
  );
}
