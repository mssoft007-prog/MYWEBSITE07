import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  ShieldCheck, CheckSquare, Search, FileText, AlertCircle, Clock, 
  UserCheck, Send, Check, ChevronRight, Lock, Award, History
} from "lucide-react";
import { Webpage, UserRole } from "../types/cms";

interface CmsSignoffAndWorkflowProps {
  selectedPage: Webpage;
  activeRole: UserRole;
  onUpdateStatus: (newStatus: "draft" | "published" | "scheduled" | "archived" | "deleted") => void;
  onLogActivity: (action: string, itemTitle: string, status: "success" | "pending_review" | "approved") => void;
}

export type VettingStep = "draft" | "seo" | "legal" | "release";

export default function CmsSignoffAndWorkflow({
  selectedPage,
  activeRole,
  onUpdateStatus,
  onLogActivity
}: CmsSignoffAndWorkflowProps) {
  const [activeStep, setActiveStep] = useState<VettingStep>("draft");
  
  // Local checklist states
  const [draftChecklist, setDraftChecklist] = useState({
    titleValidated: true,
    bilingualValidated: false,
    ctaActive: true,
  });

  const [seoChecklist, setSeoChecklist] = useState({
    keywordDensityCheck: false,
    metaTagsLength: false,
    imageAltTagsPopulated: true,
  });

  const [legalChecklist, setLegalChecklist] = useState({
    licensingAuditVerified: false,
    taxDirectivesAccord: false,
    corporateDisclaimerPresent: true,
  });

  const getStepColor = (step: VettingStep) => {
    switch (step) {
      case "draft": return "text-amber-400 border-amber-500/30";
      case "seo": return "text-cyan-400 border-cyan-500/30";
      case "legal": return "text-purple-400 border-purple-500/30";
      case "release": return "text-emerald-400 border-emerald-500/30";
    }
  };

  const currentStatusString = () => {
    if (activeStep === "draft") return "Unpublished Draft State";
    if (activeStep === "seo") return "Undergo SEO Meta Auditing";
    if (activeStep === "legal") return "Pending Legal Regulatory Appraisal";
    return "Cleared for Public Access (Published)";
  };

  return (
    <div id="enterprise_workflow_stepper" className="bg-slate-950/60 p-4 rounded-xl border border-slate-850 space-y-4 text-left">
      <div className="flex justify-between items-center border-b border-slate-850/60 pb-2">
        <div className="flex items-center gap-2">
          <ShieldCheck size={16} className="text-brand-gold" />
          <h4 className="text-[11px] font-bold uppercase tracking-widest text-slate-300">
            Enterprise Deployment Pipelines
          </h4>
        </div>
        <span className="text-[9px] font-mono bg-slate-900 border border-slate-800 px-2 py-0.5 rounded text-amber-400 animate-pulse">
          ESTIMATED GATE: 1.5 Days
        </span>
      </div>

      {/* Steper pipeline indicators */}
      <div className="grid grid-cols-4 gap-2 text-center text-[9px] font-mono">
        {(["draft", "seo", "legal", "release"] as const).map((step, idx) => {
          const isCurrent = activeStep === step;
          const isEditorRole = activeRole.role === "editor" || activeRole.role === "super_admin";
          const isSeoRole = activeRole.role === "seo_manager" || activeRole.role === "super_admin";
          const isSuperAdmin = activeRole.role === "super_admin" || activeRole.role === "admin";
          
          let isPermitted = true;
          if (step === "seo" && !isSeoRole) isPermitted = false;
          if (step === "legal" && !isSuperAdmin) isPermitted = false;
          if (step === "release" && !isSuperAdmin) isPermitted = false;

          return (
            <button
              id={`step_node_${step}`}
              key={step}
              onClick={() => {
                if (!isPermitted) {
                  alert(`Restricted Action: Only ${step.toUpperCase()} auth roles can trigger this vetting stack point.`);
                  return;
                }
                setActiveStep(step);
                onLogActivity(`Pipeline Gate Swapped to ${step.toUpperCase()}`, selectedPage.titleEn, "pending_review");
              }}
              className={`p-2 rounded-lg border text-left flex flex-col justify-between transition-all ${
                isCurrent 
                  ? "bg-slate-900 border-brand-gold/60 text-brand-gold shadow-lg shadow-brand-gold/5" 
                  : "bg-slate-950/40 border-slate-900 text-slate-400 hover:border-slate-850"
              }`}
            >
              <div className="flex justify-between items-center w-full">
                <span className="text-[8px] font-extrabold text-slate-500 uppercase font-sans">Gate {idx + 1}</span>
                {isCurrent && <span className="w-1.5 h-1.5 bg-brand-gold rounded-full" />}
              </div>
              <strong className="text-[10px] capitalize mt-1 block">
                {step === "draft" ? "1. Draft" : step === "seo" ? "2. SEO Check" : step === "legal" ? "3. Legal Vetting" : "4. Published"}
              </strong>
            </button>
          );
        })}
      </div>

      {/* Active Gate description block */}
      <div className="bg-slate-900 p-3 rounded-lg border border-slate-850/50 space-y-2.5">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-1.5">
            <Clock size={12} className="text-slate-400" />
            <span className="text-[10px] font-bold text-slate-300 font-mono capitalize">
              {activeStep} Checklist Requirements
            </span>
          </div>
          <span className="text-[9px] font-mono text-slate-500">
            Authority: {activeStep === "draft" ? "Content Authors" : activeStep === "seo" ? "SEO Managers" : "Legal & Corporate Admins"}
          </span>
        </div>

        {/* Active Checklist Items */}
        <div className="space-y-1.5 text-[10px] text-slate-300">
          {activeStep === "draft" && (
            <>
              <label className="flex items-center gap-2 cursor-pointer p-1 rounded hover:bg-slate-950 transition duration-150">
                <input
                  type="checkbox"
                  checked={draftChecklist.titleValidated}
                  onChange={(e) => setDraftChecklist(prev => ({ ...prev, titleValidated: e.target.checked }))}
                  className="rounded border-slate-800 bg-slate-950 text-brand-gold accent-brand-gold"
                />
                <span className={draftChecklist.titleValidated ? "line-through text-slate-500" : ""}>
                  Bilingual English/Arabic Campaign Titles conform to style parameters
                </span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer p-1 rounded hover:bg-slate-950 transition duration-150">
                <input
                  type="checkbox"
                  checked={draftChecklist.bilingualValidated}
                  onChange={(e) => setDraftChecklist(prev => ({ ...prev, bilingualValidated: e.target.checked }))}
                  className="rounded border-slate-800 bg-slate-950 text-brand-gold accent-brand-gold"
                />
                <span className={draftChecklist.bilingualValidated ? "line-through text-slate-500" : ""}>
                  All template blocks translated by side-by-side studio
                </span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer p-1 rounded hover:bg-slate-950 transition duration-150">
                <input
                  type="checkbox"
                  checked={draftChecklist.ctaActive}
                  onChange={(e) => setDraftChecklist(prev => ({ ...prev, ctaActive: e.target.checked }))}
                  className="rounded border-slate-800 bg-slate-950 text-brand-gold accent-brand-gold"
                />
                <span className={draftChecklist.ctaActive ? "line-through text-slate-500" : ""}>
                  Include VIP Consultations or document scan CTA triggers
                </span>
              </label>
            </>
          )}

          {activeStep === "seo" && (
            <>
              <label className="flex items-center gap-2 cursor-pointer p-1 rounded hover:bg-slate-950 transition duration-150">
                <input
                  type="checkbox"
                  checked={seoChecklist.keywordDensityCheck}
                  onChange={(e) => setSeoChecklist(prev => ({ ...prev, keywordDensityCheck: e.target.checked }))}
                  className="rounded border-slate-800 bg-slate-950 text-brand-gold accent-brand-gold"
                />
                <span className={seoChecklist.keywordDensityCheck ? "line-through text-slate-500" : ""}>
                  Verify focus keyword satisfies density guidelines (1.2% - 2.0%)
                </span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer p-1 rounded hover:bg-slate-950 transition duration-150">
                <input
                  type="checkbox"
                  checked={seoChecklist.metaTagsLength}
                  onChange={(e) => setSeoChecklist(prev => ({ ...prev, metaTagsLength: e.target.checked }))}
                  className="rounded border-slate-800 bg-slate-950 text-brand-gold accent-brand-gold"
                />
                <span className={seoChecklist.metaTagsLength ? "line-through text-slate-500" : ""}>
                  Check search snippets lengths correspond strictly to Google specifications
                </span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer p-1 rounded hover:bg-slate-950 transition duration-150">
                <input
                  type="checkbox"
                  checked={seoChecklist.imageAltTagsPopulated}
                  onChange={(e) => setSeoChecklist(prev => ({ ...prev, imageAltTagsPopulated: e.target.checked }))}
                  className="rounded border-slate-800 bg-slate-950 text-brand-gold accent-brand-gold"
                />
                <span className={seoChecklist.imageAltTagsPopulated ? "line-through text-slate-500" : ""}>
                  Image Alt tags filled with highly descriptive visual vectors
                </span>
              </label>
            </>
          )}

          {activeStep === "legal" && (
            <>
              <label className="flex items-center gap-2 cursor-pointer p-1 rounded hover:bg-slate-950 transition duration-150">
                <input
                  type="checkbox"
                  checked={legalChecklist.licensingAuditVerified}
                  onChange={(e) => setLegalChecklist(prev => ({ ...prev, licensingAuditVerified: e.target.checked }))}
                  className="rounded border-slate-800 bg-slate-950 text-brand-gold accent-brand-gold"
                />
                <span className={legalChecklist.licensingAuditVerified ? "line-through text-slate-500" : ""}>
                  Incorporate UAE Cabinet Decisions & Mainland corporate registration guidelines 2026
                </span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer p-1 rounded hover:bg-slate-950 transition duration-150">
                <input
                  type="checkbox"
                  checked={legalChecklist.taxDirectivesAccord}
                  onChange={(e) => setLegalChecklist(prev => ({ ...prev, taxDirectivesAccord: e.target.checked }))}
                  className="rounded border-slate-800 bg-slate-950 text-brand-gold accent-brand-gold"
                />
                <span className={legalChecklist.taxDirectivesAccord ? "line-through text-slate-500" : ""}>
                  Confirm Qualified Freezone 9% Corporate Tax exemption statements correspond strictly with Federal Tax Authority regulations
                </span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer p-1 rounded hover:bg-slate-950 transition duration-150">
                <input
                  type="checkbox"
                  checked={legalChecklist.corporateDisclaimerPresent}
                  onChange={(e) => setLegalChecklist(prev => ({ ...prev, corporateDisclaimerPresent: e.target.checked }))}
                  className="rounded border-slate-800 bg-slate-950 text-brand-gold accent-brand-gold"
                />
                <span className={legalChecklist.corporateDisclaimerPresent ? "line-through text-slate-500" : ""}>
                  Mandatory Legal Disclaimer context link appended to form footers
                </span>
              </label>
            </>
          )}

          {activeStep === "release" && (
            <div className="py-2.5 text-center space-y-2">
              <Award className="mx-auto text-brand-gold animate-bounce" size={24} />
              <p className="font-semibold text-slate-200">Release Readiness Achieved!</p>
              <p className="text-[9px] text-slate-400">All audit parameters successfully registered. Single click publishes the workspace.</p>
              
              <button
                onClick={() => {
                  onUpdateStatus("published");
                  onLogActivity("Legalised Page & Released to Cloud", selectedPage.titleEn, "approved");
                  alert("Workspace deployed successfully! Static sitemaps recompiled.");
                }}
                className="px-3.5 py-1.5 bg-emerald-500 text-slate-950 font-bold uppercase rounded text-[9px] hover:bg-emerald-400 transition"
              >
                🚀 Live-Publish Campaign Lander
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
