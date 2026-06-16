import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useMotionValue, animate } from 'framer-motion';
import { ShieldCheck, PenTool, Headphones, MonitorSmartphone, Tablet, CheckCircle, ArrowRight, Instagram, X, Globe, Award, Sparkles, Move3d } from 'lucide-react';

type Product = {
  name: string;
  category: string;
  desc: string;
  img: string;
  specImg?: string;
  features: string[];
  specs: { label: string; value: string }[];
};

const products: Product[] = [
  {
    name: "Nova-X (RB-705HB)",
    category: "Wireless Over-Ear Headphones",
    desc: "Deep bass, all-day comfort, foldable design.",
    img: `${import.meta.env.BASE_URL}products/nova-x.jpg`,
    features: ["Deep bass tuned drivers", "Foldable travel design", "Plush memory-foam cushions", "Wireless + wired modes"],
    specs: [
      { label: "Type", value: "Over-Ear" },
      { label: "Connectivity", value: "Bluetooth 5.0" },
      { label: "Battery", value: "Up to 20h" },
      { label: "Warranty", value: "Official Remax" },
    ],
  },
  {
    name: "Phantom-X (RB-602HB)",
    category: "Premium Over-Ear Headphones",
    desc: "Metallic finish, immersive sound, premium build.",
    img: `${import.meta.env.BASE_URL}products/phantom-x.jpg`,
    features: ["Premium metallic finish", "Immersive surround sound", "Reinforced headband", "Low-latency mode"],
    specs: [
      { label: "Type", value: "Over-Ear" },
      { label: "Connectivity", value: "Bluetooth 5.1" },
      { label: "Battery", value: "Up to 25h" },
      { label: "Warranty", value: "Official Remax" },
    ],
  },
  {
    name: "Wave-i (TWS-10i)",
    category: "True Wireless Earbuds",
    desc: "Bluetooth 5.1, 10m range, 13mm drivers.",
    img: `${import.meta.env.BASE_URL}products/wave-i.jpg`,
    specImg: `${import.meta.env.BASE_URL}products/wave-i-detail.jpg`,
    features: ["13mm dynamic drivers", "10m wireless range", "Touch controls", "Compact charging case"],
    specs: [
      { label: "Type", value: "True Wireless" },
      { label: "Connectivity", value: "Bluetooth 5.1" },
      { label: "Range", value: "Up to 10m" },
      { label: "Warranty", value: "Official Remax" },
    ],
  },
];

const gearProducts: Product[] = [
  {
    name: "Precision Smart Pen",
    category: "Stylus for iPad & Tablets",
    desc: "Palm rejection, tilt sensitivity, magnetic charging.",
    img: `${import.meta.env.BASE_URL}products/smart-pen.png`,
    features: ["Palm rejection technology", "Pressure & tilt sensitivity", "Magnetic snap charging", "Low 2ms latency"],
    specs: [
      { label: "Compatibility", value: "iPad & Tablets" },
      { label: "Charging", value: "Magnetic" },
      { label: "Latency", value: "2ms" },
      { label: "Tip", value: "Replaceable" },
    ],
  },
  {
    name: "Folio Keyboard Case",
    category: "iPad & Tablet Accessory",
    desc: "Magnetic keyboard cover with adjustable stand.",
    img: `${import.meta.env.BASE_URL}products/ipad-case.png`,
    features: ["Magnetic attach keyboard", "Adjustable viewing stand", "Full-protection folio", "Responsive key travel"],
    specs: [
      { label: "Type", value: "Keyboard Case" },
      { label: "Attach", value: "Magnetic" },
      { label: "Stand", value: "Adjustable" },
      { label: "Material", value: "Premium PU" },
    ],
  },
  {
    name: "Pro Tablet",
    category: "Tablets",
    desc: "Vivid display, all-day battery, slim aluminum body.",
    img: `${import.meta.env.BASE_URL}products/tablet.png`,
    features: ["Vivid high-res display", "All-day battery life", "Slim aluminum body", "Stylus-ready surface"],
    specs: [
      { label: "Display", value: "High-Res" },
      { label: "Battery", value: "All-day" },
      { label: "Body", value: "Aluminum" },
      { label: "Stylus", value: "Supported" },
    ],
  },
];

const categories = [
  { name: "Smart Pens", icon: <PenTool className="w-6 h-6" />, desc: "Highest-quality stylus for iPad & tablets" },
  { name: "Remax Audio", icon: <Headphones className="w-6 h-6" />, desc: "Original headphones & earbuds" },
  { name: "Tablet Accessories", icon: <Tablet className="w-6 h-6" />, desc: "Cases, covers, and screen protectors" },
  { name: "Laptops & More", icon: <MonitorSmartphone className="w-6 h-6" />, desc: "Premium computing essentials" },
];

function ProductCard({ product, index, dark, onOpen }: { product: Product; index: number; dark?: boolean; onOpen: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ y: -6 }}
      onClick={onOpen}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onOpen();
        }
      }}
      aria-label={`View ${product.name} interactively`}
      className={`rounded-3xl p-6 border group cursor-pointer transition-all focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 ${
        dark
          ? "bg-gray-50 border-gray-100 hover:border-primary/30 hover:shadow-xl hover:shadow-gray-200/40"
          : "bg-white border-gray-100 shadow-xl shadow-gray-200/40 hover:shadow-2xl"
      }`}
    >
      <div className={`aspect-square rounded-2xl mb-6 overflow-hidden relative flex items-center justify-center p-8 ${dark ? "bg-white" : "bg-gray-50"}`}>
        <img
          src={product.img}
          alt={product.name}
          className="w-full h-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-primary text-white flex items-center justify-center opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0 transition-all">
          <Sparkles className="w-4 h-4" />
        </div>
      </div>
      <div className="text-xs font-bold text-primary mb-2 uppercase tracking-wider">{product.category}</div>
      <h3 className="text-xl font-bold mb-2">{product.name}</h3>
      <p className="text-sm text-gray-500 mb-6">{product.desc}</p>
      <span className="w-full py-3 rounded-xl bg-gray-900 text-white font-medium group-hover:bg-primary transition-colors flex items-center justify-center gap-2">
        View Interactive <ArrowRight className="w-4 h-4" />
      </span>
    </motion.div>
  );
}

function InteractiveImage({ src, alt }: { src: string; alt: string }) {
  const rotateX = useMotionValue(-8);
  const rotateY = useMotionValue(0);
  const scale = useMotionValue(1);
  const dragging = useRef(false);
  const last = useRef({ x: 0, y: 0 });
  const [hint, setHint] = useState(true);

  const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

  const onDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragging.current = true;
    last.current = { x: e.clientX, y: e.clientY };
    e.currentTarget.setPointerCapture(e.pointerId);
    setHint(false);
  };
  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging.current) return;
    const dx = e.clientX - last.current.x;
    const dy = e.clientY - last.current.y;
    rotateY.set(clamp(rotateY.get() + dx * 0.6, -60, 60));
    rotateX.set(clamp(rotateX.get() - dy * 0.6, -45, 45));
    last.current = { x: e.clientX, y: e.clientY };
  };
  const onUp = (e: React.PointerEvent<HTMLDivElement>) => {
    dragging.current = false;
    try { e.currentTarget.releasePointerCapture(e.pointerId); } catch {}
  };
  const reset = () => {
    animate(rotateX, -8, { type: "spring", stiffness: 120, damping: 14 });
    animate(rotateY, 0, { type: "spring", stiffness: 120, damping: 14 });
    animate(scale, 1, { duration: 0.3 });
    setHint(true);
  };

  return (
    <div
      style={{ perspective: 1100 }}
      onPointerDown={onDown}
      onPointerMove={onMove}
      onPointerUp={onUp}
      onPointerCancel={onUp}
      onDoubleClick={reset}
      className="aspect-square w-full flex items-center justify-center p-6 relative select-none touch-none cursor-grab active:cursor-grabbing"
    >
      <motion.img
        src={src}
        alt={alt}
        draggable={false}
        style={{ rotateX, rotateY, scale, transformStyle: "preserve-3d" }}
        className="w-full h-full object-contain mix-blend-multiply drop-shadow-2xl will-change-transform pointer-events-none"
      />
      <AnimatePresence>
        {hint && (
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute bottom-2 left-1/2 -translate-x-1/2 text-[11px] uppercase tracking-widest text-gray-400 font-semibold pointer-events-none flex items-center gap-1.5"
          >
            <Move3d className="w-3.5 h-3.5" /> Drag to rotate
          </motion.span>
        )}
      </AnimatePresence>
    </div>
  );
}

function ProductModal({ product, onClose }: { product: Product; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const titleId = "product-modal-title";
  const descId = "product-modal-desc";

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 md:p-8"
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={descId}
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ type: "spring", duration: 0.5 }}
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-3xl w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-2xl relative"
      >
        <button
          ref={closeRef}
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-gray-100 hover:bg-gray-900 hover:text-white flex items-center justify-center transition-colors"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid md:grid-cols-2 gap-8 p-6 md:p-10">
          <InteractiveImage src={product.img} alt={product.name} />

          <div className="flex flex-col">
            <div className="text-xs font-bold text-primary mb-2 uppercase tracking-wider">{product.category}</div>
            <h3 id={titleId} className="text-3xl font-bold mb-3 font-display">{product.name}</h3>
            <p id={descId} className="text-gray-600 mb-6 leading-relaxed">{product.desc}</p>

            <div className="space-y-3 mb-8">
              {product.features.map((f, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.15 + i * 0.06 }}
                  className="flex items-center gap-3 text-sm text-gray-700"
                >
                  <CheckCircle className="w-4 h-4 text-primary shrink-0" />
                  {f}
                </motion.div>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-3 mb-8">
              {product.specs.map((s, i) => (
                <div key={i} className="rounded-2xl bg-gray-50 border border-gray-100 p-4">
                  <div className="text-[11px] uppercase tracking-wider text-gray-400 font-semibold mb-1">{s.label}</div>
                  <div className="font-bold text-gray-900">{s.value}</div>
                </div>
              ))}
            </div>

            <a
              href="https://instagram.com/stuffsjo"
              target="_blank"
              rel="noreferrer"
              className="mt-auto bg-primary text-white px-6 py-4 rounded-full font-semibold hover:bg-primary/90 transition-all flex items-center justify-center gap-2 shadow-lg shadow-primary/20"
            >
              <Instagram className="w-5 h-5" /> Order via Instagram
            </a>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Home() {
  const [selected, setSelected] = useState<Product | null>(null);

  return (
    <div className="min-h-screen bg-white text-gray-900 overflow-hidden font-sans">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-md z-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <img src={`${import.meta.env.BASE_URL}logo-horizontal.png`} alt="Stuff.Jo" className="h-8 object-contain" />
          <div className="hidden md:flex items-center space-x-8 text-sm font-medium">
            <a href="#products" className="hover:text-primary transition-colors">Audio</a>
            <a href="#gear" className="hover:text-primary transition-colors">Smart Pens</a>
            <a href="#categories" className="hover:text-primary transition-colors">Categories</a>
            <a href="#about-remax" className="hover:text-primary transition-colors">About Remax</a>
            <a href="#about" className="hover:text-primary transition-colors">Why Us</a>
          </div>
          <a href="https://instagram.com/stuffsjo" target="_blank" rel="noreferrer" className="flex items-center gap-2 bg-gray-900 text-white px-5 py-2.5 rounded-full text-sm font-medium hover:bg-primary transition-colors">
            <Instagram className="w-4 h-4" />
            <span>@stuffsjo</span>
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6 max-w-4xl mx-auto flex flex-col items-center text-center min-h-[92vh] justify-center">
        {/* Decorative glow */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[28rem] h-[28rem] bg-primary/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-10 right-1/4 w-40 h-40 bg-[#FF8C1F]/20 rounded-full blur-3xl pointer-events-none" />

        <motion.img
          src={`${import.meta.env.BASE_URL}logo-icon.png`}
          alt="Stuff.Jo"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1, y: [0, -14, 0] }}
          transition={{
            opacity: { duration: 0.7 },
            scale: { duration: 0.7 },
            y: { duration: 4, repeat: Infinity, ease: "easeInOut" },
          }}
          className="relative w-72 md:w-96 object-contain drop-shadow-2xl mb-10"
        />

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="relative text-5xl md:text-7xl font-extrabold leading-[1.05] mb-6 font-display tracking-tight"
        >
          Elevate Your{' '}
          <span className="bg-gradient-to-r from-[#FF5A1F] to-[#FF8C1F] bg-clip-text text-transparent">Digital Life.</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-6"
        >
          <ShieldCheck className="w-4 h-4" />
          Official Remax Distributor
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="relative text-lg text-gray-600 mb-10 max-w-xl leading-relaxed"
        >
          Premium smart pens, immersive Remax audio, and essential accessories. We bring you the highest quality tech, guaranteed original.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="relative flex flex-col items-center gap-6"
        >
          <a href="#products" className="bg-primary text-white px-8 py-4 rounded-full font-semibold hover:bg-primary/90 transition-all flex items-center gap-2 shadow-lg shadow-primary/20">
            Shop Collection <ArrowRight className="w-4 h-4" />
          </a>
          <p className="text-sm font-medium text-gray-400" dir="rtl">مختصين بأعلى جودة أقلام ذكية</p>
        </motion.div>
      </section>

      {/* Featured Products */}
      <section id="products" className="py-24 bg-gray-50 border-y border-gray-100 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 font-display">Remax Audio Series</h2>
            <p className="text-gray-500 max-w-2xl mx-auto">Experience pristine sound quality with our curated selection of original Remax headphones and earbuds. Tap any product to explore it interactively.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {products.map((product, i) => (
              <ProductCard key={i} product={product} index={i} onOpen={() => setSelected(product)} />
            ))}
          </div>
        </div>
      </section>

      {/* Smart Pens & Essentials */}
      <section id="gear" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4 font-display">Smart Pens & Essentials</h2>
            <p className="text-gray-500 max-w-2xl mx-auto">Our flagship specialty. Precision smart pens, tablet accessories, and tablets to power how you work and create. Tap a product to rotate and inspect it.</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {gearProducts.map((product, i) => (
              <ProductCard key={i} product={product} index={i} dark onOpen={() => setSelected(product)} />
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section id="categories" className="py-24 px-6 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold mb-6 font-display">Everything You Need.</h2>
            <p className="text-gray-600 mb-10 text-lg">From our flagship smart pens to high-performance laptops, find the gear that fits your workflow.</p>
            <div className="grid sm:grid-cols-2 gap-6">
              {categories.map((cat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="p-6 rounded-2xl bg-gray-50 border border-gray-100 hover:border-primary/30 transition-colors"
                >
                  <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-primary mb-4">
                    {cat.icon}
                  </div>
                  <h4 className="font-bold mb-2">{cat.name}</h4>
                  <p className="text-sm text-gray-500">{cat.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative rounded-3xl overflow-hidden shadow-2xl h-[600px] bg-gray-100"
          >
            <img 
              src={`${import.meta.env.BASE_URL}products/wave-i-detail.jpg`} 
              alt="Wave-i Details" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-8">
              <div className="text-white">
                <h3 className="text-2xl font-bold mb-2">Original Quality.</h3>
                <p className="text-white/80">Every product is guaranteed genuine.</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About Remax */}
      <section id="about-remax" className="py-24 px-6 bg-gray-50 border-y border-gray-100">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-6">
              <Globe className="w-4 h-4" />
              The Brand
            </div>
            <h2 className="text-4xl font-bold mb-6 font-display">About Remax</h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              Remax is a globally recognized brand specializing in premium consumer electronics and mobile accessories. For over a decade, Remax has earned the trust of millions worldwide with a relentless focus on quality, innovative design, and dependable performance.
            </p>
            <p className="text-gray-600 leading-relaxed mb-10">
              As the <span className="font-semibold text-gray-900">Official Remax Distributor in Jordan</span>, Stuff.Jo brings the full, authentic Remax catalog directly to you — every headphone, earbud, and accessory verified genuine and backed by real warranty support.
            </p>
            <div className="grid grid-cols-3 gap-4">
              {[
                { num: "10+", label: "Years Trusted" },
                { num: "100%", label: "Original Products" },
                { num: "Global", label: "Recognized Brand" },
              ].map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 + i * 0.1 }}
                  className="text-center md:text-left"
                >
                  <div className="text-3xl font-bold text-primary font-display">{stat.num}</div>
                  <div className="text-sm text-gray-500 mt-1">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="rounded-3xl bg-gradient-to-br from-primary to-[#FF8C1F] p-10 text-white shadow-2xl shadow-primary/20">
              <Award className="w-12 h-12 mb-6 opacity-90" />
              <h3 className="text-2xl font-bold mb-4">Authorized. Authentic. Assured.</h3>
              <p className="text-white/90 leading-relaxed mb-8">
                Buying from an official distributor means no counterfeits, no compromises — just genuine Remax products with full support behind every purchase.
              </p>
              <div className="space-y-3">
                {["Verified genuine inventory", "Official warranty coverage", "Direct distributor pricing"].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 shrink-0" />
                    <span className="font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Trust Section */}
      <section id="about" className="py-24 bg-gray-900 text-white px-6">
        <div className="max-w-7xl mx-auto text-center">
          <img src={`${import.meta.env.BASE_URL}logo-mark.png`} alt="Mark" className="w-16 h-16 mx-auto mb-8 opacity-50" />
          <h2 className="text-4xl font-bold mb-12 font-display">Why Choose Stuff.Jo?</h2>
          <div className="grid md:grid-cols-3 gap-8 text-left">
            {[
              { title: "Official Distributor", desc: "We are the authorized Remax distributor in Jordan. Buy with confidence." },
              { title: "100% Original Products", desc: "No fakes, no compromises. Every item we sell is verified authentic." },
              { title: "Premium Support", desc: "Real warranty coverage and customer service that cares about your experience." },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-sm"
              >
                <CheckCircle className="w-8 h-8 text-primary mb-6" />
                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-gray-400">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white pt-20 pb-10 px-6 border-t border-gray-100">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-7xl mx-auto flex flex-col items-center text-center"
        >
          <img src={`${import.meta.env.BASE_URL}logo-stacked.png`} alt="Stuff.Jo" className="h-20 object-contain mb-8" />
          <h2 className="text-2xl font-bold mb-2">Join 9,500+ Followers</h2>
          <p className="text-gray-500 mb-8">Follow us on Instagram for the latest drops and deals.</p>
          <a href="https://instagram.com/stuffsjo" target="_blank" rel="noreferrer" className="flex items-center gap-2 bg-gradient-to-tr from-[#FF5A1F] to-[#FF8C1F] text-white px-8 py-4 rounded-full font-bold hover:shadow-lg hover:shadow-primary/30 transition-all mb-16">
            <Instagram className="w-5 h-5" />
            @stuffsjo
          </a>
          
          <div className="w-full flex flex-col md:flex-row items-center justify-between pt-8 border-t border-gray-100 text-sm text-gray-400 font-medium">
            <p>© {new Date().getFullYear()} Stuff.Jo. All rights reserved.</p>
            <p className="mt-4 md:mt-0" dir="rtl">مختصين بأعلى جودة أقلام ذكية</p>
          </div>
        </motion.div>
      </footer>

      {/* Interactive Product Modal */}
      <AnimatePresence>
        {selected && <ProductModal product={selected} onClose={() => setSelected(null)} />}
      </AnimatePresence>
    </div>
  );
}
