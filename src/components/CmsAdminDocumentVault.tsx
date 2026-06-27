import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  FolderOpen, Shield, Clock, HardDrive, FileCheck2, Trash2, 
  UploadCloud, Signature, UserCheck, AlertTriangle 
} from "lucide-react";

interface VaultDocument {
  id: string;
  name: string;
  folder: "Licensing" | "Visas" | "Corporate Tax" | "Notary & MOA";
  uploadedBy: string;
  timestamp: string;
  size: string;
  status: "Verified" | "Regulatory Review" | "Action Needed";
  digitalSignatures: { signer: string; signedAt: string; via: string }[];
  expiryDate?: string;
  revisions: { version: string; updater: string; time: string; reason: string }[];
}

const preseededVaultDocuments: VaultDocument[] = [
  {
    id: "vdoc-101",
    name: "DED_Trade_License_Nordic_Capital_2026.pdf",
    folder: "Licensing",
    uploadedBy: "Robert Vance (Dir.)",
    timestamp: "2026-05-12 14:15",
    size: "1.4 MB",
    status: "Verified",
    digitalSignatures: [
      { signer: "Dirk Sorenson", signedAt: "2026-05-12 14:20", via: "UAE Pass Digital" },
      { signer: "Robert Vance", signedAt: "2026-05-12 14:15", via: "Executive Portal" }
    ],
    expiryDate: "2027-05-12",
    revisions: [
      { version: "v1.1", updater: "Robert Vance", time: "2026-05-12 14:15", reason: "DET final approved permit attaching" },
      { version: "v1.0", updater: "Dirk Sorenson", time: "2026-05-10 11:22", reason: "Initial pre-incorporation draft validation" }
    ]
  },
  {
    id: "vdoc-102",
    name: "Memorandum_of_Association_Signed.pdf",
    folder: "Notary & MOA",
    uploadedBy: "Fatima Al-Hashimi (PRO)",
    timestamp: "2026-05-10 09:30",
    size: "2.8 MB",
    status: "Verified",
    digitalSignatures: [
      { signer: "Hassan Al-Sayegh", signedAt: "2026-05-10 09:35", via: "UAE Pass Digital" }
    ],
    expiryDate: "N/A",
    revisions: [
      { version: "v1.0", updater: "Fatima Al-Hashimi", time: "2026-05-10 09:30", reason: "Notary courtroom signed dispatch" }
    ]
  },
  {
    id: "vdoc-103",
    name: "VAT_Registration_Voucher_Hyperion.pdf",
    folder: "Corporate Tax",
    uploadedBy: "Salim Al-Mansoori (VP)",
    timestamp: "2026-05-25 11:00",
    size: "920 KB",
    status: "Regulatory Review",
    digitalSignatures: [],
    expiryDate: "2026-12-31",
    revisions: [
      { version: "v1.0", updater: "Salim Al-Mansoori", time: "2026-05-25 11:00", reason: "Initial registration statement filing" }
    ]
  }
];

export default function CmsAdminDocumentVault() {
  const [docs, setDocs] = useState<VaultDocument[]>(preseededVaultDocuments);
  const [selectedDocId, setSelectedDocId] = useState<string | null>(docs[0]?.id || null);
  const [activeFolder, setActiveFolder] = useState<VaultDocument["folder"] | "All">("All");

  const [simulatedSigner, setSimulatedSigner] = useState("Salim Al-Mansoori");
  const [uploadStatus, setUploadStatus] = useState("");

  const selectedDoc = docs.find(d => d.id === selectedDocId);

  // Filter folders
  const filteredDocs = docs.filter(d => activeFolder === "All" || d.folder === activeFolder);

  const triggerDigitalSignature = () => {
    if (!selectedDocId) return;
    setDocs(docs.map(d => {
      if (d.id === selectedDocId) {
        // Prevent duplicate signatures by this specific user
        if (d.digitalSignatures.some(s => s.signer === simulatedSigner)) return d;
        
        const addedSign = {
          signer: simulatedSigner,
          signedAt: new Date().toISOString().substring(0, 16).replace("T", " "),
          via: "UAE Pass Digital Secure Signature"
        };
        return {
          ...d,
          digitalSignatures: [...d.digitalSignatures, addedSign],
          status: "Verified" as const,
          revisions: [
            { version: `v1.${d.revisions.length + 1}`, updater: simulatedSigner, time: addedSign.signedAt, reason: "Executed secure cryptographic notarization signature" },
            ...d.revisions
          ]
        };
      }
      return d;
    }));
  };

  const simulateFileUpload = () => {
    setUploadStatus("Decrypting cryptographic blocks and scanning AML protocols...");
    setTimeout(() => {
      setUploadStatus("Processing DED registries verification algorithms...");
      setTimeout(() => {
        const added: VaultDocument = {
          id: `vdoc-${Date.now()}`,
          name: `Founder_Ejari_Lease_Contract_${Math.floor(2000 + Math.random() * 8000)}.pdf`,
          folder: "Licensing",
          uploadedBy: "Admin Control Console",
          timestamp: new Date().toISOString().substring(0, 16).replace("T", " "),
          size: "1.1 MB",
          status: "Verified",
          digitalSignatures: [],
          expiryDate: "2027-06-12",
          revisions: [{ version: "v1.0", updater: "Admin System", time: "Just now", reason: "Direct upload from Cabinet Vault" }]
        };
        setDocs([added, ...docs]);
        setSelectedDocId(added.id);
        setUploadStatus("Successful upload! Safe sandbox validation cleared.");
        setTimeout(() => setUploadStatus(""), 3000);
      }, 1000);
    }, 800);
  };

  const deleteDoc = (id: string) => {
    const remaining = docs.filter(d => d.id !== id);
    setDocs(remaining);
    if (remaining.length > 0) setSelectedDocId(remaining[0].id);
    else setSelectedDocId(null);
  };

  return (
    <div id="enterprise_dms_vault" className="space-y-6 text-slate-100 text-left">
      
      {/* File Stats Header */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-slate-800/60 p-4 rounded-xl border border-slate-700/50 flex items-center gap-3.5">
          <div className="p-2.5 bg-brand-gold/10 text-brand-gold rounded-lg">
            <HardDrive size={18} />
          </div>
          <div>
            <span className="text-[10px] text-slate-400 block uppercase font-mono tracking-wider">Total Stored Files</span>
            <strong className="text-lg font-display text-white">{docs.length} assets</strong>
          </div>
        </div>

        <div className="bg-slate-800/60 p-4 rounded-xl border border-slate-700/50 flex items-center gap-3.5">
          <div className="p-2.5 bg-emerald-500/10 text-emerald-400 rounded-lg">
            <FileCheck2 size={18} />
          </div>
          <div>
            <span className="text-[10px] text-slate-400 block uppercase font-mono tracking-wider">Notarized & Signed</span>
            <strong className="text-lg font-display text-emerald-400">{docs.filter(d => d.digitalSignatures.length > 0).length} contracts</strong>
          </div>
        </div>

        <div className="bg-slate-800/60 p-4 rounded-xl border border-slate-700/50 flex items-center gap-3.5">
          <div className="p-2.5 bg-amber-500/10 text-amber-400 rounded-lg">
            <Clock size={18} />
          </div>
          <div>
            <span className="text-[10px] text-slate-400 block uppercase font-mono tracking-wider">Visas / Liz Expiries</span>
            <strong className="text-lg font-display text-amber-400">1 Expiring</strong>
          </div>
        </div>

        <div className="bg-slate-800/60 p-4 rounded-xl border border-slate-700/50 flex items-center gap-3.5">
          <div className="p-2.5 bg-indigo-500/10 text-indigo-400 rounded-lg">
            <Shield size={18} />
          </div>
          <div>
            <span className="text-[10px] text-slate-400 block uppercase font-mono tracking-wider">Security Tier</span>
            <strong className="text-lg font-display text-white">Military AES-256</strong>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* LEFT COMPONENT: Directory cabin sidebar (5 cols) */}
        <div className="lg:col-span-4 bg-slate-900 border border-slate-800 rounded-xl p-4 flex flex-col h-[520px] overflow-hidden">
          <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-[#94a3b8] mb-3 border-b border-slate-800 pb-2 flex justify-between items-center">
            <span>Corporate File Cabinets</span>
            <span className="text-[9px] bg-slate-800 text-amber-400 font-mono px-2 py-0.5 rounded">Secure</span>
          </h4>

          {/* Cabinets directory filters */}
          <div className="flex flex-wrap gap-1.5 mb-3">
            {(["All", "Licensing", "Visas", "Corporate Tax", "Notary & MOA"] as const).map(fld => (
              <button
                id={`dms_folder_filter_${fld.replace(/\s+/g, "_")}`}
                key={fld}
                onClick={() => setActiveFolder(fld)}
                className={`px-2.5 py-1.5 text-[10.5px] rounded border font-mono transition ${
                  activeFolder === fld 
                    ? "bg-brand-gold text-brand-blue border-brand-gold font-bold" 
                    : "bg-slate-950 border-slate-850 text-slate-400 hover:text-slate-200"
                }`}
              >
                {fld === "All" ? "★ All Cabinets" : fld}
              </button>
            ))}
          </div>

          {/* Files Lists */}
          <div className="flex-1 overflow-y-auto space-y-2 pr-1">
            {filteredDocs.map(doc => {
              const matchedSelected = doc.id === selectedDocId;
              let statusLabelColor = "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20";
              if (doc.status === "Regulatory Review") statusLabelColor = "bg-amber-500/10 text-amber-400 border border-amber-500/20";
              else if (doc.status === "Action Needed") statusLabelColor = "bg-rose-500/10 text-rose-400 border border-rose-500/20";

              return (
                <div
                  id={`dms_document_tab_${doc.id}`}
                  key={doc.id}
                  onClick={() => setSelectedDocId(doc.id)}
                  className={`p-3.5 rounded-lg border text-left cursor-pointer transition select-none space-y-2 ${
                    matchedSelected
                      ? "bg-slate-850 border-brand-gold"
                      : "bg-slate-950/40 border-slate-850 hover:bg-slate-850/40"
                  }`}
                >
                  <div className="flex justify-between items-start gap-2">
                    <div>
                      <strong className="text-xs text-white block font-display truncate w-[190px]">{doc.name}</strong>
                      <span className="text-[10px] text-slate-400 font-mono italic block mt-0.5">Cabinet: {doc.folder}</span>
                    </div>
                    <span className="text-[10px] font-mono text-slate-500 flex-shrink-0">
                      {doc.size}
                    </span>
                  </div>

                  <div className="flex justify-between items-center text-[9px] font-mono whitespace-nowrap pt-1 border-t border-slate-850/60">
                    <span>Uploaded: {doc.timestamp.split(" ")[0]}</span>
                    <span className={`px-2 py-0.5 rounded text-[8px] uppercase ${statusLabelColor}`}>
                      {doc.status}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* RIGHT COMPONENT: Document revision track, sign-off logs, expiries (8 cols) */}
        <div className="lg:col-span-8 bg-slate-900 border border-slate-800 rounded-xl p-5 flex flex-col h-[520px] overflow-hidden">
          {selectedDoc ? (
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedDoc.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex flex-col h-full overflow-hidden text-left"
              >
                {/* Header info */}
                <div className="border-b border-slate-800 pb-3 flex justify-between items-start gap-3">
                  <div>
                    <h4 className="text-sm font-extrabold text-white leading-snug">{selectedDoc.name}</h4>
                    <span className="text-brand-gold font-mono text-[10px] uppercase tracking-wider">Cabinet: {selectedDoc.folder} • Upload: {selectedDoc.uploadedBy}</span>
                  </div>

                  <button
                    id="btn_simulate_dms_upload"
                    onClick={simulateFileUpload}
                    className="p-2 py-1 bg-slate-800 hover:bg-slate-700 rounded text-slate-300 font-mono text-[10px] flex items-center gap-1 hover:text-white"
                  >
                    <UploadCloud size={13} /> Simulate File Upload
                  </button>
                </div>

                {uploadStatus && (
                  <div className="p-2.5 bg-blue-500/10 border border-blue-500/30 text-blue-400 text-xs font-mono uppercase tracking-wider rounded-lg animate-pulse my-2">
                    📟 Audit log: {uploadStatus}
                  </div>
                )}

                {/* Sub panels scrollable */}
                <div className="flex-1 overflow-y-auto py-4 space-y-5 pr-1">
                  
                  {/* Digital Signature section */}
                  <div className="bg-slate-950 p-4 rounded-xl border border-slate-850 space-y-3.5">
                    <div className="flex justify-between items-center border-b border-slate-850 pb-2">
                      <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#94a3b8] flex items-center gap-1.5">
                        <Signature size={14} className="text-brand-gold" /> Cryptographic Sign-off Log (Sovereign Pass)
                      </span>
                      
                      <div className="flex items-center gap-2">
                        <select
                          id="signer_identity_select"
                          value={simulatedSigner}
                          onChange={e => setSimulatedSigner(e.target.value)}
                          className="bg-slate-900 text-slate-300 border border-slate-700 rounded px-2 py-1 text-[10px]"
                        >
                          <option value="Dirk Sorenson">Dirk Sorenson (Client Shareholder)</option>
                          <option value="Robert Vance">Robert Vance (Lead Advisor)</option>
                          <option value="Salim Al-Mansoori">Salim Al-Mansoori (VP Liaison)</option>
                        </select>

                        <button
                          id="btn_authorize_pass_sign"
                          onClick={triggerDigitalSignature}
                          className="bg-brand-gold hover:bg-brand-amber text-brand-blue font-bold font-mono tracking-widest text-[9.5px] uppercase px-3 py-1.5 rounded transition flex items-center gap-1"
                        >
                          <UserCheck size={12} /> Sign Contract
                        </button>
                      </div>
                    </div>

                    <div className="space-y-2 text-[11px] font-mono">
                      {selectedDoc.digitalSignatures.map((sig, idx) => (
                        <div key={idx} className="flex justify-between items-center bg-slate-900 border border-slate-850 p-2.5 rounded text-slate-300">
                          <div>
                            <strong className="text-white block">{sig.signer}</strong>
                            <span className="text-slate-500 text-[10px] block mt-0.5">{sig.via}</span>
                          </div>
                          <span className="text-slate-400">{sig.signedAt}</span>
                        </div>
                      ))}
                      {selectedDoc.digitalSignatures.length === 0 && (
                        <div className="text-slate-500 italic text-[11px] p-2">Pending signatures. Select identity above and click "Sign Contract".</div>
                      )}
                    </div>
                  </div>

                  {/* Document Expiries Alerts panel */}
                  {selectedDoc.expiryDate && selectedDoc.expiryDate !== "N/A" && (
                    <div className="bg-amber-500/5 p-4 rounded-xl border border-amber-500/10 gap-3 flex items-start text-xs text-amber-300">
                      <AlertTriangle size={18} className="flex-shrink-0 mt-0.5" />
                      <div>
                        <strong className="block text-white">System Document Expiry warning</strong>
                        <p className="left-relaxed text-slate-400 mt-1 leading-relaxed">
                          This trade license/compliance structure is scheduled for dynamic government renewal on <strong className="text-amber-400">{selectedDoc.expiryDate}</strong>. 
                          Automated VAT workflows will trigger PRO notifications 30 days prior.
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Revision Track history */}
                  <div className="space-y-2">
                    <h5 className="text-[9.5px] font-mono font-bold uppercase tracking-wider text-slate-500">Document Revision and audit logs</h5>
                    <div className="space-y-2">
                      {selectedDoc.revisions.map((rev, index) => (
                        <div key={index} className="bg-slate-950 border border-slate-850 p-3 rounded-lg flex gap-3 text-[11px]">
                          <div className="w-8 h-8 bg-slate-905 rounded-full border border-slate-800 flex items-center justify-center text-slate-400 font-mono font-bold">
                            {rev.version}
                          </div>
                          <div>
                            <span className="text-white font-semibold font-display">{rev.updater}</span>
                            <span className="text-slate-500 text-[10px] font-mono ml-2">[{rev.time}]</span>
                            <p className="text-slate-400 font-sans mt-1">{rev.reason}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>

                {/* Footer and delete */}
                <div className="p-3 bg-slate-950 border-t border-slate-855 flex justify-between items-center text-[10px] text-slate-500 font-mono">
                  <span>Cryptographic ID hash: {selectedDoc.id}-{selectedDoc.name.substring(0, 3).toUpperCase()}</span>
                  
                  <button
                    id={`delete_dms_doc_${selectedDoc.id}`}
                    onClick={() => deleteDoc(selectedDoc.id)}
                    className="text-red-400 hover:text-red-500 flex items-center gap-1 hover:bg-red-500/10 px-2 py-1 rounded"
                  >
                    <Trash2 size={12} /> Eliminate Asset
                  </button>
                </div>

              </motion.div>
            </AnimatePresence>
          ) : (
            <div className="m-auto text-center text-slate-500 text-xs italic font-mono">
              Choose or upload any asset statement inside the virtual directory.
            </div>
          )}
        </div>

      </div>

    </div>
  );
}
