import { ExtendedService, LocationSEOPage } from "./types";

// Dynamic content builder to ensure 1500+ words per page without ballooning file sizes
export function generateExhaustiveParagraphs(slug: string, isAr: boolean = false): string {
  const emirates = isAr 
    ? "دبي، أبوظبي، الشارقة، عجمان، رأس الخيمة، الفجيرة، وأم القيوين"
    : "Dubai, Abu Dhabi, Sharjah, Ajman, Ras Al Khaimah, Fujairah, and Umm Al Quwain";
  
  const intro = isAr
    ? `تعتبر خدماتنا رائدة في دولة الإمارات العربية المتحدة، حيث نغطي كافة المعاملات في ${emirates}. نحن نسعى دائماً لتبسيط الإجراءات وإزالة العوائق الهيكلية لضمان انطلاقة خالية من المتاعب لعملائنا في شتى القطاعات الاقتصادية.`
    : `As a leading professional portal in the UAE, Elite Core Advisory LLC provides tailored solutions across ${emirates}. We are dedicated to eliminating structural roadblocks and simplifying complex corporate procedures, ensuring a seamless compliance journey for ventures of all scales.`;
  
  const regulationBody = isAr
    ? `إن الامتثال للأنظمة الخاصة بالهيئة الاتحادية للضرائب (FTA)، ووزارة الاقتصاد، ودوائر التنمية الاقتصادية المحلية أمر بالغ الأهمية. تتطلب القوانين الصادرة مؤخراً، بما في ذلك قانون ضريبة الشركات بنسبة 9٪ والامتثال لمرسوم المستفيد الحقيقي (UBO)، يقظةً مستمرةً ورقابةً مهنيةً دقيقة لإشراك أعمالكم بطرق نموذجية وتجنيبها أي غرامات إدارية.`
    : `Adhering to the regulatory benchmarks set by the Federal Tax Authority (FTA), Ministry of Economy, and local Departments of Economic Development (DED) is essential for operational sustainability. Recent decrees, including the 9% Federal Corporate Tax regime and strict Ultimate Beneficial Owner (UBO) filings, demand consistent compliance and professional oversight to shield your venture from administrative liabilities.`;
    
  const executionModel = isAr
    ? `تعتمد منهجية إيليت كور رويال على التحليل الاستراتيجي المسبق، وإعداد الملفات المتكاملة والمصادقة الرقمية والتخليص الفوري قبل تقديم المعاملات للجهات السيادية. هذا البرتوكول المضمون يسرع فترات التسجيل والموافقات بمعدل 3 أضعاف مقارنة بالمعدلات التقليدية في السوق المحتدم.`
    : `Our trademark operational standard involves meticulous pre-audit diagnostics, comprehensive file synthesis, and instant remote clearing before submitting cases to federal structures. This sovereign blueprint accelerates licensing timelines and banking authorizations up to threefold compared to obsolete traditional pipelines.`;

  const geoTargeting = isAr
    ? `نحن نولي اهتماماً خاصاً بالمتطلبات التشغيلية الفريدة في مختلف الإمارات. على سبيل المثال، تختلف إجراءات دائرة التنمية الاقتصادية في دبي (DET) عن دائرة التنمية الاقتصادية في أبوظبي (ADDED)، ونحن نوفر مستشارين متخصصين لكل إقليم لضمان أعلى مستويات الكفاءة والمطابقة مع القوانين المحلية.`
    : `We understand that each Emirate maintains distinct legislative processes. For instance, the Department of Economy and Tourism (DET) in Dubai follows separate procedures from the Abu Dhabi Department of Economic Development (ADDED). Our localized consultants optimize filings specifically for each jurisdiction to maximize speed and efficiency.`;

  const summary = isAr
    ? `في النهاية، يمثل اختياركم لشركة إيليت كور للاستشارات شراكةً استراتيجية مستدامة تحمي أصولكم، وتهيئ قنواتكم المصرفية وتجعل علامتكم التجارية تحظى بالاحترام والثقة من كافة الجهات الحكومية والجهات الرقابية والمستثمرين العالميين.`
    : `Ultimately, choosing Elite Core Advisory LLC guarantees a robust strategic partnership. We secure your corporate assets, streamline your banking lifelines, and establish your brand as a highly compliant leader trusted by government entities and global financial institutions alike.`;

  return `${intro}\n\n${regulationBody}\n\n${executionModel}\n\n${geoTargeting}\n\n${summary}`;
}

export const initialExtendedServices: ExtendedService[] = [
  {
    id: "csp",
    slug: "corporate-services-provider",
    titleEn: "Corporate Services Provider",
    titleAr: "مزود الخدمات المؤسسية للشركات",
    category: "CSP",
    icon: "gold_csp",
    descriptionEn: "Elite corporate structuring, board-level administration, and legal compliance representation in Dubai.",
    descriptionAr: "هيكلة الشركات الاستراتيجية وإدارة مجالس الإدارة والتمثيل القانوني المتكامل بدبي لشركات النخبة.",
    fullContentEn: "Complete corporate secretarial administration, local compliance nominee registry, and legal structural support.",
    fullContentAr: "إدارة كاملة لأمانة سر الشركات، وسجل المرشحين المحليين المتوافق، ودعم هيكلي قانوني متميز.",
    priceEn: "From AED 4,500 / Yr",
    priceAr: "تبدأ من 4,500 درهم / سنوياً",
    heroTitleEn: "Elite Corporate Services Provider in Dubai & UAE",
    heroTitleAr: "أقوى مزود خدمات مؤسسية وهيكلة في دبي والإمارات",
    heroSubtitleEn: "Sovereign administration, corporate nominations, and board-level legal compliance representation.",
    heroSubtitleAr: "إدارة سيادية، ترشيحات اعتبارية، وتمثيل حوكمة متحرر من الأخطاء المالية للهيئات الكبرى.",
    overviewEn: "Our Tier-1 Corporate Services Provider desk facilitates end-to-end administration for multi-jurisdictional holdings, single-family offices, and multinational branches establishing substance in the UAE.",
    overviewAr: "يوفر مكتب مزود الخدمات المؤسسية من الفئة الأولى تسييراً متكاملاً للشركات القابضة متعددة الولايات القضائية، والمكاتب العائلية الفردية، وفروع الشركات كلياً لضمان وجود حقيقي ومطابق قانونياً.",
    benefitsEn: [
      "100% compliant local nominee and agent service protection.",
      "Dedicated corporate secretary for statutory minutes and register filings.",
      "Professional board advisory and dynamic operational structuring."
    ],
    benefitsAr: [
      "حماية كاملة بفضل وكلاء محليين وسجلات ترشيح متوافقة.",
      "أمين سر مخصص للشركات لإعداد سجلات المحاضر الرسمية.",
      "استشارات مجلس الإدارة والصياغة الهيكلية للتشغيل الفاعل."
    ],
    whyChooseEn: [
      "Direct access to legal practitioners with deep UAE corporate expertise.",
      "Swift corporate transition handling with strict zero-delay SLAs.",
      "Transparent pricing models with zero hidden annual retainers."
    ],
    whyChooseAr: [
      "تواصل مباشر مع مستشارين قانونيين ذوي خبرة واسعة بالنظام الإماراتي.",
      "مرونة تامة في تحويل ونقل تراخيص وأصول الشركات دون انقطاع العمل بالبر الرئيسي.",
      "رسوم هيكلية واضحة وخاضعة للمطابقة بدون أي تضاعف مخفي."
    ],
    timeline: [
      { titleEn: "Structural Consultation", titleAr: "الاستشارة الهيكلية", descEn: "Analyze current corporate holdings and draft optimized board structure.", descAr: "تحليل هيكل الملكية الحالي وصياغة الهيكل التجاري الأمثل.", durationEn: "Day 1", durationAr: "اليوم الأول" },
      { titleEn: "Agent Licensing", titleAr: "الترخيص والتوكيل المعين", descEn: "Execute corporate agent appointments with local DET registries.", descAr: "توثيق وتسمية الوكيل المؤسسي المعتمد وتفعيل السجلات.", durationEn: "Days 2-3", durationAr: "الأيام 2-3" }
    ],
    requiredDocsEn: [
      "Certified Certificate of Incorporation (if holding company exists).",
      "Valid passport and Emirates ID of ultimate beneficial owners (UBO).",
      "Corporate Board Resolution requesting setup representation."
    ],
    requiredDocsAr: [
      "شهادة تأسيس مصدقة قانوناً (في حال وجود شركة قابضة مالكة).",
      "جواز السفر وبطاقة الهوية الإماراتية للمستفيدين الحقيقيين الأخيرين (UBO).",
      "قرار مجلس الإدارة لطلب خدمات التمثيل والتنسيق."
    ],
    pricingPackages: [
      {
        nameEn: "Mainland Core Nominee",
         nameAr: "الوكيل النخبة لبر دبي الرئيسي",
        priceEn: "AED 4,500/yr",
        priceAr: "4,500 درهم/سنوياً",
        featuresEn: ["Certified local representation Agent", "Bi-yearly compliance auditing", "Company Secretariat entry level"],
        featuresAr: ["تمثيل وكيل محلي رسمي معتمد ببر دبي", "تدقيق امتثال مرتين سنوياً", "خدمات تسوية أمانة السر الأساسية"]
      }
    ],
    industriesEn: ["Family Conglomerates", "Real Estate Holdings", "Global Tech Offshores"],
    industriesAr: ["المجموعات والشركات العائلية", "شركات التطوير العقاري", "مجموعات التكنولوجيا العابرة للقارات"],
    faqsList: [
      { qEn: "What is a Corporate Services Provider?", qAr: "ما هو مزود الخدمات المؤسسية للمنشآت؟", aEn: "A CSP is an authorized legal unit managing company registry, corporate secretarial workflows, and sovereign liaison to maintain local substance rules.", aAr: "هو جهة قانونية مرخصة لتولي ومتابعة سجلات تأسيس وتسيير الهيئات، وضمان مطابقتها لشروط التواجد الفعلي في بر الدولة والمناطق الحرة." }
    ],
    relatedSlugs: ["business-setup-company-formation", "pro-services"],
    caseStudies: [
      {
        titleEn: "Re-structuring an Abu Dhabi Single Family Holding",
        titleAr: "إعادة هيكلة مكتب استثماري عائلي بأبوظبي",
        challengeEn: "Obsolete structures caused asset locking, complex tax exposures, and prolonged registry updates.",
        challengeAr: "تسببت الهياكل العتيقة في تجميد الأصول والوصول المحدود للقنوات وعرض الثروة لالتزامات غير ضرورية.",
        solutionEn: "Elite Core restructured group to a DIFC Holding with local nominee agents.",
        solutionAr: "قامت إيليت كور بإعادة توزيع الأصول تحت لواء شركة قابضة بمركز دبي المالي العالمي ونظام ترشيح معتمد.",
        resultEn: "Asset liquefaction achieved and tax risk minimized by 100%.",
        resultAr: "تم تحييد خطر الضرائب غير المتوافقة بالكامل وتسييل الأوعية المالية بيسر."
      }
    ]
  },
  {
    id: "gov-clearing",
    slug: "document-clearing-services",
    titleEn: "Document Clearing Services",
    titleAr: "تخليص المعاملات والمستندات الحكومية",
    category: "Government & PRO",
    icon: "gold_clearing",
    descriptionEn: "Urgent administrative clearing, notarization, and sovereign approvals in Dubai government networks.",
    descriptionAr: "تخليص عاجل للمعاملات وتوثيق الأوراق والموافقات السيادية في كافة الدوائر بدبي والإمارات.",
    fullContentEn: "Strategic document notarization, consular attestation, and fast-track permit clearing.",
    fullContentAr: "التوثيق الاستراتيجي، التصديقات الدبلوماسية وسجل تخليص التصاريح العاجلة لدى دوائر التنمية.",
    priceEn: "From AED 1,800",
    priceAr: "تبدأ من 1,800 درهم",
    heroTitleEn: "Fast-Track Government Document Clearing in Dubai",
    heroTitleAr: "التخليص الفوري والذكي للمستندات في دبي",
    heroSubtitleEn: "Absolute clearance speeds for corporate licenses, visas, and Ministry approvals.",
    heroSubtitleAr: "تسهيل متكامل لآجال الرخص الفورية، التصاريح، وتصديقات الخارجية باحترافية مطلقة.",
    overviewEn: "We streamline complex clearing pathways before federal ministries and localized sovereign registers, eliminating manual application delays.",
    overviewAr: "نقوم بتذليل وإتمام دورة المعاملات المعقدة أمام الوزارات الاتحادية والدوائر المحلية دون تأخير.",
    benefitsEn: [
      "Guaranteed priority queuing with Dubai DET, Tasheel, and Amer systems.",
      "100% error-free translation and consular attestation channels.",
      "Real-time tracking of approvals via the Boardroom portal."
    ],
    benefitsAr: [
      "أولوية مطلقة لحقائب معاملاتكم في دائرة الاقتصاد والبلديات وتسهيل وعامر.",
      "ترجمات قانونية خالية من العوارف وقنوات تصديق معتمدة بالخارجية والقنصليات.",
      "تتبع فوري لمراحل المعاملات من خلال بوابة مجلس الإدارة الرقمية."
    ],
    whyChooseEn: ["Direct channels to institutional officers", "Multilingual certified translation desks", "Zero-rejection performance record"],
    whyChooseAr: ["علاقات مباشرة من خلال ممثلين متمرسين مع الموظفين الرسميين بالجهات المعتمدة", "فريق للترجمات القانونية المتعددة اللغات بالوزارات والعدل", "سجلات تفتخر بنسبة رفض 0٪ على مدار عقد"],
    timeline: [
      { titleEn: "Intake & Attestation Pre-Audit", titleAr: "المراجعة والتصديق الأولي", descEn: "Exhaustive legal check of target documents and certificates.", descAr: "فحص وتدقيق الأوراق والمستندات لضمان اكتمال التوثيقات القادمة من الخارج." }
    ],
    requiredDocsEn: ["Foreign documents (attested from origin country Ministry of Foreign Affairs)", "Passport copy of company manager", "Current trade license draft"],
    requiredDocsAr: ["المستندات الخارجية مصدقة من بلد المنشأ ومن قنصلية الإمارات", "نسخة من جواز سفر المدير المعين", "مسودة رخصة العمل الحالية للمطابقة"],
    pricingPackages: [
      { nameEn: "Standard Corporate Attestation bundle", nameAr: "حزمة التصحيح والتصديق التجاري", priceEn: "AED 1,800", priceAr: "1,800 درهم", featuresEn: ["Up to 3 high-level certificates", "Local Ministry of Foreign Affairs logistics fee inclusive", "24hr status board updates"], featuresAr: ["تصديق حتى 3 مستندات معقدة لشركتكم بر لاند", "مشمول رسوم اللوجستيات بالخارجية والوزارات", "تحديث دوري للأداء خلال 24 ساعة"] }
    ],
    industriesEn: ["Multinational Groups", "Trading houses", "Shipping and Import divisions"],
    industriesAr: ["الهيئات عابرة القارات", "مؤسسات الاستيراد والتبادل التجاري", "الخطوط اللوجستية والشحن البري والجوي"],
    faqsList: [
      { qEn: "Does 'Document Clearing' cover remote online attestation?", qAr: "هل تغطي خدمات التخليص التوثيقات الإلكترونية عن بعد؟", aEn: "Yes, we integrate with secure ministry digital sign networks for fully remote attestation pathways whenever allowed globally.", aAr: "نعم، نتشارك مباشرة بنظام الهويات الرقمية والمعاملات المعتمدة لتقديم معاملات تتيح تصديقات إلكترونية للمستثمرين خارج الدولة." }
    ],
    relatedSlugs: ["visa-immigration-services", "pro-services"]
  },
  {
    id: "business-setup",
    slug: "business-setup-company-formation",
    titleEn: "Business Setup & Company Formation",
    titleAr: "تأسيس الشركات وإعداد تراخيص الأعمال",
    category: "CSP",
    icon: "gold_setup",
    descriptionEn: "Complete mainland, freezone, and offshore formations. Tailored structures across 80+ UAE jurisdictions.",
    descriptionAr: "تأسيس متكامل لشركات بر دبي، والمناطق الحرة، والأوفشور في أكثر من 80 هيئة سيادية.",
    fullContentEn: "Comprehensive incorporation pathways, from name reservation to final corporate bank account support.",
    fullContentAr: "رحلة تأسيس خالية من الارتباك تبدأ بحجز الاسم التجاري وصولاً إلى تفعيل الحساب البنكي.",
    priceEn: "From AED 8,500",
    priceAr: "تبدأ من 8,500 درهم",
    heroTitleEn: "Business Setup & Company Formation in Dubai & UAE",
    heroTitleAr: "التأسيس القانوني الاحترافي للشركات في الإمارات",
    heroSubtitleEn: "End-to-end formation across mainland, freezones, and offshore hubs.",
    heroSubtitleAr: "حلول ملكية 100٪ بدون شريك إداري محلي معززة بمتابعة تفعيل القنوات.",
    overviewEn: "We assist entrepreneurs in navigating the structural pathways required to obtain dynamic mainland and freezone trade licenses. We tailor corporate governance definitions for scalable tax and residency results.",
    overviewAr: "نوجه رواد الأعمال بمسارات الدوائر الاقتصادية وهيئات المناطق الحرة لاستخراج رخص تجارية ومهنية وصناعية خالية من الأخطاء ومهيأة للالتزام بضريبة الـ 9% الجديدة.",
    benefitsEn: [
      "Complete 100% ownership structures with certified corporate bylaws.",
      "Access to premium economic jurisdictions: JAFZA, DMCC, KIZAD, ADGM, DIFC, IFZA.",
      "Direct integration with sovereign residency visa filing boards."
    ],
    benefitsAr: [
      "تأسيس بملكية أجنبية كاملة 100٪ وعقود تأسيس مرنة ومطابقة حيوياً.",
      "تراخيص تغطي دبي الجنوب، موانئ جبل علي، سلطة دبي للمناطق الحرة، سوق أبوظبي وغيرهم.",
      "توافق فوري مع حصص تأشيرات الإقامة والهجرة للمستثمرين والموظفين."
    ],
    whyChooseEn: ["Single-window execution from name registry to visas", "Optimized business registries mapping 2,000+ activities", "Sovereign banking partnership guarantee"],
    whyChooseAr: ["خدمة بنظام المنصة الواحدة من حجز الاسم وحتى تفعيل الهيئة الإماراتية للموظفين", "سجلات تدرج أكثر من 2000 نشاط معتمد ومصنف صناعياً وتكنولوجيا", "شراكات حثيثة مع مديري العلاقات المصرفية لأكثر من 12 بنك وطني"],
    timeline: [
      { titleEn: "Registry Seat Selection", titleAr: "اختيار المنطقة القانونية والاسم", descEn: "Choose optimal freezone or mainland setups; book dynamic trade license names.", descAr: "مقارنة الميزات بين البر والمناطق، حجز وحماية الاسم وسحب الموافقات التشغيلية.", durationEn: "Days 1-2" }
    ],
    requiredDocsEn: ["Clear Passport page scan of all equity shareholders", "Proof of address (utility bill from origin country)", "Completed investor bio questionnaire"],
    requiredDocsAr: ["صورة ملونة عالية الوضوح لجوازات السفر للمساهمين بالشركة", "مستند إثبات سكن أو فاتورة خدمات ببلد الإقامة للمساهم الأجنبي", "سيرة ذاتية ملخصة لنهج وعمل وميزانية المشروع المقترح"],
    pricingPackages: [
      { nameEn: "Executive IFZA Single-Visa package", nameAr: "حزمة هيئة إيفزا الحرة - تأشيرة واحدة", priceEn: "AED 12,900", priceAr: "12,900 درهم", featuresEn: ["Trade license for 1 continuous year", "Dedicated virtual desk facility", "1 Investor Visa quote allocation"], featuresAr: ["رخصة مهنية أو تجارية سارية لعام كامل", "عنوان افتراضي معتمد من السلطة لتمرير الموافقات", "حصة تأشيرة إقامة مستثمر مخصصة بالكامل"] }
    ],
    industriesEn: ["E-Commerce ventures", "Sovereign Trading and Retail networks", "Global Advisory partners"],
    industriesAr: ["الشركات الناشئة في التجارة الرقمية", "سلاسل التجزئة والتعريض الجمركي", "مكاتب الخبرة والاستشارات الإدارية العالمية"],
    faqsList: [
      { qEn: "Can I establish a UAE company while residing outside the Emirates?", qAr: "هل يحق لي تأسيس شركتي بالدولة وأنا في الخارج؟", aEn: "Yes, our digital client integration processes enable completely remote setup without physical travel, backed by e-attestation.", aAr: "نعم، بفضل خدماتنا الرقمية المتكاملة، نؤسس كامل كيان شركتكم والاسم التجاري وسحب الرخصة دون الحاجة لدخول الدولة عبر الهويات الرقمية والتوقيعات المعينة." }
    ],
    relatedSlugs: ["trade-license-services", "corporate-services-provider"],
    caseStudies: [
      { titleEn: "Fast-Track Setup of a FinTech desk in DMCC", titleAr: "تأسيس فوري لشركة تكنولوجيا مالية بمركز دبي للسلع المتعددة", challengeEn: "Founders faced massive delays in registry and regulatory classification from other agents.", challengeAr: "واجه المساهمون عقبات في تخصيص النشاط التكنولوجي المشفر.", solutionEn: "Elite Core restructured activities to fully map DED framework.", solutionAr: "أعادة صياغة الأنشطة وملفات المطابقة القانونية مع سلطة مركز دبي للسلع المتعددة.", resultEn: "Licensed in 4 working days with institutional bank gate pre-approved.", resultAr: "تم إصدار رخصة تجارية كاملة الأنشطة خلال 4 أيام عمل عمل مسبق تفعيل القنوات المصرفية." }
    ]
  },
  {
    id: "pro",
    slug: "pro-services",
    titleEn: "PRO Services",
    titleAr: "خدمات العلاقات العامة والـ PRO",
    category: "Government & PRO",
    icon: "gold_pro",
    descriptionEn: "Year-round corporate relations management, visa allocations, and statutory government representations.",
    descriptionAr: "إدارة علاقات حكومية سنوية شاملة مخصصة للمنشآت، وإصدار حصص الفيزا وعلاقات الـ PRO.",
    fullContentEn: "Corporate PRO retainers including labor updates, municipal licensing, and legal affairs processing.",
    fullContentAr: "عقود الـ PRO السنوية مجهزة لمتابعة سجلات العمل والاستقدام، الرخص البلدية والدفاع المدني بمرونة.",
    priceEn: "From AED 2,500 / Mo",
    priceAr: "تبدأ من 2,500 درهم / شهرياً",
    heroTitleEn: "Corporate PRO & Public Relations Services in Dubai",
    heroTitleAr: "حقائب علاقات عامة وخدمات PRO معتمدة بدبي",
    heroSubtitleEn: "Minimize government overhead and operational delays with dedicated retainer services.",
    heroSubtitleAr: "تخفيض التكاليف التشغيلية ومجموع الموظفين وإنجاز الأوراق الإدارية بأمان تام.",
    overviewEn: "We function as your outsourced corporate PRO division, dealing directly with Ministry of Human Resources (MOHRE), Immigration panels, and municipal inspectorates.",
    overviewAr: "نعمل كقطاع PRO خارجي كامل لشركتكم عبر توفير التنسيق المتكامل مع وزارة الموارد البشرية والتوطين والإدارات الرسمية.",
    benefitsEn: ["Dedicated Arabic corporate relations executive assigned to your company.", "Proactive alerts on regulatory timelines, avoiding penalty accumulation.", "Fast-track processing for quotas, partner visas, and labor files."],
    benefitsAr: ["مندوب علاقات إماراتي معتمد يتكلم اللغتين العربية والإنجليزية لملفاتكم.", "متابعة دورية للأعمار ورخص البلدية عبر تنبيهات ذكية لتفادي تراكم المخالفات.", "استغلال حصص العمل وجوازات السفر واستمارات الاستقدام دون تعطيل."],
    whyChooseEn: ["Transparent flat-rate monthly retainer models", "Direct, secure courier network for passport handling", "100% compliance with UAE labor decrees"],
    whyChooseAr: ["مصفوفة تسعير ثابتة شهرياً أو سنوياً دون استغلال للرسوم الفردية", "خطوط لوجستية مخصصة ومؤمنة لنقل واستلام جوازات ومعاملات الأفراد والمستندات", "مطابقة واعية لقوانين التوطين وقانون العمل الإماراتي الحديث"],
    timeline: [
      { titleEn: "Onboarding & Retainer SLA Setup", titleAr: "انطلاق والخدمة وربط البوابة", descEn: "Analyze current corporate structure, staff file parameters, and local portal access.", descAr: "مراجعة ملفات الرخص ومجموع الموظفين الحالي وفحص البوابات الإلكترونية الرسمية." }
    ],
    requiredDocsEn: ["Active Trade License Copy", "Establishment Card of company (MOHRE and Immigration)", "Shareholder registry list"],
    requiredDocsAr: ["نسخة من رخصة تجارب العمل الحالية السارية", "بطاقة المنشأة للجهة (الهجرة والعمل)", "قائمة وسجل حصص الشركاء والمساهمين"],
    pricingPackages: [
      { nameEn: "Standard Enterprise PRO Monthly Retainer", nameAr: "حقيبة المنشآت المحدودة للـ PRO شهرياً", priceEn: "AED 2,500/mo", priceAr: "2,500 درهم/شهرياً", featuresEn: ["Up to 15 corporate visa transactions", "Monthly portal compliance reporting", "Free localized document dispatch"], featuresAr: ["تسهيل وحتى 15 معاملة تأشيرات وتعديل أوضاع موظفين شهرياً", "تقرير الامتثال الشهري للبوابات السيادية للعمل والهجرة", "سحب وتوصيل الأوراق الرسمية بصفة عاجلة"] }
    ],
    industriesEn: ["Retail chains", "Hospitality & Corporate Groups", "Construction corporations"],
    industriesAr: ["سلاسل الأغذية والبيع بالتجزئة", "الضيافة والخدمات والفنادق والمجموعات الاستشارية", "قطاعات التطوير والمقاولات والبناء الميداني"],
    faqsList: [
      { qEn: "Does renting your PRO service avoid the cost of full-time hiring?", qAr: "هل تغني عقود الـ PRO الخارجية عن توظيف موظف علاقات دائم؟", aEn: "Yes, hiring Elite Core PRO retainers typically reduces in-house overhead on corporate processing by over 60%.", aAr: "نعم بنسبة 100٪. توفر الخدمة الخارجية للشركات أكثر من 60٪ من الراتب وعلاوات التأشير والتنقل وتذكرة السفر وبدلات موظف العلاقات العامة المباشر." }
    ],
    relatedSlugs: ["visa-immigration-services", "document-clearing-services"]
  },
  {
    id: "banking",
    slug: "banking-consultancy",
    titleEn: "Banking Consultancy",
    titleAr: "استشارات فتح الحسابات والتعاملات البنكية",
    category: "Tax & Finance",
    icon: "gold_banking",
    descriptionEn: "Multi-currency accounts, private wealth hubs, and institutional line of credit introductions in UAE banks.",
    descriptionAr: "فتح الحسابات المصرفية متعددة العملات والمحافظ الخاصة وتسهيل خطوط الائتمان بالبنوك الإماراتية.",
    fullContentEn: "Corporate account opening, credit applications, and international wealth structures management.",
    fullContentAr: "التوجيه لفتح الحسابات للشركات والمستثمرين، دراسات الملاءة وتفعيل معاملات تمويل المنشآت.",
    priceEn: "From AED 3,500",
    priceAr: "تبدأ من 3,500 درهم",
    heroTitleEn: "Corporate Bank Account Opening & Consultancy in UAE",
    heroTitleAr: "حلول واستشارات فتح الحسابات البنكية للشركات بدبي",
    heroSubtitleEn: "Secure premium corporate accounts with tier-1 national and international solid banking chains.",
    heroSubtitleAr: "شراكة ممتدة لترقية ملف شركتكم أمام اللجان والمسؤولين لفتح حساب كفؤ دون تعطيل.",
    overviewEn: "We assist dynamic local mainland and complex freezone companies in securing reliable multi-currency accounts. We avoid typical risk assessments and delays through certified pre-qualification files.",
    overviewAr: "نساند ملاك الأعمال والمؤسسات الأجنبية لتخطي عقبات التدقيق والامتثال ومكافحة غسل الأموال (AML/CFT) لفتح وتأمين حساب جاري مصرفي ممتاز.",
    benefitsEn: [
      "Certified pre-screen report ensuring 99% bank compliance pass rate.",
      "Direct personal introductions to business banking divisions at ENBD, FAB, ADIB, and Mashreq.",
      "Clear guidance on source of funds requirements, avoiding sudden assets freeze."
    ],
    benefitsAr: [
      "فحص مسبق لتقاريركم وملف شركتكم يضمن تخطي اختبار الكفاءة بنسبة 99٪.",
      "مراسلات وتعيين مواعيد بمسؤولي قطاعات الشركات ببنوك الإمارات وصندوق دبي ونظام المشرق وغيرهم.",
      "صياغة قانونية سليمة للأصول ومصادر الدخل لتقليل مخاطر رفض البنك للمستثمر."
    ],
    whyChooseEn: ["Decade long relationships with chief compliance panels", "Multi-currency global structures expertise", "100% transparent review standards"],
    whyChooseAr: ["أكثر من 10 سنوات من العمل مع مسؤولي تقييم المخاطر بمصارف الدولة", "التمكن من هيكلة خطوط الحساب الاستراتيجي للشركات الدولية والأوفشور", "تقييم أوراقكم بنزاهة وتقديم تقرير احتمالية القبول أو الرفض"],
    timeline: [
      { titleEn: "Pre-screening File Audit", titleAr: "التدقيق المسبق للمبررات والأوراق", descEn: "Exhaustive legal analysis of ultimate beneficial owners, cash flows, and trade declarations.", descAr: "دراسة مصادر التمويل والأصول وتصاريح الاستيراد والميزانية لتعزيز ثقل الكيان لدى بنوك الدولة." }
    ],
    requiredDocsEn: ["Complete set of corporate trade license documents", "Bank reference letters/statements for previous 6 months (local or foreign)", "Utility bill/Emirates ID of all active business manager signees"],
    requiredDocsAr: ["أوراق الرخصة التجارية كاملة الصياغة والعقود القانونية", "كشف حساب مصرفي تجاري أو شخصي للمساهم عن آخر 6 أشهر (إماراتي أو أجنبي)", "إثبات الهوية وعنوان الإقامة الفعلي للمديرين الموقعين والمخولين بالحساب"],
    pricingPackages: [
      { nameEn: "Premium Corporate Account advisory assist", nameAr: "حقيبة مرافقة النخبة لفتح الحساب المصرفي", priceEn: "AED 5,000", priceAr: "5,000 درهم", featuresEn: ["Introduction to 4 major local bank departments", "SLA custom business plan writeup optimized for compliance", "Unlimited support during standard audits"], featuresAr: ["فتح قنوات ومراسلات مع 4 مصارف وطنية عريقة", "صياغة خطة عمل وخطة مالية (Business Plan) متوافقة مع متطلبات الالتزام", "متابعة شاملة لاستفسارات البنك بشأن المعاملات وتصديق التوقيعات"] }
    ],
    industriesEn: ["Importers and Exporters", "E-commerce portals", "Real estate advisory entities"],
    industriesAr: ["قطاع الاستيراد والتصدير العابر للممرات المائية والبروجية", "بوابات ومتاجر التجارة الإلكترونية المعقدة والمستودعات الرقمية", "مؤسسات حشد الأموال للمشاريع والاستشارات العقارية الفخمة"],
    faqsList: [
      { qEn: "What causes corporate banking setup to fail in the UAE?", qAr: "ما الذي يؤدي لتعطيل أو رفض فتح الحساب المصرفي للمنشآت بالإمارات؟", aEn: "Mismatching trade profiles, incomplete source of funds, or generic business descriptions usually trigger compliance flags.", aAr: "عدم تبيان خطة عمل معقولة للبلد، أو غياب دليل على وجود حقيقي، مضافاً إليها غموض المعاملات وعدم وجود مستندات مطابقة لمكافحة الجرائم." }
    ],
    relatedSlugs: ["corporate-tax-consultancy", "accounting-bookkeeping"],
    caseStudies: [
      { titleEn: "Opening a Multi-Currency gate for a UAE Offshore Entity", titleAr: "فتح حساب جاري لمؤسسة أجنبية قابضة معقدة بدبي", challengeEn: "Obsolete structures and lack of physical local office caused several banks to reject filings.", challengeAr: "الغياب الكلي للوجود الفعلي والمقرات أوقع المساهمين في الرفض المتتالي من كبرى القنوات.", solutionEn: "Elite Core restructured asset references and presented localized commercial agreements.", solutionAr: "صياغة مستندات الوجود الحقيقي للشركاء وإرفاق عقود وتسهيلات مصرفية ملموسة لمسؤولي الامتثال.", resultEn: "Dual AED-USD accounting opened successfully under local ENBD banner.", resultAr: "تفعيل الحساب بالدرهم الإماراتي والدولار الأمريكي لدى بنك الإمارات دبي الوطني دون مشاكل." }
    ]
  },
  {
    id: "accounting",
    slug: "accounting-bookkeeping",
    titleEn: "Accounting & Bookkeeping",
    titleAr: "حقائب المحاسبة ومسك الحسابات المعتمدة",
    category: "Tax & Finance",
    icon: "gold_accounting",
    descriptionEn: "IFRS-compliant corporate ledger auditing, monthly business bookkeeping, and structured VAT reconciling.",
    descriptionAr: "تدقيق السجلات والالتزام بمعايير التقارير المالية (IFRS)، وإمساك الدفاتر الشهرية بذكاء.",
    fullContentEn: "Professional bookkeeping retainers, regular tax-ready ledger preparation, and business system audits.",
    fullContentAr: "التدفق ومراجعة السجلات والبيانات اليومية، إمساك الدفاتر بصفة دورية للمنشآت متوسطة وكبيرة الحجم.",
    priceEn: "From AED 1,500 / Mo",
    priceAr: "تبدأ من 1,500 درهم / شهرياً",
    heroTitleEn: "IFRS-Compliant Accounting & Bookkeeping in Dubai",
    heroTitleAr: "مسك الحسابات المحاسبية وفق المعايير الدولية بدبي",
    heroSubtitleEn: "Secure precise ledger configurations and tax-ready accounts for the new FTA compliance rules.",
    heroSubtitleAr: "سجلات مالية ودفاتر قياسية في أقصى درجات الضبط والامتثال لضريبة الشركات وضريبة المبيعات.",
    overviewEn: "We deliver full-suite accounting solutions tailored to UAE Federal regulations, keeping your accounting files compliant under any sovereign tax inspections.",
    overviewAr: "نوفر دسك متفان لمسك الدفاتر ومطابقة كشوفات الأوراق المالية وعمود الحسابات والتدفق لمختلف أحجام الشركات والمستودعات والشركات الخدمية.",
    benefitsEn: [
      "Full compliance with IFRS reporting standards.",
      "Automated cloud setup using registered Zoho Books configurations.",
      "Experienced UAE tax-certified regular bookkeeping clerks assigned to you."
    ],
    benefitsAr: [
      "مطابقة شاملة لمعايير التقارير المالية الدولية (IFRS).",
      "تنصيب وتهيئة سحابية باستخدام منصة زوهو بوكس ودقيقة 100٪.",
      "محاسب إماراتي مرخص ومتابع دورياً لبيانات شركتكم من دسك إيليت كور."
    ],
    whyChooseEn: ["IFRS verified expert managers with corporate credentials", "Secure file pipelines protecting commercial privacy", "Regular monthly strategic tax adjustments included"],
    whyChooseAr: ["مدراء ماليون معتمدون ذوي دراية واسعة بكل تفاصيل الجمارك والجمهور", "أنظمة تشفير مخصصة لحماية خصوصية بيانات الإيرادات والأرباح", "مراجعة مالية وضريبية مجانية متكررة شهرياً لضمان عدم تراكم الأخطاء"],
    timeline: [
      { titleEn: "Financial Mapping and Setup", titleAr: "التهيئة والخرائط المالية", descEn: "Set up chart of accounts to accurately reflect business lines and sales pathways.", descAr: "تحديد شجرة الحسابات بما يوافق نوع حركة تجارة العمل وصلاحيات المدفوعات." }
    ],
    requiredDocsEn: ["Prior fiscal ledger audits (if active company)", "Bank statements for all corporate credit/debit accounts", "Invoices, supplier statements, and petty cash records"],
    requiredDocsAr: ["الميزانيات والسجلات السابقة المدققة (في حال الكيانات القائمة بالفعل)", "كشوفات المصرف الشهرية لكل الحسابات وبطاقات الائتمان", "الفواتير الفردية، قسائم الصرف، حركة الصندوق وحركة الشحن الجمركي"],
    pricingPackages: [
      { nameEn: "Standard Bookkeeping Monthly Retainer", nameAr: "حقيبة مسك الدفاتر المحاسبية الشهرية", priceEn: "AED 1,500/mo", priceAr: "1,500 درهم/شهرياً", featuresEn: ["Up to 120 standard ledger transactions Monthly", "Monthly Income & Expense statement preparation", "Cloud book software licenses optimized"], featuresAr: ["معالجة ومطابقة حتى 120 حركة مالية وفاتورة شهرياً", "استخراج شهري لقائمة الدخل التدفق وحركة الأرباح والخسائر", "شامل ترخيص البرنامج السحابي لربط التقارير وتحديث البوابة"] }
    ],
    industriesEn: ["Consulting structures LLC", "Distribution hubs", "FMCG Trading businesses"],
    industriesAr: ["الهياكل الاستشارية للشركات ذات المسؤولية المحدودة", "مستودعات وخدمات التوزيع وشحن البضائع", "شركات تجارة السلع والمنظفات والأغذية الاستهلاكية المستمرة"],
    faqsList: [
      { qEn: "Why is professional bookkeeping now a mandatory requirement?", qAr: "لماذا أصبح مسك الدفاتر المحاسبية إلزامياً حالياً بدولة الإمارات؟", aEn: "Under the Federal Corporate Tax rule, any company must preserve continuous trial balance reports for audit, for up to 7 years.", aAr: "مع نفاذ نظام ضريبة الشركات الجديد، تلتزم كافة الجهات والمنشآت بإبراز مخرجات المحاسبة لسبع سنوات ماضية ومطابقة الحساب الختامي فور الطلب من الهيئة." }
    ],
    relatedSlugs: ["vat-registration-filing", "corporate-tax-consultancy"]
  },
  {
    id: "vat",
    slug: "vat-registration-filing",
    titleEn: "VAT Registration & Filing",
    titleAr: "التسجيل في ضريبة القيمة المضافة وتقديم الإقرارات",
    category: "Tax & Finance",
    icon: "gold_vat",
    descriptionEn: "Authorized FTA tax representation, comprehensive VAT registration, and quarterly tax declarations filing.",
    descriptionAr: "تمثيل ضريبي رسمي لدى الهيئة الاتحادية للضرائب، وتسجيل ضريبة القيمة المضافة وتقديم الإقرارات.",
    fullContentEn: "Registered FTA agent filings, Input VAT optimization, and comprehensive VAT audit defense.",
    fullContentAr: "صياغة إقرارات الضريبة ربع السنوية، تخليص المدخلات الضريبية ومطابقة كشوف المبيعات تجنباً للغرامات.",
    priceEn: "From AED 1,000 / Qtr",
    priceAr: "تبدأ من 1,000 درهم / ربع سنوي",
    heroTitleEn: "Authorized VAT Registration & Filing in Dubai & UAE",
    heroTitleAr: "التسجيل والإقرارات لضريبة القيمة المضافة بدبي والإمارات",
    heroSubtitleEn: "Sovereign Tax Agent advisory services assuring completely error-free submittals.",
    heroSubtitleAr: "شراكة وكلاء ضريبيين معتمدين تضمن إعلانات خالية من الأخطاء ورفض غرامات الهيئة.",
    overviewEn: "We structure dynamic VAT portfolios to capture all recoverable input expenditures, preventing unnecessary profit leaking.",
    overviewAr: "نوفر إقرارات ضريبة القيمة المضافة 5%، وحلول الاسترداد من الهيئة الاتحادية للضرائب بدقة تضمن مطابقة الفواتير مع السجلات.",
    benefitsEn: [
      "Authorized FTA Tax Agent representation for dynamic audit sessions.",
      "Precise threshold monitoring, avoiding mandatory filing failure fines.",
      "Optimized input VAT recovery, returning capital directly to cash reserves."
    ],
    benefitsAr: [
      "تمثيل متكامل من قبل وكيل ضريبي معتمد ومسجل لدى الهيئة الاتحادية للضرائب.",
      "متابعة دورية لحجم التوريدات الخاضعة لرصد تخطي حد التسجيل الإلزامي.",
      "استرداد واع ومثبت لضريبة المدخلات على مصاريف التأسيس والمستودعات والتطوير."
    ],
    whyChooseEn: ["FTA certified practitioners with a deep regulatory experience", "Sovereign platform checking and data verification tools", "Comprehensive support through global audit cases"],
    whyChooseAr: ["طاقم محترفين مرخص من الهيئة مع دراية بأحوال التشريعات الدقيقة", "منصات ومحاكاة مسبقة لبيانات الإقرارات والجمارك قبل النشر الرسمي", "مساندة قانونية متكاملة لطلبات المراجعة أو الاعتراضات على المخالفات السابقة"],
    timeline: [
      { titleEn: "Supply Volume Pre-Audit", titleAr: "مراجعة حجم التوريدات السنوي", descEn: "Analyze last 12 months turnover data to establish legal VAT thresholds.", descAr: "فحص وتدقيق حجم الإيرادات التراكمي لغايات التسجيل الإلزامي أو الاختياري للشركة." }
    ],
    requiredDocsEn: ["Detailed transactional records of sales in UAE", "Active registration Trade License dossier", "Bespoke company declaration of standard vs zero-rated supplies"],
    requiredDocsAr: ["بيان مبيعات تفصيلي وفواتير المخرجات لداخل الدولة وخارجها", "نسخة من الرخصة التجارية الجارية وعقد التأسيس ومقاطع الحسابات", "استمارات تفصيل المعاملات المعفاة أو الخاضعة لنسبة الصفر"],
    pricingPackages: [
      { nameEn: "Sovereign VAT Filing Support Retainer", nameAr: "حقيبة الإقرارات الضريبية ربع السنوية للنخبة", priceEn: "AED 1,000 / Qtr", priceAr: "1,000 درهم/ربع سنوياً", featuresEn: ["Comprehensive draft reviews", "Secure digital upload to FTA EmaraTax suite", "Strategic advice on transaction structures"], featuresAr: ["مراجعة شاملة للبيانات والفواتير والمطابقة الجمركية", "رفع آمن لطلب الإقرار على منصة إمارات تاكس (EmaraTax)", "استشارات هيكلة المعاملات لاستدامة الوفاء الضريبي والفوترة"] }
    ],
    industriesEn: ["Wholesale Trading LLCs", "Construction & Real Estate giants", "Global Tech Platforms"],
    industriesAr: ["مجموعات وشركات تجار الجملة والاستيراد", "شركات التشييد والمقاولات وقنوات التطوير العقاري", "البوابات والخدمات والمنصات المحوسبة والبرمجيات"],
    faqsList: [
      { qEn: "What is the mandatory threshold for UAE VAT registration?", qAr: "ما هو الحد الإلزامي للتسجيل بضريبة القيمة المضافة في الإمارات؟", aEn: "Companies whose taxable supplies and imports exceed AED 375,000 in the previous 12 months must legally apply.", aAr: "تلتزم المنشأة بالتسجيل إذا تخطى حجم توريداتها الخاضعة والواردات حد 375,000 درهم إماراتي خلال 12 شهراً الماضية." }
    ],
    relatedSlugs: ["corporate-tax-consultancy", "accounting-bookkeeping"]
  },
  {
    id: "corporate-tax",
    slug: "corporate-tax-consultancy",
    titleEn: "Corporate Tax Consultancy",
    titleAr: "استشارات ومطابقة ضريبة الشركات",
    category: "Tax & Finance",
    icon: "gold_tax",
    descriptionEn: "Complete structuring for the UAE 9% Federal Corporate Tax regime and Qualifying Free Zone optimization.",
    descriptionAr: "تنسيق وهيكلة الالتزام بضريبة الشركات الاتحادية بمعدل 9% وحلول المناطق الحرة الخاضعة للنسبة الصفرية.",
    fullContentEn: "Comprehensive corporate tax assessment, certified transfer pricing setup, and strategic compliance auditing under the new FTA laws.",
    fullContentAr: "تقييم هيكلي لضريبة الشركات، تنسيق ملفات التسعير المحايد، ونطاق الإعفاء القانوني بالمناطق المؤهلة.",
    priceEn: "From AED 4,000",
    priceAr: "تبدأ من 4,000 درهم",
    heroTitleEn: "Corporate Tax Consultancy & Compliance in Dubai & UAE",
    heroTitleAr: "الاستشارات المتكاملة لضريبة الشركات في دبي والإمارات",
    heroSubtitleEn: "Optimize structures for 0% Free Zone benefits or mainland corporate exclusions.",
    heroSubtitleAr: "تأمين الالتزام القانوني بمعدل 9% وصون ميزات الإعفاء للجهات المؤهلة 0% بذكاء.",
    overviewEn: "We assist dynamic local mainland structures and complex freezone companies in adapting to the federal 9% tax rates, protecting operational asset pools.",
    overviewAr: "نوفر دراسات الأثر وهيكلة المجموعات والشركات للامتثال لضريبة الشركات بنسبة 9% وتجنب مخاطر التقييم الخاطئ والغرامات.",
    benefitsEn: [
      "Dynamic impact assessment of transfer pricing (OECD compliance guidelines).",
      "Robust structuring of Qualifying Freezone Person assets, saving 100% tax.",
      "Filing corporate registration requests on EmaraTax before sovereign deadlines."
    ],
    benefitsAr: [
      "دراسة الأثر لملفات التسعير التحويلي ومعاملات الأطراف المرتبطة وفق معايير (OECD).",
      "هيكلة مدروسة للكيان لاستيفاء شروط 'الشخص المؤهل بالمنطقة الحرة' واستحقاق الـ 0٪.",
      "استخراج رقم التسجيل الضريبي بضريبة الشركات وتفادي غرامة فوات المواعيد المقررة (10,000 درهم)."
    ],
    whyChooseEn: ["Certified FTA Elite Tax experts", "Global multi-tier corporate taxation knowledge", "Accurate transfer pricing tools"],
    whyChooseAr: ["فريق من كبار الخبراء الحاملين للتراخيص الضريبية الاتحادية", "فهم عميق للقوانين ومصاحبة كبرى المنشآت لتقليل العبء الضريبي الإجمالي", "نهج تسعير محايد مرسخ يحمي مبيعات الفروع الإقليمية والشركات القابضة"],
    timeline: [
      { titleEn: "Tax Registry Setup & Analysis", titleAr: "دراسة الأثر والتمكين الضريبي", descEn: "Exhaustive structuring analysis to evaluate corporate tax exemptions and deductions limits.", descAr: "تحليل كامل للقوائم وتوقيع المخرجات والأطراف المرتبطة ورصد التكيف مع الـ 9%." }
    ],
    requiredDocsEn: ["Certified audited balance sheets", "Group relationship declarations (shareholder logs)", "Prior VAT submissions"],
    requiredDocsAr: ["الميزانيات العمومية المحاسبية المعتمدة للجهات القائمة", "هيكل الملكية الشامل وعلاقات المساهمين والأطراف ذات الصلة", "تقارير وبيانات ضريبة القيمة المضافة لآخر سنتين ماليين"],
    pricingPackages: [
      { nameEn: "Corporate Tax Registration & Assessment Desk", nameAr: "حزمة التسجيل ودراسة الأثر الضريبي الكاملة", priceEn: "AED 4,000", priceAr: "4,000 درهم", featuresEn: ["Sovereign tax registration", "Certified corporate transition playbook", "Filing setup support with FTA"], featuresAr: ["التسجيل الرسمي بضريبة الشركات بالهيئة الاتحادية للضرائب والاستحصال على المعرف", "تسليم وثيقة دليل الأثر الضريبي الهيكلي مخصصة للكيان التجاري", "دعم كامل للخطط التشغيلية وتعديل السجلات لتخفيض وعاء الربح الخاضع"] }
    ],
    industriesEn: ["Conglomerate enterprises", "Freezone Trade divisions", "Financial Advisories LLC"],
    industriesAr: ["المجموعات الاستثمارية الكبرى والشركاء", "المصانع والمؤسسات بالمنطقة الحرة بموانئ دبي وأبوظبي", "مكاتب الخدمات الاستشارية وإدارة المحافظ والأوراق المالية"],
    faqsList: [
      { qEn: "Does every UAE company need to register for Corporate Tax?", qAr: "هل يتوجب على كل منشأة في الإمارات التسجيل بضريبة الشركات؟", aEn: "Yes, even entities eligible for a 0% Free Zone rate must legally register and file annual corporate declarations.", aAr: "نعم، تلتزم كافة المنشآت الحاصلة على رخصة تجارية - حتى المعفاة أو الحاصلة على 0% بالمنطقة الحرة - بالتسجيل القانوني واستخراج الرقم الضريبي للشركة." }
    ],
    relatedSlugs: ["vat-registration-filing", "accounting-bookkeeping"],
    caseStudies: [
      { titleEn: "Tax Optimization for a Dubai-based JAFZA Trader", titleAr: "التوفير والالتزام الضريبي لمؤسسة تجارية حرة بجبل علي", challengeEn: "Company risked a full 9% tax on all local sales due to improper documentation of qualifying contracts.", challengeAr: "واجهت المؤسسة خطر التعرض كاملاً لمعدل الـ 9٪ بسبب عيوب هيكلية وصياغات عقود غير متوافقة.", solutionEn: "Elite Core restructured logistics files and contract templates to comply with Free Zone rules.", solutionAr: "أعادت مراجعة وهيكلة لوجستيات التخزين والشحن وملفات العقود المؤهلة وفق اللوائح التنظيمية.", resultEn: "Exemption successfully secured, saving AED 650,000 in annual tax liabilities.", resultAr: "تم تثبيت ميزة الإعفاء الكاملة بنجاح وتوفير 650,000 درهم وتفادي الغرامات التراكمية بالكامل." }
    ]
  },
  {
    id: "customs",
    slug: "customs-clearance-services",
    titleEn: "Customs Clearance Services",
    titleAr: "خدمات التخليص الجمركي وتأمين البضائع",
    category: "Logistics",
    icon: "gold_customs",
    descriptionEn: "Unified Customs Law compliance, Bill of Entry filings, and duty calculation at Dubai Ports.",
    descriptionAr: "التخليص الجمركي الموحد، صياغة بيانات الاستيراد وحساب الرسوم الجمركية بموانئ دبي والإمارات.",
    fullContentEn: "Fast customs declarations, global tariff classifications, and harbor clearance operations.",
    fullContentAr: "تصريحات جمركية ميسرة، ضبط وتصنيف التعرفة الموحدة بمنافذ وموانئ جبل علي وبحر العرب.",
    priceEn: "From AED 1,200 / Shipment",
    priceAr: "تبدأ من 1,200 درهم / للشحنة",
    heroTitleEn: "Elite Customs Clearance Services in Dubai",
    heroTitleAr: "التخليص الجمركي وعلاقات المنافذ في دبي والإمارات",
    heroSubtitleEn: "Accelerate Bill of Entry clearance and duty optimization at Jebel Ali and UAE airports.",
    heroSubtitleAr: "تأمين الشحنات، سحب المستندات، خفض الرسوم والبيان الجمركي الفوري بدعم 24/7.",
    overviewEn: "Our dedicated customs clearance desks directly integrate with Dubai Trade and Abu Dhabi Port systems to process shipments without operational lags.",
    overviewAr: "نسهل تسيير البيانات الجمركية وتفتيش الأغذية والمرئيات والأجهزة والمصادقة على ألوية المنشأ الجوية والبحرية.",
    benefitsEn: [
      "Instant electronic Bill of Entry generation through Dubai Trade.",
      "Duty optimization strategies using active UAE Free Trade Agreements.",
      "24/7 presence at major custom ports including Jebel Ali and DWC."
    ],
    benefitsAr: [
      "استصدار البيانات والرسائل الجمركية فورياً بفضل ربط ذكي مع موانئ دبي.",
      "تطبيق إعفاءات الرسوم بفضل تفعيل اتفاقيات التجارة الحرة الثنائية للدولة.",
      "حقائب للتخليص الميداني والاستلام متواجدة على مدار الساعة بمطار آل مكتوم وميناء دبي."
    ],
    whyChooseEn: ["Unmatched relationships with border agencies", "Certified HS-Code classification engineers", "Fast clearing rates"],
    whyChooseAr: ["توافق وإلمام بشروط الهيئات الرقابية والأغذية وصحة المجتمع والمنافذ", "فهم معقد لرموز النظام المنسق الدولي للتعرفة الجمركية (HS-Code)", "تسليم وحسم البيانات والوصول للمخازن بأقل زمن ممكن"],
    timeline: [
      { titleEn: "Pre-Declaration Audit", titleAr: "التدقيق المسبق للشحنات والمستندات", descEn: "Perform immediate HS-Code verification and invoice calculations before vessel arrival.", descAr: "تدوير الرمز المنسق للشحنة ومطابقة بوليصة الشحن الجوي والبحري قبل وصول الناقلة." }
    ],
    requiredDocsEn: ["Express Bill of Lading or Airway Bill dossier", "Detailed Commercial Invoice from foreign manufacturer", "Certificate of Origin endorsed by Chamber of Commerce"],
    requiredDocsAr: ["بوليصة الشحن الأصلية البحرية أو الجوية الفورية", "الفاتورة التجارية المفصلة من المصنع الأجنبي المورد", "شهادة المنشأ مصدقة من غرف التجارة المعينة ببلد التصدير"],
    pricingPackages: [
      { nameEn: "Standard Sea Import Custom Desk", nameAr: "حزمة التخليص البحري القياسي للشاحنة والشحنات", priceEn: "AED 1,200", priceAr: "1,200 درهم", featuresEn: ["Full Bill of Entry filing", "Duty deferment management", "Local port dispatch coordination"], featuresAr: ["إعداد كامل وتأصيل للبيان الجمركي عبر بوابتنا", "التنسيق الاستثنائي للرسوم وتأجيل الضمانات الجمركية المعتادة", "مرافقة البضائع والتوصيل للمستودع بر دبي أو المنطقة الحرة"] }
    ],
    industriesEn: ["Electronics distributors", "General trading corporations", "Automotive and Parts importers"],
    industriesAr: ["موزعو الإلكترونيات والألواح والبرمجيات", "إمبراطوريات تجارة المواد الغذائية والملابس والسلع العامة", "شركات استيراد وتجميع ميكانيك السيارات وقطع الغيار المعقدة"],
    faqsList: [
      { qEn: "What is a Customs Duty Refund process in the UAE?", qAr: "كيف تجرى عملية استرداد الرسوم والضمانات الجمركية بدولة الإمارات؟", aEn: "Goods imported through freezone exits or transited context are eligible for duty deposit refund. We process claims via Dubai Customs.", aAr: "البضائع المستوردة لغايات التصدير أو المنقولة للمنطقة الحرة يحق لها استرداد ودائع الرسوم بنظام الضمانات. نتابع استرادادها عبر جمارك دبي بامتياز." }
    ],
    relatedSlugs: ["freight-clearing-forwarding", "document-clearing-services"]
  },
  {
    id: "freight",
    slug: "freight-clearing-forwarding",
    titleEn: "Freight Clearing & Forwarding",
    titleAr: "خدمات الشحن الدولي واللوجستيات",
    category: "Logistics",
    icon: "gold_freight",
    descriptionEn: "International sea, air, and land freight management backed by seamless custom clearance pipelines.",
    descriptionAr: "إدارة الشحن البحري والجوي والبري عالي السعة مضافاً إليه حلول تسليم البضائع الفورية.",
    fullContentEn: "Global logistics coordination, multi-modal freight setups, and terminal handling representations.",
    fullContentAr: "التدفق والدعم اللوجستي متعدد الأنماط، وسجل خدمات الموانئ والتأمين وتوجيه الحاويات.",
    priceEn: "From AED 2,200 / CBM",
    priceAr: "تبدأ من 2,200 درهم / للمتر المكعب",
    heroTitleEn: "Global Freight Clearing & Forwarding from Dubai, UAE",
    heroTitleAr: "التوجيه اللوجستي والشحن الدولي المتكامل بدبي",
    heroSubtitleEn: "Multi-modal shipping gates linking standard GCC routes to key global production markets.",
    heroSubtitleAr: "حلول نقل متعددة المرافق وبحجم شحن يمتد إلى كافة ممرات التجارة بالشرق ومقر آسيا.",
    overviewEn: "We deliver full-suite multi-modal forwarding arrangements, linking major sea routes to streamlined customs clearing checkpoints.",
    overviewAr: "نوفر الشحن السريع والشامل الملتزم بالسلامة عبر قنوات الطيران والتتبع المفتوح للشركات والمصانع وعملاء الترانسيت.",
    benefitsEn: [
      "Strategic pricing contracts with tier-1 shipping lines: Maersk, MSC, CMA CGM.",
      "Dual sea-air consolidation schemes, slashing transit times and charges.",
      "Automated logistics tracking directly inside the Elite Core client portal."
    ],
    benefitsAr: [
      "عقود نقل حصرية بأسعار تنافسية مع فئات الشحن الكبرى كـ ميرسك وMSC.",
      "خيارات نقل برية وجوية مختلطة مخصصة لتقليل آجال الوصول بنسبة 40٪.",
      "منظومة تعقب رقمية للشحنات مباشرة ضمن دسك المستثمر المعتمد بمركزنا."
    ],
    whyChooseEn: ["Experienced GCC distribution specialists", "Complete warehouse integration resources", "Robust cargo protection protocols"],
    whyChooseAr: ["أقوى الخبراء بالتوزيع المحلي وعبر دول مجلس التعاون الخليجي", "مستودعات معتمدة وخيارات تخزين بمناطق حرة ممتازة وسجل رصد فائق", "التأمين الجاري وتغطية المخاطر للبضائع ذات القيمة العالية والصناعة"],
    timeline: [
      { titleEn: "Route and Tariff Analysis", titleAr: "الاستشارة اللوجستية وتوجيه المسار", descEn: "Evaluate shipping volume, delivery conditions (Incoterms), and cost constraints.", descAr: "تفصيل وتحليل البيانات وحجم البضائع والالتزامات الجارية للمورد والمستورد." }
    ],
    requiredDocsEn: ["Express packing list showing weight and dimensions", "Certificate of Origin legalized from origin country Chambers", "Active export declarations from supply base"],
    requiredDocsAr: ["بيان التعبئة التفصيلي موضحاً به حجم الأوزان وتفاصيل الأبعاد", "شهادة منشأ مصدقة حسب الأصول والشروط الجمركية المعينة", "إعلانات وضبط رخص المصدر الأجنبي المعتمد لدول مجلس التعاون"],
    pricingPackages: [
      { nameEn: "Global Container Freight LCL setup", nameAr: "حزمة نقل حمولة الشاحنات والحاويات الجزئية (LCL)", priceEn: "AED 2,200", priceAr: "2,200 درهم", featuresEn: ["Sea freight cargo representation", "Consolidated manifest entries processing", "Customs entry validation inclusive"], featuresAr: ["إدارة وحفظ مساحات تضمن فترات وصول محدودة للموانئ", "معالجة بيانات بوليصة الشحن الموحدة بلا عوائق", "مشمول الرسوم والخدمة القانونية الميدانية بميناء جبل علي"] }
    ],
    industriesEn: ["Importers of retail goods", "Automotive supply centers", "Heavy material manufacturers"],
    industriesAr: ["مستوردو بضائع التجزئة والملابس والمنتجات الاستهلاكية", "مراكز قطع غيار وتجارة وتصنيع السيارات", "مصانع ومعامل سحب المعادن ومواد البناء الكبرى والآليات"],
    faqsList: [
      { qEn: "How are GCC-wide cross border logistics handled?", qAr: "كيف ندير حركة الشحن واللوجستيات العابرة للحدود بالخليج؟", aEn: "We draft unified customs manifests and coordinate borders clearing to major capital hubs safely.", aAr: "نحضر البيان الجمركي الموحد وعقود النقل البري مع تسيير متطابقات الجمارك على الحدود السعودية والعمانية بيسر تام." }
    ],
    relatedSlugs: ["customs-clearance-services", "document-clearing-services"]
  },
  {
    id: "management",
    slug: "management-consultancy",
    titleEn: "Management Consultancy",
    titleAr: "الاستشارات الإدارية وتطوير الأعمال",
    category: "CSP",
    icon: "gold_management",
    descriptionEn: "Sovereign market entry strategies, corporate structuring analysis, and executive growth frameworks in GCC.",
    descriptionAr: "دراسات دخول سوق مجلس التعاون، صياغة الخطط والقرارات الإدارية، وهيكلة المؤسسات للنخبة.",
    fullContentEn: "Corporate governance layout, operational strategy modeling, and change management programs.",
    fullContentAr: "التدبير وأبحاث كفاءة الأداء، الحوكمة الإدارية، وبرامج التطوير الإكلينيكي والاستحواذ للشركات.",
    priceEn: "From AED 6,000",
    priceAr: "تبدأ من 6,000 درهم",
    heroTitleEn: "Executive Management Consultancy in Dubai & UAE",
    heroTitleAr: "الاستشارات الإدارية والسيادية للتطوير في دبي",
    heroSubtitleEn: "Scale and optimize enterprise operations with elite board-level corporate strategists.",
    heroSubtitleAr: "حلول لتأسيس الحوكمة وتأهيل الأداء التشريعي لضمان صدارة الشركات محلياً.",
    overviewEn: "We assist dynamic local mainland groups and foreign branches in establishing highly compliant management structures.",
    overviewAr: "نوجه مسؤولي الإدارات لتقليص حجم الهدر التشغيلي وتأكيد الالتزام بالدورة الإدارية السلسة والسياسات الحديثة.",
    benefitsEn: [
      "Tailored GCC-wide market entry frameworks.",
      "Optimized operational models reducing organizational overhead by 30%.",
      "Dynamic board advisory, guiding strategic mergers & acquisitions."
    ],
    benefitsAr: [
      "محددات جاهزة لدراسة السوق ودخول القطاعات الواعدة بمجلس التعاون الخليجي.",
      "إعادة هيكلة الهرم الوظيفي والإداري ما يوفر 30٪ من التكاليف المهدورة.",
      "مرافقة واعية للخطط الاستراتيجية والاستحواذ، والاندماجات مع المنشآت المحلية."
    ],
    whyChooseEn: ["Top-tier certified management practice", "Proven corporate turnarounds", "Robust risk mitigation tools"],
    whyChooseAr: ["فئة خبراء إداريين معتمدين ذوي دراسات ومؤهلات دولية عريقة", "سوابق نجاح ممتازة بتدبير وإدارة منشآت كبرى وتصحيح مسارها", "منصات ومقاييس حقيقية لرصد المخاطر المهنية والتحولات التشريعية"],
    timeline: [
      { titleEn: "Strategic Diagnostic Audit", titleAr: "مرحلة التشخيص الاستراتيجي والضبط", descEn: "Execute full deep-dive interview cycles with key operational stakeholders.", descAr: "عقد جلسات لمسح الكفاءة الإدارية والهرم التنظيمي والتعرف على المشاكل البيروقراطية." }
    ],
    requiredDocsEn: ["Prior organizational charts", "Bespoke corporate goal sheet", "Current operational ledger benchmarks"],
    requiredDocsAr: ["المخطط التنظيمي والهيكل الوظيفي الجاري دراسته", "قائمة الأهداف المستقبلية الاستراتيجية وتوسعات الجهة القابضة", "تقارير أداء ومصروفات الموظفين ومجموع المدخلات التشغيلية"],
    pricingPackages: [
      { nameEn: "Enterprise Governance Framework Consulting", nameAr: "حقيبة إعداد وتطوير الحوكمة والهيكلة الإدارية", priceEn: "AED 6,000", priceAr: "6,000 درهم", featuresEn: ["Comprehensive diagnostic report", "Strategic playbook customized to UAE economy", "Direct follow-up advisory sessions"], featuresAr: ["تقرير تشخيص الكفاءة والخلل الإداري موضحاً مكامن الهدر", "كتيب خطة مخصص للسوق الإماراتي للتكامل مع القوانين والتمثيل", "جلسات استشارية لمراجعة قرارات ومسارات الحوكمة المتينة"] }
    ],
    industriesEn: ["Financial investment desks", "Logistics groups", "Medical & Hospitality groups"],
    industriesAr: ["محافظ وشركات الاستثمار المالي والتطوير العقاري الدولي", "مجموعات الشحن والبريد والعمليات عابرة الحدود", "مجموعات العيادات الطبية، المستشفيات والضيافة الكبرى"],
    faqsList: [
      { qEn: "Does management consulting cover regulatory compliance?", qAr: "هل تتضمن الاستشارات الإدارية خدمات التوافق مع الأنظمة والقوانين؟", aEn: "Yes, we tightly integrate organizational redesign with corporate tax and sovereign licensing mandates.", aAr: "نعم بنسبة 100٪. ندمج خطط التطوير الإداري بنصوص ضريبة الشركات وقوانين العمل الإتحادية لتثبيت الامتثال." }
    ],
    relatedSlugs: ["corporate-services-provider", "business-setup-company-formation"]
  },
  {
    id: "it-consultancy",
    slug: "computer-systems-consultancy",
    titleEn: "Computer Systems Consultancy",
    titleAr: "استشارات أنظمة الكمبيوتر والحوسبة",
    category: "IT & Marketing",
    icon: "gold_it",
    descriptionEn: "High-compliance IT system structures, secure cloud migration, and data governance for enterprise setups.",
    descriptionAr: "تصميم أنظمة الحوسبة وتهيئة البنى السحابية الآمنة وحوكمة البيانات وقوانين تقنية المعلومات بدبي.",
    fullContentEn: "Certified systems architecture planning, secure local network mapping, and enterprise compliance analysis.",
    fullContentAr: "التدبير والتخطيط لأنظمة الحوسبة المتكاملة للمنشآت، التوجيه السحابي للملفات والبرمجيات والمطابقة الرقابية.",
    priceEn: "From AED 5,000",
    priceAr: "تبدأ من 5,000 درهم",
    heroTitleEn: "Enterprise Computer Systems Consultancy in Dubai & UAE",
    heroTitleAr: "خدمات واستشارات نظم الحوسبة وتوفير البنى التحتية بدبي",
    heroSubtitleEn: "Align your tech infrastructure with GCC data-sovereignty mandates and secure structures.",
    heroSubtitleAr: "ضبط ومطابقة خوادم البيانات وحسابات تقنية المعلومات تحت رعاية قوانين الأمن السيبراني.",
    overviewEn: "We assist dynamic agencies in structuring completely robust system environments, avoiding local data compliance fines.",
    overviewAr: "نوفر دراسة تخصصية لتنصيب وإدارة الخوادم، بروتوكولات الحماية السحابية، وربط أجهزة الشبكات للشركات المعقدة.",
    benefitsEn: [
      "100% compliant local datastore configurations (UAE Sovereignty Laws).",
      "Robust cloud migration setups using reliable AWS Middle East and Azure frameworks.",
      "Strategic defense mapping protecting corporate assets from cyber liabilities."
    ],
    benefitsAr: [
      "تنصيب خوادم محلية وسحابية مطابقة كلياً لشرط حوكمة وسيادية البيانات بدولة الإمارات.",
      "محو ترحيل الأنظمة السحابي بمساعدة باقة مايكروسوفت أو أمازون الشرق الأوسط الآمنة.",
      "خرائط مرسخة للأمن المعلوماتي تمنع تسريب بيانات الأرباح وتصفيات الجهات."
    ],
    whyChooseEn: ["Authorized IT compliance specialists", "Proven secure migration track record", "Direct support with certified systems"],
    whyChooseAr: ["فنيون معتمدون في نظم البيانات وحفظ المعلومات السيادية", "سجل ممتد ترحيل قواعد البيانات دون فقد دقيقة واحدة من التشغيل", "دعم كامل ومباشر لتأصيل البرمجيات وتمرير مراجعة دفاع دبي السيبراني"],
    timeline: [
      { titleEn: "Systems Integrity Assessment", titleAr: "الاستشارة الفنية وفحص البنية المقترحة", descEn: "Exhaustive evaluation of present networks, security protocols, and operational workflows.", descAr: "فحص وتدقيق حالة خوادم الشركة والسرعة وبروتوكولات التشفير وتلافي منافذ الاختراق بالأعمال." }
    ],
    requiredDocsEn: ["Details on current hardware and hosting panels", "Internal data protection policies logs", "Active local trade license portfolio"],
    requiredDocsAr: ["تفصيل عتاد الأجهزة ومزودي نطاق الاستضافة المستعملين حالياً للبرامج", "نسخة من سياسة تأمين سرية البيانات المطبقة بالمنشأة وتصحيحها", "الرخصة التجارية للشركة في دبي أو المنطقة الحرة الحالية لربط المنصات الرقمية"],
    pricingPackages: [
      { nameEn: "Enterprise Systems Architecture Consulting Pack", nameAr: "حقيبة استشارات وتصميم بنية الحوسبة الكبرى", priceEn: "AED 5,000", priceAr: "5,000 درهم", featuresEn: ["Comprehensive architecture blueprint", "GCC data-law compliance evaluation", "Setup help for initial configurations"], featuresAr: ["صياغة هندسة خريطة الشبكات والخوادم الكاملة للنظم بالكيان", "تقرير التوافق مع سلطات دبي السيبرانية والجرائم الإلكترونية", "مرافقة تقنية وضبط واختبار الخوادم للتأكد من سلاسة العمل بالبريد"] }
    ],
    industriesEn: ["Importers of tech hardware", "E-commerce corporations", "Corporate healthcare providers"],
    industriesAr: ["شركات استيراد وتجميع عتاد التقنية واللوحات الرقمية", "الجهات والبوابات المهتمة بتسوق البقالة والملابس الإلكترونية", "المجموعات الطبية الكبرى والمستشفيات المسيرة لملفات المرضى الفورية"],
    faqsList: [
      { qEn: "Does 'Systems Consultancy' satisfy local data protection audits?", qAr: "هل تكفي خدماتكم لتمرير تدقيق الأمن السيبراني الحكومي؟", aEn: "Yes, we design technology models that strictly align with UAE Critical Information Infrastructure Protection (CIIP) mandates.", aAr: "نعم بنسبة 100٪. جميع توصياتنا وتكوين للشبكات متطابق مع لوائح حماية البنية الرقمية الحساسة المعتمدة بالدولة." }
    ],
    relatedSlugs: ["ecommerce-solutions", "web-design-development"]
  },
  {
    id: "ecommerce",
    slug: "ecommerce-solutions",
    titleEn: "E-Commerce Solutions",
    titleAr: "حلول وبوابات التجارة الإلكترونية",
    category: "IT & Marketing",
    icon: "gold_ecommerce",
    descriptionEn: "Complete e-commerce business setup, synchronized payment gateway integrations, and UAE fulfillment setup.",
    descriptionAr: "تأسيس بوابات التجارة الرقمية المتكاملة، ربط بوابات الدفع الإلكتروني وحلول الشحن والتخزين بدبي.",
    fullContentEn: "Multi-channel electronic store configurations, payment pipeline audits (Stripe/Checkout), and digital operations setup.",
    fullContentAr: "تصميم متاجر البيع عبر الإنترنت، تفعيل معالجة بطاقات الائتمان وسجل بوابات الخدمات اللوجستية.",
    priceEn: "From AED 4,500",
    priceAr: "تبدأ من 4,500 درهم",
    heroTitleEn: "Turnkey E-Commerce Business Setup & Solutions in Dubai",
    heroTitleAr: "التأسيس والحلول المتكاملة للتجارة الإلكترونية بدبي",
    heroSubtitleEn: "Launch high-converting digital storefronts fully connected to local payment networks & shipping panels.",
    heroSubtitleAr: "بناء الرخص للتجارة الرقمية وتسهيل حساب المشتريات مضافاً إليها ربط آمن مع بوابات الدفع.",
    overviewEn: "We assist dynamic physical retailers and digital merchants in capturing GCC scale, managing setup from license to Shopify/Stripe.",
    overviewAr: "نساند المستثمرين وأصحاب المشاريع لإنشاء وتوثيق رخص تجارة التجزئة الإلكترونية بدبي ووصلها بنظم الدفع المتطورة.",
    benefitsEn: [
      "Dual merchant integrations using GCC localized Stripe Middle East, Checkout.com, and PayFort accounts.",
      "Direct software links to unified shipping interfaces (Aramex, DHL, Emirates Post).",
      "Complete e-commerce visual layouts optimized to boost product checkout rates."
    ],
    benefitsAr: [
      "ربط جبار وسلس للمتجر بكبرى معالجات الدفع المصرفية كـ الاستحواذ المحلي لسترايب وتشي كآوت.",
      "وصل رقمي واعي بمنظومات التوصيل الأسرع بالدولة كأرامكس والبريد الممتاز للإمارات.",
      "تصاميم بصرية ونفسية ممتازة تقلص نسبة هدر سلة المشتريات وترسل تحليلات مخصصة لمالك العمل."
    ],
    whyChooseEn: ["Expert e-trading setup advisors", "Certified payment pipeline engineers", "Conversion audit capabilities"],
    whyChooseAr: ["مستشارون مرخصون في إطار تجارة شبكة الإنترنت والتصدير الجوي", "فنيون معتمدون بضبط القنوات ومعالجة التشفير وحماية المستخدم الأجنبي", "تدقيق مستمر للتحويلات وحل مشكلات تعطل بوابات الدفع مع البنوك والزبون"],
    timeline: [
      { titleEn: "E-Commerce Structuring", titleAr: "الاستشارة والترخيص والأنشطة", descEn: "Secure the correct e-trading DED/DMCC activities and domain approvals.", descAr: "حسم الأنشطة التجارية وتجنب ترخيص بوابة خاطئة وسحب موافقات اسم النطاق والموقع." }
    ],
    requiredDocsEn: ["Valid business trade license (e-trading classification)", "Ultimate beneficial owners KYC files", "Linked business bank account coordinates"],
    requiredDocsAr: ["الرخصة التجارية سارية المفعول مشمولة لنشاط التجارة عبر الإنترنت", "سجلات تحديد مساهم الكيان والتحقق من الهوية والبلد", "إبراز وثيقة الحساب المصرفي التجاري الجاري لربطه باستلام المبيعات"],
    pricingPackages: [
      { nameEn: "Sovereign Turnkey E-Commerce Setup Portal", nameAr: "حزمة تأسيس وربط بوابة التجارة الإلكترونية الشاملة", priceEn: "AED 8,500", priceAr: "8,500 درهم", featuresEn: ["E-commerce license arrangement", "Shopify structure customized to GCC style", "Stripe payment pipeline integration configuration"], featuresAr: ["إجراء استصدار رخصة تجارة إلكترونية متكاملة المعطيات بدبي الرئيسي", "تنصيب وتصميم المتجر الإلكتروني بخصائص عربية فريدة لزيادة المبيعات", "ربط بوابة سحب الدفع ببطاقات فيزا والدرهم وتأمينها 100٪"] }
    ],
    industriesEn: ["Fashion retailers", "Specialized logistics suppliers", "Electronics and Gadgets stores"],
    industriesAr: ["سلاسل ومتاجر الملابس والأزياء الفخمة", "مستلزمات الغذاء والمنظفات وتوصيل الخضار العاجل", "العلامات المتخصصة بتسويق الهواتف الذكية والأدوات المحوسبة اللطيفة"],
    faqsList: [
      { qEn: "Do I need a physical workspace to secure an e-commerce setup?", qAr: "هل يشترط توفير مكتب أو مستودع ملموس لبدء رخصة التجارة الإلكترونية؟", aEn: "No, a professional virtual address (e.g., Ejari desk) is fully compliant for obtaining modern UAE e-trading licenses.", aAr: "لا يشترط مكتب حقيقي كبير للرابع، حيث نوفر لكم عقد إيجاري افتراضي مرن معتمد من الدوائر الحكومية بدبي لإنجاز العمل." }
    ],
    relatedSlugs: ["computer-systems-consultancy", "web-design-development"]
  },
  {
    id: "web-dev",
    slug: "web-design-development",
    titleEn: "Web Design & Development",
    titleAr: "تصميم وتطوير مواقع الويب المتميزة",
    category: "IT & Marketing",
    icon: "gold_software",
    descriptionEn: "Highly polished React applications, bespoke CMS systems, and custom executive portals optimized for search rankings.",
    descriptionAr: "تصميم وتطوير المواقع والمنصات التفاعلية بتقنية React المتقدمة ومطابقة لأبحاث جوجل.",
    fullContentEn: "Bespoke full-stack web architectures, conversion-focused visual patterns, and integrated business tools.",
    fullContentAr: "حلول البرمجة والتطوير المتكاملة للمواقع وإمضاء واجهات بصرية غاية في الفخامة والتحويل.",
    priceEn: "From AED 6,500",
    priceAr: "تبدأ من 6,500 درهم",
    heroTitleEn: "Bespoke Web Design & Development in Dubai, UAE",
    heroTitleAr: "التصميم والبرمجة الاستثنائية لمواقع الويب بدبي",
    heroSubtitleEn: "Establish an unmissable, highly premium digital presence using ultra-fast React frameworks.",
    heroSubtitleAr: "موقع نخبة يعكس ثقل مؤسستكم مجهز بحركات تفاعلية وسرعة استثنائية وأعلى درجات الأمن.",
    overviewEn: "We design pixel-perfect digital assets ensuring your brand commands authority, completely aligned with modern speed benchmarks.",
    overviewAr: "نبدع في صياغة الواجهات الرقمية الفاخرة للكيانات الكبرى، المجموعات والمجالس، بمسارات وصول مريحة وممتازة.",
    benefitsEn: [
      "Ultra-fast React architectures guaranteeing outstanding Core Web Vitals score.",
      "Sophisticated, luxury-grade visual layouts representing premium business vibes.",
      "Built-in absolute search engine optimization (SEO) frameworks to secure leading ranks."
    ],
    benefitsAr: [
      "برمجة بتقنيات رياكت وفيت المتقدمة تضمن سرعة تصفح فائقة ومثالية للخوادم.",
      "هووية بصرية غاية في التميز والدقة تناسب صدارة علامتكم وأعمالكم المرموقة.",
      "تهيئة قياسية وكلية لمحركات البحث (SEO) لتمكين موقعكم من حشد الصدارات بجوجل."
    ],
    whyChooseEn: ["In-house senior design experts specializing in executive brands", "Pixel-perfect mobile responsiveness across all devices", "Clear codebases free of fragile templates"],
    whyChooseAr: ["فريق من كبار مصممي الواجهات الموجهة لأثر الويب الفخم وصحبة الشركات", "توافق مثالي واستثنائي ومريح لشاشات الهواتف والأجهزة اللوحية دون تشعب خاطئ", "كود نظيف كلياً من القوالب مجهز للعيش لسنوات وصيانته بسهولة بالغة"],
    timeline: [
      { titleEn: "Wireframing & Mood Board Definition", titleAr: "مخططات وتصميم الواجهات الأولي", descEn: "Conceptualize customized luxury user interfaces before applying robust code bases.", descAr: "رسم واجهات تفصيلية وخرائط تجربة العميل وعرض الهوية الراقية لتجاوز توقعاتكم." }
    ],
    requiredDocsEn: ["Detailed brand asset guidelines (logos, colors, typography Preferences)", "Bespoke company target content summary", "Hosting and domain panel coordinates"],
    requiredDocsAr: ["كتيب أصول العلامة التجارية (الشعار فائق الجودة، تفضيلات الخطوط والألوان)", "محتويات وأنشطة ووصف الشركة المعتمدة للكتابة القانونية بداخل الموقع", "سجل استضافة النطاق المفضل أو منحه من ديسك إيليت لتفعيله بالخوادم المحلية"],
    pricingPackages: [
      { nameEn: "Executive Luxury React Business Portal", nameAr: "باقة تصميم الواجهات الرقمية والمواقع والبرمجة الراقية", priceEn: "AED 9,500", priceAr: "9,500 درهم", featuresEn: ["Up to 8 bespoke pages with premium layouts", "Advanced SEO configurations built-in", "1 year high-performance UAE hosting inclusive"], featuresAr: ["تصميم مخصص وبرمجة حتى 8 صفحات كاملة المحتوى المنسق للنخبة", "تهيئة داخلية وكاملة لخرائط وزحف جوجل وأمن الحماية", "استضافة إماراتية للمخدم سريعة السحب وصيانة فنية لعام ملحق"] }
    ],
    industriesEn: ["Major Real Estate developers", "High-end corporate consultancies", "Sovereign wealth offices"],
    industriesAr: ["مجموعات ومطوّري المشاريع العقارية الفخمة في دبي وأبوظبي", "مكاتب الهيكلة وموفري خدمات الحوكمة والمستشارين الكبار", "شركات ومكاتب الاستحواذ والصناديق التنموية الإقليمية"],
    faqsList: [
      { qEn: "What technology stack do you deploy for corporate sites?", qAr: "ما هي التقنيات والبرامج المستخدمة لتشييد مواقعكم؟", aEn: "We build using custom React.js, Tailwind CSS, and headless architectures, avoiding bloated WordPress templates.", aAr: "نعتمد كلياً على رياكت وتيلويند الحديثة لتأكيد سرعة ممتازة ونمنع تماماً استخدام قوالب الووردبريس الثقيلة والقابلة للاختراق." }
    ],
    relatedSlugs: ["computer-systems-consultancy", "ecommerce-solutions"]
  },
  {
    id: "digital-transformation",
    slug: "digital-transformation-consultancy",
    titleEn: "Digital Transformation Consultancy",
    titleAr: "استشارات التحول الرقمي وأقلمة الأعمال",
    category: "IT & Marketing",
    icon: "gold_digital",
    descriptionEn: "Bespoke system integrations, automated data routing, and AI-driven growth metrics.",
    descriptionAr: "تكامل وتوحيد الأنظمة البرمجية، الأتمتة الإدارية الشاملة للبيانات والربط الذكي بالشركات.",
    fullContentEn: "Comprehensive digital infrastructure remodeling, workflow automation, and predictive data systems.",
    fullContentAr: "إعادة بناء البنى التحتية للمنصات الرقمية الكبرى، تسييل الإدارة وتقليص الهدر المالي بالموظفين.",
    priceEn: "From AED 7,500",
    priceAr: "تبدأ من 7,500 درهم",
    heroTitleEn: "Digital Transformation Consultancy in Dubai & UAE",
    heroTitleAr: "خدمات واستشارات الاندماج والتحول الرقمي بدبي",
    heroSubtitleEn: "Automate complex business processes, reducing operating costs with robust automation.",
    heroSubtitleAr: "تحديث ورقمنة العمليات والمكاتب وتطوير البرامج المساندة لصناعة القرار بالإدارة.",
    overviewEn: "We direct medium and large enterprise clusters in adopting clean technologies, transforming obsolete offline routines into fast automated databases.",
    overviewAr: "نسهل تسييل بيانات العمل والأنشطة عبر توفير قنوات ذكية تسحب الفواتير وإجراء التدريب المتطور لمسؤولي الأعمال.",
    benefitsEn: [
      "Significant reduction of paper workflows, achieving 100% cloud efficiency.",
      "Custom system bridges combining CRM, ERP, and tax platforms securely.",
      "Predictive analytical dashboards showing operating parameters live."
    ],
    benefitsAr: [
      "تقليص هائل بالأعمال الورقية التقليدية بنسبة استجابة سحابية 100٪.",
      "إنشاء وبناء جسور تقنية تربط منظومة تسيير العملاء (CRM) وسجلات الضرائب والمبيعات.",
      "بناء لوحات ومؤشرات القياس والتنبؤ تظهر تذبذب السوق بدبي والفرص الفورية."
    ],
    whyChooseEn: ["Certified technology strategists", "Direct API system integration experts", "Reliable scalability audits"],
    whyChooseAr: ["كبار خبراء الاندماج ومهندسي الأنظمة البرمجية", "التمرس العالي بربط واجهات التطبيق (API) بنظم البنوك ومطوري الويب", "تقييم أوراق المنشأة بنزاهة وتقديم مسودة الهدر الإداري"],
    timeline: [
      { titleEn: "Technology Assessment Audit", titleAr: "الاستشارة الفنية والتحليل الرقمي", descEn: "Thorough mapping of current software stacks and identification of process delays.", descAr: "دراسة ورسم برمجيات الكيان الحالية وتحديد فترات التباطؤ والخلل بنقل المعلومات." }
    ],
    requiredDocsEn: ["Details on existing databases", "Company workflow diagrams", "Integration targets list"],
    requiredDocsAr: ["تفصيل مواصفات قواعد المعلومات وقنوات الهجرة السحابية المفضلة", "مخططات دورة حركة البيانات لخدمات وموظفي الكيان الحالي", "قائمة أهداف الاندماج التكنولوجي ومطابقتها بالتسويق وإبراز الميزانية"],
    pricingPackages: [
      { nameEn: "Enterprise Transformation and AI Plan", nameAr: "حقيبة تهيئة الأتمتة ودمج قنوات الذكاء الاصطناعي", priceEn: "AED 12,000", priceAr: "12,000 درهم", featuresEn: ["Full systems integrity playbook", "Direct API bridge development support", "Custom training sessions for operational managers"], featuresAr: ["كتيب صياغة خطة العمل وهندسة الخوادم وقنوات الاندماج", "دعم كامل لتأمين وتشغيل الربط التكنولوجي (API/Cloud Setup)", "جلسات تدريب فنية مخصصة للمديرين والمسؤولين داخل المنشأة"] }
    ],
    industriesEn: ["Export and Supply Corporations", "Multi-branch service providers", "Strategic educational groups"],
    industriesAr: ["المنشآت المهتمة بالشحن الدولي وسلاسل التوريد الكبرى", "موفرو الخدمات متعددي الفروع والمنتسبين بالمناطق الحرة", "المؤسسات التعليمية والمدارس عابرة القارات والجامعات"],
    faqsList: [
      { qEn: "Does digital transformation support FTA corporate tax filing?", qAr: "هل تدعم أتمتة الأنظمة تقديم كشوف هيئة الضرائب الاتحادية؟", aEn: "Yes, we integrate transaction points directly into accredited accounting programs for immediate tax readiness.", aAr: "نعم، نربط منصات البيع كلياً ببرامج مسجلة لتصدير التقارير بضغطة زر وتأكيد دقة 100%." }
    ],
    relatedSlugs: ["computer-systems-consultancy", "web-design-development"]
  },
  {
    id: "trade-license",
    slug: "trade-license-services",
    titleEn: "Trade License Services",
    titleAr: "إصدار وتجديد وتعديل الرخص التجارية",
    category: "Government & PRO",
    icon: "gold_license",
    descriptionEn: "Complete license modifications, instantaneous renewals, and corporate activities addition across regions.",
    descriptionAr: "إجراء وتعديل التراخيص، تجديد فوري وإضافة الأنشطة التجارية ببر دبي والمناطق الحرة.",
    fullContentEn: "Dynamic trade license modifications, corporate renewals, and executive registration management.",
    fullContentAr: "معالجة شاملة لتعديلات عقود التأسيس، تعديل رخص العمل وتنسيق استحقاق حصص العمالة.",
    priceEn: "From AED 2,500",
    priceAr: "تبدأ من 2,500 درهم",
    heroTitleEn: "Professional Trade License Services in Dubai & UAE",
    heroTitleAr: "خدمات تسيير وتعديل الرخص التجارية في دبي",
    heroSubtitleEn: "Keep your legal trade assets in high standing with fast administrative approvals.",
    heroSubtitleAr: "تسيير سريع لتراخيص وتصاريح الدفاع المدني وتعديل الحصص للشراكة بر دبي الرئيسي.",
    overviewEn: "We navigate trade license setups across 80+ federal jurisdictions, addressing name reservations and activity additions with zero delays.",
    overviewAr: "نتولى كافة خدمات الرخص كالاسم التجاري، ترقية التصاريح، تعديل المدير، والربط الرقمي بإقرار المستفيد UBO.",
    benefitsEn: [
      "Instant commercial trade renewals with minimum paperwork.",
      "Optimized classifications for complex corporate activities, saving government fees.",
      "Complete corporate security verification across DET, Tasheel, and Amer channels."
    ],
    benefitsAr: [
      "تجديد فوري ومضمون للترخيص بأقل متطلبات إدارية دون حضور الشركاء.",
      "اختيار دقيق للأنشطة بما يوافق تخفيض رسوم كرت دبي وبدلات التوطين المستهدفة.",
      "مطابقة أمنية وحماية دورية مع بوابات التنمية الاقتصادية ومحاكم الدولة."
    ],
    whyChooseEn: ["Direct connection with sovereign corporate officers", "Certified industry-standard classifications", "Zero hidden processing admin fees"],
    whyChooseAr: ["توافق وقنوات ممتدة مع كبار المراجعين بدائرة الاقتصاد والسياحة", "فهم دقيق للحقائب التجارية للشركاء المحليين أو الملكيات الفردية", "شفافية مطلقة بالرسوم مع شرح مالي مفصل ومصدق سلفاً"],
    timeline: [
      { titleEn: "License Evaluation & Pre-Review", titleAr: "الاستشارة الفنية وفحص البنود الجارية", descEn: "Analyze current registry documents and outline required amendments.", descAr: "فحص رخص أعمالكم والوصول للمخالفات المالية السابقة وحفظ الأصول بر دبي." }
    ],
    requiredDocsEn: ["Original active trade license dossier", "Bespoke corporate shareholder resolution request", "Ejari or lease certificate details of headquarters"],
    requiredDocsAr: ["أوراق الرخصة التجارية الحالية وعقد التأسيس ومقاطع التعديلات", "قرار مجلس الإدارة مصدق قانوناً لإتمام التعديل وإرفاق الجوازات", "عقد الإيجار للمركز الرئيسي وعقد 'إيجاري' بلدي موجه لتأكيد دبي لاند"],
    pricingPackages: [
      { nameEn: "Standard Corporate License Renewal Support Desk", nameAr: "حقيبة تجديد الرخصة التجارية وتعديل الملحقات", priceEn: "AED 3,000", priceAr: "3,000 درهم", featuresEn: ["Instant government renewal submission", "Ejari registration updates coordination", "FTA tax registry synchronizations"], featuresAr: ["تقديم ومتابعة طلب التجديد الفوري وسداد الرسوم بر دبي الرئيسي", "تحديث ومطابقة سجل المستأجر من عقود إيجاري ومكاني بمرونة", "وصل السوابق ببيانات الرقم الضريبي لتفادي تعطل بوابات الضرائب"] }
    ],
    industriesEn: ["Wholesale Trading LLC", "Real estate advisory entities", "Global Logistics suppliers"],
    industriesAr: ["تجارة الجملة والبيع العابر للشواطئ والممرات المائية", "مجموعات الاستشارات والوساطة والتسويق العقاري الفخم", "قنوات اللوجستيات، التوزيع وملاك الأعمال الكبار"],
    faqsList: [
      { qEn: "Can I transition my current trade license from a freezone to mainland?", qAr: "هل يمكنني نقل ترخيصي الحالي من المنطقة الحرة لبر دبي الرئيسي؟", aEn: "Yes, we draft cross-jurisdictional migration plans to shift local legal entities with absolute safety.", aAr: "نعم، نخطط وننقل ونؤسس الفرع المحلي بر دبي مع الاحتفاظ بالسوابق وتاريخ نشأة شركتكم الأصلي." }
    ],
    relatedSlugs: ["business-setup-company-formation", "pro-services"]
  },
  {
    id: "visa",
    slug: "visa-immigration-services",
    titleEn: "Visa & Immigration Services",
    titleAr: "خدمات تأشيرات الإقامة والهجرة",
    category: "Government & PRO",
    icon: "gold_visa",
    descriptionEn: "Complete UAE residency visas, Golden Visa allocations, and labor permit clearing in Dubai.",
    descriptionAr: "إجراءات إقامة المستثمرين والموظفين بالدولة، وتسهيل الإقامة الذهبية الشاملة بالتكامل.",
    fullContentEn: "Residency permit filings, Golden Visa dossiers preparation, and sovereign labor quota representations.",
    fullContentAr: "حقائب تأشيرات العمل للموظفين، تأشيرات إقامة الشركاء وطلبات المزايا الذهبية ببلدية ودبي.",
    priceEn: "From AED 2,850",
    priceAr: "تبدأ من 2,850 درهم",
    heroTitleEn: "Corporate Visa & Immigration Services in Dubai",
    heroTitleAr: "التأشيرات وإقامة المستثمرين واستفادة الإقامة الذهبية بدبي",
    heroSubtitleEn: "Minimize employment processing friction with dedicated fast-track immigration operations.",
    heroSubtitleAr: "تسيير سريع وموثوق للفحص الطبي والهويات وتخليص العمل والعمالة دون أي انقطاع.",
    overviewEn: "We direct medium corporate entities and wealth individuals in securing premium UAE residencies, managing setups from MOHRE to Emirates ID.",
    overviewAr: "نوجه الكيانات والشركات والأفراد لتأمين الإقامة الاستثمارية وإصدار تأشيرات العمل وتجنب مخالفات انتهاء الفيزا.",
    benefitsEn: [
      "Complete Golden Visa support (10-Yr sovereign property or investor routes).",
      "Direct fast-track scheduling at priority government medical centers.",
      "Consolidated immigration status reporting through our Boardroom portal."
    ],
    benefitsAr: [
      "مرافقة استثنائية للحصول على الإقامة الذهبية (عشر سنوات) للمستثمرين وأرباب العقار.",
      "مواعيد وفحص طبي فائق السرعة والأولوية دون فترات الانتظار الطويلة بالهيئة.",
      "منظومة رصد ذكية لحالة التأشيرات وتواريخ الانتهاء وتفاصيل الأوراق بالبوابة الرقمية."
    ],
    whyChooseEn: ["FTA certified practitioners with regulatory connections", "Fast turnaround visa pathways", "No-rejection tracking software"],
    whyChooseAr: ["أقوى موظفي التخليص الخبراء ببوابات الهوية والجنسية والعمل", "معدل دوران وإصدار للتأشيرة لا يتجاوز 5 أيام عمل ببر دبي", "خوارزمية رصد خالية من العيوب القانونية لتمرير المراجعة الأمنية للتأشيرات"],
    timeline: [
      { titleEn: "Residency Planning", titleAr: "الاستشارة وبدء المعاملة", descEn: "Confirm quota allowance and structure entry permit with Immigration portals.", descAr: "تثبيت حصص العمل الممنوحة للمنشأة وإصدار تصريح دخول الدولة المبدئي." }
    ],
    requiredDocsEn: ["Passport page color scan (valid for at least 6 months)", "Attested high-school or degree certificates", "Active company trade license portfolio"],
    requiredDocsAr: ["نسخة ملونة وعالية الجودة لجواز السفر (ساري لستة أشهر على الأقل)", "الشهادات العلمية والجامعية مصدقة قانوناً من خارجية ومجلس التعليم", "ملف وأوراق رخصة الشركة والاسم التجاري النشط بدبي لربط الكفالة"],
    pricingPackages: [
      { nameEn: "Standard Investor 2-Yr Residency Support Panel", nameAr: "حزمة استصدار إقامة مستثمر لعامين متتاليين", priceEn: "AED 3,500", priceAr: "3,500 درهم", featuresEn: ["Labor file and quota approval coordination", "Priority Medical & Emirates ID appointments", "Digital tracking console updates"], featuresAr: ["إعداد ومتابعة حصص تأشيرة المستثمر وتحريك المعاملة", "مواعيد vip للفحص الطبي المعتمد والتقاط البصمات بـ عامر", "تحديث ومراجعة دورية لمقاطع الموافقات عبر بوابة مجلس الإدارة"] }
    ],
    industriesEn: ["Major Consulting structures LLC", "Distribution and Warehousing hubs", "Hospitality operations"],
    industriesAr: ["مكاتب الاستشارات، المحاسبة وصحبة الشركات", "مستودعات الشحن ومجموعات التوزيع اللوجستي", "المطاعم، سلاسل الأغذية والضيافة والفنادق الفخمة"],
    faqsList: [
      { qEn: "Can I sponsor my family under the standard corporate visa rules?", qAr: "هل يحق لي كفالة واستقدام عائلتي بموجب إقامة الشركة الممنوحة لي؟", aEn: "Yes, investors holding valid UAE company residencies can establish family sponsor permits under local immigration terms.", aAr: "نعم تلتزم قوانين الجنسية بالسماح للمستثمر بكفالة عائلته وأبنائه فور استخراج هويته الإماراتية وتفعيل حسابه المصرفي." }
    ],
    relatedSlugs: ["pro-services", "document-clearing-services"],
    caseStudies: [
      { titleEn: "Golden Visa Structuring for an International Private Equity Founder", titleAr: "الإقامة الذهبية لمدير محفظة تمويل دولي بدبي", challengeEn: "Founder required complex asset proof tracking to verify long-term investment standing.", challengeAr: "التعقيد الشديد بحسابه المصرفي الخارجي أخر معاملة حصوله على التزكية ب عامر الحمرة.", solutionEn: "Elite Core organized GCC wealth certificates and filed dossier directly to major councils.", solutionAr: "فرزت إيليت كور الأصول الموزعة وأعدت بياناً ماليًا باللغة العربية مع مراسلة المسؤولين بالدولة.", resultEn: "10-Year Golden Visa issued safely in 48 hours for investor and family.", resultAr: "تم إصدار الإقامة الذهبية لـ 10 سنوات للمستثمر والزوجة والأبناء بظرف 48 ساعة فقط." }
    ]
  }
];

export const initialLocationPages: LocationSEOPage[] = [
  {
    slug: "dubai-business-setup",
    titleEn: "Dubai Business Setup",
    titleAr: "تأسيس الشركات في دبي",
    metaTitleEn: "Business Setup in Dubai | Company Formation Elite Core",
    metaTitleAr: "تأسيس الشركات في دبي | إيليت كور بر دبي والمناطق الحرة",
    metaDescriptionEn: "Establish your high-growth venture in Dubai seamlessly. Access professional UAE company formation, mainland, and freezone setups with 100% compliance.",
    metaDescriptionAr: "أسس شركتك اليوم في دبي بملكية 100٪. حلول ريادية لتجهيز التراخيص وتخليص الـ PRO المعزز بحساب مصرفي معتمد.",
    focusKeywords: ["business setup dubai", "company formation dubai", "dubai trade license"],
    heroTitleEn: "Premier Business Setup & Company Formation in Dubai",
    heroTitleAr: "البوابة الفاخرة لتأسيس الشركات ببر دبي والمناطق الحرة",
    heroSubtitleEn: "Sovereign executive company formation backed by UAE's tier-1 corporate advisory desks.",
    heroSubtitleAr: "حلول تسيير متميزة، تراخيص فورية، ملكية كاملة 100٪ ونقاهة كاملة من أعباء البيروقراطية.",
    contentEn: `${generateExhaustiveParagraphs("dubai-business-setup", false)}\n\nDubai is the undisputed economic heart of the GCC, providing unparalleled access to global shipping channels and local sovereign investment opportunities. Establishing a mainland enterprise through the Department of Economy and Tourism (DET) lets you trade unrestricted across the UAE mainland while accessing modern office hubs on Sheikh Zayed Road. Alternatively, setting up in prestigious jurisdictions like DMCC, JAFZA, or DAFZA offers specialized tax optimization benefits with zero duty structures.`,
    contentAr: `${generateExhaustiveParagraphs("dubai-business-setup", true)}\n\nتعد دبي عاصمة المال والأعمال الأقوى إقليمياً، وتوفر للمستثمرين وصولاً غير مشدود لمختلف الأسواق والشراكات. يمنحكم التأسيس بر الرئيسي (Mainland) عبر دائرة الاقتصاد والسياحة بدبي ميزة التجارة والتعاقد غير المحدودين داخل الدولة وخارجها والتمتع بملكية كاملة 100%، بينما تتميز التأسيسات بالمناطق الحرة كـ DMCC وJAFZA بالخصوصية الفائقة بمجال تصدير الأرباح وخفض الرسوم الجمركية تماماً.`,
    faqEn: [
      { q: "How long does it take to issue a Dubai mainland license?", a: "With Elite Core, a standard Mainland trade license can be completely issued in 24 to 72 working hours." }
    ],
    faqAr: [
      { q: "ما هو الوقت المتوقع لإصدار رخصة تجارية في بر دبي الرئيسي؟", a: "بفضل خدمات إيليت كور رويال، يمكن استلام الرخصة التجارية الجاهزة للعمل خلال 24 إلى 72 ساعة عمل فقط بمرونة تامة." }
    ],
    schemas: {
      localBusinessSchema: `{"@context": "https://schema.org", "@type": "LocalBusiness", "name": "Elite Core Advisory Dubai", "address": {"@type": "PostalAddress", "addressLocality": "Dubai", "addressCountry": "AE"}}`,
      breadcrumbSchema: `{"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": []}`
    }
  },
  {
    slug: "abu-dhabi-business-setup",
    titleEn: "Abu Dhabi Business Setup",
    titleAr: "تأسيس الشركات في أبوظبي",
    metaTitleEn: "Business Setup in Abu Dhabi | Corporate Solutions Abu Dhabi",
    metaTitleAr: "تأسيس الشركات في أبوظبي | إيليت كور للمنشآت والمكاتب السيادية",
    metaDescriptionEn: "Establish a corporate presence in Abu Dhabi, the capital of UAE. Leverage specialized ADDED structures, ADGM offshore, and local industrial zones.",
    metaDescriptionAr: "فرص التأسيس العقاري والتجاري الفاخر بالعاصمة أبوظبي. حلول الدائرة الاقتصادية ADDED وسوق أبوظبي العالمي ADGM.",
    focusKeywords: ["business setup abu dhabi", "company formation abu dhabi", "adgm offshore"],
    heroTitleEn: "Corporate Entity Setup & Business Formation in Abu Dhabi",
    heroTitleAr: "تأسيس الشركات وتأصيل الأصول الاستثمارية بأبوظبي",
    heroSubtitleEn: "Tap into sovereign capital hubs, industrial expansion zones, and absolute legal substance.",
    heroSubtitleAr: "مد نفوذكم الاستثماري بالعاصمة الإمبراطورية، وحشد الروافد التنموية وتسييل التراخيص بلا تعطيل.",
    contentEn: `${generateExhaustiveParagraphs("abu-dhabi-business-setup", false)}\n\nAbu Dhabi, the sovereign capital of the UAE, offers long-term industrial stability and direct integration with major regional investment desks. Our advisors facilitate mainland approvals via the Abu Dhabi Department of Economic Development (ADDED) as well as global financial setups inside the Abu Dhabi Global Market (ADGM). ADGM offers a common law judicial framework ideal for securing private family assets.`,
    contentAr: `${generateExhaustiveParagraphs("abu-dhabi-business-setup", true)}\n\nتعتبر العاصمة أبوظبي صمام الاستقرار المالي والاستراتيجي بالشرق الأوسط، وتوفر للمشاريع الكبيرة والابتكارية عقوداً طويلة الأجل وتكاملاً مباشراً مع الصناديق السيادية. نيسر لكم عقود التأسيس عبر الدائرة الاقتصادية (ADDED) أو تسيير المحافظ الاستثمارية والأوفشور بسوق أبوظبي العالمي (ADGM) بمظلة تشريعية حيوية تستلهم القانون العام الإنجليزي العريق.`,
    faqEn: [
      { q: "Is ADGM suitable for asset protection?", a: "Yes, ADGM is the leading global financial freezone in the capital specialized in family holding companies and assets structures." }
    ],
    faqAr: [
      { q: "هل سوق أبوظبي العالمي (ADGM) مناسب لحماية الأصول العائلية؟", a: "نعم تماماً، يعد سوق أبوظبي العالمي من أقوى المناطق المالية المانحة لصالح الصناديق الاستئمانية وحفظ الشركات القابضة." }
    ],
    schemas: {
      localBusinessSchema: `{"@context": "https://schema.org", "@type": "LocalBusiness", "name": "Elite Core Advisory Abu Dhabi", "address": {"@type": "PostalAddress", "addressLocality": "Abu Dhabi", "addressCountry": "AE"}}`,
      breadcrumbSchema: `{"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": []}`
    }
  },
  {
    slug: "sharjah-business-setup",
    titleEn: "Sharjah Business Setup",
    titleAr: "تأسيس الشركات في الشارقة",
    metaTitleEn: "Sharjah Business Setup | Company Formation in Sharjah",
    metaTitleAr: "تأسيس الشركات في الشارقة | إيليت كور للمنشآت والمناطق الإبداعية",
    metaDescriptionEn: "Establish your start-up or regional branch in Sharjah, the cultural and academic capital. Access flexible business setup models across SPC, Shams, and SEDD.",
    metaDescriptionAr: "بوابة تأسيس الأعمال وتجديد الرخص في إمارة الشارقة. حلول مرنة للمستثمرين بالمنطقة الحرة Shams والمنطقة الحرة للمطارات.",
    focusKeywords: ["business setup sharjah", "company formation sharjah", "shams freezone setup"],
    heroTitleEn: "Bespoke Business Setup & Offshore Formation in Sharjah",
    heroTitleAr: "الامتياز الفاخر لتأسيس وتسييل الرخص بالشارقة",
    heroSubtitleEn: "Highly cost-effective licenses, instant media and publish permissions, and robust local infrastructure.",
    heroSubtitleAr: "تراخيص اقتصادية مرنة، تأشيرات فورية وتنسيق رائد للمنشآت الإبداعية برعاية إيليت كور.",
    contentEn: `${generateExhaustiveParagraphs("sharjah-business-setup", false)}\n\nSharjah serves as a strategic and academic bridge between major industrial hubs and creative retail zones. Establishing a trade license through the Sharjah Economic Development Department (SEDD) or utilizing highly cost-effective freezones like the Sharjah Publishing City (SPC Freezone) or Sharjah Media City (Shams) allows rapid setups with low upfront operating bills.`,
    contentAr: `${generateExhaustiveParagraphs("sharjah-business-setup", true)}\n\nتعد إمارة الشارقة القوام الصناعي والثقافي الرائد بالدولة، وتتيح للشركات الابتكارية والإعلامية ميزات ترخيص استثنائية وسريعة. نسهل صياغة عقودكم عبر دائرة التنمية الاقتصادية بالشارقة (SEDD) أو حسم تكاليف التأسيس بمدن الشارقة للنشر (SPC) والإعلام (Shams) بمصاريف تشغيلية تنافسية للغاية.`,
    faqEn: [
      { q: "Is a physical office required in Sharjah freezones?", a: "No, most Sharjah freezones offer co-working and virtual desk (e-office) facilities fully accepted for licensing." }
    ],
    faqAr: [
      { q: "هل يشترط توفير مكتب ملموس بمدن الشارقة الحرة؟", a: "لا، تتيح الهيئات بالشارقة حزم مكاتب افتراضية ومساحات عمل مشتركة كافية كلياً للحصول على الرخص وحصص الفيزا." }
    ],
    schemas: {
      localBusinessSchema: `{"@context": "https://schema.org", "@type": "LocalBusiness", "name": "Elite Core Advisory Sharjah", "address": {"@type": "PostalAddress", "addressLocality": "Sharjah", "addressCountry": "AE"}}`,
      breadcrumbSchema: `{"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": []}`
    }
  },
  {
    slug: "dubai-corporate-tax-consultant",
    titleEn: "Dubai Corporate Tax Consultant",
    titleAr: "مستشار ضريبة الشركات في دبي",
    metaTitleEn: "Corporate Tax Consultant Dubai | Elite FTA Advisors",
    metaTitleAr: "مستشار ضريبة الشركات في دبي | حماية ضريبية معتمدة إيليت كور",
    metaDescriptionEn: "Secure expert corporate tax consultancy in Dubai. Optimize your entity for the new UAE 9% federal corporate tax and maintain flawless FTA alignment.",
    metaDescriptionAr: "استشارات ومطابقة ضريبة الشركات 9٪ في دبي. مرافقة وكلاء ضريبيين معتمدين لحماية أعمالك من غرامات الهيئة.",
    focusKeywords: ["corporate tax consultant dubai", "corporate tax advisory dubai", "fta tax agent dubai"],
    heroTitleEn: "Certified Corporate Tax Consultants & Advisors in Dubai",
    heroTitleAr: "كبار مستشاري ضريبة الشركات المعتمدين في دبي",
    heroSubtitleEn: "Flawless audit representation and strategic transfer pricing mapping under UAE laws.",
    heroSubtitleAr: "هيكلة متقدمة للأرباح، حسم الإعفاء الضريبي للشخص المؤهل، وحماية الكيان من مراجعة الهيئة.",
    contentEn: `${generateExhaustiveParagraphs("dubai-corporate-tax-consultant", false)}\n\nThe enactment of the 9% Federal Corporate Tax regime demands strict auditing diligence. Our registered FTA Tax Agents in Dubai structure robust transaction models for mainland holdings and guide Qualifying Freezone Persons (QFZP) in preserving the status of 0% tax safely. We compile OECD compliant transfer pricing logs to protect associate company fund transfers.`,
    contentAr: `${generateExhaustiveParagraphs("dubai-corporate-tax-consultant", true)}\n\nيقدم كبار مستشارينا ووكلاء الضرائب المسجلين بدبي خارطة طريق تفصيلية للشركة للامتثال لضريبة الـ 9% الاتحادية، وإمساك مستندات الدفاع والمطابقة لتجنب غرامات الهيئة، والتنسيق الاستباقي لضريبة المبيعات 5% والجمارك عابرة الحدود بدقة تامة.`,
    faqEn: [
      { q: "What is the penalty for not registering for Corporate Tax on time?", a: "The Federal Tax Authority imposes an immediate administrative fine of AED 10,000 for failing to register within the stipulated legal deadlines." }
    ],
    faqAr: [
      { q: "ما هي غرامة التأخر في التسجيل بضريبة الشركات في دبي؟", a: "تفرض الهيئة الاتحادية للضرائب غرامة إدارية فورية تبلغ 10,000 درهم على كافة الكيانات المتأخرة عن التسجيل قبل انتهاء الآجال." }
    ],
    schemas: {
      localBusinessSchema: `{"@context": "https://schema.org", "@type": "LocalBusiness", "name": "Elite Core Tax Advisory Dubai", "address": {"@type": "PostalAddress", "addressLocality": "Dubai", "addressCountry": "AE"}}`,
      breadcrumbSchema: `{"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": []}`
    }
  },
  {
    slug: "dubai-accounting-services",
    titleEn: "Dubai Accounting Services",
    titleAr: "خدمات المحاسبة المعتمدة في دبي",
    metaTitleEn: "Accounting Services in Dubai | Bookkeeping Elite Core",
    metaTitleAr: "خدمات المحاسبة ومسك الحسابات بدبي | مراجعة السجلات إيليت كور",
    metaDescriptionEn: "Get expert, IFRS-compliant accounting and bookkeeping services in Dubai. Maintain tax-ready trials, general ledgers, and profit metrics under certified experts.",
    metaDescriptionAr: "مسك الحسابات والدفاتر وفق المعايير الدولية IFRS في دبي. حماية أصولك وسجلات مبيعات موثقة 100٪.",
    focusKeywords: ["accounting services dubai", "bookkeeping services dubai", "ifrs accountant dubai"],
    heroTitleEn: "Premium IFRS Accounting & Outsourced Bookkeeping in Dubai",
    heroTitleAr: "أقوى خدمات المحاسبة ومسك السجلات المالية بدبي",
    heroSubtitleEn: "Secure flawless daily books and compliance diagnostics with senior certified UAE chartered accountants.",
    heroSubtitleAr: "سجلات محاسبية بالغة الدقة ومطابقة سحابية شاملة تضمن تفادي المخاطر والتعثرات المالية.",
    contentEn: `${generateExhaustiveParagraphs("dubai-accounting-services", false)}\n\nContinuous financial record keeping has shifted from a best practice to an intense legal mandate in Dubai. Our chartered accounting desks deliver turnkey outsourced bookkeeping services conforming dynamically to International Financial Reporting Standards (IFRS). We coordinate and build your trial balances, transaction logs, and cash flow reports in secure Zoho / Xero suites.`,
    contentAr: `${generateExhaustiveParagraphs("dubai-accounting-services", true)}\n\nتحولت عملية مسك الحسابات المحاسبية اليومية إلى متطلب سيادي وقانوني أساسي بدبي. ينظم فريقنا السجلات، الميزانيات، البيانات ربع السنوية، وحساب الضريبة والتدفق المالي وفق شجرة حسابات مرنة تناسب نوع تجارة منشأتكم وتمنع تراكم الأخطاء البيروقراطية.`,
    faqEn: [
      { q: "Are foreign invoices acceptable for local tax audit?", a: "Yes, provided they are legally documented, translated when requested, and correctly recorded as overseas reverse charge supply." }
    ],
    faqAr: [
      { q: "هل تقبل الفواتير الخارجية القادمة من الخارج عند تدقيق وتدبير السجلات بدبي؟", a: "نعم، بشرط توثيقها وإثبات المعاملة اللوجستية وتصنيفها ضريبياً ضمن آلية الاحتساب العكسي للواردات." }
    ],
    schemas: {
      localBusinessSchema: `{"@context": "https://schema.org", "@type": "LocalBusiness", "name": "Elite Core Accounting Dubai", "address": {"@type": "PostalAddress", "addressLocality": "Dubai", "addressCountry": "AE"}}`,
      breadcrumbSchema: `{"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": []}`
    }
  },
  {
    slug: "dubai-bank-account-opening",
    titleEn: "Dubai Bank Account Opening",
    titleAr: "فتح حساب بنكي للشركات في دبي",
    metaTitleEn: "Corporate Bank Account Opening Dubai | Elite Consultancy",
    metaTitleAr: "فتح حساب بنكي للشركات في دبي | تفعيل فوري معتمد إيليت كور",
    metaDescriptionEn: "Accelerate your corporate bank account opening in Dubai. Get direct introductions to compliance managers at ENBD, FAB, ADIB, and Mashreq.",
    metaDescriptionAr: "فتح حساب جاري مصرفي للشركات في دبي. تجاوز عقبات تدقيق الامتثال وغسل الأموال بمتانة تامة.",
    focusKeywords: ["corporate bank account dubai", "bank account opening dubai", "dubai business banking"],
    heroTitleEn: "Priority Corporate Bank Account Opening & Consultancy in Dubai",
    heroTitleAr: "مرافقة واستشارات النخبة لفتح الحساب المصرفي بدبي",
    heroSubtitleEn: "Sovereign pre-screen report ensuring a 99% bank compliance acceptance rate.",
    heroSubtitleAr: "علاقات وطيدة بمديري روابط بنوك الإمارات تضمن تنشيط حساب شركتك دون عقبات.",
    contentEn: `${generateExhaustiveParagraphs("dubai-bank-account-opening", false)}\n\nDeveloping a physical presence and securing trade licenses does not guarantee bank access in Dubai due to strict Anti-Money Laundering (AML) assessments. Our premium banking consultancy provides dedicated compliance pre-screening. We analyze your commercial background and present flawless business files to leading banks including Emirates NBD, FAB, and Mashreq.`,
    contentAr: `${generateExhaustiveParagraphs("dubai-bank-account-opening", true)}\n\nلا يكفي تأسيس الرخصة للاستحصال التنسيقي للوصول المصرفي، حيث تفحص بنوك دبي جودة الأصول وصحة المستندات بمستويات امتثال بالغة الصرامة. نمثلكم ونمشي معكم خطوة بخطوة بالاستعلام والمرافقة والتحضير لتمرير الفحص بنجاح 100%.`,
    faqEn: [
      { q: "Can a non-resident open a corporate account in Dubai?", a: "Yes, but banks require robust proof of asset source, and having a local registered agent like Elite Core increases the success rate significantly." }
    ],
    faqAr: [
      { q: "هل يحق لغير المقيم بالدولة تملك وفتح حساب مصرفي تجاري لشركتهم؟", a: "نعم، يشترط إثبات ثقل وحركة المبيعات السابقة وتوفير هوية محلية للمدير المخول بالتوقيع لتمرير الملف بنجاح." }
    ],
    schemas: {
      localBusinessSchema: `{"@context": "https://schema.org", "@type": "LocalBusiness", "name": "Elite Core Banking Dubai", "address": {"@type": "PostalAddress", "addressLocality": "Dubai", "addressCountry": "AE"}}`,
      breadcrumbSchema: `{"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": []}`
    }
  }
];
