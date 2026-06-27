import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Mail, Send, Smartphone, Sparkles, Plus, CheckCircle, BarChart, Users, Download, HelpCircle, FileText
} from "lucide-react";

interface Subscriber {
  id: string;
  email: string;
  phone: string;
  persona: string;
  dateJoined: string;
  magnetDownloaded: string;
  status: "subscribed" | "unsubscribed";
}

const preseededSubscribers: Subscriber[] = [
  { id: "sub-1", email: "investment.officer@milanfund.it", phone: "+39 02 876543", persona: "HNW Investor", dateJoined: "2026-05-15", magnetDownloaded: "Sovereign Guide to Dubai Golden Visas", status: "subscribed" },
  { id: "sub-2", email: "techfounder@singaporevc.sg", phone: "+65 9123 4567", persona: "Tech Founder", dateJoined: "2026-05-18", magnetDownloaded: "Meydan Free Zone Setup Blueprint", status: "subscribed" },
  { id: "sub-3", email: "finance@londonmerchant.co.uk", phone: "+44 20 7946 0958", persona: "Corporate CFO", dateJoined: "2026-05-22", magnetDownloaded: "UAE 9% Corporate Tax Checklist", status: "subscribed" }
];

export default function CmsAdminMarketing({ isAr }: { isAr: boolean }) {
  const [subs, setSubs] = useState<Subscriber[]>(preseededSubscribers);
  const [activeSubTab, setActiveSubTab] = useState<"campaigns" | "subscribers" | "whatsapp" | "magnets">("campaigns");
  
  // Custom states
  const [campaignTitle, setCampaignTitle] = useState("");
  const [campaignBody, setCampaignBody] = useState("");
  const [campaignSubjectAr, setCampaignSubjectAr] = useState("");
  const [campaignLanguage, setCampaignLanguage] = useState<"en" | "ar">("en");
  
  const [newSubEmail, setNewSubEmail] = useState("");
  const [newSubPersona, setNewSubPersona] = useState("HNW Investor");
  
  const [broadcastTemplate, setBroadcastTemplate] = useState("vip-intro");
  const [broadcastStatus, setBroadcastStatus] = useState("");
  const [sendingBroadcast, setSendingBroadcast] = useState(false);
  const [showToast, setShowToast] = useState(false);

  const triggerNewsletterSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!campaignTitle) return;
    
    setShowToast(true);
    setCampaignTitle("");
    setCampaignBody("");
    setTimeout(() => {
      setShowToast(false);
    }, 4500);
  };

  const handleAddNewSubscriber = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSubEmail.trim()) return;
    
    const created: Subscriber = {
      id: `sub-${Date.now()}`,
      email: newSubEmail.trim(),
      phone: "+971 50 " + Math.floor(1000000 + Math.random() * 9000000),
      persona: newSubPersona,
      dateJoined: new Date().toISOString().split("T")[0],
      magnetDownloaded: "Manual Onboard",
      status: "subscribed"
    };

    setSubs([created, ...subs]);
    setNewSubEmail("");
  };

  const runWhatsAppBroadcastSequence = () => {
    setSendingBroadcast(true);
    setBroadcastStatus("Connecting secure Middle East WhatsApp Business Gateway API gateway...");
    
    setTimeout(() => {
      setBroadcastStatus("Validating subscriber phone number registers...");
      setTimeout(() => {
        setBroadcastStatus(`Broadcasting personalized system message using template [${broadcastTemplate.toUpperCase()}] to ${subs.length} active contacts...`);
        setTimeout(() => {
          setBroadcastStatus(`Broadcasting successful! Delivered messages to premium channels.`);
          setSendingBroadcast(false);
        }, 1200);
      }, 1000);
    }, 800);
  };

  return (
    <div id="marketing_enterprise_module" className="space-y-6 text-slate-100 text-left">
      
      {/* Marketing KPI grids */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-slate-800/60 p-5 rounded-lg border border-slate-700/50">
          <span className="text-[10px] text-slate-400 block font-mono uppercase tracking-widest">Active Subscribers</span>
          <strong className="text-3xl font-display font-bold text-white block">{subs.length} readers</strong>
          <span className="text-xs text-brand-gold mt-1 block">▲ 32% since launch</span>
        </div>
        
        <div className="bg-slate-800/60 p-5 rounded-lg border border-slate-700/50">
          <span className="text-[10px] text-slate-400 block font-mono uppercase tracking-widest">Campaign Open Rate</span>
          <strong className="text-3xl font-display font-medium text-emerald-400 block">76.4 %</strong>
          <span className="text-xs text-slate-500 mt-1 block">Industry average is 22%</span>
        </div>

        <div className="bg-slate-800/60 p-5 rounded-lg border border-slate-700/50">
          <span className="text-[10px] text-slate-400 block font-mono uppercase tracking-widest">Guide Book Downloads</span>
          <strong className="text-3xl font-display font-medium text-brand-gold block">189 leads</strong>
          <span className="text-xs text-brand-gold mt-1 block">Lead Magnets fully deployed</span>
        </div>

        <div className="bg-slate-800/60 p-5 rounded-lg border border-slate-700/50">
          <span className="text-[10px] text-slate-400 block font-mono uppercase tracking-widest">Acquisition Cost (CPA)</span>
          <strong className="text-3xl font-display font-medium text-white block">AED 4.20</strong>
          <span className="text-xs text-emerald-400 mt-1 block">Superbly optimized organic funnels</span>
        </div>
      </div>

      {/* Selector layout bar */}
      <div className="flex border-b border-slate-800 pb-px text-xs font-mono">
        {[
          { id: "campaigns", label: "Email Campaigns & Newsletters", icon: <Mail size={14} /> },
          { id: "subscribers", label: "Audience Subscribers Database", icon: <Users size={14} /> },
          { id: "whatsapp", label: "Automated WhatsApp Broadcaster", icon: <Smartphone size={14} /> },
          { id: "magnets", label: "High-Conv Lead Magnets", icon: <Download size={14} /> }
        ].map(tb => (
          <button
            id={`mktg_tab_${tb.id}`}
            key={tb.id}
            onClick={() => setActiveSubTab(tb.id as any)}
            className={`px-4 py-2.5 flex items-center gap-2 border-b-2 transition ${
              activeSubTab === tb.id 
                ? "border-brand-gold text-brand-gold font-bold" 
                : "border-transparent text-slate-400 hover:text-slate-200"
            }`}
          >
            {tb.icon}
            <span>{tb.label}</span>
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeSubTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="bg-slate-900 border border-slate-800 rounded-xl p-6"
        >
          {/* TAB: CAMPAIGNS FORMULATOR */}
          {activeSubTab === "campaigns" && (
            <div id="mktg_panel_campaigns" className="space-y-6">
              <div className="border-b border-slate-800 pb-3 flex justify-between items-center">
                <div>
                  <h4 className="text-sm font-bold text-white uppercase tracking-wider">Enterprise Campaign Dispatcher</h4>
                  <p className="text-xs text-slate-400">Broadcast beautiful newsletters directly to all opted-in leads with instant localization support.</p>
                </div>
                <span className="text-[10px] font-mono text-brand-gold px-2 py-0.5 bg-slate-950 rounded border border-slate-800">
                  Mail Server: Active (AWS SES High Rep)
                </span>
              </div>

              {showToast && (
                <div className="p-3.5 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs rounded-lg flex items-center gap-2.5 animate-pulse">
                  <CheckCircle size={16} /> Subscription Campaign securely dispatched to {subs.length} active global subscribers in queue!
                </div>
              )}

              <form onSubmit={triggerNewsletterSend} className="space-y-4 max-w-2xl text-xs">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase font-mono text-slate-400">Target Language Translation Profile</label>
                    <select
                      id="campaign_lang"
                      value={campaignLanguage}
                      onChange={e => setCampaignLanguage(e.target.value as any)}
                      className="w-full bg-slate-950 border border-slate-700 p-2 text-slate-200 rounded"
                    >
                      <option value="en">English (Elite Investor Profile)</option>
                      <option value="ar">Arabic (Premium Boardroom Localizer)</option>
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase font-mono text-slate-400">Email Campaign Preset Theme</label>
                    <select
                      id="campaign_theme"
                      className="w-full bg-slate-950 border border-slate-700 p-2 text-slate-200 rounded"
                    >
                      <option>Sovereign Wealth Editorial Edition</option>
                      <option>Corporate Tax Regulatory Update Bulletin</option>
                      <option>Meydan Free Zone Setup Exclusive Promotion</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-mono text-slate-400">Email Subject Line</label>
                  <input
                    id="campaign_subject"
                    type="text"
                    required
                    value={campaignTitle}
                    onChange={e => setCampaignTitle(e.target.value)}
                    placeholder={campaignLanguage === "en" ? "Exclusive Insider Access: Re-indexing Dubai Setup costs for 2026" : "فرصة حصرية: تأسيس الشركات في دبي ٢٠٢٦"}
                    className="w-full bg-slate-950 border border-slate-700 p-2.5 text-white rounded outline-none focus:border-brand-gold"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-mono text-slate-400">Bilingual Newsletter Content Body HTML/MD</label>
                  <textarea
                    id="campaign_body"
                    rows={8}
                    required
                    value={campaignBody}
                    onChange={e => setCampaignBody(e.target.value)}
                    placeholder={campaignLanguage === "en" 
                      ? "Dear Distinguished Investor,\n\nWe are reaching out to present our latest audited guidelines regarding mainland and freezone setups in the Emirate of Dubai...\n\nSincerely,\nElite Core Advisory LLC VIP PRO Desk" 
                      : "شريكنا الموقر،\n\nنهديكم أطيب التحيات وندعوكم للاطلاع على لوائحنا الاستشارية الأخيرة حول ضريبة الشركات والحلول التأسيسية المعتمدة..."}
                    className="w-full bg-slate-950 border border-slate-700 p-3 text-slate-200 font-mono rounded outline-none focus:border-brand-gold"
                  />
                </div>

                <button
                  id="btn_send_campaign"
                  type="submit"
                  className="bg-brand-gold hover:bg-brand-amber text-brand-blue font-bold font-mono uppercase tracking-widest text-xs px-6 py-2.5 rounded transition"
                >
                  Compile & Broadcast Campaign Live
                </button>
              </form>
            </div>
          )}

          {/* TAB: SUBSCRIBERS DATABASE */}
          {activeSubTab === "subscribers" && (
            <div id="mktg_panel_subscribers" className="space-y-5">
              <div className="flex justify-between items-center border-b border-slate-800 pb-3">
                <div>
                  <h4 className="text-sm font-bold text-white uppercase tracking-wider">Subscribers Audience Index</h4>
                  <p className="text-xs text-slate-400">Audience database of individuals who subscribed to guides, newsletter, or forms.</p>
                </div>
              </div>

              {/* Add Subscriber Mini Form */}
              <form onSubmit={handleAddNewSubscriber} className="flex gap-3 bg-slate-950 p-4 border border-slate-800 rounded-lg max-w-xl text-xs">
                <div className="flex-1 space-y-1">
                  <label className="text-[9px] uppercase tracking-wider font-mono text-slate-400 block">Subscriber Email</label>
                  <input
                    id="new_sub_email"
                    type="email"
                    required
                    placeholder="partner@globalexpansion.sg"
                    value={newSubEmail}
                    onChange={e => setNewSubEmail(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 rounded p-2 text-white"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[9px] uppercase tracking-wider font-mono text-slate-400 block">Target Persona</label>
                  <select
                    id="new_sub_persona"
                    value={newSubPersona}
                    onChange={e => setNewSubPersona(e.target.value)}
                    className="bg-slate-900 border border-slate-700 rounded p-2 text-slate-200"
                  >
                    <option value="HNW Investor">HNW Investor</option>
                    <option value="Tech Founder">Tech Founder</option>
                    <option value="Corporate CFO">Corporate CFO</option>
                  </select>
                </div>
                <button
                  id="btn_add_subscriber"
                  type="submit"
                  className="bg-brand-gold hover:bg-brand-amber text-brand-blue font-mono font-bold uppercase text-[10px] px-4 self-end h-[36px] rounded"
                >
                  Subscribe
                </button>
              </form>

              {/* Subscribers List Table */}
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs divide-y divide-slate-800">
                  <thead className="bg-slate-950 font-mono text-slate-400 uppercase tracking-widest text-[9px]">
                    <tr>
                      <th className="p-3">Subscriber Address</th>
                      <th className="p-3">Matched Persona</th>
                      <th className="p-3">Source Channel Trigger</th>
                      <th className="p-3">Signup Date</th>
                      <th className="p-3">Subscription Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-850">
                    {subs.map(sub => (
                      <tr key={sub.id} className="hover:bg-slate-800/10 text-slate-300">
                        <td className="p-3 font-mono text-white">{sub.email}</td>
                        <td className="p-3">{sub.persona}</td>
                        <td className="p-3 text-[11px] text-slate-400 italic">{sub.magnetDownloaded}</td>
                        <td className="p-3 font-mono text-slate-400">{sub.dateJoined}</td>
                        <td className="p-3">
                          <span className="text-[9px] px-2 py-0.5 bg-emerald-500/10 text-emerald-400 rounded-full font-bold uppercase">
                            {sub.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB: WHATSAPP BROADCASTER */}
          {activeSubTab === "whatsapp" && (
            <div id="mktg_panel_whatsapp" className="space-y-6">
              <div className="border-b border-slate-800 pb-3 flex justify-between items-center">
                <div>
                  <h4 className="text-sm font-bold text-white uppercase tracking-wider">Dynamic WhatsApp Broadcast Suite</h4>
                  <p className="text-xs text-slate-400">Initiate compliance-grade automated messaging targeting critical customer phone logs in the MENA region.</p>
                </div>
                <span className="text-[10px] font-mono text-emerald-400 tracking-wider">
                  ● LOCAL GATEWAY ONLINE (DUBAI SW-1)
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
                
                {/* Broadcast settings */}
                <div className="space-y-4 bg-slate-950 p-5 rounded-lg border border-slate-850">
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase font-mono text-slate-400">Broadcaster Template Selection</label>
                    <select
                      id="wa_template"
                      value={broadcastTemplate}
                      onChange={e => setBroadcastTemplate(e.target.value)}
                      className="w-full bg-slate-900 border border-slate-700 p-2 text-white rounded"
                    >
                      <option value="vip-intro">GCC Mainland Welcome Introduction</option>
                      <option value="tax-deadline">Amended Corporate Tax filing Warning alert</option>
                      <option value="visa-approved">Sovereign Residency Stated ID Confirmation</option>
                    </select>
                  </div>

                  <div className="p-3.5 bg-slate-900 text-slate-400 text-xs rounded border border-slate-800">
                    <strong className="text-[10px] uppercase font-mono text-brand-gold tracking-wider block mb-1">Pre-rendered Message Output:</strong>
                    {broadcastTemplate === "vip-intro" && (
                      <p className="italic">"Dear [Representative Name], Marhaban. This is Elite Core Advisory LLC's Corporate Onboarding Desk. We have reserved your mainland slot. Please confirm."</p>
                    )}
                    {broadcastTemplate === "tax-deadline" && (
                      <p className="italic">"URGENT BOARDROOM ALERT: Dear [Company], UAE Federal Tax filing deadlines are approaching. Ensure your 9% VAT returns ledger is verified."</p>
                    )}
                    {broadcastTemplate === "visa-approved" && (
                      <p className="italic">"Marhaban. Elite Core PRO Liaison has completed your Emirates ID biometric clearance. Your premium gold-embossed permit is scheduled for dispatch."</p>
                    )}
                  </div>

                  <button
                    id="btn_trigger_wa_broadcast"
                    type="button"
                    disabled={sendingBroadcast}
                    onClick={runWhatsAppBroadcastSequence}
                    className="w-full bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold font-mono uppercase tracking-widest py-2.5 rounded transition flex items-center justify-center gap-2"
                  >
                    <Smartphone size={16} /> Broadcast WhatsApp Campaign
                  </button>
                  
                  {broadcastStatus && (
                    <div className="bg-slate-900 p-3 rounded text-[11px] font-mono border border-slate-850 text-slate-300">
                      📟 Gateway logs: {broadcastStatus}
                    </div>
                  )}
                </div>

                {/* Queue status */}
                <div className="p-5 border border-slate-800 rounded-lg space-y-3.5 bg-slate-950/40">
                  <h5 className="text-[10px] uppercase font-mono text-slate-400 tracking-wider">Liaison Broadcast Queue ({subs.length})</h5>
                  
                  <div className="space-y-2.5">
                    {subs.map(sb => (
                      <div key={sb.id} className="flex justify-between items-center bg-slate-950 p-2.5 rounded border border-slate-850 text-[11px]">
                        <div>
                          <strong className="text-white block">{sb.email.split("@")[0]}</strong>
                          <span className="text-slate-400 font-mono">{sb.phone}</span>
                        </div>
                        <span className="text-[9px] bg-slate-800 px-2 py-0.5 rounded text-amber-400 uppercase font-mono tracking-wider font-semibold">
                          Queue pending
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* TAB: LEAD MAGNETS */}
          {activeSubTab === "magnets" && (
            <div id="mktg_panel_magnets" className="space-y-6">
              <div className="border-b border-slate-800 pb-3">
                <h4 className="text-sm font-bold text-white uppercase tracking-wider">Enterprise Lead-Magnet Assets</h4>
                <p className="text-xs text-slate-400">Offer distinguished guides to trigger automated email intake sequences.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs">
                {[
                  { name: "Sovereign Guide to Dubai Golden Visas", downloads: 72, size: "4.5 MB", leads: "HNW Investors" },
                  { name: "Meydan Free Zone Setup Blueprint", downloads: 48, size: "3.2 MB", leads: "Tech Executives" },
                  { name: "UAE 9% Corporate Tax Checklist", downloads: 69, size: "1.9 MB", leads: "CFOs & Directors" }
                ].map((mag, i) => (
                  <div key={i} className="bg-slate-950 border border-slate-850 rounded-xl p-4 space-y-4">
                    <div className="w-10 h-10 bg-brand-gold/10 rounded flex items-center justify-center text-brand-gold">
                      <FileText size={20} />
                    </div>
                    <div>
                      <strong className="text-sm text-white block font-display leading-tight">{mag.name}</strong>
                      <span className="text-[10px] text-slate-400 font-mono mt-1 block">Static Asset Size: {mag.size}</span>
                    </div>

                    <div className="grid grid-cols-2 gap-2 text-[10px] bg-slate-900 p-2 rounded border border-slate-850 font-mono">
                      <div>
                        <span className="text-slate-500 block">DOWNLOADS</span>
                        <strong className="text-white">{mag.downloads}</strong>
                      </div>
                      <div>
                        <span className="text-slate-500 block">AUDIENCE TARGET</span>
                        <strong className="text-brand-gold">{mag.leads}</strong>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

        </motion.div>
      </AnimatePresence>

    </div>
  );
}
