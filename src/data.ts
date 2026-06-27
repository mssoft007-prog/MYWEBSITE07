import { Service, FAQ, Testimonial, Blog, Career, GeneralSettings } from "./types";

export const initialServices: Service[] = [
  {
    id: "csp",
    slug: "corporate-services-provider",
    titleEn: "Corporate Services Provider (CSP)",
    titleAr: "مزود الخدمات المؤسسية (CSP)",
    descriptionEn: "Licensed corporate agency services offering structured company administration, corporate structuring, and trust coordination.",
    descriptionAr: "خدمات الوكالة المؤسسية المرخصة التي تقدم إدارة الشركات وهيكلة الشركات وتنسيق الأمانة.",
    fullContentEn: "Establish a robust foundation for your enterprise with our premium Corporate Services. We deliver end-to-end administration, including branch establishments, nominee services, offshore administrative setup, and compliance filings with executive board support.",
    fullContentAr: "قم بإنشاء أساس متين لمؤسستك من خلال خدماتنا المؤسسية المتميزة. نحن نقدم إدارة متكاملة من البداية إلى النهاية، بما في ذلك تأسيس الفروع، وخدمات الترشيح، والإعداد الإداري الخارجي، وتقديم تقارير الامتثال مع دعم مجلس الإدارة التنفيذي.",
    category: "CSP",
    icon: "Briefcase",
    priceEn: "From AED 8,500/yr",
    priceAr: "من 8,500 درهم / سنوياً"
  },
  {
    id: "business-setup",
    slug: "business-setup-formation",
    titleEn: "Business Setup & Company Formation",
    titleAr: "تأسيس الشركات وإعداد الأعمال",
    descriptionEn: "Complete formation procedures in Mainland, Free Zones, and Offshore jurisdictions across all seven Emirates.",
    descriptionAr: "إجراءات التأسيس الكاملة في البر الرئيسي والمناطق الحرة والمناطق البحرية في جميع الإمارات السبع.",
    fullContentEn: "Our dedicated establishment team leads you through the entire company setup process. From initial trade name reservation to business sector classifications, obtaining corporate approvals, and final trade license distribution, we secure your status efficiently.",
    fullContentAr: "يقودك فريق التأسيس المخصص لدينا خلال عملية إعداد الشركة بأكملها. بدءاً من حجز الاسم التجاري الأولي إلى تصنيفات قطاع الأعمال، والحصول على الموافقات المؤسسية، وتوزيع الرخصة التجارية النهائية، نقوم بتأمين وضعك بكفاءة.",
    category: "Government & PRO",
    icon: "Building2",
    priceEn: "From AED 12,000",
    priceAr: "من 12,000 درهم"
  },
  {
    id: "gov-clearing",
    slug: "government-document-clearing",
    titleEn: "Government Document Clearing Services",
    titleAr: "خدمات تخليص المعاملات الحكومية",
    descriptionEn: "Rapid validation, notarization, and clearance of official enterprise documentation with UAE Ministries.",
    descriptionAr: "التحقق السريع والتوثيق وتخليص الوثائق الرسمية للمؤسسات مع الوزارات الإماراتية.",
    fullContentEn: "Navigate bureaucratic channels with our specialized task force. We ensure seamless submission and prompt validation of documents with the Ministry of Economy, Ministry of Justice, Municipalities, and the Civil Defense Authority.",
    fullContentAr: "تنقل في القنوات البيروقراطية مع فريق العمل المتخصص لدينا. نحن نضمن التقديم السلس والتحقق الفوري من المستندات مع وزارة الاقتصاد، ووزارة العدل، والبلديات، والدفاع المدني.",
    category: "Government & PRO",
    icon: "FileCheck",
    priceEn: "From AED 2,500",
    priceAr: "من 2,500 درهم"
  },
  {
    id: "freight",
    slug: "freight-clearing-forwarding",
    titleEn: "Freight Clearing & Forwarding",
    titleAr: "شحن وتخليص البضائع (بري، بحري وجوي)",
    descriptionEn: "Global logistics coordination with customs authorization for land, sea, and air freight cargo.",
    descriptionAr: "تنسيق الخدمات اللوجستية العالمية مع ترخيص الجمارك للشحن البري والبحري والجوي.",
    fullContentEn: "Deploying high-reliability freight management. We handle full container loads (FCL), less than container loads (LCL), air cargo consolidations, and strategic cross-border transshipments backed by full manifest assurance.",
    fullContentAr: "نشر إدارة شحن عالية الموثوقية. نحن نتعامل مع حمولات الحاويات الكاملة (FCL)، والحمولات الأقل من الحاويات (LCL)، وعمليات دمج الشحن الجوي، وعمليات الشحن العابر الاستراتيجية عبر الحدود المدعومة بضمان المانيفست الكامل.",
    category: "Logistics",
    icon: "Ship",
    priceEn: "Custom Quote",
    priceAr: "تسعيرة مخصصة"
  },
  {
    id: "customs",
    slug: "customs-clearance",
    titleEn: "Customs Clearance Services",
    titleAr: "خدمات التخليص الجمركي",
    descriptionEn: "Securing smooth border entries at Jebel Ali, DXB Airport, and other international freight ports.",
    descriptionAr: "تأمين دخول البضائع بسلاسة في جبل علي، ومطار دبي الدولي، وموانئ الشحن الدولية الأخرى.",
    fullContentEn: "Exempt your operations from delay penalties. We construct optimal customs classifications, prepare correct import/export documentation, process duty payments, and authorize immediate release of high-value freight cargo.",
    fullContentAr: "اعفِ عملياتك من غرامات التأخير. نحن نضع التصنيفات الجمركية المثلى، ونعد وثائق الاستيراد والتصدير الصحيحة، ونعالج مدفوعات الرسوم، ونأذن بالإفراج الفوري عن شحنات البضائع القيّمة.",
    category: "Logistics",
    icon: "Truck",
    priceEn: "From AED 1,800/cons",
    priceAr: "من 1,800 درهم / إرسالية"
  },
  {
    id: "banking",
    slug: "banking-consultancy",
    titleEn: "Banking Consultancy & Account Assistance",
    titleAr: "الاستشارات المصرفية والمساعدة في فتح الحسابات",
    descriptionEn: "Strategic advisory matching your business case with tier-1 UAE sovereign and international banks.",
    descriptionAr: "استشارات استراتيجية لمطابقة أعمالك مع البنوك الإماراتية والدولية من الدرجة الأولى.",
    fullContentEn: "Unlock UAE financial networks. We structure your corporate compliance folder, prepare direct business models required by underwriters, and liaise directly with senior commercial relationship managers at Emirates NBD, FAB, and ADIB.",
    fullContentAr: "افتح الشبكات المالية في الإمارات. نحن نقوم بهيكلة ملف الامتثال لشركتك، وإعداد نماذج الأعمال المباشرة المطلوبة من قبل شركات التأمين، والتواصل مباشرة مع مدراء العلاقات التجارية في بنك الإمارات دبي الوطني وبنك أبوظبي الأول وأبوظبي الإسلامي.",
    category: "Tax & Finance",
    icon: "ArrowRightLeft",
    priceEn: "From AED 5,000",
    priceAr: "من 5,000 درهم"
  },
  {
    id: "management",
    slug: "management-consultancy",
    titleEn: "Management Consultancy",
    titleAr: "الاستشارات الإدارية لمجالس الإدارة",
    descriptionEn: "Executive board level consulting to accelerate operational performance and strategic growth.",
    descriptionAr: "استشارات على مستوى مجلس الإدارة التنفيذي لتسريع الأداء التشغيلي والنمو الاستراتيجي.",
    fullContentEn: "Elevate your enterprise output. We construct market entry blueprints, introduce comprehensive governance frameworks, optimize standard operating procedures (SOPs), and direct commercial mergers or structural scaling projects.",
    fullContentAr: "ارفع مخرجات مؤسستك. نحن نبني مخططات دخول السوق، ونقدم أطر حوكمة شاملة، ونحسن إجراءات التشغيل القياسية (SOPs)، ونوجه عمليات الدمج التجاري أو مشاريع التوسع الهيكلي.",
    category: "CSP",
    icon: "BarChart3",
    priceEn: "Consultation Basis",
    priceAr: "بناءً على طلب الاستشارة"
  },
  {
    id: "it-consultancy",
    slug: "computer-systems-it-consultancy",
    titleEn: "Computer Systems & IT Consultancy",
    titleAr: "استشارات نظم الكمبيوتر وتكنولوجيا المعلومات",
    descriptionEn: "Planning secured cloud architectures, infrastructure design, and secure system implementations.",
    descriptionAr: "تخطيط بنيات السحاب المؤمنة وتصميم البنية التحتية وعمليات تنفيذ الأنظمة الآمنة.",
    fullContentEn: "Transform your digital capability. We design enterprise ERP blueprints, model compliance with UAE cyber regulations, structure hybrid cloud pipelines, and deploy ironclad security controls protecting intellectual assets.",
    fullContentAr: "حوّل قدرتك الرقمية. نحن نصمم مخططات تخطيط موارد المؤسسات (ERP)، وننمذج الامتثال للوائح الأمن السيبراني في الإمارات، ونبني خطوط السحاب الهجينة، وننشر ضوابط أمنية قوية لحماية الأصول الفكرية.",
    category: "IT & Marketing",
    icon: "Cpu",
    priceEn: "Hourly / Project Basis",
    priceAr: "بالساعة / حسب المشروع"
  },
  {
    id: "ecommerce",
    slug: "ecommerce-solutions",
    titleEn: "E-Commerce Solutions",
    titleAr: "حلول التجارة الإلكترونية الرقمية",
    descriptionEn: "Complete licensing, shopping architectures, payment gateway integrations, and logistics coordination.",
    descriptionAr: "الترخيص الكامل، وبنية المتاجر، وتكامل بوابات الدفع، وتنسيق الخدمات اللوجستية.",
    fullContentEn: "Launch a high-performance shopping network. We combine dynamic e-commerce business licensing with state-of-the-art payment bridges (Stripe, checkout.com), distribution pipelines, and inventory sync systems.",
    fullContentAr: "أطلق شبكة تسوق عالية الأداء. نحن نجمع بين ترخيص أعمال التجارة الإلكترونية الديناميكي وأحدث بوابات الدفع (Stripe, checkout.com)، وخطوط التوزيع، وأنظمة مزامنة المخزون.",
    category: "IT & Marketing",
    icon: "ShoppingBag",
    priceEn: "From AED 15,000",
    priceAr: "من 15,000 درهم"
  },
  {
    id: "accounting",
    slug: "accounting-bookkeeping-tax",
    titleEn: "Accounting, Bookkeeping & Tax Consultancy",
    titleAr: "المحاسبة ومسك الدفاتر والاستشارات الضريبية",
    descriptionEn: "Professional bookkeeping structured under IFRS guidelines to preserve enterprise financial integrity.",
    descriptionAr: "مسك دفاتر احترافي منظم وفقاً لإرشادات المعايير الدولية لإعداد التقارير المالية (IFRS).",
    fullContentEn: "Maintain accurate ledgers matching international audit rules. We handle continuous ledger balances, cash-flow reports, monthly statements, payroll journals, and financial performance reports to protect capital health.",
    fullContentAr: "احافظ على دفاتر حسابات دقيقة تطابق معايير التدقيق الدولية. نحن نتعامل مع موازين المراجعة المستمرة، وتقارير التدفق النقدي، والبيانات الشهرية، ودفاتر الرواتب، وتقارير الأداء المالي لحماية صحة رأس المال.",
    category: "Tax & Finance",
    icon: "Receipt",
    priceEn: "From AED 2,500/mo",
    priceAr: "من 2,500 درهم / شهرياً"
  },
  {
    id: "vat",
    slug: "vat-registration-filing",
    titleEn: "VAT Registration & Filing",
    titleAr: "التسجيل في ضريبة القيمة المضافة واحتسابها",
    descriptionEn: "Total compliance advisory matching the Federal Tax Authority (FTA) regulatory requirements.",
    descriptionAr: "استشارات امتثال كاملة تطابق المتطلبات التنظيمية لالهيئة الاتحادية للضرائب (FTA).",
    fullContentEn: "Minimize VAT liabilities safely. We oversee prompt registration, precise audit tracking, quarterly filing prep, FTA refund submissions, and compliance training to avoid heavy administrative penalties.",
    fullContentAr: "قلل من التزامات ضريبة القيمة المضافة بأمان. نحن نشرف على التسجيل الفوري، وتتبع التدقيق الدقيق، وإعداد الإقرارات الربع سنوية، وتقديم طلبات الاسترداد من الهيئة الاتحادية للضرائب، والتدريب على الامتثال لتجنب الغرامات الإدارية الثقيلة.",
    category: "Tax & Finance",
    icon: "Coins",
    priceEn: "From AED 1,000/qtr",
    priceAr: "من 1,000 درهم / ربع سنوي"
  },
  {
    id: "corporate-tax",
    slug: "corporate-tax-advisory",
    titleEn: "Corporate Tax Advisory",
    titleAr: "استشارات ضريبة الشركات الإماراتية الجديدة",
    descriptionEn: "Interpreting the UAE 9% Federal Corporate Tax regime to align and secure your yield metrics.",
    descriptionAr: "تفسير نظام ضريبة الشركات الاتحادية في الإمارات بنسبة 9٪ لمواءمة وتأمين مقاييس العائد لديك.",
    fullContentEn: "Prepare your enterprise structure for the active UAE corporate tax regime. We model your taxable profits, review transfer pricing structures, claim qualified exemptions, and build compliant executive accounting protocols.",
    fullContentAr: "جهز هيكل مؤسستك لنظام ضريبة الشركات الفعال في دولة الإمارات. نحن ننمذج أرباحك الخاضعة للضريبة، ونراجع هياكل تسعير التحويل، ونطالب بالإعفاءات المؤهلة، ونبني بروتوكولات محاسبية متوافقة.",
    category: "Tax & Finance",
    icon: "Percent",
    priceEn: "Structured Quote",
    priceAr: "تسعيرة مهيكلة"
  },
  {
    id: "web-dev",
    slug: "web-design-development",
    titleEn: "Web Design & Development",
    titleAr: "تصميم وتطوير المواقع والأنظمة الرقمية",
    descriptionEn: "Highly interactive corporate websites, customized enterprise software, and cloud applications.",
    descriptionAr: "مواقع إلكترونية تفاعلية للشركات، وبرمجيات مخصصة للمؤسسات، وتطبيقات سحابية.",
    fullContentEn: "Own your digital estate. We construct responsive, multilingual web assets using modern layouts, integrated custom APIs, secured database nodes, search-performance setups, and high-conversion landing systems.",
    fullContentAr: "امتلك عقارك الرقمي. نحن نبني أصول ويب سريعة الاستجابة ومتعددة اللغات باستخدام تخطيطات حديثة، وواجهات برمجة تطبيقات مخصصة متكاملة، ونقاط قواعد بيانات آمنة، وإعدادات أداء البحث، وأنظمة تحويل عالية.",
    category: "IT & Marketing",
    icon: "Code2",
    priceEn: "From AED 8,000",
    priceAr: "من 8,000 درهم"
  },
  {
    id: "pro",
    slug: "pro-services-liaison",
    titleEn: "PRO Services",
    titleAr: "خدمات العلاقات العامة والتعامل الحكومي (PRO)",
    descriptionEn: "Complete corporate representation for document authorizations across all public departments.",
    descriptionAr: "تمثيل كامل للشركات للحصول على تراخيص المستندات في جميع الإدارات العامة.",
    fullContentEn: "Outsource your administrative liaison. Our team manages direct interactions with the Department of Economic Development (DED), Dubai Municipality, Ministry of Human Resources, and immigration desks for frictionless enterprise ops.",
    fullContentAr: "استعن بمصادر خارجية للعمل كممثل إداري لك. يدير فريقنا التفاعلات المباشرة مع دائرة التنمية الاقتصادية (DED)، وبلدية دبي، ووزارة الموارد البشرية، ومكاتب الهجرة لتسهيل عمليات المؤسسة.",
    category: "Government & PRO",
    icon: "Users2",
    priceEn: "Monthly Retainer / Ad-hoc",
    priceAr: "اشتراك شهري / حسب الطلب"
  },
  {
    id: "trade-license",
    slug: "trade-license-assistance",
    titleEn: "Trade License Assistance",
    titleAr: "المساعدة والتوجيه في استخراج الرخص التجارية",
    descriptionEn: "Securing initial and renewal commercial, professional, industrial, or tourism licenses.",
    descriptionAr: "تأمين التراخيص التجارية أو المهنية أو الصناعية أو السياحية الجديدة والمعاد تجديدها.",
    fullContentEn: "Acquire your legal trading rights without hassle. We direct correct industry activity codes, select premium locations, secure regulatory third-party approvals (DHA, KHDA, etc.), and process swift annual renewals.",
    fullContentAr: "احصل على حقوق التداول القانونية الخاصة بك دون عناء. نحن نوجهك لاختيار رموز الأنشطة الصناعية الصحيحة، واختيار المواقع المتميزة، وتأمين الموافقات التنظيمية من الجهات الخارجية (هيئة الصحة بدبي، هيئة المعرفة والتنمية البشرية، إلخ)، ومعالجة التجديدات السنوية السريعة.",
    category: "Government & PRO",
    icon: "Award",
    priceEn: "From AED 3,500",
    priceAr: "من 3,500 درهم"
  },
  {
    id: "visa",
    slug: "visa-processing-immigration",
    titleEn: "Visa Processing & Immigration Support",
    titleAr: "استخراج التأشيرات والإقامة والدعم الرقمي للهجرة",
    descriptionEn: "Strategic residency visas, Golden Visas, investor permits, and employee quota management.",
    descriptionAr: "تأشيرات الإقامة الاستراتيجية، والتأشيرات الذهبية، وتصاريح المستثمرين، وإدارة حصص الموظفين.",
    fullContentEn: "Anchor your team and family in the UAE. We lead the full workflow for Golden Visas, corporate staff quotas, residency stamping, medical checks, and Emirates ID biometric appointments.",
    fullContentAr: "ثبّت موظفيك وعائلتك في دولة الإمارات. نحن نقود سير العمل الكامل للتأشيرات الذهبية، وحصص موظفي الشركات، وختم الإقامة، والفحوصات الطبية، ومواعيد البصمات لالهوية الإماراتية.",
    category: "Government & PRO",
    icon: "Compass",
    priceEn: "Per Visa Basis",
    priceAr: "حسب كل تأشيرة"
  }
];

export const initialFAQs: FAQ[] = [
  {
    id: "faq-1",
    category: "Business Setup",
    questionEn: "What are the primary differences between Mainland and Free Zone companies?",
    questionAr: "ما هي الاختلافات الرئيسية بين شركات البر الرئيسي وشركات المناطق الحرة؟",
    answerEn: "Mainland companies allow you to trade anywhere in the UAE and internationally with no geographical limits and enjoy absolute local government infrastructure. Free Zone companies offer 100% foreign ownership, import/export custom duty exemptions, but are geographically constrained to serve within their free zone or outside UAE borders unless utilizing a local distributor.",
    answerAr: "تتيح لك شركات البر الرئيسي التجارة في أي مكان داخل دولة الإمارات ودولياً دون قيود جغرافية والاستمتاع بالبنية التحتية للحكومة المحلية. تقدم شركات المناطق الحرة ملكية أجنبية بنسبة 100٪ وإعفاءات من الرسوم الجمركية على الاستيراد والتصدير، ولكنها مقيدة جغرافياً بالعمل داخل منطقتها الحرة أو خارج حدود الإمارات ما لم تستعن بموزع محلي."
  },
  {
    id: "faq-2",
    category: "Tax & VAT",
    questionEn: "What is the new corporate tax rate in the UAE?",
    questionAr: "ما هو معدل ضريبة الشركات الجديد في دولة الإمارات؟",
    answerEn: "Effective from financial years starting on or after June 1, 2023, the UAE corporate tax rate is set at 9% on taxable net profits exceeding AED 375,000. Profitable earnings below this specific threshold are taxed at 0% to support startups and small business operators.",
    answerAr: "اعتباراً من السنوات المالية التي تبدأ في أو بعد 1 يونيو 2023، تم تحديد معدل ضريبة الشركات في دولة الإمارات بنسبة 9٪ على الأرباح الصافية الخاضعة للضريبة التي تتجاوز 375,000 درهم إماراتي. تخضع الأرباح التي تقل عن هذا الحد لنسبة 0٪ لدعم الشركات الناشئة والمشاريع الصغيرة."
  },
  {
    id: "faq-3",
    category: "Immigration",
    questionEn: "Who qualifies for the prestigious UAE Golden Visa?",
    questionAr: "من المؤهل للحصول على التأشيرة الذهبية المرموقة في دولة الإمارات؟",
    answerEn: "The UAE Golden Visa is a 10-year residency permit available to global investors (purchasing property valued starting from AED 2M), elite entrepreneurs, highly knowledgeable science/research researchers, outstanding creative performers, and executive professionals earning a salary exceeding AED 30,000 per month.",
    answerAr: "التأشيرة الذهبية لدولة الإمارات هي تصريح إقامة لمدة 10 سنوات متاح للمستثمرين العالميين (شراء عقار بقيمة تبدأ من 2 مليون درهم)، ورواد الأعمال النخبة والباحثين العلميين المتميزين، والمبدعين، والمهنيين التنفيذيين الذين تتجاوز رواتبهم 30,000 درهم شهرياً."
  },
  {
    id: "faq-4",
    category: "General",
    questionEn: "How long does it typically take to obtain a UAE business trade license?",
    questionAr: "كم من الوقت يستغرق عادة الحصول على رخصة تجارية في دولة الإمارات؟",
    answerEn: "For quick digital setups in select free zones, trade licenses can be processed in just 24 to 48 hours. For standard corporate mainland setups requiring custom office space, governmental clearances, and DED approvals, the entire timeline spans approximately 5 to 10 working days.",
    answerAr: "بالنسبة للتأسيس الرقمي السريع في مناطق حرة محددة، يمكن معالجة التراخيص التجارية في غضون 24 إلى 48 ساعة فقط. بالنسبة للتأسيس العادي في البر الرئيسي الذي يتطلب مساحة مكتبية حكومية، وتخليصاً من الدوائر الحكومية، وموافقة دائرة التنمية الاقتصادية، تستغرق العملية بأكملها من 5 إلى 10 أيام عمل تقريباً."
  }
];

export const initialTestimonials: Testimonial[] = [
  {
    id: "test-1",
    nameEn: "Sarah Montgomery",
    nameAr: "سارة مونتغمري",
    companyEn: "DecaTech Group Middle East",
    companyAr: "مجموعة ديكاتيك الشرق الأوسط",
    roleEn: "Chief Financial Officer",
    roleAr: "المدير المالي التنفيذي",
    reviewEn: "Entering the Dubai market was effortless. Their corporate visa, office setup, and local tax structuring teams cleared every roadblock instantly.",
    reviewAr: "كان دخول سوق دبي سهلاً للغاية. لقد ذلل فريق التأشيرات وإعداد المكاتب وهيكلة الضرائب المحلية لديهم كل العقبات على الفور.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80"
  },
  {
    id: "test-2",
    nameEn: "Tariq Al-Mansoori",
    nameAr: "طارق المنصوري",
    companyEn: "Al-Mansoori Global Trade",
    companyAr: "المنصوري للتجارة العالمية",
    roleEn: "Managing Director",
    roleAr: "العضو المنتدب",
    reviewEn: "Their customs clearance and freight forwarding capabilities are phenomenal. Port clearance issues at Jebel Ali that used to delay us are now resolved in mere hours.",
    reviewAr: "قدراتهم في التخليص الجمركي وشحن البضائع مذهلة. مشكلات التخليص في ميناء جبل علي التي كانت تؤخرنا في السابق أصبح يتم حلها الآن في ساعات معدودة.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80"
  },
  {
    id: "test-3",
    nameEn: "Amara Okeke",
    nameAr: "أمارا اوكيّكي",
    companyEn: "Nile E-Commerce Hub",
    companyAr: "نايل للتجارة الإلكترونية",
    roleEn: "Founder & CEO",
    roleAr: "المؤسس والرئيس التنفيذي",
    reviewEn: "Setting up our online marketplace with corporate banking support gave us an immense competitive edge. Responsive, transparent, and deep local advisory.",
    reviewAr: "منحنا إنشاء سوقنا الرقمي بدعم فتح الحسابات المصرفية ميزة تنافسية غاية في الأهمية. استشاراتهم سريعة الاستجابة وشفافة وتدل على معرفة محلية عميقة.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=150&q=80"
  }
];

export const initialBlogs: Blog[] = [
  {
    id: "blog-1",
    slug: "uae-corporate-tax-guide-2026",
    title: "The Ultimate Guide to UAE Corporate Tax Guidelines & Exemptions",
    summary: "A deep strategic review of the 9% UAE federal corporate tax layout, specifying qualifying free zone exceptions and compliance rules.",
    content: `
# Navigating the UAE Corporate Tax Landscape

As the United Arab Emirates continues to position itself as a transparent, world-class financial center, the introduction of the Federal Corporate Tax represents a milestone in the nation's regulatory environment. This comprehensive article break down the most essential variables corporate officers must monitor to secure audit compliance.

## Key Framework Elements

1. **Standard Rate**: A highly competitive rate of **9%** is applied on taxable profits exceeding **AED 375,000**.
2. **Qualifying Free Zone Entities**: Free Zone operators maintaining adequate substance and not conducting business with the Mainland can leverage a **0%** preferential tax rate on qualified transactions.
3. **Exempt Parties**: Sovereign institutions, government-controlled entities, natural resource extractors, and qualified charitable funds remain exempt under strictly regulated circumstances.

## Immediate Action Checklist

* **Review transfer pricing policies** to align commercial transactions with Arm's Length parameters under OECD principles.
* **Update bookkeeping charts of accounts** to isolate taxable profit centers from qualifying tax-free divisions.
* **Determine optimal tax grouping** structures if managing several corporate subsidiaries across various Emirates.

## Frequently Asked Questions & Answers

Q: What is the standard corporate tax rate in the UAE?
A: The standard corporate tax rate is 9% on taxable profits exceeding AED 375,000.

Q: Are free zone companies exempt from UAE corporate tax?
A: Yes, free zone companies can qualify for a 0% rate if they maintain adequate substance and do not trade directly with mainland UAE.

Our accounting and tax consultants team is ready to audit your financial structure to prepare you fully.
    `,
    language: "en",
    author: "Mohammed Al-Sudais",
    category: "Tax & Finance",
    publishedAt: "2026-05-30",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80",
    status: "published",
    seo: {
      focusKeyword: "corporate tax",
      metaTitle: "Ultimate Guide to UAE Corporate Tax Exemptions | 2026 Guide",
      metaDescription: "Learn everything about the UAE 9% Corporate Tax, Mainland vs Free Zone guidelines, and steps to keep your company fully compliant.",
      canonicalUrl: "https://yourconsultancy.ae/blog/uae-corporate-tax-guide-2026",
      ogTitle: "UAE Corporate Tax 2026 Strategy",
      ogDescription: "Essential roadmap for executives managing GCC tax liability structured under the latest FTA guidelines.",
      twitterTitle: "UAE Corporate Tax 2026 Guide",
      twitterDescription: "Stay compliant under the latest 9% Corporate Tax regulations.",
      robotsMeta: "index, follow",
      seoScore: 92,
      keywordDensity: 2.1,
      readabilityScore: 88,
      aiSuggestions: [
        "Include more headers targeting 'FTA refund requirements'.",
        "Add internal hyperlinks pointing to VAT advisory services.",
        "Include an visual infograph mapping freezone taxation zones."
      ],
      internalLinksCount: 2
    }
  },
  {
    id: "blog-arabic-1",
    slug: "arabic-guide-tax-2026",
    title: "الدليل الشامل لقوانين ضريبة الشركات الجديدة في الإمارات والإعفاءات المتاحة",
    summary: "مراجعة استراتيجية عميقة لهيكل ضريبة الشركات الاتحادية في الإمارات بنسبة 9٪، مع التركيز على إعفاءات المناطق الحرة وقواعد الامتثال.",
    content: `
# تصفح المشهد الضريبي للمؤسسات في دولة الإمارات العربية المتحدة

مع استمرار دولة الإمارات العربية المتحدة في ترسيخ مكانتها كمركز مالي عالمي شفاف، يمثل إدخال ضريبة الشركات الاتحادية علامة فارقة في البيئة التنظيمية للبلاد. يوضح هذا المقال المتكامل أهم المتغيرات التي يجب على مسؤولي الشركات مراقبتها لتأمين الامتثال للتدقيق.

## عناصر الإطار الضريبي الأساسية

1. **المعدل القياسي**: يتم تطبيق معدل تنافسي للغاية يبلغ **9٪** على الأرباح الخاضعة للضريبة التي تتجاوز **375,000 درهم إماراتي**.
2. **كيانات المنطقة الحرة المؤهلة**: يمكن لشركات المناطق الحرة التي تحافظ على وجود مادي وتجاري كافٍ ولا تجري أعمالاً مع البر الرئيسي الاستفادة من معدل ضريبة تفضيلي بنسبة **0٪** على المعاملات المؤهلة.
3. **الأطراف المعفاة**: تظل المؤسسات السيادية والشركات الخاضعة لسيطرة الحكومة والجهات المرخصة لاستخراج الموارد الطبيعية معفاة بموجب شروط تنظيمية صارمة.

## قائمة الإجراءات الفورية اللازمة للشركات

* **مراجعة سياسات تسعير المعاملات** لمواءمة المعاملات التجارية مع معايير مبدأ التعامل المحايد وفق إرشادات منظمة التعاون الاقتصادي والتنمية.
* **تحديث شجرة الحسابات المحاسبية** لعزل مراكز الأرباح الخاضعة للضريبة عن الأقسام المؤهلة للإعفاء.
* **تحديد هياكل المجموعات الضريبية المثلى** في حال إدارة عدة شركات تابعة في مختلف الإمارات.

فريق مستشاري الضرائب لدينا على استعداد دائم لمراجعة هيكلك المالي بدقة لمساعدتك في الاستعداد الكامل.
    `,
    language: "ar",
    author: "محمد السديس",
    category: "Tax & Finance",
    publishedAt: "2026-05-30",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80",
    status: "published",
    seo: {
      focusKeyword: "ضريبة الشركات",
      metaTitle: "دليلك الشامل لضريبة الشركات في دولة الإمارات | 2026",
      metaDescription: "تعرف على كل التفاصيل المتعلقة بضريبة الشركات بنسبة 9٪ في الإمارات، والفرق بين شركات البر الرئيسي وشركات المناطق الحرة.",
      canonicalUrl: "https://yourconsultancy.ae/ar/blog/arabic-guide-tax-2026",
      ogTitle: "دليل ضريبة الشركات الإماراتية 2026",
      ogDescription: "خارطة طريق تنفيذية لقادة الأعمال لتجنب الغرامات وتنظيم ضريبة الشركات.",
      twitterTitle: "دليل ضريبة الشركات 2026",
      twitterDescription: "التزام كامل بضريبة الشركات بنسبة 9٪ تحت توجيه الهيئة الاتحادية للضرائب.",
      robotsMeta: "index, follow",
      seoScore: 95,
      keywordDensity: 1.9,
      readabilityScore: 90,
      aiSuggestions: [
        "أضف روابط داخلية لخدمات استشارات المحاسبة.",
        "اشرح الحالات التي تتطلب مراجعة من الهيئة الاتحادية للضرائب."
      ],
      internalLinksCount: 3
    }
  },
  {
    id: "blog-2",
    slug: "dubai-golden-visa-benefits",
    title: "Why Dubai is the Best Destination for Elite Entrepreneurs & Investors",
    summary: "Discover the extensive legal security, capital freedom, and Golden Visa benefits drawing high-net-worth founders to Dubai.",
    content: `
# The Global Powerhouse: Dubai in 2026

Dubai has transcended typical geographic classification to become the undisputed entrepreneurial capital of the Eastern Hemisphere. Fueled by a continuous influx of premium capital, flexible visa frameworks, and elite safety, here is why high-growth business founders are establishing permanent operations here.

## Sovereign Business Advantages

* **100% Capital Repatriation**: Absolute control to transfer foreign profits securely without withholding restrictions.
* **Unmatched Sovereign Safety**: Ranked continuously among the top safest cities worldwide, providing the perfect secure cradle for executive families.
* **Intercontinental Proximity**: Dubai International Airport (DXB) serves as a hyper-connected nexus placing 2.5 billion consumers within a four-hour flight radius.

## Frequently Asked Questions & Answers

Q: What are the main benefits of a Dubai Golden Visa?
A: It offers long-term 10-year residency, 100% business ownership, no local sponsor requirements, and ability to sponsor family.

Q: Is a local sponsor required for business setup in Dubai?
A: No, recent amendments allow 100% foreign ownership in mainland and free zone sectors without a local UAE sponsor for most licensing classes.

Our legal visa assistance team is fully integrated to process your golden application and secure your multi-year residency with zero administrative stress.
    `,
    language: "en",
    author: "Fatima Al-Suwaidi",
    category: "Immigration",
    publishedAt: "2026-05-28",
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=800&q=80",
    status: "published",
    seo: {
      focusKeyword: "Dubai Golden Visa",
      metaTitle: "Why Elite Entrepreneurs Call Dubai Home | Golden Visa Guide",
      metaDescription: "Detailing the unique corporate, personal, and geographic advantages attracting modern global founders to Dubai.",
      canonicalUrl: "https://yourconsultancy.ae/blog/dubai-golden-visa-benefits",
      ogTitle: "Founder Life in Dubai",
      ogDescription: "Discover how establishing a GCC headquarters in Dubai unlocks capital networks.",
      twitterTitle: "Dubai Golden Visa Advantages",
      twitterDescription: "Global founder benefits of UAE residency.",
      robotsMeta: "index, follow",
      seoScore: 89,
      keywordDensity: 1.5,
      readabilityScore: 85,
      aiSuggestions: [
        "Include bullet points mapping property purchase amounts for investors.",
        "Add a direct link to the visa processing service page."
      ],
      internalLinksCount: 1
    }
  }
];

export const initialCareers: Career[] = [
  {
    id: "car-1",
    titleEn: "Senior Tax Advisory & Corporate Accountant",
    titleAr: "مستشار ضريبي أقدم ومحاسب قانوني",
    departmentEn: "Taxation & Client Accounts",
    departmentAr: "الضرائب وحسابات العملاء",
    locationEn: "Downtown Dubai (On-site)",
    locationAr: "وسط مدينة دبي (من الموقع)",
    typeEn: "Full-time",
    typeAr: "دوام كامل",
    salaryRange: "AED 18,000 - 24,000 / month",
    requirementsEn: [
      "Chartered Accountant certification (ACA, ACCA, CPA, or equivalent UAE registration).",
      "Minimum 5 years of post-qualification experience in Dubai, managing complex FTA audits.",
      "In-depth command of Free Zone qualifying substance and Corporate Tax calculations."
    ],
    requirementsAr: [
      "شهادة محاسب قانوني معتمد (ACA, ACCA, CPA أو ما يعادلها في دولة الإمارات).",
      "خبرة لا تقل عن 5 سنوات بعد التأهيل في دبي، في إدارة عمليات التدقيق الضريبي المعقدة للهيئة الاتحادية للضرائب.",
      "فهم عميق لقواعد جوهر النشاط التجاري للمناطق الحرة وحسابات ضريبة الشركات."
    ],
    descriptionEn: "We are seeking an executive-level Tax Advisor with premium capability to structures financial strategies for multinational clients setting up multi-divisional enterprises in GCC.",
    descriptionAr: "حن نبحث عن مستشار ضريبي على مستوى تنفيذي يتمتع بقدرة متميزة على هيكلة الاستراتيجيات المالية للعملاء الدوليين الذين يؤسسون شركات متعددة الأقسام في دول الخليج.",
    status: "active"
  },
  {
    id: "car-2",
    titleEn: "Senior PRO Liaison Specialist",
    titleAr: "أخصائي علاقات عامة ومعاملات حكومية (PRO) أقدم",
    departmentEn: "Government Operations",
    departmentAr: "العمليات الحكومية",
    locationEn: "Dubai Mainland / Remote Hybrid",
    locationAr: "دبي البر الرئيسي / عمل هجين",
    typeEn: "Full-time",
    typeAr: "دوام كامل",
    salaryRange: "AED 12,000 - 15,000 / month",
    requirementsEn: [
      "Fluency in English & Arabic with deep writing precision.",
      "Active UAE driving license with verified custom access across all public departments.",
      "Strong established relationships inside DED, MoHRE, and Immigration."
    ],
    requirementsAr: [
      "إتقان اللغتين الإنجليزية والعربية بدقة كتابية متناهية.",
      "رخصة قيادة إماراتية سارية المفعول مع إمكانية وصول وتحقيق مؤكد عبر جميع الدوائر الحكومية.",
      "علاقات متميزة وقائمة داخل دائرة التنمية الاقتصادية، وزارة الموارد البشرية، وإدارات الإقامة والهجرة."
    ],
    descriptionEn: "Lead our client document coordination flow, managing complex business formation setups, visa clearing operations, and municipal commercial clearances.",
    descriptionAr: "قيادة وتنسيق وثائق العملاء لدينا، وإدارة إعداد تأسيس الشركات المعقدة، وعمليات تخليص التأشيرات والتراخيص التجارية البلدية.",
    status: "active"
  }
];

export const defaultSettings: GeneralSettings = {
  siteNameEn: "Elite Core Advisory LLC | Corporate Services UAE",
  siteNameAr: "إليت كور للاستشارات والخدمات المؤسسية ذ.م.م",
  taglineEn: "Empowering Businesses. Simplifying Growth.",
  taglineAr: "تمكين الشركات. تسهيل النمو.",
  phone: "+971 4 501 8899",
  email: "info@elitecoreadvisory.com",
  addressEn: "Suite 408, Al Farooq Tower, Sheikh Zayed Road, Downtown Dubai, UAE",
  addressAr: "جناح 408، برج الفاروق، شارع الشيخ زايد، وسط مدينة دبي، دولة الإمارات العربية المتحدة",
  whatsappNumber: "+971505018899",
  officeHoursEn: "Monday - Friday: 8:30 AM - 6:00 PM (Saturday - Sunday Closed)",
  officeHoursAr: "الإثنين - الجمعة: 8:30 صباحاً - 6:00 مساءً (السبت - الأحد عطلة)",
  metaKeywordsEn: "elite core advisory, business setup dubai, uae company formation, pro services dubai, corporate tax uae, customs clearance jebel ali, freight clearing dubai",
  metaKeywordsAr: "إليت كور للاستشارات, تأسيس شركات دبي, تأسيس أعمال الإمارات, خدمات العلاقات العامة دبي, ضريبة الشركات الإمارات, تخليص جمركي جبل علي, شحن وتوصيل دبي",
  enableQrAudioFeedback: true,
  qrAudioSoundscape: "chime",
  linkedinUrl: "https://www.linkedin.com/company/elitecoreadvisory",
  twitterUrl: "https://x.com/elitecoreadv",
  facebookUrl: "https://www.facebook.com/elitecoreadvisory",
  instagramUrl: "https://www.instagram.com/elitecoreadvisory"
};
