import type { SiteConfig, SiteContent } from "../types";

export const SITE_CONFIG: SiteConfig = {
  title: "Haret ELTAIB",
  author: "Haret ELTAIB  ",
  description:
    "طالب ومبرمج مهتم بالذكاء الاصطناعي وتطوير البرمجيات. أعمل على Python و LLMs و React و Node.js وأسعى دائمًا لتطوير مهاراتي.",
  lang: "ar",
  siteLogo: "/alejandro-small.png",
  navLinks: [
    { text: "الخبرات", href: "#experience" },
    { text: "المشاريع", href: "#projects" },
    { text: "عني", href: "#about" },
  ],
  socialLinks: [
    { text: "Github", href: "https://github.com/HaretEltaib" },
  ],
  socialImage: "/alejandro-small.png",
  canonicalURL: "https://astro-zen.vercel.app",
};

export const SITE_CONTENT: SiteContent = {
  hero: {
    name: "الحارث التائب",
    specialty: "مبرمج ويب وذكاء اصطناعي",
    summary:
      "من مواليد 2010، بدأت رحلتي في البرمجة منذ ديسمبر 2023 بشغف كبير تجاه الذكاء الاصطناعي وتطوير البرمجيات. لدي خبرة في Python و LlamaIndex وبناء LLM Apps، إضافة إلى تطوير الويب باستخدام React و Node.js.",
    email: "haret2010@gmail.com",
  },

  experience: [
    {
      company: "MS Robotics — فريق FTC",
      position: "مبرمج روبوتات",
      startDate: "2024",
      endDate: "2025",
      summary: [
        "العمل على برمجة الروبوت باستخدام Java و Blocks.",
        "التحكم في المحركات والحساسات باستخدام OnbotJava و Driver Hub.",
        "اختبار منطق الحركة باستخدام FTCSim قبل التنفيذ الفعلي.",
      ],
    },
     {
      company: " course LLM & llamaindex ",
      position: " متدرب تطوير تطبيقات LLM",
      startDate: "Apr 2025",
      endDate: "",
      summary: [
        "تعلمت أساسيات Python ودمجها مع مكتبة llamaindex لبناء LLM Apps",
        " صممت APIs للتفاعل مع نماذج اللغة الكبيرة وتحسين أدائها.",
        " تعرفت على أساسيات Fine-Tuning و Function Calling",
        " الدورة دمجت الجانب العملي والنظري على مدى 5 أيام."  
      ],
    },
    {
      company: "Full Stack Developer Course",
      position: "متدرب تطوير ويب",
      startDate: "Dec 2023",
      endDate: "",
      summary: [
        "تعلمت فيها تطوير الويب الأمامي والخلفي.",
        "استخدمت React و Node.js و MongoDB لبناء تطبيقات كاملة.",
        "تعاملت مع REST APIs وإدارة الحالة.",
        "شملت الدورة تصميم تطبيقات موبايل بـ React Native.",
      ],
    },
    {
      company: "CodeVenture Workshop",
      position: "مشارك",
      startDate: "May 2024",
      endDate: "",
      summary: [
        "تعلمت العمل الجماعي وتطوير التطبيقات.",
        "شاركت في تحديات تقنية وتواصلت مع خبراء.",
        "ساعدتني الورشة في إطلاق مشاريعي الأولى.",
      ],
    },
     
  ],

  projects: [
    {
      name: "AI Programming Tutor",
      summary:
        "مساعد برمجي يعمل محليًا لتحليل الأكواد وفهمها باستخدام Python و LlamaIndex.",
      linkPreview: "/",
      linkSource: "https://github.com/HaretEltaib",
      image: "/spotifu.png",
    },
    {
      name: "Web Portfolio",
      summary: "موقع شخصي مطور باستخدام Astro و Tailwind CSS.",
      linkPreview: "/",
      linkSource: "https://github.com/HaretEltaib",
      image: "/shopify-clon.png",
    },
    {
      name: "FTC Robot Control",
      summary: "شيفرات التحكم في روبوت FTC مع محاكاة على FTCSim.",
      linkPreview: "/",
      linkSource: "https://github.com/HaretEltaib",
      image: "/clone-ig.jpg",
    },
  ],

  about: {
    description: `
      أنا الحارث التائب، طالب ومبرمج مهتم بمجال الذكاء الاصطناعي وتطوير البرمجيات. بدأت رحلتي منذ ديسمبر 2023، واشتغلت على Python ودمجها مع LlamaIndex لبناء تطبيقات تعتمد على نماذج اللغة الكبيرة.

      لدي خبرة في React و Node.js و MongoDB، إضافة إلى بناء APIs وربطها بالواجهات. أعمل أيضًا كمبرمج روبوتات في فريق MS Robotics المشارك في بطولة FTC، وأستخدم Java و FTCSim لاختبار منطق الحركة.

      طموحي هو الانضمام إلى شركة تقنية توفر بيئة احترافية تساعدني على النمو وتطوير مهاراتي، وأستمر دائمًا في التعلم والعمل على مشاريع جديدة.
    `,
    image: "/alejandro-big.jpg",
  },
};
