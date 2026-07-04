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
  bestseller?: boolean;
  tag?: { en: string; ar: string };
  heroStat?: { value: string; label: { en: string; ar: string }; icon: string };
  colors?: { label: Bi; hex: string; img: string }[];
};

const warranty = { label: { en: "Warranty", ar: "الضمان" }, value: { en: "Official Remax", ar: "ريماكس الرسمي" } };

export const smartPenProducts: Product[] = [
  {
    name: "Cele Maxi",
    price: 25,
    bestseller: true,
    category: { en: "Smart Pencil for iPad", ar: "قلم ذكي للآيباد" },
    desc: {
      en: "Magnetic charging straight from your iPad — always ready, never out of power.",
      ar: "شحن مغناطيسي مباشرة من آيبادك — دائماً جاهز، لن ينفد شحنه.",
    },
    img: `${import.meta.env.BASE_URL}images/cele-findy-front.jpg`,
    heroStat: {
      value: "Mag Charge",
      label: { en: "Charges directly from your iPad", ar: "يشحن مباشرة من آيبادك" },
      icon: "Zap",
    },
    features: [
      { en: "Magnetic charging from iPad", ar: "شحن مغناطيسي من الآيباد" },
      { en: "USB-C charging", ar: "شحن USB-C" },
      { en: "Palm rejection", ar: "رفض راحة اليد" },
      { en: "Tilt sensitivity", ar: "ضغط الامالة" },
      { en: "Bluetooth connectivity", ar: "اتصال بلوتوث" },
    ],
    specs: [
      { label: { en: "Charging", ar: "الشحن" }, value: { en: "Magnetic + USB-C", ar: "مغناطيسي + USB-C" } },
      { label: { en: "Compatibility", ar: "التوافق" }, value: { en: "Apple iPad only", ar: "آيباد من آبل فقط" } },
      { label: { en: "Tilt", ar: "الإمالة" }, value: { en: "Tilt sensitivity", ar: "ضغط الامالة" } },
      { label: { en: "Connectivity", ar: "الاتصال" }, value: { en: "Bluetooth", ar: "بلوتوث" } },
    ],
  },
  {
    name: "Cele Findy",
    price: 30,
    bestseller: true,
    tag: { en: "Featured", ar: "مميز" },
    category: { en: "Smart Pencil for iPad", ar: "قلم ذكي للآيباد" },
    desc: {
      en: "Find My trackable smart pencil — never lose it again.",
      ar: "قلم فايندي مدعوم بشريحة تتبع Find My — لن تضيعه بعد الان.",
    },
    img: `${import.meta.env.BASE_URL}images/cele-findy-front.jpg`,
    heroStat: {
      value: "Find My",
      label: { en: "Never lose your pen again", ar: "لن تضيعه بعد الان" },
      icon: "MapPin",
    },
    features: [
      { en: "Find My trackable", ar: "تتبع عبر Find My" },
      { en: "Magnetic + USB-C charging", ar: "شحن مغناطيسي + USB-C" },
      { en: "Palm rejection", ar: "رفض راحة اليد" },
      { en: "Tilt sensitivity", ar: "ضغط الامالة" },
      { en: "Bluetooth connectivity", ar: "اتصال بلوتوث" },
    ],
    specs: [
      { label: { en: "Tracking", ar: "التتبع" }, value: { en: "Find My", ar: "Find My" } },
      { label: { en: "Charging", ar: "الشحن" }, value: { en: "Magnetic + USB-C", ar: "مغناطيسي + USB-C" } },
      { label: { en: "Compatibility", ar: "التوافق" }, value: { en: "Apple iPad only", ar: "آيباد من آبل فقط" } },
      { label: { en: "Tilt", ar: "الإمالة" }, value: { en: "Tilt sensitivity", ar: "ضغط الامالة" } },
    ],
  },
];

export const audioProducts: Product[] = [
  {
    name: "Nova-X Headset",
    price: 19,
    category: { en: "Wireless Over-Ear Headset", ar: "سماعة رأس لاسلكية" },
    desc: {
      en: "Foldable over-ear headset with big, clear sound and all-day battery life.",
      ar: "سماعة رأس قابلة للطي بصوت واضح وقوي وبطارية تدوم طوال اليوم.",
    },
    img: `${import.meta.env.BASE_URL}products/nova-x-white.jpg`,
    colors: [
      { label: { en: "White", ar: "أبيض" }, hex: "#efe7da", img: `${import.meta.env.BASE_URL}products/nova-x-white.jpg` },
      { label: { en: "Black", ar: "أسود" }, hex: "#1c1c1c", img: `${import.meta.env.BASE_URL}products/nova-x-black.jpg` },
    ],
    features: [
      { en: "Working time: ~25hrs", ar: "مدة التشغيل: حتى 25 ساعة" },
      { en: "Support TF card", ar: "يدعم بطاقة TF" },
      { en: "Foldable design", ar: "تصميم قابل للطي" },
      { en: "40mm large base for high and clear audio", ar: "محرك 40 ملم كبير لصوت عالي وواضح" },
      { en: "Bluetooth 5.4", ar: "بلوتوث 5.4" },
      { en: "HD calling with built-in Mic", ar: "مكالمات بجودة عالية مع ميكروفون مدمج" },
      { en: "Colors: White - Black", ar: "الألوان: أبيض - أسود" },
    ],
    specs: [],
  },
  {
    name: "Phantom-X Headset",
    price: 28,
    category: { en: "Wireless Over-Ear Headset", ar: "سماعة رأس لاسلكية" },
    desc: {
      en: "Premium over-ear headset with active noise cancellation and a marathon battery life.",
      ar: "سماعة رأس فاخرة بعزل ضوضاء نشط وبطارية تدوم طويلاً.",
    },
    img: `${import.meta.env.BASE_URL}products/phantom-x.jpg`,
    features: [
      { en: "High Noise cancellation", ar: "عزل ضوضاء عالي" },
      { en: "70hrs working time", ar: "70 ساعة من التشغيل المستمر" },
      { en: "Very sensitive microphone", ar: "ميكروفون حساس جداً" },
      { en: "Gaming Mode for 0 latency", ar: "وضع الألعاب بدون تأخير" },
      { en: "Transparent Mode", ar: "الوضع الشفاف" },
      { en: "Works via Bluetooth, TF card, Aux cable (Aux comes in the box)", ar: "يعمل عبر البلوتوث، بطاقة TF، وكابل Aux (الكابل داخل العلبة)" },
      { en: "Bluetooth 6.0", ar: "بلوتوث 6.0" },
      { en: "Simple and comfortable design for long use", ar: "تصميم بسيط ومريح للاستخدام الطويل" },
    ],
    specs: [],
  },
  {
    name: "Retro Headphones",
    price: 20,
    category: { en: "Wireless Earbuds", ar: "سماعات لاسلكية" },
    desc: {
      en: "Retro-styled wireless earbuds with immersive stereo sound and all-day comfort.",
      ar: "سماعات لاسلكية بتصميم كلاسيكي وصوت ستيريو غامر وراحة طوال اليوم.",
    },
    img: `${import.meta.env.BASE_URL}products/retro-headphones.jpg`,
    features: [
      { en: "360 degree Panoramic Stereo sound", ar: "صوت ستيريو بانورامي 360 درجة" },
      { en: "Built in Microphone for Calls", ar: "ميكروفون مدمج للمكالمات" },
      { en: "Modern fashion design", ar: "تصميم عصري وأنيق" },
      { en: "Working time: 20hrs", ar: "مدة التشغيل: 20 ساعة" },
      { en: "Compatibility: all devices", ar: "التوافق: جميع الأجهزة" },
      { en: "Bluetooth 5.4", ar: "بلوتوث 5.4" },
    ],
    specs: [],
  },
  {
    name: "Soft-X Headset",
    price: 25,
    category: { en: "Wireless On-Ear Headset", ar: "سماعة رأس لاسلكية" },
    desc: {
      en: "Sleek metallic-body headset with plush ear cushions and active noise cancellation.",
      ar: "سماعة رأس بهيكل معدني أنيق ووسادات مريحة وعزل ضوضاء نشط.",
    },
    img: `${import.meta.env.BASE_URL}products/soft-x.jpg`,
    features: [
      { en: "65hrs working time", ar: "65 ساعة من التشغيل المستمر" },
      { en: "High Noise Cancellation", ar: "عزل ضوضاء عالي" },
      { en: "ENC mic for isolated microphone experience", ar: "ميكروفون ENC لتجربة صوت معزولة" },
      { en: "Robust metallic body", ar: "هيكل معدني متين" },
      { en: "Fluffy smooth design for long usage", ar: "تصميم ناعم ومريح للاستخدام الطويل" },
      { en: "Bluetooth 5.4", ar: "بلوتوث 5.4" },
      { en: "Compatibility: all devices", ar: "التوافق: جميع الأجهزة" },
    ],
    specs: [],
  },
  {
    name: "W7pro",
    price: 30,
    category: { en: "Wireless Earbuds", ar: "سماعات لاسلكية" },
    desc: {
      en: "Pro-grade wireless earbuds with active noise cancellation and a zero-latency gaming mode.",
      ar: "سماعات لاسلكية متطورة مع عزل ضوضاء نشط ووضع ألعاب بدون تأخير.",
    },
    img: `${import.meta.env.BASE_URL}products/w7pro.jpg`,
    features: [
      { en: "ANC Noise Cancellation", ar: "عزل ضوضاء نشط ANC" },
      { en: "ENC Microphone Isolation for the best calls experience", ar: "عزل ميكروفون ENC لأفضل تجربة مكالمات" },
      { en: "Working time: 30hrs", ar: "مدة التشغيل: 30 ساعة" },
      { en: "Gaming Mode for 0 Latency", ar: "وضع الألعاب بدون تأخير" },
      { en: "Bluetooth 5.4", ar: "بلوتوث 5.4" },
      { en: "Extra replaceable rubbers", ar: "قطع مطاطية إضافية قابلة للاستبدال" },
      { en: "Compatibility: all devices", ar: "التوافق: جميع الأجهزة" },
    ],
    specs: [],
  },
  {
    name: "W22N Headphones",
    price: 21,
    category: { en: "Wireless Earbuds", ar: "سماعات لاسلكية" },
    desc: {
      en: "Compact wireless earbuds with active noise cancellation and a crystal-clear HD mic.",
      ar: "سماعات لاسلكية مدمجة مع عزل ضوضاء نشط وميكروفون HD واضح.",
    },
    img: `${import.meta.env.BASE_URL}products/w22n.jpg`,
    features: [
      { en: "ANC Noise Cancellation", ar: "عزل ضوضاء نشط ANC" },
      { en: "HD Microphone for Clear calls", ar: "ميكروفون HD لمكالمات واضحة" },
      { en: "Working time: 30hrs", ar: "مدة التشغيل: 30 ساعة" },
      { en: "Operation modes: Noise Cancellation - Transparency Mode", ar: "أنماط التشغيل: عزل الضوضاء - الوضع الشفاف" },
      { en: "Bluetooth 5.4", ar: "بلوتوث 5.4" },
      { en: "Compatibility: all devices", ar: "التوافق: جميع الأجهزة" },
    ],
    specs: [],
  },
  {
    name: "Wave-i Headphones",
    price: 15,
    category: { en: "Wireless Earbuds", ar: "سماعات لاسلكية" },
    desc: {
      en: "Hi-Fi wireless earbuds with Find My support, ideal for iPhone users.",
      ar: "سماعات لاسلكية بصوت Hi-Fi وتدعم Find My، مثالية لمستخدمي آيفون.",
    },
    img: `${import.meta.env.BASE_URL}products/wave-i-white.jpg`,
    colors: [
      { label: { en: "White", ar: "أبيض" }, hex: "#f5f5f5", img: `${import.meta.env.BASE_URL}products/wave-i-white.jpg` },
      { label: { en: "Black", ar: "أسود" }, hex: "#1c1c1c", img: `${import.meta.env.BASE_URL}products/wave-i-black.jpg` },
    ],
    features: [
      { en: "Hi-Fi clear audio", ar: "صوت Hi-Fi واضح" },
      { en: "Built-in high sensitive mic", ar: "ميكروفون مدمج عالي الحساسية" },
      { en: "20hrs working time", ar: "مدة التشغيل: 20 ساعة" },
      { en: "Connected to Find My for Apple devices", ar: "متصل بميزة Find My لأجهزة آبل" },
      { en: "Very recommended for iPhone users", ar: "موصى به بشدة لمستخدمي آيفون" },
      { en: "Compatibility: all devices", ar: "التوافق: جميع الأجهزة" },
    ],
    specs: [],
  },
];

export const phoneHolderProducts: Product[] = [
  {
    name: "Magnetic Car Mount",
    price: 8,
    bestseller: true,
    category: { en: "Car Phone Holder", ar: "حامل هاتف للسيارة" },
    desc: {
      en: "Strong magnetic grip for safe hands-free driving.",
      ar: "تثبيت مغناطيسي قوي لقيادة آمنة دون استخدام اليدين.",
    },
    img: `${import.meta.env.BASE_URL}products/holder-1.png`,
    features: [
      { en: "Strong N52 magnets", ar: "مغناطيس N52 قوي" },
      { en: "360° rotation", ar: "دوران 360°" },
      { en: "Vent & dashboard mount", ar: "تثبيت على الفتحة ولوحة القيادة" },
      { en: "One-hand operation", ar: "تشغيل بيد واحدة" },
    ],
    specs: [
      { label: { en: "Mount", ar: "التثبيت" }, value: { en: "Magnetic", ar: "مغناطيسي" } },
      { label: { en: "Rotation", ar: "الدوران" }, value: { en: "360°", ar: "360°" } },
      { label: { en: "Fit", ar: "التوافق" }, value: { en: "All phones", ar: "كل الهواتف" } },
      warranty,
    ],
  },
  {
    name: "Desk Phone Stand",
    price: 6,
    category: { en: "Adjustable Desk Stand", ar: "حامل مكتبي قابل للتعديل" },
    desc: {
      en: "Aluminum stand with adjustable viewing angle.",
      ar: "حامل ألمنيوم بزاوية مشاهدة قابلة للتعديل.",
    },
    img: `${import.meta.env.BASE_URL}products/holder-2.png`,
    features: [
      { en: "Anodized aluminum body", ar: "هيكل ألمنيوم مؤكسد" },
      { en: "Adjustable angle", ar: "زاوية قابلة للتعديل" },
      { en: "Anti-slip pads", ar: "وسائد مانعة للانزلاق" },
      { en: "Foldable & portable", ar: "قابل للطي ومحمول" },
    ],
    specs: [
      { label: { en: "Material", ar: "المادة" }, value: { en: "Aluminum", ar: "ألمنيوم" } },
      { label: { en: "Angle", ar: "الزاوية" }, value: { en: "Adjustable", ar: "قابلة للتعديل" } },
      { label: { en: "Fit", ar: "التوافق" }, value: { en: "Phones & tablets", ar: "هواتف وأجهزة لوحية" } },
      warranty,
    ],
  },
  {
    name: "Gooseneck Bed Holder",
    price: 10,
    category: { en: "Flexible Phone Holder", ar: "حامل هاتف مرن" },
    desc: {
      en: "Flexible long-arm clamp for bed and desk.",
      ar: "ذراع مرن طويل مع مشبك للسرير والمكتب.",
    },
    img: `${import.meta.env.BASE_URL}products/holder-3.png`,
    features: [
      { en: "Flexible gooseneck arm", ar: "ذراع مرن قابل للثني" },
      { en: "Sturdy clamp base", ar: "قاعدة مشبك متينة" },
      { en: "360° adjustable", ar: "قابل للتعديل 360°" },
      { en: "Secure phone grip", ar: "تثبيت آمن للهاتف" },
    ],
    specs: [
      { label: { en: "Arm", ar: "الذراع" }, value: { en: "Flexible", ar: "مرن" } },
      { label: { en: "Mount", ar: "التثبيت" }, value: { en: "Clamp", ar: "مشبك" } },
      { label: { en: "Fit", ar: "التوافق" }, value: { en: "All phones", ar: "كل الهواتف" } },
      warranty,
    ],
  },
];

export const microphoneProducts: Product[] = [
  {
    name: "Lavalier Clip Mic",
    price: 12,
    category: { en: "Clip-on Lapel Microphone", ar: "ميكروفون لاصق للياقة" },
    desc: {
      en: "Crisp clip-on mic for clear recordings on the go.",
      ar: "ميكروفون لاصق نقي لتسجيلات واضحة أثناء التنقل.",
    },
    img: `${import.meta.env.BASE_URL}products/mic-1.png`,
    features: [
      { en: "Omnidirectional capsule", ar: "كبسولة متعددة الاتجاهات" },
      { en: "Noise-reducing foam", ar: "إسفنج مقلل للضوضاء" },
      { en: "Long tangle-free cable", ar: "كابل طويل بدون تشابك" },
      { en: "Plug-and-play", ar: "وصّل وشغّل" },
    ],
    specs: [
      { label: { en: "Type", ar: "النوع" }, value: { en: "Lavalier", ar: "لاصق" } },
      { label: { en: "Pattern", ar: "النمط" }, value: { en: "Omnidirectional", ar: "متعدد الاتجاهات" } },
      { label: { en: "Connector", ar: "الموصل" }, value: { en: "3.5mm / USB-C", ar: "3.5 ملم / USB-C" } },
      warranty,
    ],
  },
  {
    name: "USB Condenser Mic",
    price: 30,
    category: { en: "Desktop Studio Microphone", ar: "ميكروفون استوديو مكتبي" },
    desc: {
      en: "Studio-grade USB mic with desktop stand.",
      ar: "ميكروفون USB بجودة استوديو مع حامل مكتبي.",
    },
    img: `${import.meta.env.BASE_URL}products/mic-2.png`,
    features: [
      { en: "Cardioid condenser capsule", ar: "كبسولة مكثف كارديويد" },
      { en: "Plug-and-play USB", ar: "USB وصّل وشغّل" },
      { en: "Sturdy tripod stand", ar: "حامل ثلاثي متين" },
      { en: "Clear vocal pickup", ar: "التقاط صوت نقي" },
    ],
    specs: [
      { label: { en: "Type", ar: "النوع" }, value: { en: "Condenser", ar: "مكثف" } },
      { label: { en: "Pattern", ar: "النمط" }, value: { en: "Cardioid", ar: "كارديويد" } },
      { label: { en: "Connector", ar: "الموصل" }, value: { en: "USB", ar: "USB" } },
      warranty,
    ],
  },
  {
    name: "Wireless Dual Mic",
    price: 25,
    category: { en: "Wireless Microphone System", ar: "نظام ميكروفون لاسلكي" },
    desc: {
      en: "Two clip transmitters with one plug-in receiver.",
      ar: "جهازا إرسال لاصقان مع مستقبل واحد.",
    },
    img: `${import.meta.env.BASE_URL}products/mic-3.png`,
    features: [
      { en: "Dual wireless transmitters", ar: "جهازا إرسال لاسلكيان" },
      { en: "Plug-in receiver", ar: "مستقبل قابل للتوصيل" },
      { en: "Noise cancellation", ar: "إلغاء الضوضاء" },
      { en: "All-day battery", ar: "بطارية طوال اليوم" },
    ],
    specs: [
      { label: { en: "Type", ar: "النوع" }, value: { en: "Wireless", ar: "لاسلكي" } },
      { label: { en: "Channels", ar: "القنوات" }, value: { en: "Dual", ar: "مزدوج" } },
      { label: { en: "Connector", ar: "الموصل" }, value: { en: "USB-C / Lightning", ar: "USB-C / لايتنينغ" } },
      warranty,
    ],
  },
];

export const chargerProducts: Product[] = [
  {
    name: "20W USB-C Charger",
    price: 10,
    category: { en: "Fast Wall Charger", ar: "شاحن حائط سريع" },
    desc: {
      en: "Compact 20W fast charge for phones and tablets.",
      ar: "شحن سريع مدمج 20 واط للهواتف والأجهزة اللوحية.",
    },
    img: `${import.meta.env.BASE_URL}products/charger-1.png`,
    features: [
      { en: "20W Power Delivery", ar: "20 واط Power Delivery" },
      { en: "Compact travel size", ar: "حجم سفر مدمج" },
      { en: "Overcurrent protection", ar: "حماية من التيار الزائد" },
      { en: "USB-C output", ar: "مخرج USB-C" },
    ],
    specs: [
      { label: { en: "Output", ar: "المخرج" }, value: { en: "20W", ar: "20 واط" } },
      { label: { en: "Port", ar: "المنفذ" }, value: { en: "USB-C", ar: "USB-C" } },
      { label: { en: "Protocol", ar: "البروتوكول" }, value: { en: "PD / QC", ar: "PD / QC" } },
      warranty,
    ],
  },
  {
    name: "3-in-1 Wireless Charger",
    price: 22,
    bestseller: true,
    category: { en: "Wireless Charging Station", ar: "محطة شحن لاسلكية" },
    desc: {
      en: "Charge phone, watch and earbuds together.",
      ar: "اشحن الهاتف والساعة والسماعات معاً.",
    },
    img: `${import.meta.env.BASE_URL}products/charger-2.png`,
    features: [
      { en: "Three devices at once", ar: "ثلاثة أجهزة دفعة واحدة" },
      { en: "Fast wireless charging", ar: "شحن لاسلكي سريع" },
      { en: "Foreign object detection", ar: "كشف الأجسام الغريبة" },
      { en: "Compact desktop design", ar: "تصميم مكتبي مدمج" },
    ],
    specs: [
      { label: { en: "Devices", ar: "الأجهزة" }, value: { en: "3", ar: "3" } },
      { label: { en: "Type", ar: "النوع" }, value: { en: "Wireless", ar: "لاسلكي" } },
      { label: { en: "Output", ar: "المخرج" }, value: { en: "Up to 15W", ar: "حتى 15 واط" } },
      warranty,
    ],
  },
  {
    name: "GaN 65W Charger",
    price: 28,
    category: { en: "Multi-Port GaN Charger", ar: "شاحن GaN متعدد المنافذ" },
    desc: {
      en: "Power a laptop and phones from one compact brick.",
      ar: "اشحن لابتوب وهواتف من قطعة واحدة مدمجة.",
    },
    img: `${import.meta.env.BASE_URL}products/charger-3.png`,
    features: [
      { en: "65W GaN technology", ar: "تقنية GaN 65 واط" },
      { en: "Multiple ports", ar: "منافذ متعددة" },
      { en: "Charges laptops", ar: "يشحن أجهزة اللابتوب" },
      { en: "Compact & cool-running", ar: "مدمج وبارد التشغيل" },
    ],
    specs: [
      { label: { en: "Output", ar: "المخرج" }, value: { en: "65W", ar: "65 واط" } },
      { label: { en: "Ports", ar: "المنافذ" }, value: { en: "USB-C + USB-A", ar: "USB-C + USB-A" } },
      { label: { en: "Tech", ar: "التقنية" }, value: { en: "GaN", ar: "GaN" } },
      warranty,
    ],
  },
];

export const officeProducts: Product[] = [
  {
    name: "Aluminum Laptop Stand",
    price: 18,
    category: { en: "Ergonomic Laptop Riser", ar: "حامل لابتوب مريح" },
    desc: {
      en: "Raise your laptop to eye level for better posture.",
      ar: "ارفع لابتوبك لمستوى النظر لجلسة صحية أفضل.",
    },
    img: `${import.meta.env.BASE_URL}products/office-1.png`,
    features: [
      { en: "Sturdy aluminum build", ar: "هيكل ألمنيوم متين" },
      { en: "Ventilated cooling design", ar: "تصميم تهوية للتبريد" },
      { en: "Foldable & portable", ar: "قابل للطي ومحمول" },
      { en: "Anti-slip silicone", ar: "سيليكون مانع للانزلاق" },
    ],
    specs: [
      { label: { en: "Material", ar: "المادة" }, value: { en: "Aluminum", ar: "ألمنيوم" } },
      { label: { en: "Fit", ar: "التوافق" }, value: { en: "Up to 17\"", ar: "حتى 17 بوصة" } },
      { label: { en: "Foldable", ar: "قابل للطي" }, value: { en: "Yes", ar: "نعم" } },
      warranty,
    ],
  },
  {
    name: "Desk Organizer",
    price: 9,
    category: { en: "Desktop Storage Caddy", ar: "منظم مكتبي" },
    desc: {
      en: "Keep pens, notes and tools neatly in reach.",
      ar: "نظّم الأقلام والملاحظات والأدوات في متناول يدك.",
    },
    img: `${import.meta.env.BASE_URL}products/office-2.png`,
    features: [
      { en: "Multiple compartments", ar: "أقسام متعددة" },
      { en: "Durable matte finish", ar: "تشطيب مطفي متين" },
      { en: "Compact footprint", ar: "مساحة صغيرة" },
      { en: "Stable weighted base", ar: "قاعدة ثابتة موزونة" },
    ],
    specs: [
      { label: { en: "Material", ar: "المادة" }, value: { en: "Metal mesh", ar: "شبك معدني" } },
      { label: { en: "Compartments", ar: "الأقسام" }, value: { en: "Multiple", ar: "متعددة" } },
      { label: { en: "Use", ar: "الاستخدام" }, value: { en: "Desk", ar: "مكتب" } },
      warranty,
    ],
  },
  {
    name: "LED Desk Lamp",
    price: 15,
    category: { en: "Adjustable Desk Lamp", ar: "مصباح مكتبي قابل للتعديل" },
    desc: {
      en: "Eye-friendly light with adjustable brightness.",
      ar: "إضاءة مريحة للعين مع سطوع قابل للتعديل.",
    },
    img: `${import.meta.env.BASE_URL}products/office-3.png`,
    features: [
      { en: "Adjustable brightness", ar: "سطوع قابل للتعديل" },
      { en: "Flicker-free light", ar: "إضاءة بدون وميض" },
      { en: "USB powered", ar: "يعمل بمنفذ USB" },
      { en: "Slim modern arm", ar: "ذراع نحيف عصري" },
    ],
    specs: [
      { label: { en: "Light", ar: "الإضاءة" }, value: { en: "LED", ar: "LED" } },
      { label: { en: "Brightness", ar: "السطوع" }, value: { en: "Adjustable", ar: "قابل للتعديل" } },
      { label: { en: "Power", ar: "الطاقة" }, value: { en: "USB", ar: "USB" } },
      warranty,
    ],
  },
];

export const accessoryProducts: Product[] = [
  {
    name: "Braided USB-C Cable",
    price: 5,
    category: { en: "Fast Charging Cable", ar: "كابل شحن سريع" },
    desc: {
      en: "Durable braided cable for fast charge and sync.",
      ar: "كابل مضفّر متين للشحن السريع والمزامنة.",
    },
    img: `${import.meta.env.BASE_URL}products/acc-1.png`,
    features: [
      { en: "Tangle-free nylon braid", ar: "ضفيرة نايلون بدون تشابك" },
      { en: "Fast charge support", ar: "دعم الشحن السريع" },
      { en: "Reinforced connectors", ar: "موصلات معزّزة" },
      { en: "High-speed data sync", ar: "مزامنة بيانات سريعة" },
    ],
    specs: [
      { label: { en: "Connector", ar: "الموصل" }, value: { en: "USB-C", ar: "USB-C" } },
      { label: { en: "Length", ar: "الطول" }, value: { en: "1.2m", ar: "1.2 متر" } },
      { label: { en: "Build", ar: "التصنيع" }, value: { en: "Braided", ar: "مضفّر" } },
      warranty,
    ],
  },
  {
    name: "Phone Grip Ring",
    price: 4,
    category: { en: "Phone Ring Holder", ar: "حلقة مسك للهاتف" },
    desc: {
      en: "Secure grip and kickstand in one slim ring.",
      ar: "مسك آمن وحامل في حلقة نحيفة واحدة.",
    },
    img: `${import.meta.env.BASE_URL}products/acc-2.png`,
    features: [
      { en: "360° rotating ring", ar: "حلقة دوارة 360°" },
      { en: "Built-in kickstand", ar: "حامل مدمج" },
      { en: "Strong adhesive base", ar: "قاعدة لاصقة قوية" },
      { en: "Slim low-profile design", ar: "تصميم نحيف منخفض" },
    ],
    specs: [
      { label: { en: "Rotation", ar: "الدوران" }, value: { en: "360°", ar: "360°" } },
      { label: { en: "Stand", ar: "الحامل" }, value: { en: "Yes", ar: "نعم" } },
      { label: { en: "Mount", ar: "التثبيت" }, value: { en: "Adhesive", ar: "لاصق" } },
      warranty,
    ],
  },
  {
    name: "Cable Organizer Clips",
    price: 3,
    category: { en: "Cable Management Clips", ar: "مشابك تنظيم الكابلات" },
    desc: {
      en: "Keep desk cables tidy and within reach.",
      ar: "حافظ على كابلات مكتبك مرتبة وفي متناول اليد.",
    },
    img: `${import.meta.env.BASE_URL}products/acc-3.png`,
    features: [
      { en: "Adhesive mounting", ar: "تثبيت لاصق" },
      { en: "Multiple cable slots", ar: "فتحات كابلات متعددة" },
      { en: "Reusable design", ar: "تصميم قابل لإعادة الاستخدام" },
      { en: "Set of several clips", ar: "مجموعة من عدة مشابك" },
    ],
    specs: [
      { label: { en: "Mount", ar: "التثبيت" }, value: { en: "Adhesive", ar: "لاصق" } },
      { label: { en: "Slots", ar: "الفتحات" }, value: { en: "Multiple", ar: "متعددة" } },
      { label: { en: "Use", ar: "الاستخدام" }, value: { en: "Desk & home", ar: "المكتب والمنزل" } },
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
    key: "audio",
    name: { en: "Remax Audio", ar: "صوتيات ريماكس" },
    desc: { en: "Original headphones & speakers", ar: "سماعات ومكبرات صوت أصلية" },
  },
  {
    key: "pens",
    name: { en: "Smart Pencil", ar: "القلم الذكي" },
    desc: { en: "Highest-quality stylus for iPad & tablets", ar: "أقلام عالية الجودة للآيباد والأجهزة اللوحية" },
  },
  {
    key: "holder",
    name: { en: "Phone Holders", ar: "حوامل الهاتف" },
    desc: { en: "Mounts & stands for car and desk", ar: "حوامل ومثبتات للسيارة والمكتب" },
  },
  {
    key: "mics",
    name: { en: "Microphones", ar: "الميكروفونات" },
    desc: { en: "Clip-on, desktop & wireless mics", ar: "ميكروفونات لاصقة ومكتبية ولاسلكية" },
  },
  {
    key: "power",
    name: { en: "Power Banks", ar: "بطاريات محمولة" },
    desc: { en: "Fast, reliable charging on the go", ar: "شحن سريع وموثوق أثناء التنقل" },
  },
  {
    key: "chargers",
    name: { en: "Chargers", ar: "الشواحن" },
    desc: { en: "Wall, wireless & multi-port chargers", ar: "شواحن حائط ولاسلكية ومتعددة المنافذ" },
  },
  {
    key: "office",
    name: { en: "Office", ar: "المكتب" },
    desc: { en: "Desk essentials for work", ar: "أساسيات المكتب للعمل" },
  },
  {
    key: "accessories",
    name: { en: "Accessories", ar: "الإكسسوارات" },
    desc: { en: "Cables, grips & everyday add-ons", ar: "كابلات ومماسك وإضافات يومية" },
  },
];

export const categories: { slug: string; sectionKey: string; navKey: string; products: Product[] }[] = [
  { slug: "audio", sectionKey: "audio", navKey: "audio", products: audioProducts },
  { slug: "pens", sectionKey: "smartPens", navKey: "smartPens", products: smartPenProducts },
  { slug: "holder", sectionKey: "phoneHolder", navKey: "phoneHolder", products: phoneHolderProducts },
  { slug: "mics", sectionKey: "microphones", navKey: "microphones", products: microphoneProducts },
  { slug: "power", sectionKey: "power", navKey: "power", products: powerbankProducts },
  { slug: "chargers", sectionKey: "chargers", navKey: "chargers", products: chargerProducts },
  { slug: "office", sectionKey: "office", navKey: "office", products: officeProducts },
  { slug: "accessories", sectionKey: "accessories", navKey: "accessories", products: accessoryProducts },
];

export const strings = {
  en: {
    nav: {
      home: "Home",
      shopByCategory: "Shop By Category",
      audio: "Audio",
      smartPens: "Smart Pencil",
      phoneHolder: "Phone Holder",
      microphones: "Microphones",
      power: "Power Banks",
      chargers: "Chargers",
      office: "Office",
      accessories: "Accessories",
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
      paragraph: "Stuff Yourself",
      cta: "Shop Collection",
      tagline: "Specialists in the highest quality smart pens",
    },
    categoryGrid: {
      title: "Browse Our Categories",
      subtitle: "Explore each collection on its own dedicated page.",
      browse: "Browse",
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
      phoneHolder: {
        title: "Phone Holders",
        subtitle:
          "Secure mounts and stands for car, desk and bedside. Tap a product to rotate and inspect it.",
      },
      microphones: {
        title: "Microphones",
        subtitle:
          "Clip-on, desktop and wireless mics for crisp, clear sound. Tap any product to explore it interactively.",
      },
      power: {
        title: "Power Banks",
        subtitle:
          "Stay charged anywhere with fast, reliable portable power. Tap a product to rotate and inspect it.",
      },
      chargers: {
        title: "Chargers",
        subtitle:
          "Fast wall, wireless and multi-port chargers for every device. Tap a product to rotate and inspect it.",
      },
      office: {
        title: "Office",
        subtitle:
          "Desk essentials to keep you organized and comfortable. Tap any product to explore it interactively.",
      },
      accessories: {
        title: "Accessories",
        subtitle:
          "Cables, grips and everyday add-ons that complete your setup. Tap a product to rotate and inspect it.",
      },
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
      color: "Color",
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
    bestSellers: {
      tag: "Top Picks",
      title: "Best Sellers",
      subtitle: "Our most popular products — loved by customers across Jordan.",
    },
    checkout: {
      title: "Delivery Details",
      nameLabel: "Full Name",
      namePlaceholder: "Your full name",
      phoneLabel: "Phone Number",
      phonePlaceholder: "+962 7X XXX XXXX",
      governorateLabel: "Governorate",
      governoratePlaceholder: "Type to search...",
      neighborhoodLabel: "Neighborhood / Area",
      neighborhoodPlaceholder: "e.g. Sweifieh, Al Abdali",
      notesLabel: "Notes (optional)",
      notesPlaceholder: "Preferred delivery time, floor number, landmark...",
      submit: "Place Order via WhatsApp",
      deliveryFee: "Delivery Fee",
      freeDelivery: "Free",
      deliveryNote: "Orders 30 JOD+ get free delivery",
      subtotal: "Subtotal",
      total: "Total",
      whatsappSubtotal: "Subtotal",
      whatsappDelivery: "Delivery",
      whatsappFreeDelivery: "FREE",
      whatsappDeliverySection: "--- Delivery Details ---",
      activeVisitors: "people browsing now",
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
      checkout: "Checkout",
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
      shopByCategory: "تسوّق حسب الفئة",
      audio: "الصوتيات",
      smartPens: "القلم الذكي",
      phoneHolder: "حوامل الهاتف",
      microphones: "الميكروفونات",
      power: "البطاريات المحمولة",
      chargers: "الشواحن",
      office: "المكتب",
      accessories: "الإكسسوارات",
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
      paragraph: "Stuff Yourself",
      cta: "تسوّق المجموعة",
      tagline: "مختصين بأعلى جودة أقلام ذكية",
    },
    categoryGrid: {
      title: "تصفّح فئاتنا",
      subtitle: "استكشف كل مجموعة في صفحتها المخصصة.",
      browse: "تصفّح",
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
      phoneHolder: {
        title: "حوامل الهاتف",
        subtitle:
          "حوامل ومثبتات آمنة للسيارة والمكتب وجانب السرير. اضغط على منتج لتدويره وفحصه.",
      },
      microphones: {
        title: "الميكروفونات",
        subtitle:
          "ميكروفونات لاصقة ومكتبية ولاسلكية لصوت نقي وواضح. اضغط على أي منتج لاستكشافه تفاعلياً.",
      },
      power: {
        title: "البطاريات المحمولة",
        subtitle:
          "ابقَ مشحوناً أينما كنت بطاقة محمولة سريعة وموثوقة. اضغط على منتج لتدويره وفحصه.",
      },
      chargers: {
        title: "الشواحن",
        subtitle:
          "شواحن حائط سريعة ولاسلكية ومتعددة المنافذ لكل جهاز. اضغط على منتج لتدويره وفحصه.",
      },
      office: {
        title: "المكتب",
        subtitle:
          "أساسيات المكتب لتبقى منظماً ومرتاحاً. اضغط على أي منتج لاستكشافه تفاعلياً.",
      },
      accessories: {
        title: "الإكسسوارات",
        subtitle:
          "كابلات ومماسك وإضافات يومية تكمل أدواتك. اضغط على منتج لتدويره وفحصه.",
      },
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
      color: "اللون",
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
    bestSellers: {
      tag: "الأكثر طلباً",
      title: "الأكثر مبيعاً",
      subtitle: "منتجاتنا الأكثر شعبية — يعشقها العملاء في كل أنحاء الأردن.",
    },
    checkout: {
      title: "تفاصيل التوصيل",
      nameLabel: "الاسم الكامل",
      namePlaceholder: "اسمك الكامل",
      phoneLabel: "رقم الهاتف",
      phonePlaceholder: "+962 7X XXX XXXX",
      governorateLabel: "المحافظة",
      governoratePlaceholder: "اكتب للبحث...",
      neighborhoodLabel: "الحي / المنطقة",
      neighborhoodPlaceholder: "مثل: الصويفية، العبدلي",
      notesLabel: "ملاحظات (اختياري)",
      notesPlaceholder: "وقت التسليم المفضل، رقم الطابق، معلم مميز...",
      submit: "إتمام الطلب عبر واتساب",
      deliveryFee: "رسوم التوصيل",
      freeDelivery: "مجاني",
      deliveryNote: "الطلبات 30 دينار وما فوق توصيل مجاني",
      subtotal: "المجموع الفرعي",
      total: "الإجمالي",
      whatsappSubtotal: "المجموع الفرعي",
      whatsappDelivery: "التوصيل",
      whatsappFreeDelivery: "مجاني",
      whatsappDeliverySection: "--- تفاصيل التوصيل ---",
      activeVisitors: "شخص يتصفح الآن",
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
      checkout: "إتمام الطلب",
      clear: "إفراغ السلة",
      itemsOne: "منتج",
      itemsMany: "منتجات",
      whatsappIntro: "مرحباً Stuff.Jo، أرغب بطلب:",
      whatsappTotal: "الإجمالي",
    },
  },
} as const;
