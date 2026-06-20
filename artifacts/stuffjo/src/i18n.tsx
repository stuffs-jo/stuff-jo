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
  price: number;
  category: Bi;
  desc: Bi;
  img: string;
  specImg?: string;
  features: Bi[];
  specs: { label: Bi; value: Bi }[];
};

const warranty = { label: { en: "Warranty", ar: "الضمان" }, value: { en: "Official Remax", ar: "ريماكس الرسمي" } };

export const smartPenProducts: Product[] = [
  {
    name: "Precision Smart Pen",
    price: 15,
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
    name: "Glide Stylus Pro",
    price: 18,
    category: { en: "Stylus for iPad & Tablets", ar: "قلم للآيباد والأجهزة اللوحية" },
    desc: {
      en: "Ultra-precise tip, tilt support, fast magnetic charge.",
      ar: "سن فائق الدقة، دعم الإمالة، شحن مغناطيسي سريع.",
    },
    img: `${import.meta.env.BASE_URL}products/smart-pen-2.png`,
    features: [
      { en: "1024 pressure levels", ar: "1024 مستوى ضغط" },
      { en: "Tilt & shading support", ar: "دعم الإمالة والتظليل" },
      { en: "Magnetic wireless charge", ar: "شحن لاسلكي مغناطيسي" },
      { en: "Up to 12h battery", ar: "بطارية حتى 12 ساعة" },
    ],
    specs: [
      { label: { en: "Compatibility", ar: "التوافق" }, value: { en: "iPad & Tablets", ar: "آيباد وأجهزة لوحية" } },
      { label: { en: "Charging", ar: "الشحن" }, value: { en: "Magnetic", ar: "مغناطيسي" } },
      { label: { en: "Pressure", ar: "الضغط" }, value: { en: "1024 levels", ar: "1024 مستوى" } },
      { label: { en: "Tip", ar: "السن" }, value: { en: "Fine 1.5mm", ar: "دقيق 1.5 ملم" } },
    ],
  },
  {
    name: "Sketch Stylus",
    price: 12,
    category: { en: "Stylus for iPad & Tablets", ar: "قلم للآيباد والأجهزة اللوحية" },
    desc: {
      en: "Lightweight matte body built for note-taking.",
      ar: "هيكل مطفي خفيف مصمم لتدوين الملاحظات.",
    },
    img: `${import.meta.env.BASE_URL}products/smart-pen-3.png`,
    features: [
      { en: "Palm rejection", ar: "رفض راحة اليد" },
      { en: "Instant pairing", ar: "اقتران فوري" },
      { en: "USB-C fast charge", ar: "شحن سريع USB-C" },
      { en: "Replaceable fine tip", ar: "سن دقيق قابل للاستبدال" },
    ],
    specs: [
      { label: { en: "Compatibility", ar: "التوافق" }, value: { en: "iPad & Tablets", ar: "آيباد وأجهزة لوحية" } },
      { label: { en: "Charging", ar: "الشحن" }, value: { en: "USB-C", ar: "USB-C" } },
      { label: { en: "Weight", ar: "الوزن" }, value: { en: "14g", ar: "14 غرام" } },
      { label: { en: "Tip", ar: "السن" }, value: { en: "Replaceable", ar: "قابل للاستبدال" } },
    ],
  },
];

export const audioProducts: Product[] = [
  {
    name: "Nova-X (RB-705HB)",
    price: 25,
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
      warranty,
    ],
  },
  {
    name: "Phantom-X (RB-602HB)",
    price: 20,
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
      warranty,
    ],
  },
  {
    name: "Boom Mini",
    price: 15,
    category: { en: "Portable Bluetooth Speaker", ar: "مكبر صوت بلوتوث محمول" },
    desc: {
      en: "Punchy 360° sound in a pocket size.",
      ar: "صوت 360° قوي بحجم الجيب.",
    },
    img: `${import.meta.env.BASE_URL}products/speaker.png`,
    features: [
      { en: "360° surround sound", ar: "صوت محيطي 360°" },
      { en: "IPX5 water resistant", ar: "مقاوم للماء IPX5" },
      { en: "Up to 12h playtime", ar: "تشغيل حتى 12 ساعة" },
      { en: "Built-in mic", ar: "ميكروفون مدمج" },
    ],
    specs: [
      { label: { en: "Type", ar: "النوع" }, value: { en: "Speaker", ar: "مكبر صوت" } },
      { label: { en: "Connectivity", ar: "الاتصال" }, value: { en: "Bluetooth 5.2", ar: "بلوتوث 5.2" } },
      { label: { en: "Battery", ar: "البطارية" }, value: { en: "Up to 12h", ar: "حتى 12 ساعة" } },
      warranty,
    ],
  },
];

export const mouseProducts: Product[] = [
  {
    name: "Strike Wireless Mouse",
    price: 10,
    category: { en: "Wireless Laser Mouse", ar: "ماوس ليزر لاسلكي" },
    desc: {
      en: "High-precision laser tracking with RGB glow.",
      ar: "تتبع ليزري عالي الدقة مع إضاءة RGB.",
    },
    img: `${import.meta.env.BASE_URL}products/mouse-1.png`,
    features: [
      { en: "Up to 4800 DPI laser", ar: "ليزر حتى 4800 نقطة لكل بوصة" },
      { en: "RGB lighting", ar: "إضاءة RGB" },
      { en: "Ergonomic grip", ar: "قبضة مريحة" },
      { en: "2.4G wireless", ar: "لاسلكي 2.4G" },
    ],
    specs: [
      { label: { en: "Sensor", ar: "المستشعر" }, value: { en: "Laser", ar: "ليزر" } },
      { label: { en: "DPI", ar: "الدقة" }, value: { en: "Up to 4800", ar: "حتى 4800" } },
      { label: { en: "Connectivity", ar: "الاتصال" }, value: { en: "2.4G Wireless", ar: "لاسلكي 2.4G" } },
      { label: { en: "Buttons", ar: "الأزرار" }, value: { en: "7", ar: "7" } },
    ],
  },
  {
    name: "Glide Slim Mouse",
    price: 9,
    category: { en: "Wireless Laser Mouse", ar: "ماوس ليزر لاسلكي" },
    desc: {
      en: "Slim, silent clicks, all-day comfort.",
      ar: "نحيف، نقرات صامتة، راحة طوال اليوم.",
    },
    img: `${import.meta.env.BASE_URL}products/mouse-2.png`,
    features: [
      { en: "Silent click switches", ar: "مفاتيح نقر صامتة" },
      { en: "Slim ergonomic shape", ar: "شكل نحيف مريح" },
      { en: "Precision laser sensor", ar: "مستشعر ليزر دقيق" },
      { en: "Dual-mode wireless", ar: "لاسلكي مزدوج الوضع" },
    ],
    specs: [
      { label: { en: "Sensor", ar: "المستشعر" }, value: { en: "Laser", ar: "ليزر" } },
      { label: { en: "DPI", ar: "الدقة" }, value: { en: "Up to 2400", ar: "حتى 2400" } },
      { label: { en: "Connectivity", ar: "الاتصال" }, value: { en: "BT + 2.4G", ar: "بلوتوث + 2.4G" } },
      { label: { en: "Battery", ar: "البطارية" }, value: { en: "Up to 6 months", ar: "حتى 6 أشهر" } },
    ],
  },
  {
    name: "Pocket Travel Mouse",
    price: 7,
    category: { en: "Wireless Laser Mouse", ar: "ماوس ليزر لاسلكي" },
    desc: {
      en: "Compact travel mouse with crisp tracking.",
      ar: "ماوس سفر مدمج بتتبع دقيق.",
    },
    img: `${import.meta.env.BASE_URL}products/mouse-3.png`,
    features: [
      { en: "Compact travel size", ar: "حجم سفر مدمج" },
      { en: "Precise laser tracking", ar: "تتبع ليزري دقيق" },
      { en: "LED status strip", ar: "شريط حالة LED" },
      { en: "Plug-and-play", ar: "وصّل وشغّل" },
    ],
    specs: [
      { label: { en: "Sensor", ar: "المستشعر" }, value: { en: "Laser", ar: "ليزر" } },
      { label: { en: "DPI", ar: "الدقة" }, value: { en: "Up to 1600", ar: "حتى 1600" } },
      { label: { en: "Connectivity", ar: "الاتصال" }, value: { en: "2.4G Wireless", ar: "لاسلكي 2.4G" } },
      { label: { en: "Weight", ar: "الوزن" }, value: { en: "65g", ar: "65 غرام" } },
    ],
  },
];

export const airpodsProducts: Product[] = [
  {
    name: "Wave-i (TWS-10i)",
    price: 22,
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
      warranty,
    ],
  },
  {
    name: "Air Buds Pro",
    price: 30,
    category: { en: "True Wireless Earbuds", ar: "سماعات أذن لاسلكية بالكامل" },
    desc: {
      en: "Crisp audio, snug fit, wireless charging case.",
      ar: "صوت نقي، تثبيت مريح، علبة شحن لاسلكية.",
    },
    img: `${import.meta.env.BASE_URL}products/airpods-1.png`,
    features: [
      { en: "Active noise isolation", ar: "عزل ضوضاء نشط" },
      { en: "Wireless charging case", ar: "علبة شحن لاسلكية" },
      { en: "Touch controls", ar: "تحكم باللمس" },
      { en: "Up to 24h with case", ar: "حتى 24 ساعة مع العلبة" },
    ],
    specs: [
      { label: { en: "Type", ar: "النوع" }, value: { en: "True Wireless", ar: "لاسلكي بالكامل" } },
      { label: { en: "Connectivity", ar: "الاتصال" }, value: { en: "Bluetooth 5.3", ar: "بلوتوث 5.3" } },
      { label: { en: "Battery", ar: "البطارية" }, value: { en: "Up to 24h", ar: "حتى 24 ساعة" } },
      warranty,
    ],
  },
  {
    name: "Air Buds Lite",
    price: 16,
    category: { en: "True Wireless Earbuds", ar: "سماعات أذن لاسلكية بالكامل" },
    desc: {
      en: "Lightweight stem buds with all-day battery.",
      ar: "سماعات خفيفة بتصميم ساق وبطارية طوال اليوم.",
    },
    img: `${import.meta.env.BASE_URL}products/airpods-2.png`,
    features: [
      { en: "Lightweight stem design", ar: "تصميم ساق خفيف" },
      { en: "Clear call mic", ar: "ميكروفون مكالمات نقي" },
      { en: "Fast USB-C charge", ar: "شحن سريع USB-C" },
      { en: "Auto ear detection", ar: "كشف تلقائي للأذن" },
    ],
    specs: [
      { label: { en: "Type", ar: "النوع" }, value: { en: "True Wireless", ar: "لاسلكي بالكامل" } },
      { label: { en: "Connectivity", ar: "الاتصال" }, value: { en: "Bluetooth 5.1", ar: "بلوتوث 5.1" } },
      { label: { en: "Battery", ar: "البطارية" }, value: { en: "Up to 20h", ar: "حتى 20 ساعة" } },
      warranty,
    ],
  },
];

export const powerbankProducts: Product[] = [
  {
    name: "Power Slim 10K",
    price: 14,
    category: { en: "Portable Power Bank", ar: "بطارية محمولة" },
    desc: {
      en: "Slim 10,000mAh pack with a live battery display.",
      ar: "بطارية نحيفة 10,000 مللي أمبير مع شاشة عرض مباشرة.",
    },
    img: `${import.meta.env.BASE_URL}products/powerbank-1.png`,
    features: [
      { en: "10,000mAh capacity", ar: "سعة 10,000 مللي أمبير" },
      { en: "Digital battery display", ar: "شاشة بطارية رقمية" },
      { en: "Fast USB-C input/output", ar: "إدخال/إخراج USB-C سريع" },
      { en: "Slim pocket design", ar: "تصميم نحيف للجيب" },
    ],
    specs: [
      { label: { en: "Capacity", ar: "السعة" }, value: { en: "10,000mAh", ar: "10,000 مللي أمبير" } },
      { label: { en: "Output", ar: "الإخراج" }, value: { en: "USB-C + USB-A", ar: "USB-C + USB-A" } },
      { label: { en: "Fast Charge", ar: "الشحن السريع" }, value: { en: "Up to 22.5W", ar: "حتى 22.5 واط" } },
      warranty,
    ],
  },
  {
    name: "Mag Power Wireless",
    price: 19,
    category: { en: "Magnetic Wireless Power Bank", ar: "بطارية لاسلكية مغناطيسية" },
    desc: {
      en: "Magnetic snap-on wireless charging, cable-free.",
      ar: "شحن لاسلكي مغناطيسي بالالتصاق، بدون كابل.",
    },
    img: `${import.meta.env.BASE_URL}products/powerbank-2.png`,
    features: [
      { en: "Magnetic snap-on", ar: "التصاق مغناطيسي" },
      { en: "15W wireless charging", ar: "شحن لاسلكي 15 واط" },
      { en: "Pass-through charging", ar: "شحن أثناء الاستخدام" },
      { en: "Compact & lightweight", ar: "مدمجة وخفيفة" },
    ],
    specs: [
      { label: { en: "Capacity", ar: "السعة" }, value: { en: "5,000mAh", ar: "5,000 مللي أمبير" } },
      { label: { en: "Wireless", ar: "اللاسلكي" }, value: { en: "Up to 15W", ar: "حتى 15 واط" } },
      { label: { en: "Mount", ar: "التثبيت" }, value: { en: "Magnetic", ar: "مغناطيسي" } },
      warranty,
    ],
  },
  {
    name: "Power Max 20K",
    price: 24,
    category: { en: "High-Capacity Power Bank", ar: "بطارية عالية السعة" },
    desc: {
      en: "20,000mAh with built-in cable and dual ports.",
      ar: "20,000 مللي أمبير بكابل مدمج ومنفذين.",
    },
    img: `${import.meta.env.BASE_URL}products/powerbank-3.png`,
    features: [
      { en: "20,000mAh capacity", ar: "سعة 20,000 مللي أمبير" },
      { en: "Built-in charging cable", ar: "كابل شحن مدمج" },
      { en: "Dual-device charging", ar: "شحن جهازين معاً" },
      { en: "Fast PD charging", ar: "شحن سريع PD" },
    ],
    specs: [
      { label: { en: "Capacity", ar: "السعة" }, value: { en: "20,000mAh", ar: "20,000 مللي أمبير" } },
      { label: { en: "Ports", ar: "المنافذ" }, value: { en: "2 + Cable", ar: "2 + كابل" } },
      { label: { en: "Fast Charge", ar: "الشحن السريع" }, value: { en: "Up to 30W", ar: "حتى 30 واط" } },
      warranty,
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
    desc: { en: "Original headphones & speakers", ar: "سماعات ومكبرات صوت أصلية" },
  },
  {
    key: "mice",
    name: { en: "Laser Mice", ar: "ماوسات الليزر" },
    desc: { en: "Precision wireless laser mice", ar: "ماوسات ليزر لاسلكية دقيقة" },
  },
  {
    key: "airpods",
    name: { en: "AirPods & Earbuds", ar: "سماعات الأذن" },
    desc: { en: "True wireless sound, all day", ar: "صوت لاسلكي طوال اليوم" },
  },
  {
    key: "power",
    name: { en: "Power Banks", ar: "بطاريات محمولة" },
    desc: { en: "Fast, reliable charging on the go", ar: "شحن سريع وموثوق أثناء التنقل" },
  },
];

export const strings = {
  en: {
    nav: {
      home: "Home",
      smartPens: "Smart Pens",
      audio: "Audio",
      mice: "Laser Mice",
      airpods: "AirPods",
      power: "Power Banks",
      aboutRemax: "About Remax",
      whyUs: "Why Us",
      faq: "FAQ",
      contact: "Contact Us",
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
    sections: {
      smartPens: {
        title: "Smart Pens",
        subtitle:
          "Our flagship specialty — precision smart pens and styluses to power how you work and create. Tap a product to rotate and inspect it.",
      },
      audio: {
        title: "Remax Audio",
        subtitle:
          "Experience pristine sound with our curated selection of original Remax headphones and speakers. Tap any product to explore it interactively.",
      },
      mice: {
        title: "Laser Mice",
        subtitle:
          "Precision wireless laser mice built for work and play. Tap a product to rotate and inspect it.",
      },
      airpods: {
        title: "AirPods & Earbuds",
        subtitle:
          "True wireless earbuds with immersive sound and all-day battery. Tap any product to explore it interactively.",
      },
      power: {
        title: "Power Banks",
        subtitle:
          "Stay charged anywhere with fast, reliable portable power. Tap a product to rotate and inspect it.",
      },
    },
    categories: {
      title: "Everything You Need.",
      subtitle:
        "From our flagship smart pens to laser mice and true wireless earbuds, find the gear that fits your workflow.",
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
    faq: {
      tag: "Help Center",
      title: "Frequently Asked Questions",
      subtitle: "Everything you need to know about ordering, authenticity, and support.",
      items: [
        {
          q: "Are your products original Remax?",
          a: "Yes. As the Official Remax Distributor in Jordan, every item we sell is 100% genuine and sourced directly from Remax — no counterfeits, ever.",
        },
        {
          q: "How do I place an order?",
          a: "Add the products you want to your cart, then tap Checkout via WhatsApp. Your order and total are sent to us on WhatsApp, and we'll confirm the details with you.",
        },
        {
          q: "Do you deliver across Jordan?",
          a: "Yes, we deliver to all governorates across Jordan. Delivery times and fees are confirmed with you on WhatsApp when you place your order.",
        },
        {
          q: "What payment methods do you accept?",
          a: "We currently arrange payment directly through WhatsApp, including cash on delivery. Just message us and we'll guide you through it.",
        },
        {
          q: "Is there a warranty?",
          a: "All products come with official Remax warranty coverage and our full support, so you're protected after every purchase.",
        },
        {
          q: "Can I exchange or return a product?",
          a: "Yes. If something isn't right, contact us on WhatsApp and we'll help you with an exchange or return as quickly as possible.",
        },
      ],
    },
    contact: {
      tag: "Get In Touch",
      title: "Contact Us",
      subtitle: "Have a question or ready to order? Reach us on any of these channels.",
      instagram: "Instagram",
      instagramHandle: "@stuffsjo",
      whatsapp: "WhatsApp",
      whatsappAction: "Chat with us",
      phone: "Call Us",
    },
    cart: {
      currency: "JOD",
      add: "Add to Cart",
      added: "Added",
      title: "Your Cart",
      empty: "Your cart is empty.",
      emptyHint: "Browse our products and add your favorites.",
      remove: "Remove",
      subtotal: "Subtotal",
      total: "Total",
      checkout: "Checkout via WhatsApp",
      clear: "Clear cart",
      itemsOne: "item",
      itemsMany: "items",
      whatsappIntro: "Hello Stuff.Jo, I'd like to order:",
      whatsappTotal: "Total",
    },
  },
  ar: {
    nav: {
      home: "الرئيسية",
      smartPens: "الأقلام الذكية",
      audio: "الصوتيات",
      mice: "ماوسات الليزر",
      airpods: "سماعات الأذن",
      power: "البطاريات المحمولة",
      aboutRemax: "عن ريماكس",
      whyUs: "لماذا نحن",
      faq: "الأسئلة الشائعة",
      contact: "تواصل معنا",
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
    sections: {
      smartPens: {
        title: "الأقلام الذكية",
        subtitle:
          "تخصصنا الأبرز — أقلام ذكية دقيقة لتعزيز طريقة عملك وإبداعك. اضغط على منتج لتدويره وفحصه.",
      },
      audio: {
        title: "صوتيات ريماكس",
        subtitle:
          "استمتع بصوت نقي مع تشكيلتنا المختارة من سماعات ريماكس الأصلية ومكبرات الصوت. اضغط على أي منتج لاستكشافه تفاعلياً.",
      },
      mice: {
        title: "ماوسات الليزر",
        subtitle:
          "ماوسات ليزر لاسلكية دقيقة مصممة للعمل واللعب. اضغط على منتج لتدويره وفحصه.",
      },
      airpods: {
        title: "سماعات الأذن اللاسلكية",
        subtitle:
          "سماعات أذن لاسلكية بالكامل بصوت غامر وبطارية طوال اليوم. اضغط على أي منتج لاستكشافه تفاعلياً.",
      },
      power: {
        title: "البطاريات المحمولة",
        subtitle:
          "ابقَ مشحوناً أينما كنت بطاقة محمولة سريعة وموثوقة. اضغط على منتج لتدويره وفحصه.",
      },
    },
    categories: {
      title: "كل ما تحتاجه.",
      subtitle:
        "من أقلامنا الذكية الرائدة إلى ماوسات الليزر وسماعات الأذن اللاسلكية، اعثر على ما يناسب أسلوب عملك.",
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
    faq: {
      tag: "مركز المساعدة",
      title: "الأسئلة الشائعة",
      subtitle: "كل ما تحتاج معرفته عن الطلب والأصالة والدعم.",
      items: [
        {
          q: "هل منتجاتكم ريماكس أصلية؟",
          a: "نعم. بصفتنا الموزّع الرسمي لريماكس في الأردن، كل منتج نبيعه أصلي 100% ويأتي مباشرة من ريماكس — بدون أي تقليد إطلاقاً.",
        },
        {
          q: "كيف أقوم بالطلب؟",
          a: "أضف المنتجات التي تريدها إلى السلة، ثم اضغط إتمام الطلب عبر واتساب. سيصلنا طلبك والإجمالي على واتساب وسنؤكّد التفاصيل معك.",
        },
        {
          q: "هل توصلون إلى جميع مناطق الأردن؟",
          a: "نعم، نوصل إلى جميع محافظات المملكة. يتم تأكيد أوقات ورسوم التوصيل معك عبر واتساب عند الطلب.",
        },
        {
          q: "ما هي طرق الدفع المتاحة؟",
          a: "نرتّب الدفع حالياً مباشرة عبر واتساب، بما في ذلك الدفع عند الاستلام. راسلنا وسنرشدك خلال العملية.",
        },
        {
          q: "هل يوجد ضمان؟",
          a: "جميع المنتجات تأتي بضمان ريماكس الرسمي ودعمنا الكامل، لتكون مطمئناً بعد كل عملية شراء.",
        },
        {
          q: "هل يمكنني الاستبدال أو الإرجاع؟",
          a: "نعم. إذا لم يكن هناك ما يناسبك، تواصل معنا عبر واتساب وسنساعدك في الاستبدال أو الإرجاع بأسرع وقت.",
        },
      ],
    },
    contact: {
      tag: "تواصل معنا",
      title: "تواصل معنا",
      subtitle: "لديك سؤال أو جاهز للطلب؟ تواصل معنا عبر أي من هذه القنوات.",
      instagram: "إنستغرام",
      instagramHandle: "@stuffsjo",
      whatsapp: "واتساب",
      whatsappAction: "تحدّث معنا",
      phone: "اتصل بنا",
    },
    cart: {
      currency: "دينار",
      add: "أضف إلى السلة",
      added: "تمت الإضافة",
      title: "سلتك",
      empty: "سلتك فارغة.",
      emptyHint: "تصفّح منتجاتنا وأضف ما يعجبك.",
      remove: "إزالة",
      subtotal: "المجموع الفرعي",
      total: "الإجمالي",
      checkout: "إتمام الطلب عبر واتساب",
      clear: "إفراغ السلة",
      itemsOne: "منتج",
      itemsMany: "منتجات",
      whatsappIntro: "مرحباً Stuff.Jo، أرغب بطلب:",
      whatsappTotal: "الإجمالي",
    },
  },
} as const;
