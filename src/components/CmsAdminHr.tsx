import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Users, UserCheck, ShieldAlert, FileText, Send, Plus, 
  Trash2, Briefcase, Calendar, Mail, Check, CreditCard, Clock
} from "lucide-react";

interface Employee {
  id: string;
  name: string;
  role: string;
  department: "Corporate Setup" | "Advisory & Tax" | "Gov Services (PRO)" | "Operations";
  email: string;
  status: "Active" | "Vacation" | "Onboarding";
  visaStatus: "Issued / Active" | "Pending Approval" | "Renewal Approaching";
  joinDate: string;
  salary: number;
}

interface ActionTask {
  id: string;
  assignedTo: string;
  taskText: string;
  deadline: string;
  status: "pending" | "completed";
}

export default function CmsAdminHr({ isAr }: { isAr: boolean }) {
  const [employees, setEmployees] = useState<Employee[]>([
    { id: "EMP-001", name: "Anas Al-Hashimi", role: "Principal Executive Partner", department: "Advisory & Tax", email: "anas@elitecore-advisory.ae", status: "Active", visaStatus: "Issued / Active", joinDate: "2024-01-15", salary: 45000 },
    { id: "EMP-002", name: "Fatima Al-Marzouqi", role: "Director of Government Relations (PRO)", department: "Gov Services (PRO)", email: "fatima.p@elitecore-advisory.ae", status: "Active", visaStatus: "Issued / Active", joinDate: "2024-03-01", salary: 28000 },
    { id: "EMP-003", name: "Robert Vance", role: "Senior Corporate Structuring Advisor", department: "Corporate Setup", email: "robert@elitecore-advisory.ae", status: "Active", visaStatus: "Issued / Active", joinDate: "2025-06-11", salary: 32000 },
    { id: "EMP-004", name: "Salim Al-Mansoori", role: "Freezone Licensing Specialist", department: "Corporate Setup", email: "salim.m@elitecore-advisory.ae", status: "Vacation", visaStatus: "Renewal Approaching", joinDate: "2025-09-18", salary: 22000 },
    { id: "EMP-005", name: "Darya Rostova", role: "VAT & Corporate Tax Compliance Officer", department: "Advisory & Tax", email: "darya@elitecore-advisory.ae", status: "Onboarding", visaStatus: "Pending Approval", joinDate: "2026-06-01", salary: 24000 }
  ]);

  const [activeTasks, setActiveTasks] = useState<ActionTask[]>([
    { id: "task-1", assignedTo: "Robert Vance", taskText: "Verify trade name reservations for Sayegh Crossborder", deadline: "2026-06-14", status: "pending" },
    { id: "task-2", assignedTo: "Fatima Al-Marzouqi", taskText: "Deliver physical passport copy to Dubai DET office for validation", deadline: "2026-06-12", status: "completed" },
    { id: "task-3", assignedTo: "Salim Al-Mansoori", taskText: "Complete Dubai Multi Commodities Centre (DMCC) freezone portal profile migration", deadline: "2026-06-20", status: "pending" }
  ]);

  const [showAddStaffForm, setShowAddStaffForm] = useState(false);
  const [newStaff, setNewStaff] = useState({
    name: "",
    role: "Junior Associate",
    department: "Corporate Setup" as Employee["department"],
    email: "",
    salary: "15000"
  });

  const [showAddTaskForm, setShowAddTaskForm] = useState(false);
  const [newTask, setNewTask] = useState({
    assignedTo: "Robert Vance",
    taskText: "",
    deadline: ""
  });

  const handleCreateStaff = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStaff.name || !newStaff.email) return;

    const staffMember: Employee = {
      id: `EMP-0${employees.length + 1}`,
      name: newStaff.name,
      role: newStaff.role,
      department: newStaff.department,
      email: newStaff.email,
      status: "Onboarding",
      visaStatus: "Pending Approval",
      joinDate: new Date().toISOString().split("T")[0],
      salary: parseFloat(newStaff.salary) || 15000
    };

    setEmployees([...employees, staffMember]);
    setNewStaff({ name: "", role: "Junior Associate", department: "Corporate Setup", email: "", salary: "15000" });
    setShowAddStaffForm(false);
  };

  const handleCreateTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTask.taskText) return;

    const taskItem: ActionTask = {
      id: `task-${Date.now()}`,
      assignedTo: newTask.assignedTo,
      taskText: newTask.taskText,
      deadline: newTask.deadline || new Date().toISOString().split("T")[0],
      status: "pending"
    };

    setActiveTasks([taskItem, ...activeTasks]);
    setNewTask({ assignedTo: "Robert Vance", taskText: "", deadline: "" });
    setShowAddTaskForm(false);
  };

  const toggleTaskStatus = (taskId: string) => {
    setActiveTasks(activeTasks.map(t => t.id === taskId ? { ...t, status: t.status === "completed" ? "pending" : "completed" } : t));
  };

  const handleSendPayslipNotification = (emp: Employee) => {
    alert(`Salary dispatch logged for ${emp.name} (${emp.salary.toLocaleString()} AED). E-payslip dispatched to ${emp.email} via encrypted server relay.`);
  };

  const totalPayroll = employees.reduce((acc, curr) => acc + curr.salary, 0);
  const criticalVisasCount = employees.filter(e => e.visaStatus !== "Issued / Active").length;

  return (
    <div className="space-y-6 text-slate-100 text-left">
      
      {/* Header */}
      <div className="border-b border-slate-800 pb-3 flex justify-between items-center bg-slate-950/20 p-4 rounded-xl">
        <div>
          <h3 className="text-sm font-extrabold uppercase text-white flex items-center gap-1.5 font-display tracking-widest">
            <Users className="text-brand-gold" size={16} /> ELITE OS HR ROSTER & FORCE WORKSPACE
          </h3>
          <p className="text-xs text-slate-400">Manage premium consultant allocations, task dependencies, UAE visa cycles, and automated payroll dispatches.</p>
        </div>
      </div>

      {/* KPI Stats block */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-slate-905 p-4.5 rounded-xl border border-slate-800 flex flex-col justify-between">
          <span className="text-[10px] text-slate-400 block uppercase font-mono tracking-wider">Total Active Advisors</span>
          <strong className="text-2xl font-display text-white mt-1.5 font-bold">{employees.length} Experts</strong>
          <div className="text-[10px] text-emerald-450 mt-1 flex items-center gap-1">
            <UserCheck size={12} /> Operations Fully Staffed
          </div>
        </div>

        <div className="bg-slate-905 p-4.5 rounded-xl border border-slate-800 flex flex-col justify-between">
          <span className="text-[10px] text-amber-400 block uppercase font-mono tracking-wider">Active HR Task Matrix</span>
          <strong className="text-2xl font-display text-amber-400 mt-1.5 font-bold">
            {activeTasks.filter(t => t.status === "pending").length} Pending
          </strong>
          <div className="text-[10px] text-slate-400 mt-1">
            Across {new Set(activeTasks.map(t => t.assignedTo)).size} advisory chairs
          </div>
        </div>

        <div className="bg-slate-905 p-4.5 rounded-xl border border-slate-800 flex flex-col justify-between">
          <span className="text-[10px] text-[#cbd5e1] block uppercase font-mono tracking-wider">Cumulative Monthly Payroll</span>
          <strong className="text-2xl font-display text-white mt-1.5 font-bold">
            {totalPayroll.toLocaleString()} <span className="text-xs text-slate-405 font-mono">AED</span>
          </strong>
          <div className="text-[10px] text-emerald-400 mt-1 flex items-center gap-1">
            <CreditCard size={12} className="text-emerald-500" /> Fully funded in Corporate Pool
          </div>
        </div>

        <div className="bg-slate-905 p-4.5 rounded-xl border border-slate-800 flex flex-col justify-between">
          <span className="text-[10px] text-rose-450 block uppercase font-mono tracking-wider">Visa/KYC Actions Flagged</span>
          <strong className="text-2xl font-display text-rose-400 mt-1.5 font-bold">{criticalVisasCount} Officers</strong>
          <div className="text-[10px] text-rose-400 mt-1 flex items-center gap-1">
            <Clock size={12} /> Renewals or Approvals Pending
          </div>
        </div>
      </div>

      {/* Main Grid split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

        {/* ACTIVE STAFF ROSTER */}
        <div className="lg:col-span-8 bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-4">
          <div className="flex justify-between items-center border-b border-slate-800 pb-3">
            <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-[#cbd5e1] flex items-center gap-2">
              <Users size={14} className="text-brand-gold" /> Advisory Staff Directory
            </h4>
            <button
              onClick={() => setShowAddStaffForm(!showAddStaffForm)}
              className="bg-brand-gold hover:bg-brand-amber text-brand-blue font-bold text-[11px] px-3 py-1.5 rounded flex items-center gap-1 transition cursor-pointer"
            >
              <Plus size={14} /> Onboard Staff Member
            </button>
          </div>

          <AnimatePresence>
            {showAddStaffForm && (
              <motion.form
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                onSubmit={handleCreateStaff}
                className="bg-slate-950 p-4 rounded-lg border border-slate-850 space-y-4 overflow-hidden"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[11px] font-mono text-slate-400 block mb-1">Full Legal Name</label>
                    <input
                      required
                      type="text"
                      value={newStaff.name}
                      onChange={e => setNewStaff({ ...newStaff, name: e.target.value })}
                      placeholder="e.g. Salim Al-Shamsi"
                      className="w-full bg-slate-900 border border-slate-850 rounded px-3 py-2 text-xs text-white outline-none focus:border-brand-gold"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-mono text-slate-400 block mb-1">Corporate Email</label>
                    <input
                      required
                      type="email"
                      value={newStaff.email}
                      onChange={e => setNewStaff({ ...newStaff, email: e.target.value })}
                      placeholder="salim@elitecore-advisory.ae"
                      className="w-full bg-slate-900 border border-slate-850 rounded px-3 py-2 text-xs text-white outline-none focus:border-brand-gold font-mono"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="text-[11px] font-mono text-slate-400 block mb-1">Functional Sub-Role</label>
                    <input
                      required
                      type="text"
                      value={newStaff.role}
                      onChange={e => setNewStaff({ ...newStaff, role: e.target.value })}
                      placeholder="Senior Specialist"
                      className="w-full bg-slate-900 border border-slate-850 rounded px-3 py-2 text-xs text-white outline-none focus:border-brand-gold"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-mono text-slate-400 block mb-1">Corporate Unit</label>
                    <select
                      value={newStaff.department}
                      onChange={e => setNewStaff({ ...newStaff, department: e.target.value as any })}
                      className="w-full bg-slate-900 border border-slate-850 rounded px-3 py-2 text-xs text-slate-200 outline-none focus:border-brand-gold"
                    >
                      <option value="Corporate Setup">Corporate Setup</option>
                      <option value="Advisory & Tax">Advisory & Tax</option>
                      <option value="Gov Services (PRO)">Gov Services (PRO)</option>
                      <option value="Operations">Operations</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-[11px] font-mono text-slate-400 block mb-1">Statutory Basic Salary (AED)</label>
                    <input
                      type="number"
                      value={newStaff.salary}
                      onChange={e => setNewStaff({ ...newStaff, salary: e.target.value })}
                      className="w-full bg-slate-900 border border-slate-850 rounded px-3 py-2 text-xs text-white outline-none focus:border-brand-gold font-mono"
                    />
                  </div>
                </div>

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowAddStaffForm(false)}
                    className="px-4 py-1.5 text-xs text-slate-400 hover:text-white"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="bg-brand-gold text-brand-blue hover:bg-brand-amber font-bold text-xs px-4 py-1.5 rounded"
                  >
                    Authorize Advisor Onboarding
                  </button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>

          {/* Roster Listing Grid */}
          <div className="space-y-3">
            {employees.map(emp => (
              <div key={emp.id} className="bg-slate-950 p-4 rounded-xl border border-slate-850 hover:border-slate-800 transition flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-slate-900 border border-slate-800 rounded-full flex items-center justify-center font-display font-black text-brand-gold text-sm shadow">
                    {emp.name.split(" ").map(w => w[0]).join("").substring(0, 2).toUpperCase()}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-white text-xs">{emp.name}</span>
                      <span className="text-[9px] bg-slate-850 text-slate-400 px-2 py-0.5 rounded uppercase font-mono">{emp.id}</span>
                    </div>
                    <span className="text-[11px] text-slate-400 block">{emp.role} • <strong className="text-slate-300 font-normal">{emp.department}</strong></span>
                    <span className="text-[10px] font-mono text-brand-gold/80 block mt-0.5">{emp.email}</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 items-center md:text-right">
                  <div className="text-[10px] bg-slate-900 px-2.5 py-1 rounded border border-slate-850">
                    <span className="text-slate-400 block uppercase font-mono text-[8px]">Basic Salary</span>
                    <strong className="text-white font-mono">{emp.salary.toLocaleString()} AED</strong>
                  </div>

                  <div className="text-[10px] bg-slate-900 px-2.5 py-1 rounded border border-slate-850 text-left">
                    <span className="text-slate-400 block uppercase font-mono text-[8px]">Residency & Visa Status</span>
                    {emp.visaStatus === "Issued / Active" ? (
                      <span className="text-emerald-400 font-semibold flex items-center gap-1 font-mono text-[9px]"><Check size={8} /> Active</span>
                    ) : emp.visaStatus === "Renewal Approaching" ? (
                      <span className="text-amber-400 font-semibold font-mono text-[9px]">Renewal Due</span>
                    ) : (
                      <span className="text-rose-400 font-semibold font-mono text-[9px] animate-pulse">Pending DET</span>
                    )}
                  </div>

                  <button
                    onClick={() => handleSendPayslipNotification(emp)}
                    className="p-1 px-3 bg-slate-800 hover:bg-slate-700 hover:text-brand-gold rounded border border-slate-700 text-[10px] text-slate-300 transition"
                  >
                    Payslip
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* WORKSPACE TASKS & DELEGATION (4 cols) */}
        <div className="lg:col-span-4 bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-4">
          <div className="flex justify-between items-center border-b border-slate-800 pb-2">
            <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-slate-300 flex items-center gap-1.5 animate-pulse">
              <CreditCard size={14} className="text-brand-gold" /> Sovereign Task Board
            </h4>
            <button
              onClick={() => setShowAddTaskForm(!showAddTaskForm)}
              className="text-[10px] uppercase font-mono text-brand-gold hover:underline flex items-center gap-0.5"
            >
              <Plus size={10} /> Add Task
            </button>
          </div>

          <AnimatePresence>
            {showAddTaskForm && (
              <motion.form
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                onSubmit={handleCreateTask}
                className="bg-slate-950 p-3 rounded-lg border border-slate-850 space-y-3 overflow-hidden text-xs"
              >
                <div>
                  <label className="text-[10px] font-mono text-slate-400 block mb-0.5">Assign Advisor</label>
                  <select
                    value={newTask.assignedTo}
                    onChange={e => setNewTask({ ...newTask, assignedTo: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-850 rounded px-2.5 py-1.5 text-xs text-white outline-none focus:border-brand-gold"
                  >
                    {employees.map(e => (
                      <option key={e.id} value={e.name}>{e.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-[10px] font-mono text-slate-400 block mb-0.5">Task Description</label>
                  <textarea
                    required
                    rows={2}
                    value={newTask.taskText}
                    onChange={e => setNewTask({ ...newTask, taskText: e.target.value })}
                    placeholder="e.g. Schedule biometric slot at Jaffza center"
                    className="w-full bg-slate-900 border border-slate-850 rounded px-2.5 py-1.5 text-xs text-white outline-none focus:border-brand-gold resize-none"
                  />
                </div>

                <div>
                  <label className="text-[10px] font-mono text-slate-400 block mb-0.5">Deadline</label>
                  <input
                    type="date"
                    value={newTask.deadline}
                    onChange={e => setNewTask({ ...newTask, deadline: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-850 rounded px-2.5 py-1.5 text-xs text-white outline-none focus:border-brand-gold font-mono"
                  />
                </div>

                <div className="flex justify-end gap-1.5 pt-1">
                  <button
                    type="button"
                    onClick={() => setShowAddTaskForm(false)}
                    className="px-2.5 py-1 text-[11px] text-slate-400"
                  >
                    Close
                  </button>
                  <button
                    type="submit"
                    className="bg-brand-gold text-brand-blue font-bold px-3 py-1 rounded text-[11px]"
                  >
                    Assign Task
                  </button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>

          {/* Task loop */}
          <div className="space-y-3">
            {activeTasks.map(task => (
              <div 
                key={task.id} 
                onClick={() => toggleTaskStatus(task.id)}
                className={`p-3.5 rounded-lg border text-left transition relative cursor-pointer group ${
                  task.status === "completed" 
                    ? "bg-slate-950/40 border-slate-850 hover:bg-slate-950/60" 
                    : "bg-slate-950 border-slate-850 hover:border-brand-gold/30 hover:bg-slate-900/45"
                }`}
              >
                <div className="flex items-start gap-2.5">
                  <div className={`mt-0.5 w-4.5 h-4.5 rounded border flex items-center justify-center shrink-0 transition-all ${
                    task.status === "completed" 
                      ? "bg-emerald-500 border-emerald-600 text-white" 
                      : "border-slate-700 text-transparent group-hover:border-brand-gold/60"
                  }`}>
                    <Check size={11} className="stroke-[3]" />
                  </div>
                  <div className="space-y-1">
                    <p className={`text-xs leading-relaxed font-medium ${
                      task.status === "completed" ? "line-through text-slate-500 font-normal" : "text-slate-200"
                    }`}>
                      {task.taskText}
                    </p>
                    <div className="flex gap-2 text-[10px] font-mono text-slate-500 items-center">
                      <span className="text-brand-gold/80 font-bold">{task.assignedTo}</span>
                      <span>•</span>
                      <span className="text-[9.5px]">Due: {task.deadline}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="p-3 bg-brand-gold/5 border border-brand-gold/10 rounded-lg text-[10.5px] text-slate-400 leading-normal">
            <span className="text-brand-gold font-mono font-bold uppercase block mb-0.5">Sovereign CRM Sync</span>
            <p>Task resolutions dynamically trigger updates across client portal progression tracking timelines.</p>
          </div>
        </div>

      </div>

    </div>
  );
}
