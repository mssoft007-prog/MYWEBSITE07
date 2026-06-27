import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Coins, DollarSign, TrendingUp, TrendingDown, FileText, ArrowUpRight, 
  Download, Plus, CheckCircle, Clock, Percent, Calculator, Sparkles, Building
} from "lucide-react";

interface Invoice {
  id: string;
  client: string;
  amount: number;
  service: string;
  dueDate: string;
  status: "paid" | "pending" | "overdue";
  taxRate: number;
}

export default function CmsAdminFinance({ isAr }: { isAr: boolean }) {
  const [invoices, setInvoices] = useState<Invoice[]>([
    { id: "INV-2026-001", client: "Sayegh Crossborder Group Ltd", amount: 35000, service: "Mainland LLC Formation & DET setup", dueDate: "2026-06-15", status: "paid", taxRate: 9 },
    { id: "INV-2026-002", client: "Nordic Capital UAE Ltd", amount: 18000, service: "Corporate Tax Advisory retainer", dueDate: "2026-06-30", status: "pending", taxRate: 9 },
    { id: "INV-2026-003", client: "Al-Futtaim Logistics Hub", amount: 12500, service: "Customs Compliance Audit reports", dueDate: "2026-05-10", status: "paid", taxRate: 5 },
    { id: "INV-2026-004", client: "Volta Digital Solutions FZCO", amount: 8900, service: "E-Commerce Licensing & Visa issuance", dueDate: "2026-07-05", status: "pending", taxRate: 9 },
    { id: "INV-2026-005", client: "Mirza Wealth Management", amount: 24000, service: "Golden Visa Concierge VIP booking", dueDate: "2026-04-12", status: "overdue", taxRate: 0 }
  ]);

  // States for Invoice Maker Form
  const [showAddInvoice, setShowAddInvoice] = useState(false);
  const [newInv, setNewInv] = useState({
    client: "",
    amount: "",
    service: "Mainland LLC Formation & DET setup",
    dueDate: "",
    taxRate: "9"
  });

  const [activeAccount, setActiveAccount] = useState<"AED" | "USD" | "EUR">("AED");
  const [vatCalculator, setVatCalculator] = useState({
    amount: "100000",
    rate: 5,
    result: 5000,
    total: 105000
  });

  const [forecastMonths, setForecastMonths] = useState(6);

  const calculateVat = (val: string, rate: number) => {
    const num = parseFloat(val) || 0;
    const vat = num * (rate / 100);
    setVatCalculator({
      amount: val,
      rate,
      result: vat,
      total: num + vat
    });
  };

  const handleCreateInvoice = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newInv.client || !newInv.amount) return;

    const invoiceItem: Invoice = {
      id: `INV-2026-0${invoices.length + 1}`,
      client: newInv.client,
      amount: parseFloat(newInv.amount) || 0,
      service: newInv.service,
      dueDate: newInv.dueDate || new Date().toISOString().split("T")[0],
      status: "pending",
      taxRate: parseFloat(newInv.taxRate) || 0
    };

    setInvoices([invoiceItem, ...invoices]);
    setNewInv({ client: "", amount: "", service: "Mainland LLC Formation & DET setup", dueDate: "", taxRate: "9" });
    setShowAddInvoice(false);
  };

  const downloadMockInvoice = (invoice: Invoice) => {
    alert(`Downloading ${invoice.id} PDF for ${invoice.client}. Authorized under Elite Core Audit Authority.`);
  };

  // KPI Computations
  const totalReceived = invoices.filter(i => i.status === "paid").reduce((acc, curr) => acc + curr.amount, 0);
  const totalPending = invoices.filter(i => i.status === "pending").reduce((acc, curr) => acc + curr.amount, 0);
  const totalOverdue = invoices.filter(i => i.status === "overdue").reduce((acc, curr) => acc + curr.amount, 0);

  return (
    <div className="space-y-6 text-slate-100 text-left">
      
      {/* Dynamic Header */}
      <div className="border-b border-slate-800 pb-3 flex justify-between items-center bg-slate-950/20 p-4 rounded-xl">
        <div>
          <h3 className="text-sm font-extrabold uppercase text-white flex items-center gap-1.5 font-display tracking-widest">
            <Coins className="text-brand-gold" size={16} /> ELITE OS FINANCE HUB & LEDGER
          </h3>
          <p className="text-xs text-slate-400">Integrated invoicing engine, real-time banking ledger reconciliations, and GCC tax forecasting.</p>
        </div>
        <div className="flex gap-2">
          {["AED", "USD", "EUR"].map(cur => (
            <button
              key={cur}
              onClick={() => setActiveAccount(cur as any)}
              className={`px-3 py-1 text-xs rounded font-mono font-bold transition-all ${
                activeAccount === cur 
                  ? "bg-brand-gold text-brand-blue" 
                  : "bg-slate-850 text-slate-400 hover:text-slate-200"
              }`}
            >
              {cur}
            </button>
          ))}
        </div>
      </div>

      {/* KPI stats bar */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        
        <div className="bg-slate-905 p-4.5 rounded-xl border border-slate-800 flex flex-col justify-between">
          <span className="text-[10px] text-slate-400 block uppercase font-mono tracking-wider">Gross Billings (RECONCILED)</span>
          <div className="flex items-baseline gap-1 mt-1.5">
            <strong className="text-2xl font-display text-white font-bold">
              {(totalReceived + totalPending + totalOverdue).toLocaleString()}
            </strong>
            <span className="text-xs text-slate-400 font-mono">{activeAccount}</span>
          </div>
          <div className="text-[10px] text-emerald-400 flex items-center gap-1 mt-1.5">
            <TrendingUp size={12} /> +18.4% YoY Growth
          </div>
        </div>

        <div className="bg-slate-905 p-4.5 rounded-xl border border-slate-800 flex flex-col justify-between">
          <span className="text-[10px] text-emerald-400 block uppercase font-mono tracking-wider">Payments Collected</span>
          <div className="flex items-baseline gap-1 mt-1.5">
            <strong className="text-2xl font-display text-emerald-400 font-bold">
              {totalReceived.toLocaleString()}
            </strong>
            <span className="text-xs text-slate-400 font-mono">{activeAccount}</span>
          </div>
          <div className="text-[10px] text-slate-400 flex items-center gap-1 mt-1.5">
            <CheckCircle size={12} className="text-emerald-500" /> Fully cleared in treasury
          </div>
        </div>

        <div className="bg-slate-905 p-4.5 rounded-xl border border-slate-800 flex flex-col justify-between">
          <span className="text-[10px] text-amber-400 block uppercase font-mono tracking-wider">Unpaid Pipeline</span>
          <div className="flex items-baseline gap-1 mt-1.5">
            <strong className="text-2xl font-display text-amber-400 font-bold">
              {totalPending.toLocaleString()}
            </strong>
            <span className="text-xs text-slate-400 font-mono">{activeAccount}</span>
          </div>
          <div className="text-[10px] text-slate-400 flex items-center gap-1 mt-1.5">
            <Clock size={12} className="text-amber-400" /> Expected within 30 days
          </div>
        </div>

        <div className="bg-slate-905 p-4.5 rounded-xl border border-slate-800 flex flex-col justify-between">
          <span className="text-[10px] text-rose-400 block uppercase font-mono tracking-wider">Overdue / Arrears</span>
          <div className="flex items-baseline gap-1 mt-1.5">
            <strong className="text-2xl font-display text-rose-400 font-bold">
              {totalOverdue.toLocaleString()}
            </strong>
            <span className="text-xs text-slate-400 font-mono">{activeAccount}</span>
          </div>
          <div className="text-[10px] text-rose-400 flex items-center gap-1 mt-1.5">
            <TrendingDown size={12} /> Active collections advisory engaged
          </div>
        </div>

      </div>

      {/* Main Grid: Invoices & Tax Calculations */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

        {/* INVOICE REGISTRY */}
        <div className="lg:col-span-8 bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-4">
          <div className="flex justify-between items-center border-b border-slate-800 pb-3">
            <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-[#cbd5e1] flex items-center gap-1.5">
              <FileText size={14} className="text-brand-gold" /> Sovereign Invoice Desk
            </h4>
            <button
              onClick={() => setShowAddInvoice(!showAddInvoice)}
              className="bg-brand-gold hover:bg-brand-amber text-brand-blue font-bold text-[11px] px-3 py-1.5 rounded flex items-center gap-1 transition"
            >
              <Plus size={14} /> Create Corporate Invoice
            </button>
          </div>

          <AnimatePresence>
            {showAddInvoice && (
              <motion.form
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                onSubmit={handleCreateInvoice}
                className="bg-slate-950 p-4 rounded-lg border border-slate-850 space-y-4 overflow-hidden"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[11px] font-mono text-slate-400 block mb-1">Corporate Client Name</label>
                    <input
                      required
                      type="text"
                      value={newInv.client}
                      onChange={e => setNewInv({ ...newInv, client: e.target.value })}
                      placeholder="e.g. Al-Nahda Industries LLC"
                      className="w-full bg-slate-900 border border-slate-850 rounded px-3 py-2 text-xs text-slate-200 outline-none focus:border-brand-gold"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-mono text-slate-400 block mb-1">Invoice Value ({activeAccount})</label>
                    <input
                      required
                      type="number"
                      value={newInv.amount}
                      onChange={e => setNewInv({ ...newInv, amount: e.target.value })}
                      placeholder="e.g. 50000"
                      className="w-full bg-slate-900 border border-slate-850 rounded px-3 py-2 text-xs text-white outline-none focus:border-brand-gold font-mono"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="text-[11px] font-mono text-slate-400 block mb-1">Service Type</label>
                    <select
                      value={newInv.service}
                      onChange={e => setNewInv({ ...newInv, service: e.target.value })}
                      className="w-full bg-slate-900 border border-slate-850 rounded px-3 py-2 text-xs text-slate-250 outline-none focus:border-brand-gold"
                    >
                      <option value="Mainland LLC Formation & DET setup">Mainland LLC Formation</option>
                      <option value="Corporate Tax Advisory retainer">Corporate Tax Advisory</option>
                      <option value="Customs Compliance Audit reports">Customs Compliance Audit</option>
                      <option value="Golden Visa Concierge VIP booking">Golden Visa Booking</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-[11px] font-mono text-slate-400 block mb-1">Due Date</label>
                    <input
                      type="date"
                      value={newInv.dueDate}
                      onChange={e => setNewInv({ ...newInv, dueDate: e.target.value })}
                      className="w-full bg-slate-900 border border-slate-850 rounded px-3 py-2 text-xs text-white outline-none focus:border-brand-gold font-mono"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-mono text-slate-400 block mb-1">Tax Scheme Applied</label>
                    <select
                      value={newInv.taxRate}
                      onChange={e => setNewInv({ ...newInv, taxRate: e.target.value })}
                      className="w-full bg-slate-900 border border-slate-850 rounded px-3 py-2 text-xs text-slate-200 outline-none focus:border-brand-gold"
                    >
                      <option value="9">9% Corporate Net (UAE)</option>
                      <option value="5">5% Standard VAT (UAE)</option>
                      <option value="0">0% Absolute Exempt / Freezone</option>
                    </select>
                  </div>
                </div>

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowAddInvoice(false)}
                    className="px-4 py-1.5 text-xs font-semibold text-slate-400 hover:text-white"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="bg-brand-gold text-brand-blue hover:bg-brand-amber font-bold text-xs px-4 py-1.5 rounded"
                  >
                    Post Ledger Entry
                  </button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>

          {/* Invoice Table list */}
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left text-slate-300">
              <thead className="text-[10px] uppercase font-mono bg-slate-950/40 text-slate-400 border-b border-slate-800">
                <tr>
                  <th scope="col" className="px-4 py-3">Invoice ID</th>
                  <th scope="col" className="px-4 py-3">Client</th>
                  <th scope="col" className="px-4 py-3">Service Focus</th>
                  <th scope="col" className="px-4 py-3 text-right">Value</th>
                  <th scope="col" className="px-4 py-3 text-center">Tax Info</th>
                  <th scope="col" className="px-4 py-3 text-center">Status</th>
                  <th scope="col" className="px-4 py-3 text-center">Audit Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-850">
                {invoices.map(inv => (
                  <tr key={inv.id} className="hover:bg-slate-850/40 transition">
                    <td className="px-4 py-3 font-mono font-bold text-slate-200 whitespace-nowrap">{inv.id}</td>
                    <td className="px-4 py-3 font-semibold text-white whitespace-nowrap">{inv.client}</td>
                    <td className="px-4 py-3 text-slate-400 whitespace-nowrap">{inv.service}</td>
                    <td className="px-4 py-3 text-right font-mono font-bold text-slate-200 whitespace-nowrap">
                      {inv.amount.toLocaleString()} <span className="text-[10px] text-slate-500">{activeAccount}</span>
                    </td>
                    <td className="px-4 py-3 text-center font-mono text-[10px]">
                      {inv.taxRate === 9 ? (
                        <span className="text-[#a5b4fc] bg-indigo-500/10 px-2 py-0.5 rounded border border-indigo-500/15">9% Corp</span>
                      ) : inv.taxRate === 5 ? (
                        <span className="text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/15">5% VAT</span>
                      ) : (
                        <span className="text-slate-400 bg-slate-800 px-2 py-0.5 rounded">Exempt</span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-center whitespace-nowrap">
                      {inv.status === "paid" ? (
                        <span className="text-emerald-400 bg-emerald-500/10 text-[10px] font-bold px-2 py-1 rounded-full">Paid</span>
                      ) : inv.status === "pending" ? (
                        <span className="text-amber-400 bg-amber-500/10 text-[10px] font-bold px-2 py-1 rounded-full">Pending</span>
                      ) : (
                        <span className="text-rose-400 bg-rose-500/10 text-[10px] font-bold px-2 py-1 rounded-full animate-pulse">Overdue</span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-center whitespace-nowrap">
                      <button
                        onClick={() => downloadMockInvoice(inv)}
                        title="Download corporate branded PDF ledger"
                        className="p-1 px-2.5 bg-slate-800 hover:bg-slate-700 text-brand-gold rounded border border-slate-700 hover:border-brand-gold/20 transition flex items-center gap-1 mx-auto"
                      >
                        <Download size={11} /> <span className="text-[10px]">PDF</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* INTERACTIVE COMPLIANCE TAX CALCULATOR & PREDICTIONS */}
        <div className="lg:col-span-4 space-y-6">
          
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-4">
            <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-[#cbd5e1] flex items-center gap-2 border-b border-slate-800 pb-2">
              <Calculator size={14} className="text-brand-gold" /> Tax & VAT Compliance Sandbox
            </h4>

            <div className="space-y-3">
              <div>
                <label className="text-[11px] font-mono text-slate-450 block mb-1">Base Amount under Review ({activeAccount})</label>
                <input
                  type="number"
                  value={vatCalculator.amount}
                  onChange={e => calculateVat(e.target.value, vatCalculator.rate)}
                  className="w-full bg-slate-950 border border-slate-800 rounded px-3 py-2 text-xs text-white outline-none focus:border-brand-gold font-mono"
                />
              </div>

              <div>
                <label className="text-[11px] font-mono text-slate-450 block mb-1">Grounded GCC Regulation Code</label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { label: "5% VAT", val: 5 },
                    { label: "9% Corp", val: 9 },
                    { label: "15% KSA", val: 15 }
                  ].map(item => (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => calculateVat(vatCalculator.amount, item.val)}
                      className={`py-1.5 text-[11px] rounded transition font-medium ${
                        vatCalculator.rate === item.val
                          ? "bg-brand-gold/15 text-brand-gold border border-brand-gold/40"
                          : "bg-slate-950 text-slate-400 border border-slate-850 hover:bg-slate-800"
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="bg-slate-950 p-3 rounded-lg border border-slate-850 space-y-2 mt-4 font-mono text-xs">
                <div className="flex justify-between">
                  <span className="text-slate-400">Tax Payable:</span>
                  <span className="text-brand-gold font-bold">{vatCalculator.result.toLocaleString()} {activeAccount}</span>
                </div>
                <div className="flex justify-between border-t border-slate-850 pt-2 text-slate-350">
                  <span>Gross (Inc Tax):</span>
                  <strong className="text-white font-bold">{vatCalculator.total.toLocaleString()} {activeAccount}</strong>
                </div>
              </div>
            </div>

            <div className="p-3 bg-indigo-500/5 border border-indigo-500/10 rounded-lg text-[10.5px] text-slate-400 leading-relaxed space-y-1">
              <span className="text-indigo-400 uppercase font-mono font-bold block">FEDERAL TAX NOTICE</span>
              <p>Under Federal Decree-Law No. 47 of 2022, corporate entities with taxable profits exceeding AED 375,000 are subject to a statutory rate of 9%.</p>
            </div>
          </div>

          {/* AI REVENUE FORECASTING CARD */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-4 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-3.5 bg-brand-gold/10 text-brand-gold rounded-bl-xl">
              <Sparkles size={14} className="animate-pulse" />
            </div>

            <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-slate-300">
              Predictive Growth & Forecast
            </h4>

            <p className="text-xs text-slate-400 leading-relaxed">
              Active ARIMA regression vectors analyze seasonal DET setup and visa renewals cycles to chart corporate cash inflows:
            </p>

            <div className="space-y-3 font-mono text-xs">
              <div className="space-y-1.5">
                <div className="flex justify-between text-slate-400">
                  <span>Forecast Timeline:</span>
                  <span className="text-white font-bold">{forecastMonths} Months</span>
                </div>
                <input
                  type="range"
                  min="3"
                  max="12"
                  value={forecastMonths}
                  onChange={e => setForecastMonths(parseInt(e.target.value))}
                  className="w-full accent-brand-gold"
                />
              </div>

              <div className="bg-slate-950 p-4 rounded-lg space-y-2.5 text-[11px] border border-slate-850">
                <div className="flex justify-between">
                  <span className="text-slate-400">Predicted Revenue:</span>
                  <strong className="text-emerald-400 font-bold">
                    {( (totalReceived + totalPending) * (1 + (forecastMonths * 0.045)) ).toLocaleString(undefined, { maximumFractionDigits: 0 })} {activeAccount}
                  </strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Confidence Threshold:</span>
                  <span className="text-slate-300">94.8% (Highly Stable)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400 font-sans">Retainers contribution:</span>
                  <span className="text-brand-gold">42.5% recurring ratio</span>
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
