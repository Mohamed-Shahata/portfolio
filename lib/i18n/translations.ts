export type Locale = "en" | "ar";

export const translations = {
  en: {
    nav: {
      links: [
        { label: "Services", href: "#services" },
        { label: "Projects", href: "#projects" },
        { label: "Packages", href: "#packages" },
        { label: "Process", href: "#process" },
        { label: "FAQ", href: "#faq" },
      ],
      pages: [
        { label: "About", href: "/about" },
        { label: "Blog", href: "/blog" },
      ],
      contact: "WhatsApp Us",
    },
    availability: {
      available: "Available for new brands",
      busy: "Currently booked",
      availableFrom: "Available from {date}",
    },
    hero: {
      badge: "Built for Growing Brands",
      titleLine1: "A Sleek Website for Your Brand",
      titleGradient: "Showcase Products & Get WhatsApp Orders.",
      description:
        "Let your customers browse your products easily on mobile and send ready orders straight to your WhatsApp — with a simple dashboard you manage yourself.",
      ctaWhatsapp: "Chat on WhatsApp",
      whatsappMessage:
        "Hi, I'd like to ask about building a website for my brand.",
      ctaPackages: "View Packages",
    },
    services: {
      eyebrow: "Services",
      title: "Everything your brand needs to sell online",
      description:
        "Clear, practical solutions made for small brands — without complexity.",
      items: [
        {
          title: "Product Showcase with WhatsApp Orders",
          desc: "A clean mobile-friendly catalog where customers view photos, prices, and categories, and send ready orders directly to your WhatsApp.",
        },
        {
          title: "Admin Dashboard",
          desc: "An easy control panel you can open from your phone or laptop to add products, update prices, upload photos, and manage offers yourself.",
        },
        {
          title: "Custom Systems",
          desc: "If your business needs a tailored workflow — like bookings, order tracking, inventory, or clinic management — we build it to fit how you work.",
        },
      ],
    },
    featuredProjects: {
      eyebrow: "Projects",
      title: "Real examples of our work",
      description:
        "Starting with the WhatsApp store, plus other practical systems built for real businesses.",
      problemLabel: "The Problem",
      solutionLabel: "The Solution",
      featuresLabel: "Key Features",
      liveDemo: "Live Preview",
      viewDetails: "View Full Photos & Details",
      whatsappOrder: "Ask for Something Similar",
    },
    projectDetail: {
      backToProjects: "Back to Projects",
      overview: "Overview",
      problem: "The Problem",
      solution: "The Solution",
      features: "Features",
      gallery: "Photos",
      screenshot: "Screenshot",
      videoWalkthrough: "Video Walkthrough",
      relatedProjects: "Other Projects",
      liveDemo: "Live Preview",
      orderSimilar: "Request Similar on WhatsApp",
      orderSimilarMessage: "Hi, I saw the project \"{title}\" and want something similar.",
    },
    packages: {
      eyebrow: "Packages",
      title: "Clear packages to fit your stage",
      description:
        "Pick the package that suits your brand right now, and message us on WhatsApp to get started.",
      cta: "Order on WhatsApp",
      recommendedBadge: "Best for Brands",
      items: [
        {
          id: "starter",
          name: "Starter",
          price: "2,500 EGP",
          description: "Everything you need to start showcasing products and taking orders.",
          features: [
            "Product showcase",
            "WhatsApp ordering",
            "Admin dashboard",
            "Free link (without custom domain)",
            "1 month maintenance",
          ],
          whatsappMessage: "Hi, I'd like to get the Starter package (2,500 EGP).",
          featured: false,
        },
        {
          id: "brand",
          name: "Brand",
          price: "4,500 EGP",
          description: "Look fully professional with your own brand domain name.",
          features: [
            "Everything in Starter",
            "Connect your own custom domain",
            "2 months maintenance",
          ],
          whatsappMessage: "Hi, I'd like to get the Brand package (4,500 EGP).",
          featured: true,
        },
        {
          id: "business",
          name: "Business",
          price: "From 12,000 EGP",
          description: "A tailored system built around your exact operations.",
          features: [
            "Custom system on VPS",
            "3 months maintenance",
          ],
          whatsappMessage: "Hi, I'd like to ask about the Business package (From 12,000 EGP).",
          featured: false,
        },
      ],
      note: "Maintenance means fixing system bugs for free and does not include new additions. Custom domains, paid hosting, and their renewals are covered by the client.",
    },
    process: {
      eyebrow: "How We Work",
      title: "4 simple steps from idea to launch",
      description: "Clear communication and simple steps without complications.",
      steps: [
        {
          title: "Agree",
          description:
            "We chat on WhatsApp, understand your products and goals, and agree on the right package.",
        },
        {
          title: "Design",
          description:
            "We prepare the look and colors so your website fits your brand and feels great on mobile.",
        },
        {
          title: "Build",
          description:
            "We build the website, dashboard, and WhatsApp order flow, and test everything carefully.",
        },
        {
          title: "Deliver",
          description:
            "We hand over your live website and show you how to add products and manage orders easily.",
        },
      ],
    },
    faq: {
      eyebrow: "FAQ",
      title: "Common questions",
      items: [
        {
          question: "How does ordering on WhatsApp work?",
          answer:
            "Your customer browses your products, picks what they want, enters their name and address, and clicks Order. A neat, ready message with all items and prices opens directly in your WhatsApp.",
        },
        {
          question: "Can I add or edit products myself?",
          answer:
            "Yes. Every store comes with an easy dashboard you can open from your phone or computer to add products, change prices, hide out-of-stock items, or add discounts anytime.",
        },
        {
          question: "What is the difference between Starter and Brand packages?",
          answer:
            "Both give you the same product showcase, WhatsApp ordering, and dashboard. Starter uses a free link, while Brand connects your own custom domain name (like yourbrand.com) and includes 2 months of maintenance.",
        },
        {
          question: "What does maintenance cover?",
          answer:
            "Maintenance means fixing any system bugs for free during the package period. Adding new features later is agreed on separately, and domain or paid hosting fees and renewals are covered by the client.",
        },
        {
          question: "Does the website work well on mobile phones?",
          answer:
            "Yes, mobile experience comes first — since most brand customers open your link from Instagram, TikTok, or Facebook on their phones.",
        },
      ],
    },
    contact: {
      eyebrow: "Contact",
      title: "Ready to launch your brand's website?",
      description:
        "Message us on WhatsApp and tell us about your brand — we'll reply quickly and help you choose the right package.",
      badge: "Available for new brands",
      whatsappBtn: "Message on WhatsApp",
      whatsappMessage:
        "Hi, I want to ask about creating a website for my brand.",
      emailMe: "Send Email",
      bookCall: "Book a Call",
      locationLabel: "Egypt — Available Online Everywhere",
      form: {
        title: "Or leave us a message here",
        name: "Your Name",
        email: "Your Email",
        message: "Tell us briefly about your brand or what you need",
        send: "Send Message",
        sending: "Sending...",
        success: "Thanks! Your message has been sent — we'll get back to you soon.",
        error: "Something went wrong. Please try again or message us on WhatsApp.",
      },
      booking: {
        title: "Book a Call",
        description: "Pick a time and we'll confirm by email.",
        name: "Your Name",
        email: "Your Email",
        topic: "What do you want to discuss?",
        date: "Date",
        time: "Time",
        notes: "Any extra details? (optional)",
        submit: "Confirm Booking",
        submitting: "Booking...",
        success: "Booked! We'll see you then.",
        error: "Something went wrong. Please try again.",
        close: "Close",
      },
    },
    footer: {
      tagline:
        "Sleek product showcase websites with WhatsApp ordering and easy dashboards for small brands.",
      quickLinks: "Quick Links",
      connect: "Connect",
      rights: "All rights reserved.",
      backToTop: "Back to top",
    },
    about: {
      eyebrow: "About",
      title: "Simple websites & systems built for real brands",
      intro:
        "At DevCore, we help small and growing brands look professional online with sleek product websites, direct WhatsApp ordering, and easy dashboards you can manage yourself.",
      journeyTitle: "What We Focus On",
      journey: [
        {
          title: "Mobile-First Experience",
          description:
            "Most of your customers browse from their phones via Instagram, TikTok, or Facebook — so every page is designed for mobile speed and clarity first.",
        },
        {
          title: "Easy Self-Management",
          description:
            "You never have to wait for someone just to change a price or add a new item. Everything is editable from a clear dashboard.",
        },
        {
          title: "Direct WhatsApp Sales",
          description:
            "No complicated checkout steps that make customers leave. Orders arrive formatted and clear straight on your WhatsApp.",
        },
      ],
      approachTitle: "Our Promise",
      approach:
        "Clear pricing, honest scope, and a clean design that represents your brand properly.",
      ctaTitle: "Want to build your brand's website?",
      ctaDescription: "Message us on WhatsApp and let's talk about your products.",
      downloadResume: "Download Profile",
    },
    uses: {
      eyebrow: "Setup",
      title: "Tools behind the work",
      description: "The tools and workflow used to build projects cleanly.",
      backToHome: "Back to Home",
      currentlyTitle: "Focus",
      currentlyItems: [
        "Building sleek product showcase stores with WhatsApp ordering",
        "Designing mobile-first dashboards for small brand owners",
      ],
      groups: [
        {
          title: "Design & Productivity",
          items: ["Figma", "Notion", "Linear"],
        },
      ],
    },
    blog: {
      eyebrow: "Notes",
      title: "Tips for brand owners",
      description:
        "Practical notes on presenting your products online and turning visitors into WhatsApp orders.",
      emptyTitle: "No articles yet",
      emptyDescription: "New articles are coming soon.",
      readMore: "Read more",
      backToBlog: "Back to Blog",
      newsletter: {
        title: "Get new articles by email",
        description: "No spam — just helpful updates.",
        placeholder: "you@example.com",
        subscribe: "Subscribe",
        success: "Subscribed — thanks!",
        error: "Something went wrong. Try again.",
      },
    },
  },
  ar: {
    nav: {
      links: [
        { label: "الخدمات", href: "#services" },
        { label: "المشاريع", href: "#projects" },
        { label: "الباقات", href: "#packages" },
        { label: "خطوات العمل", href: "#process" },
        { label: "الأسئلة", href: "#faq" },
      ],
      pages: [
        { label: "عنّا", href: "/about" },
        { label: "المقالات", href: "/blog" },
      ],
      contact: "كلمنا واتساب",
    },
    availability: {
      available: "متاحين لاستقبال براندات جديدة",
      busy: "محجوز حالياً",
      availableFrom: "متاح من {date}",
    },
    hero: {
      badge: "مصمم لأصحاب البراندات الصغيرة",
      titleLine1: "موقع شيك لبراندك يعرض منتجاتك",
      titleGradient: "ويستقبل الطلبات على واتساب",
      description:
        "خلي عملاءك يتفرجوا على منتجاتك بسهولة من الموبايل ويبعتولك الطلب جاهز على واتساب بضغطة واحدة — ومعاك لوحة تحكم تدير منها منتجاتك وأسعارك بنفسك.",
      ctaWhatsapp: "تواصل على واتساب",
      whatsappMessage:
        "أهلاً، حابب أستفسر عن عمل موقع لبراند يعرض المنتجات ويستقبل الطلبات على واتساب.",
      ctaPackages: "شوف الباقات",
    },
    services: {
      eyebrow: "الخدمات",
      title: "كل اللي براندك محتاجه عشان يبيع أونلاين",
      description: "حلول بسيطة وواضحة لأصحاب البراندات — من غير أي تعقيد.",
      items: [
        {
          title: "موقع عرض منتجات بطلب واتساب",
          desc: "موقع شيك ومرتب على الموبايل يعرض منتجاتك بالصور والأسعار والأقسام، والعميل يختار طلباته ويبعتها جاهزة على واتساب بضغطة زر.",
        },
        {
          title: "لوحة تحكم",
          desc: "لوحة تحكم سهلة تفتحها من الموبايل أو اللابتوب تضيف منها منتجات جديدة، تعدّل الأسعار، ترفع الصور، وتعمل خصومات في ثواني بنفسك.",
        },
        {
          title: "أنظمة مخصصة",
          desc: "لو شغلك محتاج نظام خاص على مقاسك — زي إدارة حجوزات، متابعة طلبات، مخزون، أو عيادة — بنجهزه ليك بالظبط زي ما شغلك ماشي.",
        },
      ],
    },
    featuredProjects: {
      eyebrow: "المشاريع",
      title: "نماذج حقيقية من شغلنا",
      description:
        "المتجر الإلكتروني في البداية، وبعده مشاريع عملية توضح المشكلة والحل والمميزات بالصور.",
      problemLabel: "المشكلة",
      solutionLabel: "الحل",
      featuresLabel: "المميزات",
      liveDemo: "معاينة الموقع",
      viewDetails: "شوف الصور والتفاصيل",
      whatsappOrder: "اطلب حاجة زي دي",
    },
    projectDetail: {
      backToProjects: "رجوع للمشاريع",
      overview: "نظرة عامة",
      problem: "المشكلة",
      solution: "الحل",
      features: "المميزات",
      gallery: "صور المشروع",
      screenshot: "صورة",
      videoWalkthrough: "فيديو للمشروع",
      relatedProjects: "مشاريع تانية",
      liveDemo: "معاينة الموقع",
      orderSimilar: "اطلب زيّه على واتساب",
      orderSimilarMessage: "أهلاً، شفت مشروع \"{title}\" وحابب أعمل حاجة شبهه.",
    },
    packages: {
      eyebrow: "الباقات",
      title: "باقات واضحة تناسب حجم براندك",
      description:
        "اختار الباقة المناسبة ليك دلوقتي وابعتلنا على واتساب نبدأ على طول.",
      cta: "اطلب الباقة على واتساب",
      recommendedBadge: "الأنسب للبراندات",
      items: [
        {
          id: "starter",
          name: "البداية",
          price: "2500 ج",
          description: "تبدأ بيها عرض منتجاتك واستقبال الطلبات بسرعة وبأقل تكلفة.",
          features: [
            "عرض منتجات",
            "طلب واتساب",
            "لوحة تحكم",
            "لينك مجاني بدون دومين",
            "صيانة شهر",
          ],
          whatsappMessage: "أهلاً، حابب أبدأ في باقة البداية (2500 ج).",
          featured: false,
        },
        {
          id: "brand",
          name: "البراند",
          price: "4500 ج",
          description: "لبراند شكله احترافي بدومين خاص باسمه قدام العملاء.",
          features: [
            "كل ما سبق",
            "ربط دومين خاص",
            "صيانة شهرين",
          ],
          whatsappMessage: "أهلاً، حابب أستفسر عن باقة البراند (4500 ج).",
          featured: true,
        },
        {
          id: "business",
          name: "الأعمال",
          price: "من 12000 ج",
          description: "لو محتاج سيستم مخصص على مقاس شغلك بالكامل.",
          features: [
            "سيستم مخصص على VPS",
            "صيانة 3 شهور",
          ],
          whatsappMessage: "أهلاً، حابب أستفسر عن باقة الأعمال (من 12000 ج).",
          featured: false,
        },
      ],
      note: "الصيانة تعني إصلاح أخطاء السيستم مجاناً، ولا تشمل إضافات جديدة. الدومين والاستضافة المدفوعة وتجديدهما على العميل.",
    },
    process: {
      eyebrow: "خطوات العمل",
      title: "4 خطوات بسيطة من الفكرة للتسليم",
      description: "خطوات واضحة وسريعة من غير لف ولا تعقيد.",
      steps: [
        {
          title: "نتفق",
          description:
            "بنتكلم على واتساب، نفهم طبيعة منتجاتك وشغلك، ونختار الباقة المناسبة ونتفق على كل التفاصيل.",
        },
        {
          title: "تصميم",
          description:
            "بنجهز شكل الموقع وألوانه بحيث يليق بهوية براندك ويكون مريح وسهل جداً على الموبايل.",
        },
        {
          title: "تنفيذ",
          description:
            "بنبني الموقع ولوحة التحكم ونربط زر الطلب على واتساب ونجرب كل حاجة عشان تشتغل بسلاسة.",
        },
        {
          title: "تسليم",
          description:
            "بنسلمك الموقع شغال باللينك بتاعه، وبنشرحلك إزاي تضيف منتجاتك وتدير طلباتك بنفسك.",
        },
      ],
    },
    faq: {
      eyebrow: "الأسئلة الشائعة",
      title: "أسئلة بتتكرر كتير",
      items: [
        {
          question: "الطلب على واتساب بيشتغل إزاي؟",
          answer:
            "العميل بيتصفح منتجاتك ويختار اللي عايزه ويكتب اسمه وعنوانه، ولما يدوس طلب بتتفتحله رسالة جاهزة ومتنسقة فيها كل المنتجات والأسعار تتبعتلك على واتساب فوراً.",
        },
        {
          question: "هل هقدر أضيف وأعدّل المنتجات بنفسي؟",
          answer:
            "أيوه طبعاً. الموقع معاه لوحة تحكم سهلة تفتحها من الموبايل أو الكمبيوتر، تقدر تضيف منتجات، تغيّر الأسعار، أو تعمل خصومات في أي وقت.",
        },
        {
          question: "إيه الفرق بين باقة البداية وباقة البراند؟",
          answer:
            "الباقتين فيهم نفس موقع عرض المنتجات وطلب واتساب ولوحة التحكم. باقة البداية بتكون بلينك مجاني بدون دومين وصيانة شهر، أما باقة البراند فبتربطلك دومين خاص باسم براندك ومعاها صيانة شهرين.",
        },
        {
          question: "الصيانة بتشمل إيه؟",
          answer:
            "الصيانة تعني إصلاح أخطاء السيستم مجاناً خلال فترة الباقة، ولا تشمل إضافات جديدة. والدومين والاستضافة المدفوعة وتجديدهما بيكونوا على العميل.",
        },
        {
          question: "هل الموقع هيكون مناسب للموبايل؟",
          answer:
            "أكيد، الأولوية عندنا لشكل الموبايل وسرعته لأن أغلب عملاء البراندات بيدخلوا من إنستجرام وتيك توك وفيسبوك من الموبايل.",
        },
      ],
    },
    contact: {
      eyebrow: "تواصل معنا",
      title: "جاهز تعمل موقع شيك لبراندك؟",
      description:
        "ابعتلنا على واتساب واحكيلنا عن براندك ومنتجاتك، وهنساعدك تختار الباقة الأنسب ليك.",
      badge: "متاحين لاستقبال طلبات جديدة",
      whatsappBtn: "ابعتلنا على واتساب",
      whatsappMessage: "أهلاً، حابب أبدأ موقع لبراند وأستفسر عن التفاصيل.",
      emailMe: "ابعت إيميل",
      bookCall: "احجز مكالمة",
      locationLabel: "مصر — متاحين أونلاين لكل المحافظات",
      form: {
        title: "أو ابعتلنا رسالة هنا",
        name: "اسمك",
        email: "إيميلك",
        message: "قولنا باختصار عن براندك أو اللي محتاجه",
        send: "ابعت الرسالة",
        sending: "جاري الإرسال...",
        success: "وصلت رسالتك! هنرد عليك في أقرب وقت.",
        error: "حصلت مشكلة. جرب تاني أو كلمنا على واتساب مباشرة.",
      },
      booking: {
        title: "احجز مكالمة",
        description: "اختار الميعاد اللي يناسبك وهنأكدلك على الإيميل.",
        name: "اسمك",
        email: "إيميلك",
        topic: "حابب تتكلم في إيه؟",
        date: "التاريخ",
        time: "الوقت",
        notes: "أي تفاصيل تانية؟ (اختياري)",
        submit: "أكد الحجز",
        submitting: "جاري الحجز...",
        success: "تم الحجز! هنكلمك في الميعاد ده.",
        error: "حصلت مشكلة. جرب تاني.",
        close: "إغلاق",
      },
    },
    footer: {
      tagline:
        "مواقع شيك لأصحاب البراندات الصغيرة لعرض المنتجات واستقبال الطلبات على واتساب بسهولة.",
      quickLinks: "روابط سريعة",
      connect: "تواصل معنا",
      rights: "جميع الحقوق محفوظة.",
      backToTop: "ارجع لفوق",
    },
    about: {
      eyebrow: "عنّا",
      title: "مواقع بسيطة وشيك معمولة لنجاح براندك",
      intro:
        "في DevCore بنساعد أصحاب البراندات الصغيرة يظهروا بشكل احترافي قدام عملائهم من خلال مواقع عرض منتجات سريعة، طلب مباشر على واتساب، ولوحة تحكم سهلة.",
      journeyTitle: "ليه شغلنا مناسب لبراندك؟",
      journey: [
        {
          title: "شكل مريح على الموبايل",
          description:
            "أغلب عملاءك بيدخلوا من الموبايل عن طريق السوشيال ميديا، عشان كده بنركز إن الموقع يكون واضح وسريع ومريح في التصفح من الموبايل.",
        },
        {
          title: "تحكم كامل بنفسك",
          description:
            "مش هتحتاج تستنى حد عشان تغير سعر أو تضيف منتج جديد — كل حاجة بتعملها بنفسك من لوحة التحكم.",
        },
        {
          title: "طلبات أسرع على واتساب",
          description:
            "من غير خطوات تسجيل معقدة تزهّق العميل — الطلب بيوصلك متنسق وواضح على واتساب فوراً.",
        },
      ],
      approachTitle: "وعدنا ليك",
      approach:
        "أسعار واضحة، اتفاق صريح من البداية، وتصميم شيك يليق ببراندك.",
      ctaTitle: "جاهز تبدأ موقع براندك؟",
      ctaDescription: "كلمنا على واتساب وخلينا نبدأ.",
      downloadResume: "تحميل الملف",
    },
    uses: {
      eyebrow: "الأدوات",
      title: "أدوات الشغل",
      description: "الأدوات اللي بنستخدمها في تجهيز المشاريع.",
      backToHome: "العودة للرئيسية",
      currentlyTitle: "التركيز الحالي",
      currentlyItems: [
        "تصميم متاجر عرض منتجات بطلب مباشر على واتساب",
        "تجهيز لوحات تحكم بسيطة لأصحاب البراندات",
      ],
      groups: [
        {
          title: "التصميم والإنتاجية",
          items: ["Figma", "Notion", "Linear"],
        },
      ],
    },
    blog: {
      eyebrow: "مقالات",
      title: "نصائح لأصحاب البراندات",
      description:
        "أفكار عملية تساعدك تعرض منتجاتك بشكل أحسن وتزود طلباتك على واتساب.",
      emptyTitle: "لسه مفيش مقالات",
      emptyDescription: "بنجهز مقالات مفيدة قريب.",
      readMore: "اقرأ المزيد",
      backToBlog: "العودة للمقالات",
      newsletter: {
        title: "استلم المقالات الجديدة على إيميلك",
        description: "مقالات مفيدة بدون إزعاج.",
        placeholder: "you@example.com",
        subscribe: "اشترك",
        success: "تم الاشتراك — شكراً!",
        error: "حصل خطأ، جرب تاني.",
      },
    },
  },
} as const;
