export interface ProjectLocalizedFields {
  title: string;
  tagline: string;
  overview: string;
  problem: string;
  solution: string;
  features: string[];
  architecture: string;
  challenges: string;
  lessonsLearned: string;
  results?: string;
}

export interface ProjectMetric {
  value: number;
  suffix: string;
  label: string;
  labelAr: string;
}

export interface Project extends ProjectLocalizedFields {
  slug: string;
  type: "Full Stack" | "Backend";
  techStack: string[];
  githubUrl: string;
  backendGithubUrl?: string;
  liveUrl: string;
  relatedSlugs: string[];
  metrics: ProjectMetric[];
  images: string[];
  videoUrl?: string;
  ar: ProjectLocalizedFields;
}

export const SHOWCASE_PROJECT_SLUGS = [
  "premium-ecommerce-store",
  "star",
  "clinic-cms",
  "erp-lite",
] as const;

export const PROJECTS: Project[] = [
  {
    slug: "premium-ecommerce-store",
    title: "Online Store with WhatsApp Orders",
    type: "Full Stack",
    tagline:
      "A sleek product showcase store with shopping cart, instant WhatsApp ordering, and an easy dashboard.",
    overview:
      "An online store designed for small and growing brands. Customers browse your products easily from their phone, add items to the cart, and send their order formatted directly to your WhatsApp without creating an account.",
    problem:
      "Small brand owners struggle when product photos and prices get lost in social media posts and DMs, while customers often abandon complicated checkouts that require account sign-ups.",
    solution:
      "A fast, mobile-first storefront with categories, search, and filters. Customers pick their items and send a neat WhatsApp order in one tap, while the store owner manages products, prices, and discounts from an easy dashboard.",
    features: [
      "Clean product display with photos, prices, and categories",
      "Search and filters to help customers find products quickly",
      "Shopping cart that remembers customer selections",
      "One-tap WhatsApp order message with no account required",
      "Admin dashboard to add products, edit prices, and set discounts",
      "Works smoothly in both Arabic and English on mobile",
    ],
    techStack: [],
    architecture: "",
    challenges: "",
    lessonsLearned: "",
    githubUrl: "https://github.com/Mohamed-Shahata/store.git",
    liveUrl: "https://store-woad-psi.vercel.app/",
    relatedSlugs: ["star", "clinic-cms"],
    metrics: [],
    images: [
      "/images/projects/premium-ecommerce-store.png",
      "/images/projects/premium-ecommerce-store/1.jpg",
      "/images/projects/premium-ecommerce-store/2.jpg",
      "/images/projects/premium-ecommerce-store/3.jpg",
      "/images/projects/premium-ecommerce-store/4.jpg",
      "/images/projects/premium-ecommerce-store/5.jpg",
      "/images/projects/premium-ecommerce-store/6.jpg",
      "/images/projects/premium-ecommerce-store/7.jpg",
      "/images/projects/premium-ecommerce-store/8.jpg",
      "/images/projects/premium-ecommerce-store/9.jpg",
    ],
    ar: {
      title: "متجر إلكتروني بطلب مباشر على واتساب",
      tagline:
        "متجر لعرض المنتجات مع سلة مشتريات، طلب فوري على واتساب، ولوحة تحكم سهلة.",
      overview:
        "متجر إلكتروني مصمم خصيصاً لأصحاب البراندات. العميل يتفرج على منتجاتك بسهولة من الموبايل، يضيف اللي عايزه للسلة، ويبعتلك الطلب جاهز ومنسق على واتساب من غير ما يعمل حساب.",
      problem:
        "أصحاب البراندات الصغيرة بيعانوا إن صور المنتجات والأسعار بتتوه في البوستات والرسايل، وكمان العميل بيكسّل يكمل الطلب لو الموقع طلب منه تسجيل حساب وخطوات كتير.",
      solution:
        "متجر سريع ومريح على الموبايل فيه أقسام وبحث وفلاتر. العميل يختار منتجاته ويبعت رسالة الطلب على واتساب بضغطة واحدة، وصاحب البراند يدير المنتجات والأسعار والخصومات من لوحة تحكم سهلة.",
      features: [
        "عرض المنتجات بالصور والأسعار والأقسام بشكل شيك",
        "بحث وفلاتر تساعد العميل يوصل للمنتج بسرعة",
        "سلة مشتريات تحفظ اختيارات العميل",
        "إرسال الطلب متنسق على واتساب بضغطة واحدة بدون حساب",
        "لوحة تحكم لإضافة المنتجات وتعديل الأسعار وعمل خصومات",
        "شغال بالعربي والإنجليزي ومناسب جداً للموبايل",
      ],
      architecture: "",
      challenges: "",
      lessonsLearned: "",
    },
  },
  {
    slug: "star",
    title: "Star — Services & Booking Website",
    type: "Full Stack",
    tagline:
      "A services showcase website with an instant price estimator, appointment booking, WhatsApp alerts, and dashboard.",
    overview:
      "A complete website for a service brand offering residential and commercial services. Customers estimate costs based on their needs and book appointments online, while the owner tracks bookings and team referrals from one dashboard.",
    problem:
      "Customers repeatedly ask for rough prices before booking, and handling booking requests and marketer referrals across scattered chats wastes time and causes mix-ups.",
    solution:
      "Built a clear website with an interactive cost estimator, direct booking flow with WhatsApp notifications, and a control panel to manage services, bookings, and marketer codes.",
    features: [
      "Interactive price estimator based on service type and area",
      "Direct appointment booking with clear status tracking",
      "Marketer referral code tracking and commission management",
      "Direct WhatsApp connection to confirm bookings quickly",
      "Admin dashboard to manage services, prices, and team assignments",
      "Mobile-friendly Arabic-first interface",
    ],
    techStack: [],
    architecture: "",
    challenges: "",
    lessonsLearned: "",
    githubUrl: "https://github.com/Mohamed-Shahata/star",
    liveUrl: "https://star-eta-sable.vercel.app",
    relatedSlugs: ["premium-ecommerce-store", "clinic-cms"],
    metrics: [],
    images: [
      "/images/projects/star.png",
      "/images/projects/star/1.png",
      "/images/projects/star/2.png",
      "/images/projects/star/3.png",
      "/images/projects/star/4.png",
      "/images/projects/star/5.png",
      "/images/projects/star/6.png",
      "/images/projects/star/7.png",
      "/images/projects/star/8.png",
      "/images/projects/star/9.png",
      "/images/projects/star/10.png",
      "/images/projects/star/11.png",
      "/images/projects/star/12.png",
      "/images/projects/star/13.png",
      "/images/projects/star/14.png",
    ],
    ar: {
      title: "ستار — موقع خدمات وحجز معاينات",
      tagline:
        "موقع لعرض الخدمات مع حاسبة تكلفة تقديرية، حجز مواعيد، ربط واتساب، ولوحة تحكم.",
      overview:
        "موقع متكامل لبراند خدمات للمنازل والشركات. العميل يقدر يحسب التكلفة التقديرية حسب احتياجه ويحجز موعد المعاينة أونلاين، والإدارة بتتابع كل الحجوزات والمسوقين من مكان واحد.",
      problem:
        "العملاء دايماً بيسألوا عن السعر التقديري قبل الحجز، ومتابعة مواعيد المعاينات وأكواد المسوقين في رسايل متفرقة بتضيع وقت وتعمل لخبطة.",
      solution:
        "موقع واضح فيه حاسبة تكلفة تفاعلية، حجز سريع بيوصل إشعاره على واتساب، ولوحة تحكم لإدارة الخدمات والأسعار وحالة كل طلب وأكواد المسوقين.",
      features: [
        "حاسبة تكلفة تفاعلية حسب نوع الخدمة والمساحة",
        "حجز موعد معاينة فوري ومتابعة حالة الطلب",
        "متابعة أكواد المسوقين وحساب عمولاتهم بسهولة",
        "ربط مباشر مع واتساب لتأكيد الحجوزات مع العملاء",
        "لوحة تحكم لإدارة الخدمات والأسعار والحجوزات",
        "واجهة عربية واضحة ومريحة على الموبايل",
      ],
      architecture: "",
      challenges: "",
      lessonsLearned: "",
    },
  },
  {
    slug: "clinic-cms",
    title: "Clinic Management System",
    type: "Full Stack",
    tagline:
      "A custom system for managing clinic appointments, prescriptions, and billing.",
    overview:
      "A custom management platform designed for medical clinics to organize daily appointments, patient queues, digital prescriptions, and financial accounts in one clear place.",
    problem:
      "Clinics relying on paper notebooks or scattered files face waiting-room chaos, slow lookup of patient visits, and confusion in daily accounts between doctors and reception.",
    solution:
      "A custom system with separate screens for doctors, receptionists, and management — organizing live appointment queues, printable prescriptions, and clinic billing clearly.",
    features: [
      "Live appointment schedule and organized waiting queue",
      "Dedicated dashboards for Doctor, Receptionist, and Admin",
      "Digital prescriptions with saved medication lists",
      "Clear billing and daily/monthly financial tracking",
      "Bilingual Arabic and English interface",
    ],
    techStack: [],
    architecture: "",
    challenges: "",
    lessonsLearned: "",
    githubUrl: "https://github.com/Mohamed-Shahata/clinic-system-frontend",
    backendGithubUrl: "https://github.com/Mohamed-Shahata/clinic-backend",
    liveUrl: "",
    relatedSlugs: ["premium-ecommerce-store", "erp-lite"],
    metrics: [],
    images: [
      "/images/projects/clinic-cms.png",
      "/images/projects/clinic-cms/1.png",
      "/images/projects/clinic-cms/2.png",
      "/images/projects/clinic-cms/3.png",
      "/images/projects/clinic-cms/4.png",
      "/images/projects/clinic-cms/5.png",
      "/images/projects/clinic-cms/6.png",
      "/images/projects/clinic-cms/7.png",
      "/images/projects/clinic-cms/8.png",
      "/images/projects/clinic-cms/9.png",
      "/images/projects/clinic-cms/10.png",
    ],
    ar: {
      title: "نظام إدارة العيادات والحجوزات",
      tagline:
        "سيستم مخصص لإدارة مواعيد المرضى، الروشتات، والحسابات لكل عيادة بسهولة.",
      overview:
        "نظام مخصص للعيادات ينظم شغل اليوم بالكامل — من حجز المواعيد وترتيب دور الكشف، لكتابة الروشتة ومتابعة الحسابات من مكان واحد.",
      problem:
        "العيادات اللي شغالة بالورق أو ملفات متفرقة بتواجه زحمة في تنظيم المواعيد، صعوبة في مراجعة زيارات المرضى، ولخبطة في الحسابات بين الاستقبال والدكتور.",
      solution:
        "سيستم مرتب بشاشات منفصلة للدكتور وموظف الاستقبال والإدارة، ينظم قائمة الانتظار لحظة بلحظة، ويطبع الروشتات، ويتابع الفواتير والحسابات بوضوح.",
      features: [
        "جدول مواعيد وقائمة انتظار منظمة لحظة بلحظة",
        "شاشات وصلاحيات منفصلة للدكتور والاستقبال والإدارة",
        "كتابة وطباعة الروشتات الطبية بسهولة",
        "متابعة الفواتير والحسابات اليومية والشهرية",
        "يعمل بالعربي والإنجليزي بوضوح وسهولة",
      ],
      architecture: "",
      challenges: "",
      lessonsLearned: "",
    },
  },
  {
    slug: "erp-lite",
    title: "Sales & Inventory Management System",
    type: "Full Stack",
    tagline:
      "A custom business system for managing purchases, sales, invoices, customers, and stock.",
    overview:
      "A complete management system built for growing stores and workshops to track suppliers, purchases, sales orders, customer balances, invoices, and stock movements from one place.",
    problem:
      "When a brand or shop grows beyond notebooks and spreadsheets, tracking real stock quantities, supplier payments, and customer invoices becomes error-prone.",
    solution:
      "A tailored bilingual system that links sales, purchases, invoices, and inventory together so every sale or purchase updates stock automatically with clear reports.",
    features: [
      "Track products, stock levels, and inventory movements",
      "Manage suppliers, purchase orders, and customer sales",
      "Generate clear invoices and track payments",
      "Printable reports and role-based team permissions",
      "Full Arabic and English support",
    ],
    techStack: [],
    architecture: "",
    challenges: "",
    lessonsLearned: "",
    githubUrl: "https://github.com/Mohamed-Shahata/ERP-Lite",
    liveUrl: "",
    relatedSlugs: ["premium-ecommerce-store", "clinic-cms"],
    metrics: [],
    images: [
      "/images/projects/erp-lite.png",
      "/images/projects/erp-lite/1.jpg",
      "/images/projects/erp-lite/2.jpg",
      "/images/projects/erp-lite/3.jpg",
      "/images/projects/erp-lite/4.jpg",
      "/images/projects/erp-lite/5.jpg",
      "/images/projects/erp-lite/6.jpg",
      "/images/projects/erp-lite/7.jpg",
      "/images/projects/erp-lite/8.jpg",
      "/images/projects/erp-lite/9.jpg",
      "/images/projects/erp-lite/10.jpg",
      "/images/projects/erp-lite/11.jpg",
      "/images/projects/erp-lite/12.jpg",
      "/images/projects/erp-lite/13.jpg",
      "/images/projects/erp-lite/14.jpg",
      "/images/projects/erp-lite/15.jpg",
      "/images/projects/erp-lite/16.jpg",
      "/images/projects/erp-lite/17.jpg",
      "/images/projects/erp-lite/18.jpg",
      "/images/projects/erp-lite/19.jpg",
    ],
    ar: {
      title: "نظام إدارة المبيعات والمخزون",
      tagline:
        "سيستم مخصص لإدارة المشتريات والمبيعات والفواتير والمخزون والعملاء في مكان واحد.",
      overview:
        "نظام إدارة متكامل مناسب للمحلات والبراندات اللي كبرت ومحتاجة تتابع الموردين والمشتريات والمبيعات والفواتير وحركة المخزون بدقة.",
      problem:
        "مع كبر الشغل، الاعتماد على الدفاتر أو شيتات الإكسل بيخلي معرفة الكميات المتبقية في المخزن أو حسابات الموردين والعملاء صعب ومعرض للغلط.",
      solution:
        "سيستم مخصص بيربط المبيعات والمشتريات والفواتير بالمخزون، بحيث كل عملية بيع أو شراء تخصم أو تزود المخزن أوتوماتيك مع تقارير واضحة.",
      features: [
        "متابعة المنتجات والكميات وحركة المخزون لحظياً",
        "إدارة الموردين وأوامر الشراء والبيع والعملاء",
        "إصدار فواتير منظمة ومتابعة المدفوعات",
        "تقارير قابلة للطباعة وصلاحيات للموظفين",
        "واجهة سهلة بالعربي والإنجليزي",
      ],
      architecture: "",
      challenges: "",
      lessonsLearned: "",
    },
  },
];

export function getProjectBySlug(slug: string) {
  return PROJECTS.find((p) => p.slug === slug);
}

export function getLocalizedProject(project: Project, locale: "en" | "ar") {
  if (locale === "en") return project;
  const { ar, ...rest } = project;
  return { ...rest, ...ar, ar };
}

const KNOWN_PROJECT_SLUGS = new Set([
  "star",
  "erp-lite",
  "clinic-cms",
  "premium-ecommerce-store",
]);

/** Returns the project's hero/cover image: uploaded first image if present,
 * or the project's high-res default cover, or the generic fallback default. */
export function getProjectCoverImage(project: {
  slug: string;
  images?: string[];
}): string {
  if (project.images && project.images.length > 0 && project.images[0]) {
    return project.images[0];
  }
  if (KNOWN_PROJECT_SLUGS.has(project.slug)) {
    return `/images/projects/${project.slug}.png`;
  }
  return `/images/projects/default.png`;
}
