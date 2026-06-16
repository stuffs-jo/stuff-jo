import React, { createContext, useContext, useEffect, useState } from "react";

export type Lang = "en" | "ar";

type LangCtx = {
  lang: Lang;
  dir: "ltr" | "rtl";
  setLang: (l: Lang) => void;
  toggle: () => void;
  t: (typeof strings)[Lang];
};

const LanguageContext = createContext<LangCtx | null>(null);

const STORAGE_KEY = "stuffjo-lang";

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => {
    if (typeof window === "undefined") return "en";
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return saved === "ar" ? "ar" : "en";
  });

  const dir: "ltr" | "rtl" = lang === "ar" ? "rtl" : "ltr";

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
  }, [lang, dir]);

  const setLang = (l: Lang) => setLangState(l);
  const toggle = () => setLangState((p) => (p === "en" ? "ar" : "en"));

  return (
    <LanguageContext.Provider value={{ lang, dir, setLang, toggle, t: strings[lang] }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
}

type Bi = { en: string; ar: string };

export type Product = {
  name: string;
  category: Bi;
  desc: Bi;
  img: string;
  specImg?: string;
  features: Bi[];
  specs: { label: Bi; value: Bi }[];
};

export const products: Product[] = [
  {
    name: "Nova-X (RB-705HB)",
    category: { en: "Wireless Over-Ear Headphones", ar: "سماعات رأس لاسلكية" },
    desc: {
      en: "Deep bass, all-day comfort, foldable design.",
      ar: "باس عميق، راحة طوال اليوم، تصميم قابل للطي.",
    },
    img: `${import.meta.env.BASE_URL}products/nova-x.jpg`,
    features: [
      { en: "Deep bass tuned drivers", ar: "محركات صوت مضبوطة لباس عميق" },
      { en: "Foldable travel design", ar: "تصميم قابل للطي للسفر" },
      { en: "Plush memory-foam cushions", ar: "وسائد إسفنجية مريحة" },
      { en: "Wireless + wired modes", ar: "وضع لاسلكي وسلكي" },
    ],
    specs: [
      { label: { en: "Type", ar: "النوع" }, value: { en: "Over-Ear", ar: "على الأذن" } },
      { label: { en: "Connectivity", ar: "الاتصال" }, value: { en: "Bluetooth 5.0", ar: "بلوتوث 5.0" } },
      { label: { en: "Battery", ar: "البطارية" }, value: { en: "Up to 20h", ar: "حتى 20 ساعة" } },
      { label: { en: "Warranty", ar: "الضمان" }, value: { en: "Official Remax", ar: "ريماكس الرسمي" } },
    ],
  },
  {
    name: "Phantom-X (RB-602HB)",
    category: { en: "Premium Over-Ear Headphones", ar: "سماعات رأس فاخرة" },
    desc: {
      en: "Metallic finish, immersive sound, premium build.",
      ar: "تشطيب معدني، صوت غامر، تصنيع فاخر.",
    },
    img: `${import.meta.env.BASE_URL}products/phantom-x.jpg`,
    features: [
      { en: "Premium metallic finish", ar: "تشطيب معدني فاخر" },
      { en: "Immersive surround sound", ar: "صوت محيطي غامر" },
      { en: "Reinforced headband", ar: "إطار رأس معزّز" },
      { en: "Low-latency mode", ar: "وضع زمن استجابة منخفض" },
    ],
    specs: [
      { label: { en: "Type", ar: "النوع" }, value: { en: "Over-Ear", ar: "على الأذن" } },
      { label: { en: "Connectivity", ar: "الاتصال" }, value: { en: "Bluetooth 5.1", ar: "بلوتوث 5.1" } },
      { label: { en: "Battery", ar: "البطارية" }, value: { en: "Up to 25h", ar: "حتى 25 ساعة" } },
      { label: { en: "Warranty", ar: "الضمان" }, value: { en: "Official Remax", ar: "ريماكس الرسمي" } },
    ],
  },
  {
    name: "Wave-i (TWS-10i)",
    category: { en: "True Wireless Earbuds", ar: "سماعات أذن لاسلكية بالكامل" },
    desc: {
      en: "Bluetooth 5.1, 10m range, 13mm drivers.",
      ar: "بلوتوث 5.1، مدى 10 أمتار، محركات 13 ملم.",
    },
    img: `${import.meta.env.BASE_URL}products/wave-i.jpg`,
    specImg: `${import.meta.env.BASE_URL}products/wave-i-detail.jpg`,
    features: [
      { en: "13mm dynamic drivers", ar: "محركات ديناميكية 13 ملم" },
      { en: "10m wireless range", ar: "مدى لاسلكي 10 أمتار" },
      { en: "Touch controls", ar: "تحكم باللمس" },
      { en: "Compact charging case", ar: "علبة شحن مدمجة" },
    ],
    specs: [
      { label: { en: "Type", ar: "النوع" }, value: { en: "True Wireless", ar: "لاسلكي بالكامل" } },
      { label: { en: "Connectivity", ar: "الاتصال" }, value: { en: "Bluetooth 5.1", ar: "بلوتوث 5.1" } },
      { label: { en: "Range", ar: "المدى" }, value: { en: "Up to 10m", ar: "حتى 10 أمتار" } },
      { label: { en: "Warranty", ar: "الضمان" }, value: { en: "Official Remax", ar: "ريماكس الرسمي" } },
    ],
  },
];

export const gearProducts: Product[] = [
  {
    name: "Precision Smart Pen",
    category: { en: "Stylus for iPad & Tablets", ar: "قلم للآيباد والأجهزة اللوحية" },
    desc: {
      en: "Palm rejection, tilt sensitivity, magnetic charging.",
      ar: "رفض راحة اليد، حساسية الإمالة، شحن مغناطيسي.",
    },
    img: `${import.meta.env.BASE_URL}products/smart-pen.png`,
    features: [
      { en: "Palm rejection technology", ar: "تقنية رفض راحة اليد" },
      { en: "Pressure & tilt sensitivity", ar: "حساسية الضغط والإمالة" },
      { en: "Magnetic snap charging", ar: "شحن مغناطيسي سريع" },
      { en: "Low 2ms latency", ar: "زمن استجابة منخفض 2 ملي ثانية" },
    ],
    specs: [
      { label: { en: "Compatibility", ar: "التوافق" }, value: { en: "iPad & Tablets", ar: "آيباد وأجهزة لوحية" } },
      { label: { en: "Charging", ar: "الشحن" }, value: { en: "Magnetic", ar: "مغناطيسي" } },
      { label: { en: "Latency", ar: "زمن الاستجابة" }, value: { en: "2ms", ar: "2 ملي ثانية" } },
      { label: { en: "Tip", ar: "السن" }, value: { en: "Replaceable", ar: "قابل للاستبدال" } },
    ],
  },
  {
    name: "Folio Keyboard Case",
    category: { en: "iPad & Tablet Accessory", ar: "ملحق للآيباد والأجهزة اللوحية" },
    desc: {
      en: "Magnetic keyboard cover with adjustable stand.",
      ar: "غطاء لوحة مفاتيح مغناطيسي مع حامل قابل للتعديل.",
    },
    img: `${import.meta.env.BASE_URL}products/ipad-case.png`,
    features: [
      { en: "Magnetic attach keyboard", ar: "لوحة مفاتيح بتثبيت مغناطيسي" },
      { en: "Adjustable viewing stand", ar: "حامل عرض قابل للتعديل" },
      { en: "Full-protection folio", ar: "حافظة حماية كاملة" },
      { en: "Responsive key travel", ar: "استجابة مفاتيح سريعة" },
    ],
    specs: [
      { label: { en: "Type", ar: "النوع" }, value: { en: "Keyboard Case", ar: "حافظة بلوحة مفاتيح" } },
      { label: { en: "Attach", ar: "التثبيت" }, value: { en: "Magnetic", ar: "مغناطيسي" } },
      { label: { en: "Stand", ar: "الحامل" }, value: { en: "Adjustable", ar: "قابل للتعديل" } },
      { label: { en: "Material", ar: "المادة" }, value: { en: "Premium PU", ar: "جلد PU فاخر" } },
    ],
  },
  {
    name: "Pro Tablet",
    category: { en: "Tablets", ar: "أجهزة لوحية" },
    desc: {
      en: "Vivid display, all-day battery, slim aluminum body.",
      ar: "شاشة زاهية، بطارية طوال اليوم، هيكل ألمنيوم نحيف.",
    },
    img: `${import.meta.env.BASE_URL}products/tablet.png`,
    features: [
      { en: "Vivid high-res display", ar: "شاشة عالية الدقة زاهية" },
      { en: "All-day battery life", ar: "بطارية تدوم طوال اليوم" },
      { en: "Slim aluminum body", ar: "هيكل ألمنيوم نحيف" },
      { en: "Stylus-ready surface", ar: "سطح جاهز للقلم" },
    ],
    specs: [
      { label: { en: "Display", ar: "الشاشة" }, value: { en: "High-Res", ar: "عالية الدقة" } },
      { label: { en: "Battery", ar: "البطارية" }, value: { en: "All-day", ar: "طوال اليوم" } },
      { label: { en: "Body", ar: "الهيكل" }, value: { en: "Aluminum", ar: "ألمنيوم" } },
      { label: { en: "Stylus", ar: "القلم" }, value: { en: "Supported", ar: "مدعوم" } },
    ],
  },
];

export const categoryItems: { key: string; name: Bi; desc: Bi }[] = [
  {
    key: "pens",
    name: { en: "Smart Pens", ar: "الأقلام الذكية" },
    desc: { en: "Highest-quality stylus for iPad & tablets", ar: "أقلام عالية الجودة للآيباد والأجهزة اللوحية" },
  },
  {
    key: "audio",
    name: { en: "Remax Audio", ar: "صوتيات ريماكس" },
    desc: { en: "Original headphones & earbuds", ar: "سماعات رأس وأذن أصلية" },
  },
  {
    key: "tablet",
    name: { en: "Tablet Accessories", ar: "ملحقات الأجهزة اللوحية" },
    desc: { en: "Cases, covers, and screen protectors", ar: "حافظات وأغطية وواقيات شاشة" },
  },
  {
    key: "laptops",
    name: { en: "Laptops & More", ar: "لابتوبات وأكثر" },
    desc: { en: "Premium computing essentials", ar: "أساسيات حوسبة فاخرة" },
  },
];

export const strings = {
  en: {
    nav: {
      home: "Home",
      audio: "Audio",
      smartPens: "Smart Pens",
      categories: "Categories",
      aboutRemax: "About Remax",
      whyUs: "Why Us",
      switchLabel: "العربية",
    },
    hero: {
      titlePre: "Elevate Your",
      titleHighlight: "Digital Life.",
      badge: "Official Remax Distributor",
      paragraph:
        "Premium smart pens, immersive Remax audio, and essential accessories. We bring you the highest quality tech, guaranteed original.",
      cta: "Shop Collection",
      tagline: "Specialists in the highest quality smart pens",
    },
    audio: {
      title: "Remax Audio Series",
      subtitle:
        "Experience pristine sound quality with our curated selection of original Remax headphones and earbuds. Tap any product to explore it interactively.",
    },
    gear: {
      title: "Smart Pens & Essentials",
      subtitle:
        "Our flagship specialty. Precision smart pens, tablet accessories, and tablets to power how you work and create. Tap a product to rotate and inspect it.",
    },
    categories: {
      title: "Everything You Need.",
      subtitle:
        "From our flagship smart pens to high-performance laptops, find the gear that fits your workflow.",
      cardTitle: "Original Quality.",
      cardSubtitle: "Every product is guaranteed genuine.",
    },
    aboutRemax: {
      tag: "The Brand",
      title: "About Remax",
      para1:
        "Remax is a globally recognized brand specializing in premium consumer electronics and mobile accessories. For over a decade, Remax has earned the trust of millions worldwide with a relentless focus on quality, innovative design, and dependable performance.",
      para2Pre: "As the ",
      para2Bold: "Official Remax Distributor in Jordan",
      para2Post:
        ", Stuff.Jo brings the full, authentic Remax catalog directly to you — every headphone, earbud, and accessory verified genuine and backed by real warranty support.",
      stats: [
        { num: "10+", label: "Years Trusted" },
        { num: "100%", label: "Original Products" },
        { num: "Global", label: "Recognized Brand" },
      ],
      assuredTitle: "Authorized. Authentic. Assured.",
      assuredPara:
        "Buying from an official distributor means no counterfeits, no compromises — just genuine Remax products with full support behind every purchase.",
      assuredList: [
        "Verified genuine inventory",
        "Official warranty coverage",
        "Direct distributor pricing",
      ],
    },
    why: {
      title: "Why Choose Stuff.Jo?",
      items: [
        {
          title: "Official Distributor",
          desc: "We are the authorized Remax distributor in Jordan. Buy with confidence.",
        },
        {
          title: "100% Original Products",
          desc: "No fakes, no compromises. Every item we sell is verified authentic.",
        },
        {
          title: "Premium Support",
          desc: "Real warranty coverage and customer service that cares about your experience.",
        },
      ],
    },
    footer: {
      followers: "Join 9,500+ Followers",
      followSub: "Follow us on Instagram for the latest drops and deals.",
      rights: "All rights reserved.",
      tagline: "Specialists in the highest quality smart pens",
    },
    product: {
      viewInteractive: "View Interactive",
      dragToRotate: "Drag to rotate",
      orderViaInstagram: "Order via Instagram",
      close: "Close",
    },
  },
  ar: {
    nav: {
      home: "الرئيسية",
      audio: "الصوتيات",
      smartPens: "الأقلام الذكية",
      categories: "الفئات",
      aboutRemax: "عن ريماكس",
      whyUs: "لماذا نحن",
      switchLabel: "English",
    },
    hero: {
      titlePre: "ارتقِ بحياتك",
      titleHighlight: "الرقمية.",
      badge: "موزّع ريماكس الرسمي",
      paragraph:
        "أقلام ذكية فاخرة، وصوت ريماكس الغامر، وملحقات أساسية. نوفّر لك أعلى جودة من التقنية، أصلية ومضمونة.",
      cta: "تسوّق المجموعة",
      tagline: "مختصين بأعلى جودة أقلام ذكية",
    },
    audio: {
      title: "سلسلة ريماكس الصوتية",
      subtitle:
        "استمتع بجودة صوت نقية مع تشكيلتنا المختارة من سماعات ريماكس الأصلية. اضغط على أي منتج لاستكشافه تفاعلياً.",
    },
    gear: {
      title: "الأقلام الذكية والأساسيات",
      subtitle:
        "تخصصنا الأبرز. أقلام ذكية دقيقة، وملحقات للأجهزة اللوحية، وأجهزة لوحية لتعزيز طريقة عملك وإبداعك. اضغط على منتج لتدويره وفحصه.",
    },
    categories: {
      title: "كل ما تحتاجه.",
      subtitle:
        "من أقلامنا الذكية الرائدة إلى أجهزة اللابتوب عالية الأداء، اعثر على ما يناسب أسلوب عملك.",
      cardTitle: "جودة أصلية.",
      cardSubtitle: "كل منتج مضمون الأصالة.",
    },
    aboutRemax: {
      tag: "العلامة التجارية",
      title: "عن ريماكس",
      para1:
        "ريماكس علامة تجارية عالمية متخصصة في الإلكترونيات الاستهلاكية الفاخرة وملحقات الهواتف المحمولة. على مدى أكثر من عقد، اكتسبت ريماكس ثقة الملايين حول العالم بتركيزها الدؤوب على الجودة والتصميم المبتكر والأداء الموثوق.",
      para2Pre: "بصفتنا ",
      para2Bold: "الموزّع الرسمي لريماكس في الأردن",
      para2Post:
        "، تقدّم Stuff.Jo كتالوج ريماكس الكامل والأصلي مباشرةً إليك — كل سماعة رأس وسماعة أذن وملحق مضمون الأصالة ومدعوم بضمان حقيقي.",
      stats: [
        { num: "+10", label: "سنوات من الثقة" },
        { num: "100%", label: "منتجات أصلية" },
        { num: "عالمية", label: "علامة معروفة" },
      ],
      assuredTitle: "معتمد. أصلي. مضمون.",
      assuredPara:
        "الشراء من موزّع رسمي يعني لا تقليد ولا تنازلات — فقط منتجات ريماكس أصلية بدعم كامل خلف كل عملية شراء.",
      assuredList: [
        "مخزون أصلي موثّق",
        "تغطية ضمان رسمية",
        "أسعار الموزّع المباشرة",
      ],
    },
    why: {
      title: "لماذا تختار Stuff.Jo؟",
      items: [
        {
          title: "موزّع رسمي",
          desc: "نحن الموزّع المعتمد لريماكس في الأردن. اشترِ بثقة.",
        },
        {
          title: "منتجات أصلية 100%",
          desc: "لا تقليد ولا تنازلات. كل منتج نبيعه موثّق الأصالة.",
        },
        {
          title: "دعم متميّز",
          desc: "تغطية ضمان حقيقية وخدمة عملاء تهتم بتجربتك.",
        },
      ],
    },
    footer: {
      followers: "انضم إلى أكثر من 9,500 متابع",
      followSub: "تابعنا على إنستغرام لأحدث المنتجات والعروض.",
      rights: "جميع الحقوق محفوظة.",
      tagline: "مختصين بأعلى جودة أقلام ذكية",
    },
    product: {
      viewInteractive: "عرض تفاعلي",
      dragToRotate: "اسحب للتدوير",
      orderViaInstagram: "اطلب عبر إنستغرام",
      close: "إغلاق",
    },
  },
} as const;
