import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Check, 
  Clock, 
  AlertCircle, 
  Download, 
  UploadCloud, 
  Sparkles, 
  ArrowRight, 
  FileText, 
  Building2, 
  ShieldCheck, 
  Coins, 
  HelpCircle,
  Lightbulb
} from "lucide-react";

interface SetupProgressionTimelineProps {
  isAr: boolean;
}

interface Milestone {
  id: number;
  titleEn: string;
  titleAr: string;
  descEn: string;
  descAr: string;
  authorityEn: string;
  authorityAr: string;
  daysEn: string;
  daysAr: string;
  detailsEn: string;
  detailsAr: string;
  iconType: string;
  costEn: string;
  costAr: string;
  requirementsEn: string[];
  requirementsAr: string[];
  documents: { name: string; type: string; url?: string; isUploaded?: boolean }[];
}

export default function SetupProgressionTimeline({ isAr }: SetupProgressionTimelineProps) {
  // Let's seed initial milestone stages including the new Financial Audit phase as Phase 5
  const initialMilestones: Milestone[] = [
    {
      id: 1,
      titleEn: "Trade Name Reservation",
      titleAr: "حجز الاسم التجاري والحرفي المبدئي",
      descEn: "Secure unique legal name authorization from Department of Economic Development.",
      descAr: "حجز واعتماد الاسم المطلوب للنشاط التجاري من دائرة التنمية الاقتصادية في دبي.",
      authorityEn: "Dubai Economy & Tourism (DET)",
      authorityAr: "دائرة الاقتصاد والسياحة في دبي (DET)",
      daysEn: "1-2 Days (Sovereign Speeded)",
      daysAr: "1-2 أيام (منجز سريعاً)",
      costEn: "AED 620 DED Fees",
      costAr: "620 درهم رسوم الدائرة",
      detailsEn: "Approved business names must omit religious prefixes or copyrighted brands and match UAE corporate rules.",
      detailsAr: "يجب ألا يتعارض الاسم مع الأسماء المحجوزة مسبقاً، وأن يصف النشاط التجاري ويخلو من التسميات المحظورة.",
      iconType: "text",
      requirementsEn: [
        "Select three name combinations",
        "Specify mainland/offshore preference",
        "Acknowledge trademark pre-scanning checks"
      ],
      requirementsAr: [
        "تحديد 3 مقترحات بديلة للاسم",
        "تحديد نوع المنشأة (رئيسي/حرة)",
        "التأكيد على عدم محاكاة علامات تجارية مسجلة"
      ],
      documents: [
        { name: "Trade_Name_Approval_Certificate_DET.pdf", type: "Certificate", isUploaded: true },
        { name: "Government_Fee_Receipt_Name_Res.pdf", type: "Receipt", isUploaded: true }
      ]
    },
    {
      id: 2,
      titleEn: "Memorandum of Association Sign-off",
      titleAr: "صياغة وتوثيق عقد التأسيس (MoA)",
      descEn: "Formulate public coordinates and sign via digital Notary with UAE national service agent.",
      descAr: "توثيق وصياغة عقد التأسيس إلكترونياً بالتنسيق مع الكفيل المحلي أو وكيل الخدمات المحترف.",
      authorityEn: "Dubai Courts / Notary Public",
      authorityAr: "محاكم دبي / كاتب العدل الرقمي",
      daysEn: "1-2 Days",
      daysAr: "1-2 أيام",
      detailsEn: "Defines ownership ratios, service agent retainers, liability status, and corporate objectives.",
      detailsAr: "يحدد عقد التأسيس نسب الملكية، رأس المال، الصلاحيات الإدارية، والتزامات الشركاء كمن كفيل محلي أو خدمات فروع.",
      iconType: "signature",
      costEn: "AED 1,500 Notary Seal",
      costAr: "1500 درهم تصديق كاتب العدل",
      requirementsEn: [
        "Specify corporate manager authorities",
        "Validate passport scans of all founders",
        "E-sign via UAE Pass authenticated ledger"
      ],
      requirementsAr: [
        "تحديد صلاحيات المدير الشريك",
        "مطابقة جوازات سفر المؤسسين الكترونياً",
        "التوقيع الرقمي المعتمد بالهوية الرقمية UAE Pass"
      ],
      documents: [
        { name: "MoA_Draft_Approved_DubaiCourts.pdf", type: "Contract", isUploaded: true },
        { name: "Corporate_Resolution_Establishment.pdf", type: "Resolution", isUploaded: true }
      ]
    },
    {
      id: 3,
      titleEn: "Federal Security Audit & KYC Clearances",
      titleAr: "الموافقة الأمنية وامتثال الحظر والتمويل",
      descEn: "Verify ultimate beneficial owners (UBO) against security AML databases.",
      descAr: "تدقيق السجل الفيدرالي لمكافحة غسيل الأموال والتحقق الكوني من هوية المستثمر الفعلي (UBO).",
      authorityEn: "Executive Office of AML/CFT",
      authorityAr: "المكتب التنفيذي لمكافحة غسل الأموال",
      daysEn: "2-3 Days",
      daysAr: "2-3 أيام",
      detailsEn: "Ensures compliance with AML regulations, checks passport records, and grants federal security clearance.",
      detailsAr: "يمنح المستثمر براءة حظر دولية ويؤمّن سلامة الحسابات البنكية المستقبلية مع تدفق العملات المتعددة.",
      iconType: "shield",
      costEn: "Complimentary (Elite Care VIP Perk)",
      costAr: "مجانية (ميزة حصرية لإيليت كور)",
      requirementsEn: [
        "Submit Ultimate Beneficial Owner (UBO) file",
        "Clear background screening registers",
        "Verify dual-corporate relationships if any"
      ],
      requirementsAr: [
        "تقديم ملف هيكل المستفيد الحقيقي (UBO)",
        "تجاوز الفحص الأمني الدولي وبراءة السيرة",
        "توثيق الكيانات المؤسسية الشقيقة إن وجدت"
      ],
      documents: [
        { name: "Sovereign_AML_Clearance_Notice.pdf", type: "Approval", isUploaded: true },
        { name: "UBO_Declaration_Registry_Filed.pdf", type: "Ledger", isUploaded: true }
      ]
    },
    {
      id: 4,
      titleEn: "Ejari Registration & Workspace Lease",
      titleAr: "إصدار عقد إيجاري وتدقيق مساحات العمل",
      descEn: "Register tenancy lease contract for executive office square footage to verify workspace.",
      descAr: "تسجيل مكتب المنشأة لدى الأراضي والأملاك وتوثيق المساحة لمطابقة متطلبات تصاريح عمل الموظفين.",
      authorityEn: "Dubai Land Department (DLD)",
      authorityAr: "دائرة الأراضي والأملاك ببلدية دبي",
      daysEn: "1-2 Days",
      daysAr: "1-2 أيام",
      detailsEn: "Requires physical office space or certified co-working desks. Government inspects the lease coordinates.",
      detailsAr: "يتطلب مساحة فعلية أو مكاتب مرنة معتمدة. يربط العقد مع نظام تصاريح وزارة العمل (MoHRE).",
      iconType: "building",
      costEn: "AED 340 Ejari Tax",
      costAr: "340 درهم ضريبة عقد إيجاري",
      requirementsEn: [
        "Submit physical tenancy contract copy",
        "Verify building landlord registered Ejari code",
        "Provide Ejari fee invoice clearing certificate"
      ],
      requirementsAr: [
        "إرفاق نسخة عقد إيجار العقار التجاري",
        "التحقق من رمز توثيق المالك في البلدية",
        "تأكيد سداد مستند فحص السكن أو المساحة"
      ],
      documents: [
        { name: "Ejari_Signed_Lease_Contract_Draft.pdf", type: "Draft Lease", isUploaded: false },
        { name: "Office_Lease_Property_Certificate.pdf", type: "Lease Certificate", isUploaded: false }
      ]
    },
    {
      id: 5,
      titleEn: "Financial Audit & Tax Clearance",
      titleAr: "التدقيق المالي والتحقق الضريبي",
      descEn: "Validate corporate tax registration status and upload simulated tax declarations.",
      descAr: "التحقق من رقم التسجيل الضريبي للشركة ورفع الإقرارات والبيانات المالية المحاكاة.",
      authorityEn: "Federal Tax Authority (FTA)",
      authorityAr: "الهيئة الاتحادية للضرائب (FTA)",
      daysEn: "1-2 Days",
      daysAr: "1-2 أيام",
      detailsEn: "Requires submitting a simulated previous or projected tax statement to assess eligibility for standard corporate tax exemptions.",
      detailsAr: "يتطلب تقديم مسودة أو كشف حساب ضريبي محاكى لمطابقة الأهلية وضوابط الإعفاء مع هيئة الضرائب الاتحادية.",
      iconType: "coins",
      costEn: "AED 900 FTA Fee",
      costAr: "900 درهم رسوم الهيئة",
      requirementsEn: [
        "Upload simulated annual tax statement",
        "Verify Corporate Tax Registration draft",
        "Acknowledge transfer pricing compliance rules"
      ],
      requirementsAr: [
        "تحميل كشف الحساب الضريبي المحاكى",
        "اعتماد مسودة التسجيل للضريبة المؤسسية",
        "تأكيد شروط وضوابط أسعار التحويل لمجموعة المنشآت"
      ],
      documents: [
        { name: "Certified_Tax_Statement_Audit.pdf", type: "Tax Statement", isUploaded: false },
        { name: "FTA_Exemption_Certificate_Draft.pdf", type: "Tax Form", isUploaded: false }
      ]
    },
    {
      id: 6,
      titleEn: "Payment Voucher & License Issuance",
      titleAr: "سداد الرسوم الحكومية النهائية وطباعة الرخصة",
      descEn: "Settle official DET fee vouchers to generate physical Trade License and Chamber Certificate.",
      descAr: "سداد قسائم الرسوم النهائية لطباعة الرخصة التجارية الرسمية والانتساب لغرفة تجارة دبي وإدارة الهوية.",
      authorityEn: "Dubai Chamber of Commerce & DET",
      authorityAr: "غرفة تجارة دبي وهيئة الاقتصاد والسياحة",
      daysEn: "Same-Day Issuance",
      daysAr: "إصدار فوري في نفس اليوم",
      detailsEn: "Finalizes establishing the company! A corporate federal establishment card is automatically issued.",
      detailsAr: "المرحلة النهائية الأكثر تميزاً! تحرير الرقم التجاري الموحد وإصدار بطاقة المنشأة التابعة للإقامة والمنافذ.",
      iconType: "coins",
      costEn: "AED 8,500 DET Government Fee",
      costAr: "8500 درهم رسوم حكومة دبي",
      requirementsEn: [
        "Acknowledge Ejari verification voucher",
        "Settle consolidated state fee payment",
        "Obtain Dubai Chamber Registry reference ID"
      ],
      requirementsAr: [
        "اعتماد قسيمة التحقق من الإقامة والمكتب",
        "سداد إيصال المعاملة الموحد للدائرة الاقتصادية",
        "أرشفة قيد الانتساب في غرف التجارة"
      ],
      documents: [
        { name: "DET_Consolidated_Voucher_0911.pdf", type: "Gov Voucher", isUploaded: false },
        { name: "UAE_Federal_Establishment_Card_Template.pdf", type: "Card Draft", isUploaded: false }
      ]
    }
  ];

  // Dynamic interactive states
  const [milestones, setMilestones] = useState<Milestone[]>(initialMilestones);
  const [selectedMilestoneId, setSelectedMilestoneId] = useState<number>(4); // Stage 4 is active "Underway" initially
  const [activeStageId, setActiveStageId] = useState<number>(4); // Which stage is actually 'Underway'
  const [hoveredMilestoneId, setHoveredMilestoneId] = useState<number | null>(null);

  // Dynamic milestone estimated times text library for expectations management
  const milestoneTooltips: Record<number, { en: string; ar: string }> = {
    1: {
      en: "Standard DED trade name reservation period. Government approval is fully digital and expedited within 24-48 business hours.",
      ar: "الفترة المعتادة لحجز الاسم التجاري في اقتصادية دبي. اعتماد حكومي رقمي متطور خلال 24-48 ساعة عمل."
    },
    2: {
      en: "Sign-off on electronic Memorandum of Association. Verification and notarization occur instantly via secure digital Notary Public integrations once all partners authenticate on UAE Pass.",
      ar: "توقيع عقد التأسيس الإلكتروني. يعتمد كلياً على التوقيع الفوري للشركاء عبر الهوية الرقمية لتأكيد الصلاحيات والتوثيق."
    },
    3: {
      en: "Mandatory Federal Security screening. Checks ultimate beneficial ownership structures securely against official global compliance and anti-money laundering (AML) databases.",
      ar: "التدقيق الأمني والتحقق الفيدرالي للامتثال المالي. يتم فحص هيكل المستفيدين ومكافحة غسيل الأموال بالتكامل مع السجلات الفيدرالية."
    },
    4: {
      en: "Ejari lease tenancy validation. Government coordinates desk allocation and spatial layout inspections with Dubai Land Department to generate digital occupancy certificates.",
      ar: "اعتماد عقد إيجاري وتوثيق المساحة. يتم تدقيق مساحات العمل والموقع الفعلي عبر بلدية دبي ومؤسسة التنظيم العقاري في الحال."
    },
    5: {
      en: "Simulated tax compliance profiling. Checks the entity's readiness for Corporate Tax registrations with the FTA and highlights available micro-business thresholds / exemptions.",
      ar: "محاكاة الفحص والامتثال الضريبي. دراسة أهلية المنشأة لضريبة الشركات وضوابط الإعفاء والتسجيل مع الهيئة الاتحادية للضرائب."
    },
    6: {
      en: "Consolidated state invoice settlement. Following online voucher clearance, the electronic Trade License register publishes and physical corporate kits print instantly.",
      ar: "سداد الفاتورة الاقتصادية الموحدة. بمجرد دفع وتأكيد المعاملة، تُصدر وتُطبع الرخصة التجارية الفورية وانتساب الغرفة في نفس اللحظة."
    }
  };

  const [simulationAlert, setSimulationAlert] = useState<{ type: string; msg: string } | null>(null);
  
  // Save/load indicator states for native beforeunload warning
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState<boolean>(false);
  const [isSavingToServer, setIsSavingToServer] = useState<boolean>(false);

  // Register browser-native window.onbeforeunload warning dialog
  useEffect(() => {
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      if (hasUnsavedChanges) {
        // Standard code to trigger browser confirmation pop-up
        const msg = isAr 
          ? "لديك تغييرات غير محفوظة في جدول خطة التأسيس الفيدرالي. هل أنت متأكد من مغادرة هذه الصفحة؟"
          : "You have unsaved changes in your Corporate Setup timeline. Are you sure you want to refresh or exit?";
        e.preventDefault();
        e.returnValue = msg;
        return msg;
      }
    };
    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => {
      window.removeEventListener("beforeunload", handleBeforeUnload);
    };
  }, [hasUnsavedChanges, isAr]);

  // Simulate pushing state representation to server DB
  const handleSaveToServer = () => {
    setIsSavingToServer(true);
    setSimulationAlert({
      type: "info",
      msg: isAr
        ? "جاري حفظ ومزامنة مسار التأسيس والمستندات المحملة مع النظام المركزي لإيليت كور..."
        : "Saving state... Synchronizing corporate timeline milestones and document archives with secure servers..."
    });

    setTimeout(() => {
      setIsSavingToServer(false);
      setHasUnsavedChanges(false);
      setSimulationAlert({
        type: "success",
        msg: isAr
          ? "تم حفظ وتثبيت حالة التأسيس الرقمية بنجاح على خوادم إيليت كور!"
          : "Success! Milestones state safely synchronized and stored on the Elite Core cloud servers."
      });
    }, 1500);
  };

  // File upload interactive state for simulated tax statement upload
  const [taxFileUploadPercent, setTaxFileUploadPercent] = useState<number>(0);
  const [taxFileUploadName, setTaxFileUploadName] = useState<string | null>(null);
  const [taxFileUploadStatus, setTaxFileUploadStatus] = useState<"idle" | "uploading" | "success">("idle");
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Completed task sets inside the active stage
  const [completedTasks, setCompletedTasks] = useState<Record<number, boolean[]>>({
    1: [true, true, true],
    2: [true, true, true],
    3: [true, true, true],
    4: [false, false, false],
    5: [false, false, false],
    6: [false, false, false]
  });

  // Business Setup Document Checklist State
  const [docChecklist, setDocChecklist] = useState([
    {
      id: "passport",
      nameEn: "Passport Scans (Shareholders & Managers)",
      nameAr: "نسخ جوازات السفر (الشركاء والمديرين)",
      category: "personal",
      descEn: "Passport must be in color, showing visa page/entry stamp and valid for 6+ months.",
      descAr: "نسخة ملونة وواضحة من جواز السفر مع صفحة ختم الدخول وإقامة سارية لـ ٦ أشهر على الأقل.",
      status: "verified" as "pending" | "uploaded" | "verified",
      fileName: "Passport_Scan_Primary_Shareholder.pdf",
      requiredForEn: "Trade Name & MoA Sign-off (Milestone 1 & 2)",
      requiredForAr: "حجز الاسم وتوقيع العقد (المرحلة ١ و ٢)",
      rationaleEnWhy: "Required by government immigration and commercial registries to verify your physical identity, complete security screening, and legally establish the shareholder registry.",
      rationaleEnUsedFor: "Used to register all owners/managers in the DET database, compile the Notary sign-off dossier, and issue your corporate Establishment Card.",
      rationaleArWhy: "مطلوب لتأكيد الهوية الشخصية ومطابقتك للأحكام الأمنية واللوائح القانونية لتأسيس المنشآت.",
      rationaleArUsedFor: "يُستخدم لتوثيق ملكية الحصص في دائرة الاقتصاد، وإعداد وثائق كاتب العدل، وإصدار بطاقة الهجرة والعمل."
    },
    {
      id: "cv",
      nameEn: "Director & Manager CV / Profile",
      nameAr: "السيرة الذاتية وعقد العمل للمدير المسؤول",
      category: "personal",
      descEn: "Required for commercial trade validation and background regulatory check.",
      descAr: "مطلوبة لتأكيد الخبرة المهنية والملاءمة مع النشاط التجاري والائتماني المختار.",
      status: "pending" as "pending" | "uploaded" | "verified",
      fileName: undefined as string | undefined,
      requiredForEn: "Corporate Security Clearance (Milestone 3)",
      requiredForAr: "الموافقة الأمنية للرخصة (المرحلة ٣)",
      rationaleEnWhy: "Mandatory commercial justification for choosing high-specialty industrial, commercial, or consulting activities. Regulators review it to prevent unauthorized operations.",
      rationaleEnUsedFor: "Used to validate professional credentials during corporate license underwriting, ensuring managers are technically qualified.",
      rationaleArWhy: "مطلوب لتزويد الجهات الأمنية والتجارية بصورة واضحة عن خبرات المدير وقدرته على إدارة وتسيير المنشأة.",
      rationaleArUsedFor: "يُستخدم لاستثنائك من بعض الشروط المقيدة وتأكيد التزام الشركة بالاشتراطات الفنية للنشاط التجاري."
    },
    {
      id: "trade_names",
      nameEn: "Proposed Trade Name List (3 Choices)",
      nameAr: "مجموعة الأسماء المقترحة (٣ بنود بديلة)",
      category: "corporate",
      descEn: "Select 3 unique name variations avoiding religious prefixes or copyright conflicts.",
      descAr: "تحديد ٣ بدائل للاسم التجاري المطلوب خالية من المحاذير اللغوية والشبهات التجارية.",
      status: "verified" as "pending" | "uploaded" | "verified",
      fileName: "Trade_Names_Proposal_Matrix_DED.pdf",
      requiredForEn: "Trade Name Reservation (Milestone 1)",
      requiredForAr: "حجز الاسم المبدئي (المرحلة ١)",
      rationaleEnWhy: "The Ministry of Economy and local DED must approve business names to prevent trademark overlaps, intellectual property conflicts, or consumer confusion.",
      rationaleEnUsedFor: "Used by registry databases to run automated linguistic and copyright checks, reserving your final approved choice.",
      rationaleArWhy: "مطلوب لضمان خلو الاسم من المحاذير اللغوية والشبهات التجارية لتقره الوزارة قانونياً.",
      rationaleArUsedFor: "يُستخدم لحجز وتثبيت الاسم التجاري الفريد لشركتك للبدء بمراحل صياغة عقد التأسيس والمعاملات اللاحقة."
    },
    {
      id: "biz_plan",
      nameEn: "Brief Business Activity Plan",
      nameAr: "الخطة التشغيلية وملخص غايات المنشأة",
      category: "corporate",
      descEn: "Simple description of products/services and target markets for AML compliance check.",
      descAr: "توصيف بسيط للخدمات والمنتجات المستهدفة لتيسير فحص مكافحة عمليات تبييض الأموال.",
      status: "pending" as "pending" | "uploaded" | "verified",
      fileName: undefined as string | undefined,
      requiredForEn: "Liaison & Bank Compliance KYC (Milestone 3)",
      requiredForAr: "الموافقة الأمنية وملاءمة البنوك (المرحلة ٣)",
      rationaleEnWhy: "Necessary to satisfy international financial compliance frameworks. It screens against illicit funds, money laundering (AML), and high-risk operations.",
      rationaleEnUsedFor: "Used during Bank Account opening and FTA corporate tax initialization to classify your business model and approve standard commercial/retail accounts.",
      rationaleArWhy: "مطلوب للامتثال الفيدرالي لمكافحة غسيل الأموال وإيضاح النطاق الجغرافي وغايات تعاملاتك للشركاء.",
      rationaleArUsedFor: "يُستخدم لمطابقة الحسابات البنكية المستقبلية مع التقديرات الائتمانية وتسهيل تسييل التمويلات الصادرة."
    },
    {
      id: "address_proof",
      nameEn: "Proof of Residential Address (Utility Bill)",
      nameAr: "إثبات عنوان السكن المعتمد (فواتير المنافع)",
      category: "compliance",
      descEn: "Recent gas, electric or water utility bill (less than 3 months old) for UBO audit.",
      descAr: "فاتورة رسمية حديثة تظهر العنوان الفعلي لمقدم الطلب للتدقيق الضريبي والفيدرالي.",
      status: "pending" as "pending" | "uploaded" | "verified",
      fileName: undefined as string | undefined,
      requiredForEn: "UBO Registration & Tax Audit (Milestone 4 & 5)",
      requiredForAr: "تسجيل المستفيد وتدقيق التجارة (المرحلة ٤ و ٥)",
      rationaleEnWhy: "Required under federal transparency codes to document where the Ultimate Beneficial Owners (UBO) actually reside globally, establishing clear tax residency records.",
      rationaleEnUsedFor: "Used during the mandatory KYC filing for compliance registries, ensuring owners are mapped to verifiable utility or banking records.",
      rationaleArWhy: "مطلوب كشرط أساسي لإثبات الإقامة الفعلية للملاك والتأكد من مطابقة السجلات الموثقة محلياً وعالمياً.",
      rationaleArUsedFor: "يُستخدم لتدقيق مكافحة غسل الأموال وتوثيق بيانات المستفيد النهائي (UBO) لدى المصرف المركزي وهيئة الضرائب."
    },
    {
      id: "lease_draft",
      nameEn: "Ejari Tenancy Certificate or Flexi-Desk Agreement",
      nameAr: "عقد إيجاري الموثق أو سند المكتب المرن المعتمد",
      category: "corporate",
      descEn: "Lease contract to verify physical square footage matching staff work permits quota.",
      descAr: "عقد الإيجار الموثق لإثبات مقر المنشأة وربطه مع تصاريح ووزارة العمل والموارد البشرية.",
      status: "pending" as "pending" | "uploaded" | "verified",
      fileName: undefined as string | undefined,
      requiredForEn: "Ejari Registration & Workspace Lease (Milestone 4)",
      requiredForAr: "إصدار عقد إيجاري وتوثيق المساحة (المرحلة ٤)",
      rationaleEnWhy: "All UAE mainland licenses require a physical address or authenticated co-working desk allotment to verify economic substance and prevent shell operations.",
      rationaleEnUsedFor: "Used by Ministry of Human Resources (MoHRE) inspectorship to determine your legal visa quota for foreign and local employee sponsorship.",
      rationaleArWhy: "مطلوب قانونياً لإثبات المقر والوجود الحقيقي للشركة (الجوهر الاقتصادي) ومراعاة شروط مكاتب العمل.",
      rationaleArUsedFor: "يُستخدم لتحديد عدد التأشيرات المتاحة لكفالة العمال والموظفين الجدد عبر وزارة الموارد البشرية."
    },
    {
      id: "ubo_form",
      nameEn: "Official UBO Declaration Register",
      nameAr: "سجل نموذج الإفصاح عن المستفيد الحقيقي (UBO)",
      category: "compliance",
      descEn: "Mandatory corporate declaration form highlighting ultimate individual stakeholders.",
      descAr: "نموذج الإعلان الموثق المعتمد لتوضيح الأطراف المستفيدة النهائية من عوائد الشركة.",
      status: "pending" as "pending" | "uploaded" | "verified",
      fileName: undefined as string | undefined,
      requiredForEn: "KYC Audit and Federal Transparency AML (Milestone 3)",
      requiredForAr: "التدقيق الأمني ومكافحة غسل الأموال (المرحلة ٣)",
      rationaleEnWhy: "Mandated by UAE Cabinet Decision No. 58 of 2020 on regulating Ultimate Beneficial Owner corporate disclosures to promote international financial integrity.",
      rationaleEnUsedFor: "Used to construct an official corporate registry showing who controls more than 25% of voting power or beneficiary rights directly or indirectly.",
      rationaleArWhy: "متطلب سيادي بموجب القرار الاتحادي لتوثيق وتعديل هيكل السيطرة والأرباح في الشركة بكامل الشفافية.",
      rationaleArUsedFor: "يُستخدم كمستند رسمي مُصاحب للرخصة يفصح عن هوية الأشخاص الطبيعيين الحاصلين على عوائد الشركة والتحكم الكلي بها."
    }
  ]);

  const [docFilter, setDocFilter] = useState<"all" | "personal" | "corporate" | "compliance">("all");
  const [docUploadingId, setDocUploadingId] = useState<string | null>(null);
  const [docUploadingProgress, setDocUploadingProgress] = useState<number>(0);
  const [hoveredDocId, setHoveredDocId] = useState<string | null>(null);

  // Trigger simulated file upload for a specific document checklist item
  const handleDocChecklistUpload = (id: string, customFileName: string) => {
    setDocUploadingId(id);
    setDocUploadingProgress(0);

    let currentProgress = 0;
    const interval = setInterval(() => {
      currentProgress += 20;
      if (currentProgress >= 100) {
        currentProgress = 100;
        clearInterval(interval);
        
        setDocChecklist(prev => prev.map(doc => {
          if (doc.id === id) {
            return {
              ...doc,
              status: "uploaded" as const,
              fileName: customFileName
            };
          }
          return doc;
        }));

        setDocUploadingId(null);
        setHasUnsavedChanges(true);

        const currentDoc = docChecklist.find(d => d.id === id);
        setSimulationAlert({
          type: "success",
          msg: isAr
            ? `تم رفع وإرفاق المستند بنجاح: "${customFileName}" لغايات المستند المطلوب: ${currentDoc?.nameAr}`
            : `Document staged and linked successfully: "${customFileName}" has been registered for: ${currentDoc?.nameEn}`
        });
      } else {
        setDocUploadingProgress(currentProgress);
      }
    }, 150);
  };

  // Toggle/Verify document checklist status manually
  const toggleDocChecklistStatus = (id: string) => {
    setDocChecklist(prev => prev.map(doc => {
      if (doc.id === id) {
        let nextStatus: "pending" | "uploaded" | "verified" = "pending";
        let nextFileName = doc.fileName;

        if (doc.status === "pending") {
          nextStatus = "uploaded";
          nextFileName = `${doc.id}_uploaded_portal.pdf`;
        } else if (doc.status === "uploaded") {
          nextStatus = "verified";
        } else {
          nextStatus = "pending";
          nextFileName = undefined;
        }

        return {
          ...doc,
          status: nextStatus,
          fileName: nextFileName
        };
      }
      return doc;
    }));
    setHasUnsavedChanges(true);
  };

  // Reset document to pending status
  const resetDocChecklistItem = (id: string) => {
    setDocChecklist(prev => prev.map(doc => {
      if (doc.id === id) {
        return {
          ...doc,
          status: "pending" as const,
          fileName: undefined
        };
      }
      return doc;
    }));
    setHasUnsavedChanges(true);
  };

  // Handle task click
  const toggleTask = (milestoneId: number, taskIdx: number) => {
    const list = { ...completedTasks };
    const currentList = [...(list[milestoneId] || [false, false, false])];
    currentList[taskIdx] = !currentList[taskIdx];
    list[milestoneId] = currentList;
    setCompletedTasks(list);
    setHasUnsavedChanges(true);

    // If all tasks are completed for this stage, send a nice hint
    const allChecked = currentList.every(t => t === true);
    if (allChecked && milestoneId === activeStageId) {
      setSimulationAlert({
        type: "info",
        msg: isAr 
          ? "رائع! لقد استكملت كافة المتطلبات الداخلية لهذه المرحلة. أنت مستعد لمحاكاة فحص الموافقة والاعتماد الآن!"
          : "Superb! You have cleared all internal requisites for this stage. You can now simulate official Government Approval below!"
      });
    } else {
      setSimulationAlert(null);
    }
  };

  // Simulated tax statement select/upload sequence
  const handleTaxFileSelect = (fileName: string) => {
    setTaxFileUploadName(fileName);
    setTaxFileUploadStatus("uploading");
    setTaxFileUploadPercent(0);
    
    let currentPct = 0;
    const interval = setInterval(() => {
      currentPct += 10;
      if (currentPct >= 100) {
        currentPct = 100;
        clearInterval(interval);
        setTaxFileUploadStatus("success");
        
        // Auto-check requirement checkbox 0: "Upload simulated annual tax statement" 
        setCompletedTasks(prev => {
          const list = { ...prev };
          list[5] = [true, list[5]?.[1] ?? false, list[5]?.[2] ?? false];
          return list;
        });
        
        // Also update the documents array to show the uploaded file as uploaded!
        setMilestones(prevMilestones => prevMilestones.map(m => {
          if (m.id === 5) {
            return {
              ...m,
              documents: m.documents.map(d => {
                if (d.type === "Tax Statement") {
                  return { ...d, name: fileName, isUploaded: true };
                }
                return d;
              })
            };
          }
          return m;
        }));

        setHasUnsavedChanges(true);
        setSimulationAlert({
          type: "success",
          msg: isAr 
            ? `تم رفع ومطابقة كشف حساب الضرائب المحاكى بنجاح: "${fileName}".`
            : `Simulated tax statement upload complete: "${fileName}" has been verified and registered on the regulatory portal.`
        });
      } else {
        setTaxFileUploadPercent(currentPct);
      }
    }, 120);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      handleTaxFileSelect(files[0].name);
    }
  };

  const handleButtonClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      handleTaxFileSelect(files[0].name);
    }
  };

  // Simulate advancing the current underway milestone
  const handleSimulateApproval = () => {
    if (activeStageId === 6) {
      setSimulationAlert({
        type: "success",
        msg: isAr 
          ? "مبروك! تمت طباعة رخصتك التجارية الفيدرالية رسمياً وجاري إرسالها لبريدك المؤمن ذو السمعة الذهبية!"
          : "Congratulations! Your Elite Federal Trade License is officially printed and ready for dispatch with Golden Seal authentication!"
      });
      return;
    }

    const currentStage = activeStageId;
    const nextStage = currentStage + 1;

    // Update milestones status
    const updatedMilestones = milestones.map(m => {
      if (m.id === currentStage) {
        return { ...m, status: "Completed" as const };
      }
      if (m.id === nextStage) {
        return { ...m, status: "Underway" as const };
      }
      return m;
    });

    // Automatically check previous milestone's tasks
    const updatedCompletedTasks = { ...completedTasks };
    updatedCompletedTasks[currentStage] = [true, true, true];

    // Upload files of previous milestone
    const revisedMilestonesWithDocs = updatedMilestones.map(m => {
      if (m.id === currentStage) {
        return {
          ...m,
          documents: m.documents.map(d => ({ ...d, isUploaded: true }))
        };
      }
      return m;
    });

    setMilestones(revisedMilestonesWithDocs);
    setCompletedTasks(updatedCompletedTasks);
    setActiveStageId(nextStage);
    setSelectedMilestoneId(nextStage);
    setHasUnsavedChanges(true);

    setSimulationAlert({
      type: "success",
      msg: isAr
        ? `رائع! تم اعتماد المرحلة ${currentStage} بنجاح. وانتقلت شركتك فوراً للعمل على المرحلة التالية: ${initialMilestones[nextStage-1].titleAr}`
        : `Official verification cleared! Stage ${currentStage} is recorded on UAE ledger. Your entity is routed immediately to active Setup Phase: ${initialMilestones[nextStage-1].titleEn}`
    });

    // Fade out alert after 5 seconds
    setTimeout(() => {
      setSimulationAlert(prev => prev && prev.type === "success" ? null : prev);
    }, 5000);
  };

  // Reset simulation for demo purposes
  const handleResetSimulation = () => {
    setMilestones(initialMilestones);
    setActiveStageId(4);
    setSelectedMilestoneId(4);
    setCompletedTasks({
      1: [true, true, true],
      2: [true, true, true],
      3: [true, true, true],
      4: [false, false, false],
      5: [false, false, false],
      6: [false, false, false]
    });
    setTaxFileUploadPercent(0);
    setTaxFileUploadName(null);
    setTaxFileUploadStatus("idle");
    setHasUnsavedChanges(false);
    setSimulationAlert({
      type: "info",
      msg: isAr
        ? "تمت إعادة تشغيل سيناريو التأسيس إلى نقطة البداية (خطوة عقد الإيجار والتصريح النشط)."
        : "Setup simulation state reset safely to the active lease tenancy and spatial evaluation stage (Phase 4)."
    });
  };

  // Calculate live dynamic progress metrics
  const getProgressPercentage = () => {
    // Each completed milestone provides 20%
    // The active underway milestones progress depends on completed checklists inside it.
    let base = 0;
    milestones.forEach(m => {
      if (m.status === "Completed") {
        base += 20;
      }
    });

    // Add extra incremental score based on active checklist checked items
    const activeChecklist = completedTasks[activeStageId] || [];
    const checkedCount = activeChecklist.filter(Boolean).length;
    const itemWeight = 20 / Math.max(activeChecklist.length, 1);
    
    const incrementalProgress = checkedCount * itemWeight;
    const finalProg = Math.min(Math.round(base + incrementalProgress), 100);

    return finalProg;
  };

  const selectedMilestone = milestones.find(m => m.id === selectedMilestoneId) || milestones[3];
  const totalPercentage = getProgressPercentage();

  return (
    <div className="space-y-8 font-sans">
      
      {/* 1. Header & Live Dynamic Progress Monitor Card */}
      <div className="bg-slate-50 border border-slate-150 p-5 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
        
        {/* Abstract design elements to eliminate visual slop and look highly custom */}
        <div className="absolute top-0 right-0 w-24 h-24 bg-brand-gold/5 rounded-bl-full pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-16 h-16 bg-brand-blue/5 rounded-tr-full pointer-events-none"></div>

        <div className="space-y-2 relative z-10 w-full md:w-auto">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-gold"></span>
            <span className="text-[10px] tracking-widest font-mono font-bold text-brand-blue uppercase mr-1">
              {isAr ? "منصة رصد الخطوات الاتحادية" : "FEDERAL COMPLIANCE MONITOR"}
            </span>
            {hasUnsavedChanges ? (
              <span className="text-[8px] bg-amber-500/10 text-amber-650 border border-amber-500/25 px-2 py-0.5 rounded-full font-mono font-bold animate-pulse">
                {isAr ? "تغييرات غير محفوظة" : "Unsaved changes to sync"}
              </span>
            ) : (
              <span className="text-[8px] bg-emerald-500/10 text-emerald-600 border border-emerald-500/20 px-2 py-0.5 rounded-full font-mono font-bold">
                {isAr ? "الحالة محفوظة" : "State fully synchronized"}
              </span>
            )}
          </div>
          <h3 className="text-sm md:text-base font-bold text-brand-blue">
            {isAr ? "مستوى اكتمال تأسيس المنشأة وسجل الرخص" : "Consolidated Corporate Setup Completion State"}
          </h3>
          <p className="text-[11px] text-slate-500 max-w-lg">
            {isAr
              ? "يحتوي هذا المسار على تدفق موحد يتم تحديثه تلقائياً فور فحص المعاملات من مندوبنا والمحاضر الإلكترونية لوزارة العدل والشركاء."
              : "This timeline visualizes active state checks. Milestones register instantly following digital notary sign-offs, land lease inspections, and fee clearance receipts."}
          </p>
        </div>

        {/* Dynamic circular dial representation in standard flat beautiful CSS */}
        <div className="flex flex-col items-center justify-center bg-white border border-slate-150 p-4 rounded-xl shadow-sm text-center min-w-[160px]">
          <div className="relative flex items-center justify-center">
            {/* Simple elegant circular loader */}
            <svg className="w-16 h-16 transform -rotate-90">
              <circle
                cx="32"
                cy="32"
                r="28"
                className="stroke-slate-100"
                strokeWidth="4"
                fill="transparent"
              />
              <circle
                cx="32"
                cy="32"
                r="28"
                className="stroke-brand-gold transition-all duration-700 ease-out"
                strokeWidth="4"
                strokeDasharray={2 * Math.PI * 28}
                strokeDashoffset={2 * Math.PI * 28 * (1 - totalPercentage / 100)}
                fill="transparent"
              />
            </svg>
            <div className="absolute text-center">
              <span className="text-sm font-mono font-bold text-brand-blue block leading-none">{totalPercentage}%</span>
            </div>
          </div>
          <span className="text-[10px] uppercase font-mono font-bold text-slate-500 mt-2 tracking-wider">
            {isAr ? "تقدم ملف الشركة" : "SETUP COMPLETION"}
          </span>
        </div>
      </div>

      {/* 2. Interactive Setup Progression Timeline Stepper Widget */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Side: Stepper Progress Track */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex justify-between items-center px-1">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 font-mono">
              {isAr ? "مراحل المسار القانوني" : "PROCESS STAGES & MILESTONES"}
            </h4>
            <span className="text-[9px] bg-brand-blue/5 text-brand-blue border border-brand-blue/10 px-2.5 py-0.5 rounded font-mono font-bold">
              {isAr ? `${activeStageId} من أصل ${milestones.length} نشط` : `Stage ${activeStageId} of ${milestones.length} Active`}
            </span>
          </div>

          <div className="space-y-3 relative before:absolute before:left-6 before:top-6 before:bottom-6 before:w-0.5 before:bg-slate-100 pl-1">
            {milestones.map((step) => {
              const isCompleted = step.status === "Completed" || step.id < activeStageId;
              const isUnderway = step.id === activeStageId;
              const isPending = step.id > activeStageId;
              const isCurrentlySelected = selectedMilestoneId === step.id;

              return (
                <button
                  id={`milestone_step_trigger_${step.id}`}
                  key={step.id}
                  onClick={() => setSelectedMilestoneId(step.id)}
                  className={`w-full text-left flex items-start gap-4 p-3 rounded-xl border transition-all duration-300 relative ${
                    isCurrentlySelected
                      ? "bg-white border-brand-gold ring-1 ring-brand-gold/30 shadow-md transform translate-x-1"
                      : "bg-white border-slate-150 hover:bg-slate-50/70"
                  }`}
                >
                  {/* Step status mark circle */}
                  <div className={`mt-0.5 w-6 h-6 rounded-full border flex items-center justify-center text-[10px] font-bold z-10 shrink-0 transition-colors ${
                    isCompleted
                      ? "bg-brand-blue border-brand-blue text-white"
                      : isUnderway
                      ? "bg-brand-gold border-brand-gold text-brand-blue animate-pulse"
                      : "bg-slate-55 shadow-inner border-slate-200 text-slate-400"
                  }`}>
                    {isCompleted ? <Check size={11} strokeWidth={3} /> : step.id}
                  </div>

                  {/* Step content */}
                  <div className="flex-grow space-y-1">
                    <div className="flex justify-between items-start gap-2">
                      <h5 className="text-xs font-bold text-brand-blue font-sans">
                        {isAr ? step.titleAr : step.titleEn}
                      </h5>
                      <div className="flex items-center gap-1.5 shrink-0">
                        {/* Dynamic Status Badge for step 5 (Financial Audit) */}
                        {step.id === 5 && (
                          <span className={`text-[8px] font-mono px-2 py-0.5 rounded font-bold uppercase transition-all duration-300 ${
                            taxFileUploadStatus === "success"
                              ? "bg-emerald-55/90 text-emerald-600 border border-emerald-500/20"
                              : taxFileUploadStatus === "uploading"
                              ? "bg-amber-500/10 text-amber-600 border border-amber-500/20 animate-pulse"
                              : "bg-slate-100 text-slate-450 border border-slate-200"
                          }`}>
                            {isAr 
                              ? (taxFileUploadStatus === "success" ? "تم التحقق الضريبي" : taxFileUploadStatus === "uploading" ? "جاري الفحص..." : "بانتظار الإقرار")
                              : (taxFileUploadStatus === "success" ? "Tax Approved" : taxFileUploadStatus === "uploading" ? "Scanning..." : "Awaiting File")}
                          </span>
                        )}
                        <span className={`text-[8px] font-mono px-2 py-0.5 rounded font-bold uppercase ${
                          isCompleted
                            ? "bg-emerald-500/10 text-emerald-600"
                            : isUnderway
                            ? "bg-brand-gold/10 text-brand-blue border border-brand-gold/25"
                            : "bg-slate-100 text-slate-400"
                        }`}>
                          {isAr 
                            ? (isCompleted ? "مكتمل" : isUnderway ? "قيد المعالجة" : "انتظار_")
                            : (isCompleted ? "Completed" : isUnderway ? "Underway" : "Pending")}
                        </span>
                      </div>
                    </div>
                    <p className="text-[10px] text-slate-500 leading-tight">
                      {isAr ? step.descAr : step.descEn}
                    </p>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[9px] font-mono text-slate-400">
                      <span className="flex items-center gap-1">
                        <Building2 size={10} />
                        {isAr ? step.authorityAr : step.authorityEn}
                      </span>
                      <span>•</span>
                      <div 
                        className="relative inline-block z-20"
                        onMouseEnter={() => setHoveredMilestoneId(step.id)}
                        onMouseLeave={() => setHoveredMilestoneId(null)}
                        onTouchStart={() => setHoveredMilestoneId(hoveredMilestoneId === step.id ? null : step.id)}
                      >
                        <span className="flex items-center gap-1 cursor-help hover:text-brand-gold text-slate-450 transition-colors font-semibold bg-slate-50 border border-slate-150 px-1.5 py-0.5 rounded-md">
                          <Clock size={10} className="text-brand-gold" />
                          <span>{isAr ? step.daysAr : step.daysEn}</span>
                          <HelpCircle size={9} className="text-slate-400 shrink-0" />
                        </span>

                        <AnimatePresence>
                          {hoveredMilestoneId === step.id && (
                            <motion.div
                              initial={{ opacity: 0, y: 8, scale: 0.96 }}
                              animate={{ opacity: 1, y: 0, scale: 1 }}
                              exit={{ opacity: 0, y: 8, scale: 0.96 }}
                              transition={{ duration: 0.12, ease: "easeOut" }}
                              className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2.5 w-64 p-3 bg-slate-900 border border-slate-750 text-slate-100 rounded-xl shadow-2xl text-left pointer-events-none"
                            >
                              <div className="space-y-1.5 font-sans leading-relaxed">
                                <div className="flex items-center justify-between border-b border-white/5 pb-1">
                                  <span className="text-[10px] font-bold text-brand-gold flex items-center gap-1 uppercase tracking-wider font-mono">
                                    <Clock size={11} />
                                    {isAr ? "الجدول المتوقع" : "Expected Frame"}
                                  </span>
                                  <span className="text-[8px] font-bold bg-white/15 px-1.5 py-0.5 rounded text-white font-mono uppercase">
                                    {isAr ? "فحص الامتثال" : "Compliance Audit"}
                                  </span>
                                </div>
                                <p className="text-[10px] text-slate-300 font-sans">
                                  {isAr ? milestoneTooltips[step.id]?.ar : milestoneTooltips[step.id]?.en}
                                </p>
                              </div>
                              <div className="absolute top-full left-1/2 -translate-x-1/2 -mt-1 w-2 h-2 rotate-45 bg-slate-900 border-r border-b border-slate-750"></div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Side: Step Audit Detail Board */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-slate-900 text-white rounded-2xl border-2 border-slate-800 p-5 space-y-5 relative overflow-hidden shadow-lg">
            
            {/* Selected Heading */}
            <div className="flex justify-between items-start border-b border-white/10 pb-4">
              <div className="space-y-1">
                <span className="text-[9px] font-mono font-bold text-brand-gold tracking-widest uppercase block">
                  {isAr ? `تفتيش المرحلة رقم ${selectedMilestone.id}` : `AUDIT DETAILS • STAGE ${selectedMilestone.id}`}
                </span>
                <h4 className="text-xs font-bold text-white font-display">
                  {isAr ? selectedMilestone.titleAr : selectedMilestone.titleEn}
                </h4>
              </div>

              {/* Status color indicator */}
              <div className="flex items-center gap-1.5 text-right shrink-0">
                {selectedMilestone.id === 5 && (
                  <span className={`text-[9px] font-mono px-2 py-1 rounded font-extrabold uppercase transition-all duration-300 ${
                    taxFileUploadStatus === "success"
                      ? "bg-emerald-500/20 text-emerald-405 border border-emerald-500/30"
                      : taxFileUploadStatus === "uploading"
                      ? "bg-amber-500/20 text-amber-400 border border-amber-500/30 animate-pulse"
                      : "bg-slate-800 text-slate-405 border border-slate-700/55"
                  }`}>
                    {isAr 
                      ? (taxFileUploadStatus === "success" ? "تم التحقق" : taxFileUploadStatus === "uploading" ? "جاري الفحص" : "بانتظار الإقرار")
                      : (taxFileUploadStatus === "success" ? "Audit Approved" : taxFileUploadStatus === "uploading" ? "Scanning" : "Awaiting File")}
                  </span>
                )}
                <span className={`text-[9px] font-mono px-2 py-1 rounded font-extrabold uppercase ${
                  selectedMilestone.status === "Completed" || selectedMilestone.id < activeStageId
                    ? "bg-emerald-500 text-white"
                    : selectedMilestone.id === activeStageId
                    ? "bg-brand-gold text-brand-blue font-black"
                    : "bg-slate-800 text-slate-400"
                }`}>
                  {isAr 
                    ? (selectedMilestone.status === "Completed" || selectedMilestone.id < activeStageId ? "معتمد" : selectedMilestone.id === activeStageId ? "نشط حالياً" : "غير منجز_")
                    : (selectedMilestone.status === "Completed" || selectedMilestone.id < activeStageId ? "Approved" : selectedMilestone.id === activeStageId ? "Underway" : "Pending")}
                </span>
              </div>
            </div>

            {/* Quick Context Fact */}
            <div className="space-y-2">
              <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block">
                {isAr ? "دواعي الهيكل المطبّق" : "REGULATORY RATIONALE / SUMMARY"}
              </span>
              <p className="text-[11px] text-slate-300 leading-relaxed bg-white/5 p-3 rounded-lg border border-white/5">
                {isAr ? selectedMilestone.detailsAr : selectedMilestone.detailsEn}
              </p>
            </div>

            {/* Interactive requirement checkboxes */}
            <div className="space-y-3">
              <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block">
                {isAr ? "بنود الالتزام وتدقيق النخبة" : "Required Milestone Pre-Requisitions"}
              </span>

              <div className="space-y-2">
                {(isAr ? selectedMilestone.requirementsAr : selectedMilestone.requirementsEn).map((req, idx) => {
                  const isChecked = completedTasks[selectedMilestone.id]?.[idx] ?? false;
                  const canCheck = selectedMilestone.id === activeStageId;
                  
                  return (
                    <button
                      id={`req_checklist_item_${selectedMilestone.id}_${idx}`}
                      key={idx}
                      disabled={!canCheck}
                      onClick={() => toggleTask(selectedMilestone.id, idx)}
                      className={`w-full text-left p-2.5 rounded-lg border flex items-center gap-3 transition-colors ${
                        isChecked 
                          ? "bg-slate-850/50 border-emerald-500/35 text-slate-300" 
                          : canCheck
                          ? "bg-slate-950 border-brand-gold/15 hover:border-brand-gold text-slate-200 cursor-pointer"
                          : "bg-slate-950 border-slate-800 text-slate-500 cursor-not-allowed"
                      }`}
                    >
                      <div className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                        isChecked 
                          ? "bg-emerald-500 border-emerald-500 text-white" 
                          : "border-slate-600"
                      }`}>
                        {isChecked && <Check size={10} strokeWidth={4} />}
                      </div>
                      <span className="text-[10px] leading-tight font-sans">
                        {req}
                      </span>
                    </button>
                  );
                })}
              </div>

              {selectedMilestone.id === activeStageId && (
                <span className="text-[9px] text-brand-gold/80 block italic pl-1 font-sans">
                  {isAr 
                    ? "* بصفتك شريكاً، اضغط لتأكيد إنجاز البنود أعلاه لتسريع فحص الهيئات رقمياً."
                    : "* Direct Executive Access: Click items above to clear pending compliance requirements."}
                </span>
              )}
            </div>

            {/* Custom Interactive Simulated Tax Statement Upload Panel for Phase 5 */}
            {selectedMilestone.id === 5 && (
              <div className="space-y-3 pt-3 border-t border-white/10">
                <span className="text-[10px] font-mono text-brand-gold uppercase tracking-wider block">
                  {isAr ? "مركز تحميل الإقرارات الضريبية المحاكاة" : "Simulated Tax Statement Upload Hub"}
                </span>

                {taxFileUploadStatus === "idle" && (
                  <div
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                    onClick={handleButtonClick}
                    className={`border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition-all ${
                      isDragging 
                        ? "border-brand-gold bg-brand-gold/10 text-white" 
                        : "border-slate-700 hover:border-brand-gold/50 bg-slate-950 text-slate-350"
                    }`}
                  >
                    <input 
                      type="file" 
                      ref={fileInputRef} 
                      className="hidden" 
                      accept=".pdf,.csv,.xlsx,.doc,.docx"
                      onChange={handleFileChange}
                    />
                    <UploadCloud size={32} className="mx-auto mb-2 text-brand-gold/70 animate-bounce" />
                    <p className="text-xs font-bold text-slate-200">
                      {isAr ? "اسحب وأفلت ملف كشف الحساب الضريبي هنا" : "Drag & drop Tax Statement / Audit history here"}
                    </p>
                    <p className="text-[10px] text-slate-500 mt-1">
                      {isAr ? "أو اضغط لتصفح الملفات المحلية (ملف محاكى .pdf, .xlsx, .csv)" : "or click to browse local files (simulated .pdf, .xlsx, .csv)"}
                    </p>
                  </div>
                )}

                {taxFileUploadStatus === "uploading" && (
                  <div className="bg-slate-950 border border-slate-800 p-4 rounded-xl space-y-3">
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-slate-350 font-mono flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-brand-gold animate-ping"></span>
                        {isAr ? "جاري فحص وتشفير البيانات..." : "Uploading & screening security signature..."}
                      </span>
                      <span className="text-brand-gold font-mono font-bold">{taxFileUploadPercent}%</span>
                    </div>
                    <div className="w-full bg-slate-900 h-2 rounded-full overflow-hidden">
                      <div 
                        className="bg-brand-gold h-fit min-h-full transition-all duration-150 ease-out"
                        style={{ width: `${taxFileUploadPercent}%` }}
                      ></div>
                    </div>
                    <p className="text-[10px] font-mono text-slate-500 truncate">{taxFileUploadName}</p>
                  </div>
                )}

                {taxFileUploadStatus === "success" && (
                  <div className="bg-slate-950 border border-emerald-500/30 p-4 rounded-xl space-y-3">
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-emerald-400 font-sans font-bold flex items-center gap-1.5">
                        <Check size={14} className="text-emerald-400 font-bold bg-emerald-500/10 p-0.5 rounded-full" />
                        {isAr ? "تم الرفع وقبول التدقيق المالي!" : "Tax Statement Approved & Audited!"}
                      </span>
                      <button 
                        onClick={() => {
                          setTaxFileUploadStatus("idle");
                          setTaxFileUploadName(null);
                        }}
                        className="text-[9px] font-mono text-slate-400 hover:text-white uppercase"
                      >
                        [ {isAr ? "رفع ملف آخر" : "Re-upload"} ]
                      </button>
                    </div>
                    <div className="flex items-center gap-3 bg-slate-900 p-2 rounded-lg border border-slate-850">
                      <FileText size={16} className="text-brand-gold" />
                      <div className="overflow-hidden flex-grow">
                        <p className="text-[10px] font-mono text-slate-300 truncate leading-none">{taxFileUploadName}</p>
                        <span className="text-[8px] font-mono text-slate-500">{isAr ? "مصدق رقمياً • التوقيع الحكومي نشط" : "Authenticated • Digital FTA Ledger Signature Active"}</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Document Drawer Attached */}
            <div className="space-y-3 pt-1 border-t border-white/5">
              <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block">
                {isAr ? "مستندات المعاملة المؤرشفة" : "Archived Stage Documents"}
              </span>

              <div className="space-y-2">
                {selectedMilestone.documents.map((doc, idx) => (
                  <div 
                    key={idx} 
                    className="flex justify-between items-center p-2.5 bg-slate-950 border border-slate-850 rounded-lg text-xs"
                  >
                    <div className="flex items-center gap-2 max-w-[70%]">
                      <FileText size={13} className="text-brand-gold shrink-0" />
                      <span className="text-[10px] font-mono text-slate-300 truncate" title={doc.name}>
                        {doc.name}
                      </span>
                    </div>

                    {doc.isUploaded || selectedMilestone.id < activeStageId ? (
                      <button
                        id={`dl_btn_${selectedMilestone.id}_${idx}`}
                        onClick={() => {
                          alert(isAr 
                            ? `جاري تحميل ${doc.name} بشكل آمن من مستودع الملفات المشفر.` 
                            : `Downloading encrypted document ${doc.name} securely...`);
                        }}
                        className="p-1 px-2.5 rounded bg-white/10 hover:bg-white/20 text-brand-gold flex items-center gap-1 font-mono text-[9px] transition cursor-pointer"
                        title="Download secure copy"
                      >
                        <Download size={10} />
                        {isAr ? "تحميل" : "Grab"}
                      </button>
                    ) : (
                      <button
                        id={`upload_sim_btn_${selectedMilestone.id}_${idx}`}
                        onClick={() => {
                          toggleTask(selectedMilestone.id, idx % 3);
                          alert(isAr 
                            ? "تمت محاكاة رفع ومطابقة المستند المطلوب بنجاح على خواديم الهيئة." 
                            : "Simulated document upload: Staged and synchronized with ministerial PRO ledger.");
                        }}
                        className="p-1 px-2 text-[9px] rounded bg-brand-gold/20 text-brand-gold hover:bg-brand-gold hover:text-brand-blue font-mono transition flex items-center gap-1 cursor-pointer"
                      >
                        <UploadCloud size={10} />
                        {isAr ? "رفع مستند" : "Stage File"}
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Financial requirements for step */}
            <div className="flex justify-between items-center p-3 bg-brand-blue/30 border border-brand-gold/10 rounded-xl text-xs">
              <div className="flex items-center gap-1.5 font-sans">
                <Coins size={14} className="text-brand-gold" />
                <span className="text-slate-300 text-[10px] font-mono font-bold">{isAr ? "سندات ومصروفات حكومية:" : "State Tariff / Fee:"}</span>
              </div>
              <strong className="text-brand-gold text font-mono">
                {isAr ? selectedMilestone.costAr : selectedMilestone.costEn}
              </strong>
            </div>

          </div>
        </div>
      </div>

      {/* 2.5. SYSTEMATIC SETUP DOCUMENTS TRACKER & CHECKLIST */}
      <div id="required_documents_checklist_block" className="bg-slate-50 border border-slate-200 rounded-2xl p-6 space-y-6 relative overflow-hidden">
        
        {/* Abstract background elements */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-brand-blue/5 rounded-bl-full pointer-events-none"></div>

        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-5">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-brand-gold"></span>
              <span className="text-[10px] tracking-widest font-mono font-bold text-brand-blue uppercase">
                {isAr ? "مدقق الملفات ومستندات الترخيص" : "REGULATORY ARCHIVE & DOCUMENT CHECKLIST"}
              </span>
            </div>
            <h3 className="text-sm md:text-base font-bold text-brand-blue font-display">
              {isAr ? "قائمة المستندات والملفات المطلوبة للتأسيس" : "Essential Business Setup Required Documents Checklist"}
            </h3>
            <p className="text-[11px] text-slate-500 max-w-2xl">
              {isAr
                ? "قائمة ذكية وشاملة لمطابقة الأوراق الرسمية اللازمة في كافة مراحل الدائرة الاقتصادية وهيئة الضرائب وبنوك الإمارات."
                : "A unified tracking framework of necessary identity and operational documents for your DET license, FTA tax file, and banking compliance."}
            </p>
          </div>

          {/* Quick Stats Metrics */}
          {(() => {
            const totalDocs = docChecklist.length;
            const completedCount = docChecklist.filter(d => d.status === "verified" || d.status === "uploaded").length;
            const pct = Math.round((completedCount / totalDocs) * 100);

            return (
              <div className="bg-white border border-slate-200 p-4 rounded-xl shadow-sm flex items-center gap-4 min-w-[220px] shrink-0">
                <div className="flex-grow space-y-1 text-left">
                  <span className="text-[9px] font-mono font-bold text-slate-400 uppercase tracking-wider block">
                    {isAr ? "اكتمال المستندات" : "DOCS COMPLIANCE"}
                  </span>
                  <div className="flex items-baseline gap-1">
                    <span className="text-xl font-mono font-black text-brand-blue">{completedCount}</span>
                    <span className="text-xs text-slate-400">/ {totalDocs}</span>
                    <span className="text-[10px] ml-1.5 text-emerald-600 font-bold font-mono">({pct}%)</span>
                  </div>
                  {/* Small flat progress slider */}
                  <div className="w-full bg-slate-150 h-1.5 rounded-full overflow-hidden">
                    <div 
                      className="bg-brand-gold h-fit min-h-full transition-all duration-500" 
                      style={{ width: `${pct}%` }}
                    ></div>
                  </div>
                </div>
                <div className="bg-brand-blue/5 text-brand-blue p-2.5 rounded-lg shrink-0">
                  <ShieldCheck size={20} className="text-brand-gold" />
                </div>
              </div>
            );
          })()}
        </div>

        {/* Category Filters Control */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
          <div className="flex flex-wrap gap-1 bg-slate-200/50 p-1 rounded-lg">
            {[
              { id: "all", labelEn: "All Required Docs", labelAr: "كل الملفات المطلوبة" },
              { id: "personal", labelEn: "Personal Identity", labelAr: "الهوية الشخصية" },
              { id: "corporate", labelEn: "Corporate & Structure", labelAr: "المنشأة والنشاط" },
              { id: "compliance", labelEn: "Compliance & Audits", labelAr: "الامتثال والضرائب" }
            ].map(tab => (
              <button
                id={`doc_filter_tab_${tab.id}`}
                key={tab.id}
                onClick={() => setDocFilter(tab.id as any)}
                className={`px-3 py-1.5 rounded-md font-sans text-[11px] font-bold transition cursor-pointer ${
                  docFilter === tab.id
                    ? "bg-brand-blue text-white shadow-sm"
                    : "text-slate-600 hover:bg-slate-150 hover:text-brand-blue"
                }`}
              >
                {isAr ? tab.labelAr : tab.labelEn}
              </button>
            ))}
          </div>

          <div className="text-[10px] font-mono text-slate-500 leading-none">
            {isAr ? "* اضغط لتعديل حالة أي مستند في السجل المكتبي رقمياً" : "* Click status badge or check button to instantly change filing compliance status"}
          </div>
        </div>

        {/* Documents Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {docChecklist
            .filter(doc => docFilter === "all" || doc.category === docFilter)
            .map(doc => {
              const isUploading = docUploadingId === doc.id;
              
              return (
                <div 
                  key={doc.id}
                  id={`doc_checklist_card_${doc.id}`}
                  className={`bg-white rounded-xl border transition-all duration-300 flex flex-col justify-between overflow-hidden shadow-sm hover:shadow-md ${
                    doc.status === "verified"
                      ? "border-emerald-500/20 ring-1 ring-emerald-500/5 bg-gradient-to-b from-white to-emerald-50/5"
                      : doc.status === "uploaded"
                      ? "border-amber-500/25 bg-gradient-to-b from-white to-amber-50/5"
                      : "border-slate-200"
                  }`}
                >
                  {/* Card Content & Meta */}
                  <div className="p-4 space-y-3 flex-grow text-left">
                    <div className="flex justify-between items-start gap-2">
                       <span className={`text-[8px] tracking-wide font-mono font-bold uppercase px-2 py-0.5 rounded-full ${
                        doc.category === "personal" 
                          ? "bg-sky-50 text-sky-600 border border-sky-100"
                          : doc.category === "corporate"
                          ? "bg-indigo-50 text-indigo-600 border border-indigo-100"
                          : "bg-purple-50 text-purple-600 border border-purple-100"
                      }`}>
                        {doc.category === "personal" && (isAr ? "بيان هوية شخصية" : "Personal ID")}
                        {doc.category === "corporate" && (isAr ? "ملفات منشأة" : "Corporate Office")}
                        {doc.category === "compliance" && (isAr ? "تدقيق امتثال" : "Compliance Tax")}
                      </span>

                      {/* Interactive Custom Status Badge */}
                      <button
                        id={`doc_toggle_badge_${doc.id}`}
                        onClick={() => toggleDocChecklistStatus(doc.id)}
                        className={`text-[8px] font-mono font-black uppercase px-2 py-0.5 rounded border transition-all flex items-center gap-1 cursor-pointer ${
                          doc.status === "verified"
                            ? "bg-emerald-500/10 text-emerald-650 border-emerald-500/20 hover:bg-emerald-500/20"
                            : doc.status === "uploaded"
                            ? "bg-amber-500/10 text-amber-650 border-amber-500/20 hover:bg-amber-500/20"
                            : "bg-slate-100 text-slate-450 border-slate-200 hover:bg-slate-150"
                        }`}
                        title="Click to cycle status"
                      >
                        <span className={`w-1 h-1 rounded-full ${
                          doc.status === "verified"
                            ? "bg-emerald-500"
                            : doc.status === "uploaded"
                            ? "bg-amber-550 animate-pulse"
                            : "bg-slate-400"
                        }`}></span>
                        {isAr ? (
                          doc.status === "verified" ? "معتمد ومصدّق" : doc.status === "uploaded" ? "قيد المراجعة" : "قيد التجهيز"
                        ) : (
                          doc.status === "verified" ? "Verified" : doc.status === "uploaded" ? "Under Review" : "Awaiting"
                        )}
                      </button>
                    </div>

                    <div className="space-y-1">
                      <div className="flex items-center justify-between gap-2">
                        <h4 className="text-xs font-bold text-brand-blue font-sans line-clamp-1 flex-grow">
                          {isAr ? doc.nameAr : doc.nameEn}
                        </h4>
                        
                        {/* Interactive Informative Tooltip */}
                        <div 
                          className="relative inline-block"
                          onMouseEnter={() => setHoveredDocId(doc.id)}
                          onMouseLeave={() => setHoveredDocId(null)}
                          onTouchStart={() => setHoveredDocId(hoveredDocId === doc.id ? null : doc.id)}
                        >
                          <button
                            id={`doc_info_trigger_${doc.id}`}
                            className="bg-slate-100 hover:bg-brand-gold/10 text-slate-400 hover:text-brand-gold p-1 rounded-full transition-colors cursor-help flex items-center justify-center shrink-0"
                            title={isAr ? "دواعي المتطلب" : "View Regulatory Purpose"}
                          >
                            <HelpCircle size={11} />
                          </button>

                          <AnimatePresence>
                            {hoveredDocId === doc.id && (
                              <motion.div
                                initial={{ opacity: 0, y: 6, scale: 0.95 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0, y: 6, scale: 0.95 }}
                                transition={{ duration: 0.12, ease: "easeOut" }}
                                className="absolute bottom-full right-0 mb-2 w-72 md:w-80 p-3 bg-slate-900 border border-slate-750 text-slate-150 rounded-xl shadow-2xl text-left pointer-events-none z-50 text-[10px] space-y-2 font-sans"
                              >
                                <div className="space-y-2">
                                  {/* Tooltip Header */}
                                  <div className="flex items-center justify-between border-b border-white/5 pb-1.5 gap-2">
                                    <span className="text-[9px] font-bold text-brand-gold flex items-center gap-1 uppercase tracking-wider font-mono">
                                      <Lightbulb size={11} className="text-brand-gold shrink-0" />
                                      {isAr ? "دواعي المتطلب البرمجي" : "REGULATORY PURPOSE"}
                                    </span>
                                    <span className="text-[8px] font-bold bg-white/10 px-1.5 py-0.5 rounded text-slate-300 font-mono uppercase tracking-wide shrink-0">
                                      {isAr ? "دليل التشكيل" : "Formation Guide"}
                                    </span>
                                  </div>
                                  
                                  {/* Why is it required */}
                                  <div className="space-y-0.5">
                                    <span className="text-white font-bold block">{isAr ? "لماذا هو مطلوب؟" : "Why is it required?"}</span>
                                    <p className="text-slate-300 leading-normal font-sans">
                                      {isAr ? doc.rationaleArWhy : doc.rationaleEnWhy}
                                    </p>
                                  </div>

                                  {/* What is it used for */}
                                  <div className="space-y-0.5 border-t border-white/5 pt-1.5">
                                    <span className="text-white font-bold block">{isAr ? "فيمَ يُستخدم؟" : "What is it used for?"}</span>
                                    <p className="text-slate-300 leading-normal font-sans">
                                      {isAr ? doc.rationaleArUsedFor : doc.rationaleEnUsedFor}
                                    </p>
                                  </div>
                                </div>
                                <div className="absolute top-full right-2 -mt-1 w-2 h-2 rotate-45 bg-slate-900 border-r border-b border-slate-750"></div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      </div>
                      
                      <p className="text-[10px] text-slate-500 leading-normal line-clamp-2 h-8">
                        {isAr ? doc.descAr : doc.descEn}
                      </p>
                    </div>

                    {/* Meta Required-For Indicator */}
                    <div className="flex items-center gap-1 text-[9px] text-slate-400 font-medium">
                      <span className="font-mono text-[8px] uppercase tracking-wider">{isAr ? "مرتبط بالتالي:" : "Required for"}:</span>
                      <span className="text-brand-blue/85 font-sans truncate" title={isAr ? doc.requiredForAr : doc.requiredForEn}>
                        {isAr ? doc.requiredForAr : doc.requiredForEn}
                      </span>
                    </div>

                    {/* Display local file name if any */}
                    {doc.fileName && (
                      <div className="flex items-center gap-1.5 p-1 px-2 rounded bg-slate-50 border border-slate-150 text-[9px] font-mono text-slate-650 truncate">
                        <FileText size={10} className="text-brand-gold shrink-0" />
                        <span className="truncate">{doc.fileName}</span>
                      </div>
                    )}
                  </div>

                  {/* Card Bottom Controls (Actions) */}
                  <div className="bg-slate-50 border-t border-slate-100 px-4 py-2 flex items-center justify-between text-[10px] min-h-[44px]">
                    {isUploading ? (
                      <div className="w-full space-y-1.5">
                        <div className="flex justify-between items-center text-[8px] font-mono leading-none">
                          <span className="text-brand-blue font-bold tracking-wide">{isAr ? "جاري الرفع والتشخيص..." : "Uploading Simulated file..."}</span>
                          <span className="text-brand-gold font-bold">{docUploadingProgress}%</span>
                        </div>
                        <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                          <div 
                            className="bg-brand-gold h-fit min-h-full transition-all duration-150" 
                            style={{ width: `${docUploadingProgress}%` }}
                          ></div>
                        </div>
                      </div>
                    ) : (
                      <>
                        {doc.status === "verified" ? (
                          <div className="flex items-center justify-between w-full">
                            <span className="text-[9px] font-sans font-bold text-emerald-600 flex items-center gap-1">
                              <Check size={11} className="bg-emerald-500/10 p-0.5 rounded-full text-emerald-600" strokeWidth={3} />
                              {isAr ? "تم إتمام التدقيق بنجاح" : "Compliance Seal Active"}
                            </span>
                            <button
                              id={`doc_reset_btn_${doc.id}`}
                              onClick={() => resetDocChecklistItem(doc.id)}
                              className="text-[9px] font-mono text-slate-400 hover:text-slate-650 uppercase font-semibold block underline cursor-pointer"
                            >
                              {isAr ? "حذف الملف" : "Reset File"}
                            </button>
                          </div>
                        ) : (
                          <>
                            {/* Left Side Action: Download template / Info */}
                            <button
                              id={`doc_download_template_${doc.id}`}
                              onClick={() => {
                                alert(isAr 
                                  ? `جاري تحميل المسودة الموثقة لـ: ${doc.nameAr}` 
                                  : `Downloading formal document draft model for: ${doc.nameEn}`);
                              }}
                              className="text-[9px] font-mono font-bold text-brand-blue/80 hover:text-brand-blue flex items-center gap-0.5 cursor-pointer hover:underline"
                            >
                              <Download size={10} />
                              {isAr ? "تحميل نموذج" : "Get Draft"}
                            </button>

                            {/* Right Side Action: Simulated upload or Manual Check */}
                            <div className="flex items-center gap-1.5">
                              <button
                                id={`doc_upload_btn_${doc.id}`}
                                onClick={() => {
                                  const demoNames: Record<string, string> = {
                                    cv: "Resume_Executive_Director_signed.pdf",
                                    biz_plan: "One_Page_EliteCore_BusinessPlan_2026.pdf",
                                    address_proof: "DEWA_Utility_Bill_Active_Registered.pdf",
                                    lease_draft: "Ejari_Tenancy_Dubai_Silicon_Oasis_LOB.pdf",
                                    ubo_form: "FTA_Ultimate_Beneficial_Owner_Signed_UBO.pdf"
                                  };
                                  handleDocChecklistUpload(doc.id, demoNames[doc.id] || "Staged_Legal_Document.pdf");
                                }}
                                className="p-1 px-2.5 rounded bg-brand-gold/10 hover:bg-brand-gold text-brand-gold hover:text-brand-blue font-mono font-bold text-[9px] transition cursor-pointer flex items-center gap-1 border border-brand-gold/20"
                              >
                                <UploadCloud size={10} />
                                {isAr ? "رفع تجريبي" : "Simulate Up"}
                              </button>
                              
                              <button
                                id={`doc_check_manual_btn_${doc.id}`}
                                onClick={() => toggleDocChecklistStatus(doc.id)}
                                className="p-1.5 rounded bg-slate-200 text-slate-500 hover:bg-emerald-500 hover:text-white transition cursor-pointer"
                                title={isAr ? "تحديد كمعتمد فوراً" : "Mark verified immediately"}
                              >
                                <Check size={11} strokeWidth={3} />
                              </button>
                            </div>
                          </>
                        )}
                      </>
                    )}
                  </div>
                </div>
              );
            })}
        </div>
      </div>

      {/* 3. Boardroom Interactive Simulator Control Panel */}
      <div className="bg-white rounded-2xl border border-brand-gold/25 p-5 shadow-sm space-y-4 relative overflow-hidden">
        <div className="absolute top-0 right-0 h-1.5 left-0 bg-gradient-to-r from-brand-blue via-brand-gold to-brand-blue"></div>
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div className="space-y-1">
            <h4 className="text-xs font-bold text-brand-blue uppercase flex items-center gap-1.5 font-display">
              <Sparkles className="text-brand-gold" size={14} />
              {isAr ? "لوحة التحكم ومحاكاة موافقات الجهات الحكومية" : "Interactive Partner Simulation Desk"}
            </h4>
            <p className="text-[10px] text-slate-500 leading-relaxed font-sans max-w-2xl">
              {isAr
                ? "قنوات تيسير المعاملات لدى 'إيليت كور أدفايزري' مفعّلة في الخلفية. يمكنك تخطي ومحاكاة مراحل الالتزام وإنجاز التراخيص لرؤية التغيير في التوطين، والملفات والرسائل."
                : "Elite Core liaison channels are fully live. Simulate instant ministerial clearances, Notary signatures, lease inspections, and fee settlements to see how compliance logs update."}
            </p>
          </div>

          <div className="flex flex-wrap gap-2 shrink-0">
            <button
              id="reset_timeline_sim_btn"
              onClick={handleResetSimulation}
              className="px-3 py-1.5 rounded-lg border border-slate-200 text-slate-650 hover:bg-slate-50 font-mono text-[10px] uppercase font-bold transition cursor-pointer"
            >
              {isAr ? "إعادة تهيئة" : "Reset Demo"}
            </button>

            {hasUnsavedChanges && (
              <button
                id="save_timeline_progress_btn"
                disabled={isSavingToServer}
                onClick={handleSaveToServer}
                className={`px-3 py-1.5 rounded-lg font-mono text-[10px] uppercase font-bold flex items-center gap-1.5 border transition cursor-pointer ${
                  isSavingToServer
                    ? "bg-slate-100 border-slate-200 text-slate-400"
                    : "bg-emerald-50 text-emerald-700 border-emerald-250 hover:bg-emerald-100"
                }`}
              >
                <UploadCloud size={11} className={isSavingToServer ? "animate-bounce" : ""} />
                <span>{isSavingToServer ? (isAr ? "جاري الحفظ..." : "Saving...") : (isAr ? "حفظ التغييرات" : "Save to Server")}</span>
              </button>
            )}
            
            {activeStageId <= milestones.length && (
              <button
                id="advance_timeline_sim_btn"
                onClick={handleSimulateApproval}
                className="px-4 py-1.5 rounded-lg bg-brand-blue text-white hover:bg-brand-slate font-mono text-[10px] uppercase font-bold flex items-center gap-1.5 shadow transition cursor-pointer"
              >
                {activeStageId === milestones.length ? (
                  <>
                    <span>{isAr ? "سداد الرسوم والطباعة" : "Settle Fee & Issue License"}</span>
                  </>
                ) : (
                  <>
                    <span>{isAr ? `تجاوز واعتماد المرحلة ${activeStageId}` : `Authorize Stage ${activeStageId} Approval`}</span>
                    <ArrowRight size={11} />
                  </>
                )}
              </button>
            )}
          </div>
        </div>

        {/* Live Simulation Alarm Notification Desk */}
        <AnimatePresence mode="wait">
          {simulationAlert && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className={`p-3.5 rounded-xl text-xs flex items-start gap-2.5 font-sans ${
                simulationAlert.type === "success" 
                  ? "bg-emerald-50 text-emerald-800 border border-emerald-250"
                  : "bg-brand-blue/5 text-brand-blue border border-brand-blue/15"
              }`}
            >
              {simulationAlert.type === "success" ? (
                <ShieldCheck className="text-emerald-500 shrink-0 mt-0.5" size={15} />
              ) : (
                <Lightbulb className="text-brand-gold shrink-0 mt-0.5" size={15} />
              )}
              <div className="space-y-0.5 flex-grow">
                <strong className="block font-bold">
                  {isAr ? "إشعار نظام تيسير المعاملات:" : "Federal Advisory Notification:"}
                </strong>
                <p className="leading-relaxed ">{simulationAlert.msg}</p>
              </div>
              <button 
                onClick={() => setSimulationAlert(null)}
                className="text-[9px] font-bold font-mono opacity-60 hover:opacity-100 uppercase"
              >
                [ {isAr ? "إخفاء" : "Dismiss"} ]
              </button>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}
