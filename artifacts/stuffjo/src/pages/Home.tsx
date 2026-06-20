import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useMotionValue, animate } from 'framer-motion';
import { ShieldCheck, CheckCircle, ArrowRight, Instagram, X, Globe, Award, Sparkles, Languages, ShoppingCart, Plus, Minus, Trash2, ChevronDown, MessageCircle, Phone } from 'lucide-react';
import { useLanguage, megaMenu, smartPenProducts, audioProducts, phoneHolderProducts, microphoneProducts, powerbankProducts, chargerProducts, officeProducts, accessoryProducts, type Product } from '@/i18n';
import { useCart, buildWhatsappUrl } from '@/cart';

function ProductCard({ product, index, dark, onOpen }: { product: Product; index: number; dark?: boolean; onOpen: () => void }) {
  const { lang, t } = useLanguage();
  const { add, open } = useCart();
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
      aria-label={`${t.product.viewInteractive} — ${product.name}`}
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
        <div className="absolute top-4 ltr:right-4 rtl:left-4 w-9 h-9 rounded-full bg-primary text-white flex items-center justify-center opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0 transition-all">
          <Sparkles className="w-4 h-4" />
        </div>
      </div>
      <div className="text-xs font-bold text-primary mb-2 uppercase tracking-wider">{product.category[lang]}</div>
      <h3 className="text-xl font-bold mb-2">{product.name}</h3>
      <p className="text-sm text-gray-500 mb-5">{product.desc[lang]}</p>
      <div className="flex items-center justify-between gap-3">
        <span className="text-lg font-extrabold">
          {product.price} <span className="text-sm font-semibold text-gray-400">{t.cart.currency}</span>
        </span>
        <button
          onClick={(e) => {
            e.stopPropagation();
            add(product);
            open();
          }}
          aria-label={`${t.cart.add} — ${product.name}`}
          className="flex items-center gap-2 bg-gray-900 text-white px-4 py-2.5 rounded-xl text-sm font-semibold group-hover:bg-primary transition-colors"
        >
          <ShoppingCart className="w-4 h-4" /> {t.cart.add}
        </button>
      </div>
    </motion.div>
  );
}

function InteractiveImage({ src, alt }: { src: string; alt: string }) {
  const rotateX = useMotionValue(-8);
  const rotateY = useMotionValue(0);
  const scale = useMotionValue(1);
  const containerRef = useRef<HTMLDivElement>(null);

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const dx = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    const dy = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
    rotateY.set(dx * 22);
    rotateX.set(-dy * 18);
    animate(scale, 1.06, { duration: 0.2 });
  };

  const onLeave = () => {
    animate(rotateX, -8, { type: "spring", stiffness: 120, damping: 14 });
    animate(rotateY, 0, { type: "spring", stiffness: 120, damping: 14 });
    animate(scale, 1, { duration: 0.3 });
  };

  return (
    <div
      ref={containerRef}
      style={{ perspective: 1100 }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className="aspect-square w-full flex items-center justify-center p-6 relative select-none"
    >
      <motion.img
        src={src}
        alt={alt}
        draggable={false}
        style={{ rotateX, rotateY, scale, transformStyle: "preserve-3d", filter: 'drop-shadow(0 8px 32px rgba(0,0,0,0.18)) drop-shadow(0 2px 8px rgba(0,0,0,0.10))' }}
        className="w-full h-full object-contain mix-blend-multiply will-change-transform pointer-events-none"
      />
    </div>
  );
}

function ProductModal({ product, onClose }: { product: Product; onClose: () => void }) {
  const { lang, t } = useLanguage();
  const { add, open } = useCart();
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
          className="absolute top-4 ltr:right-4 rtl:left-4 z-10 w-10 h-10 rounded-full bg-gray-100 hover:bg-gray-900 hover:text-white flex items-center justify-center transition-colors"
          aria-label={t.product.close}
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid md:grid-cols-2 gap-8 p-6 md:p-10">
          <InteractiveImage src={product.img} alt={product.name} />

          <div className="flex flex-col">
            <div className="text-xs font-bold text-primary mb-2 uppercase tracking-wider">{product.category[lang]}</div>
            <h3 id={titleId} className="text-3xl font-bold mb-3 font-display">{product.name}</h3>
            <p id={descId} className="text-gray-600 mb-6 leading-relaxed">{product.desc[lang]}</p>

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
                  {f[lang]}
                </motion.div>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-3 mb-8">
              {product.specs.map((s, i) => (
                <div key={i} className="rounded-2xl bg-gray-50 border border-gray-100 p-4">
                  <div className="text-[11px] uppercase tracking-wider text-gray-400 font-semibold mb-1">{s.label[lang]}</div>
                  <div className="font-bold text-gray-900">{s.value[lang]}</div>
                </div>
              ))}
            </div>

            <div className="mt-auto flex items-center gap-4">
              <span className="text-2xl font-extrabold whitespace-nowrap">
                {product.price} <span className="text-base font-semibold text-gray-400">{t.cart.currency}</span>
              </span>
              <button
                onClick={() => {
                  add(product);
                  onClose();
                  open();
                }}
                className="flex-1 bg-primary text-white px-6 py-4 rounded-full font-semibold hover:bg-primary/90 transition-all flex items-center justify-center gap-2 shadow-lg shadow-primary/20"
              >
                <ShoppingCart className="w-5 h-5" /> {t.cart.add}
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

function LangToggle({ className = "" }: { className?: string }) {
  const { t, toggle } = useLanguage();
  return (
    <button
      onClick={toggle}
      aria-label={t.nav.switchLabel}
      className={`flex items-center gap-2 rounded-full border border-gray-200 px-4 py-2 text-sm font-semibold hover:border-primary hover:text-primary transition-colors ${className}`}
    >
      <Languages className="w-4 h-4" />
      {t.nav.switchLabel}
    </button>
  );
}

function MegaMenu() {
  const { t, lang } = useLanguage();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onDocClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", onDocClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDocClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className={`flex items-center gap-1.5 hover:text-primary transition-colors ${open ? "text-primary" : ""}`}
      >
        {t.nav.shopByCategory}
        <ChevronDown className={`w-4 h-4 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="fixed left-0 right-0 top-20 bg-white border-b border-gray-100 shadow-xl max-h-[calc(100vh-5rem)] overflow-y-auto"
          >
            <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-8 gap-y-9">
              {megaMenu.map((group, gi) => (
                <div key={gi}>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-primary mb-4">{group.title[lang]}</h3>
                  <ul className="space-y-2.5">
                    {group.items.map((item, ii) => (
                      <li key={ii}>
                        <a
                          href={item.href || undefined}
                          onClick={() => setOpen(false)}
                          className={`text-sm text-gray-600 hover:text-primary transition-colors ${item.href ? "cursor-pointer" : "cursor-default hover:text-gray-600"}`}
                        >
                          {item.label[lang]}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function CartButton() {
  const { t } = useLanguage();
  const { count, open } = useCart();
  return (
    <button
      onClick={open}
      aria-label={t.cart.title}
      className="relative flex items-center justify-center w-11 h-11 rounded-full border border-gray-200 hover:border-primary hover:text-primary transition-colors"
    >
      <ShoppingCart className="w-5 h-5" />
      {count > 0 && (
        <span className="absolute -top-1.5 ltr:-right-1.5 rtl:-left-1.5 min-w-[20px] h-5 px-1 rounded-full bg-primary text-white text-[11px] font-bold flex items-center justify-center">
          {count}
        </span>
      )}
    </button>
  );
}

function CartDrawer() {
  const { lang, t, dir } = useLanguage();
  const { items, isOpen, close, setQty, remove, clear, count, total } = useCart();

  const checkout = () => {
    if (items.length === 0) return;
    const url = buildWhatsappUrl(items, total, lang, {
      intro: t.cart.whatsappIntro,
      total: t.cart.whatsappTotal,
      currency: t.cart.currency,
    });
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const side = dir === "rtl" ? "left-0" : "right-0";
  const offDir = dir === "rtl" ? -1 : 1;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={close}
          className="fixed inset-0 z-[110] bg-black/50 backdrop-blur-sm"
        >
          <motion.aside
            initial={{ x: 480 * offDir }}
            animate={{ x: 0 }}
            exit={{ x: 480 * offDir }}
            transition={{ type: "spring", stiffness: 320, damping: 34 }}
            onClick={(e) => e.stopPropagation()}
            className={`absolute top-0 ${side} h-full w-full max-w-md bg-white shadow-2xl flex flex-col`}
          >
            <div className="flex items-center justify-between p-6 border-b border-gray-100">
              <div className="flex items-center gap-3">
                <h2 className="text-xl font-bold font-display">{t.cart.title}</h2>
                {count > 0 && (
                  <span className="text-sm text-gray-400 font-medium">
                    {count} {count === 1 ? t.cart.itemsOne : t.cart.itemsMany}
                  </span>
                )}
              </div>
              <button
                onClick={close}
                aria-label={t.product.close}
                className="w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-900 hover:text-white flex items-center justify-center transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {items.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center text-center px-8 gap-3">
                <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center">
                  <ShoppingCart className="w-7 h-7 text-gray-400" />
                </div>
                <p className="font-semibold text-gray-900">{t.cart.empty}</p>
                <p className="text-sm text-gray-500">{t.cart.emptyHint}</p>
              </div>
            ) : (
              <>
                <div className="flex-1 overflow-y-auto p-6 space-y-4">
                  {items.map((item) => (
                    <div key={item.product.name} className="flex gap-4 items-center">
                      <div className="w-20 h-20 rounded-2xl bg-gray-50 border border-gray-100 flex items-center justify-center p-2 shrink-0">
                        <img src={item.product.img} alt={item.product.name} className="w-full h-full object-contain mix-blend-multiply" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-bold text-sm truncate">{item.product.name}</h3>
                        <div className="text-xs text-gray-400 mb-2">{item.product.category[lang]}</div>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => setQty(item.product.name, item.qty - 1)}
                            aria-label="-"
                            className="w-7 h-7 rounded-lg border border-gray-200 flex items-center justify-center hover:border-primary hover:text-primary transition-colors"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-6 text-center text-sm font-bold">{item.qty}</span>
                          <button
                            onClick={() => setQty(item.product.name, item.qty + 1)}
                            aria-label="+"
                            className="w-7 h-7 rounded-lg border border-gray-200 flex items-center justify-center hover:border-primary hover:text-primary transition-colors"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                      <div className="text-right shrink-0 flex flex-col items-end gap-2">
                        <span className="font-extrabold">{item.qty * item.product.price} <span className="text-xs font-semibold text-gray-400">{t.cart.currency}</span></span>
                        <button
                          onClick={() => remove(item.product.name)}
                          aria-label={`${t.cart.remove} — ${item.product.name}`}
                          className="text-gray-300 hover:text-red-500 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                  <button onClick={clear} className="text-sm text-gray-400 hover:text-red-500 transition-colors font-medium">
                    {t.cart.clear}
                  </button>
                </div>

                <div className="border-t border-gray-100 p-6 space-y-4">
                  <div className="flex items-center justify-between text-lg">
                    <span className="font-semibold text-gray-600">{t.cart.total}</span>
                    <span className="font-extrabold">{total} <span className="text-sm font-semibold text-gray-400">{t.cart.currency}</span></span>
                  </div>
                  <button
                    onClick={checkout}
                    className="w-full bg-primary text-white px-6 py-4 rounded-full font-bold hover:bg-primary/90 transition-all flex items-center justify-center gap-2 shadow-lg shadow-primary/20"
                  >
                    <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor" aria-hidden="true">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51l-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.71.306 1.263.489 1.694.625.712.227 1.36.195 1.872.118.571-.085 1.758-.719 2.006-1.413.247-.694.247-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.885-9.885 9.885M20.52 3.449C18.24 1.245 15.24.044 12.045.044 5.463.044.104 5.4.101 11.986c0 2.096.547 4.142 1.588 5.945L0 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.581 0 11.94-5.357 11.944-11.945a11.86 11.86 0 00-3.417-8.4" />
                    </svg>
                    {t.cart.checkout}
                  </button>
                </div>
              </>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function FaqItem({ q, a, isOpen, onToggle, idx }: { q: string; a: string; isOpen: boolean; onToggle: () => void; idx: number }) {
  const btnId = `faq-q-${idx}`;
  const panelId = `faq-a-${idx}`;
  return (
    <div className={`rounded-2xl overflow-hidden bg-white transition-all duration-300 border ${isOpen ? "border-primary/40 shadow-xl shadow-primary/10" : "border-gray-200 shadow-sm hover:shadow-md hover:-translate-y-0.5"}`}>
      <h3>
        <button
          id={btnId}
          onClick={onToggle}
          aria-expanded={isOpen}
          aria-controls={panelId}
          className="w-full flex items-center justify-between gap-4 p-6 ltr:text-left rtl:text-right hover:bg-gray-50 transition-colors font-bold text-base md:text-lg"
        >
          <span>{q}</span>
          <ChevronDown className={`w-5 h-5 shrink-0 text-primary transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} />
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={panelId}
            role="region"
            aria-labelledby={btnId}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <p className="px-6 pb-6 text-gray-600 leading-relaxed">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function FaqSection() {
  const { t } = useLanguage();
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="py-24 px-6 bg-gradient-to-b from-gray-50 to-white border-y border-gray-100">
      <div className="max-w-3xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-12"
      >
        <span className="inline-block text-sm font-bold text-primary uppercase tracking-wider mb-3">{t.faq.tag}</span>
        <h2 className="text-4xl font-bold mb-4 font-display">{t.faq.title}</h2>
        <p className="text-gray-600 text-lg">{t.faq.subtitle}</p>
      </motion.div>
      <div className="space-y-4">
        {t.faq.items.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
          >
            <FaqItem idx={i} q={item.q} a={item.a} isOpen={open === i} onToggle={() => setOpen(open === i ? null : i)} />
          </motion.div>
        ))}
      </div>
      </div>
    </section>
  );
}

export default function Home() {
  const { lang, t } = useLanguage();
  const [selected, setSelected] = useState<Product | null>(null);

  return (
    <div className="min-h-screen bg-white text-gray-900 overflow-hidden font-sans">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-md z-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <a href="#home" aria-label={t.nav.home} className="shrink-0">
              <img src={`${import.meta.env.BASE_URL}stuff-logo.png`} alt="Stuff.Jo" className="h-12 object-contain transition-transform hover:scale-105" />
            </a>
            <div className="hidden md:flex items-center gap-8 text-sm font-medium">
              <MegaMenu />
              <a href="#about-remax" className="hover:text-primary transition-colors">{t.nav.aboutRemax}</a>
              <a href="#about" className="hover:text-primary transition-colors">{t.nav.whyUs}</a>
              <a href="#faq" className="hover:text-primary transition-colors">{t.nav.faq}</a>
              <a href="#contact" className="hover:text-primary transition-colors">{t.nav.contact}</a>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <LangToggle />
            <CartButton />
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative pt-32 pb-20 px-6 max-w-4xl mx-auto flex flex-col items-center text-center min-h-[92vh] justify-center">
        {/* Decorative glow */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[28rem] h-[28rem] bg-primary/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-10 right-1/4 w-40 h-40 bg-[#FF8C1F]/20 rounded-full blur-3xl pointer-events-none" />

        <motion.img
          src={`${import.meta.env.BASE_URL}stuff-logo.png`}
          alt="Stuff.Jo"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          whileHover={{ scale: 1.12 }}
          transition={{ opacity: { duration: 0.7 }, scale: { duration: 0.4, ease: "easeOut" } }}
          style={{ filter: 'drop-shadow(0 0 32px rgba(255,90,31,0.55)) drop-shadow(0 0 12px rgba(255,90,31,0.35))' }}
          className="relative h-72 md:h-96 w-auto object-contain mb-10 cursor-pointer"
        />

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="relative text-5xl md:text-7xl font-extrabold leading-[1.05] mb-6 font-display tracking-tight"
        >
          {t.hero.titlePre}{' '}
          <span className="bg-gradient-to-r from-[#FF5A1F] to-[#FF8C1F] bg-clip-text text-transparent">{t.hero.titleHighlight}</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-6"
        >
          <ShieldCheck className="w-4 h-4" />
          {t.hero.badge}
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="relative text-lg text-gray-600 mb-10 max-w-xl leading-relaxed"
        >
          {t.hero.paragraph}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="relative flex flex-col items-center gap-6"
        >
          <a href="#pens" className="bg-primary text-white px-8 py-4 rounded-full font-semibold hover:bg-primary/90 transition-all flex items-center gap-2 shadow-lg shadow-primary/20">
            {t.hero.cta} <ArrowRight className="w-4 h-4 rtl:rotate-180" />
          </a>
          <p className="text-sm font-medium text-gray-400">{t.hero.tagline}</p>
        </motion.div>
      </section>

      {/* Remax Audio */}
      <section id="audio" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4 font-display">{t.sections.audio.title}</h2>
            <p className="text-gray-500 max-w-2xl mx-auto">{t.sections.audio.subtitle}</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {audioProducts.map((product, i) => (
              <ProductCard key={i} product={product} index={i} dark onOpen={() => setSelected(product)} />
            ))}
          </div>
        </div>
      </section>

      {/* Smart Pencil */}
      <section id="pens" className="py-24 bg-gray-50 border-y border-gray-100 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4 font-display">{t.sections.smartPens.title}</h2>
            <p className="text-gray-500 max-w-2xl mx-auto">{t.sections.smartPens.subtitle}</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {smartPenProducts.map((product, i) => (
              <ProductCard key={i} product={product} index={i} onOpen={() => setSelected(product)} />
            ))}
          </div>
        </div>
      </section>

      {/* Phone Holders */}
      <section id="holder" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4 font-display">{t.sections.phoneHolder.title}</h2>
            <p className="text-gray-500 max-w-2xl mx-auto">{t.sections.phoneHolder.subtitle}</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {phoneHolderProducts.map((product, i) => (
              <ProductCard key={i} product={product} index={i} dark onOpen={() => setSelected(product)} />
            ))}
          </div>
        </div>
      </section>

      {/* Microphones */}
      <section id="mics" className="py-24 bg-gray-50 border-y border-gray-100 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4 font-display">{t.sections.microphones.title}</h2>
            <p className="text-gray-500 max-w-2xl mx-auto">{t.sections.microphones.subtitle}</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {microphoneProducts.map((product, i) => (
              <ProductCard key={i} product={product} index={i} onOpen={() => setSelected(product)} />
            ))}
          </div>
        </div>
      </section>

      {/* Power Banks */}
      <section id="power" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4 font-display">{t.sections.power.title}</h2>
            <p className="text-gray-500 max-w-2xl mx-auto">{t.sections.power.subtitle}</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {powerbankProducts.map((product, i) => (
              <ProductCard key={i} product={product} index={i} dark onOpen={() => setSelected(product)} />
            ))}
          </div>
        </div>
      </section>

      {/* Chargers */}
      <section id="chargers" className="py-24 bg-gray-50 border-y border-gray-100 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4 font-display">{t.sections.chargers.title}</h2>
            <p className="text-gray-500 max-w-2xl mx-auto">{t.sections.chargers.subtitle}</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {chargerProducts.map((product, i) => (
              <ProductCard key={i} product={product} index={i} onOpen={() => setSelected(product)} />
            ))}
          </div>
        </div>
      </section>

      {/* Office */}
      <section id="office" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4 font-display">{t.sections.office.title}</h2>
            <p className="text-gray-500 max-w-2xl mx-auto">{t.sections.office.subtitle}</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {officeProducts.map((product, i) => (
              <ProductCard key={i} product={product} index={i} dark onOpen={() => setSelected(product)} />
            ))}
          </div>
        </div>
      </section>

      {/* Accessories */}
      <section id="accessories" className="py-24 bg-gray-50 border-y border-gray-100 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4 font-display">{t.sections.accessories.title}</h2>
            <p className="text-gray-500 max-w-2xl mx-auto">{t.sections.accessories.subtitle}</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {accessoryProducts.map((product, i) => (
              <ProductCard key={i} product={product} index={i} onOpen={() => setSelected(product)} />
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <FaqSection />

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
              {t.aboutRemax.tag}
            </div>
            <h2 className="text-4xl font-bold mb-6 font-display">{t.aboutRemax.title}</h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              {t.aboutRemax.para1}
            </p>
            <p className="text-gray-600 leading-relaxed mb-10">
              {t.aboutRemax.para2Pre}<span className="font-semibold text-gray-900">{t.aboutRemax.para2Bold}</span>{t.aboutRemax.para2Post}
            </p>
            <div className="grid grid-cols-3 gap-4">
              {t.aboutRemax.stats.map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 + i * 0.1 }}
                  className="text-center ltr:md:text-left rtl:md:text-right"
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
              <h3 className="text-2xl font-bold mb-4">{t.aboutRemax.assuredTitle}</h3>
              <p className="text-white/90 leading-relaxed mb-8">
                {t.aboutRemax.assuredPara}
              </p>
              <div className="space-y-3">
                {t.aboutRemax.assuredList.map((item, i) => (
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
          <img src={`${import.meta.env.BASE_URL}stuff-logo.png`} alt="Mark" className="w-16 h-16 mx-auto mb-8 opacity-50" />
          <h2 className="text-4xl font-bold mb-12 font-display">{t.why.title}</h2>
          <div className="grid md:grid-cols-3 gap-8 ltr:text-left rtl:text-right">
            {t.why.items.map((item, i) => (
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
      <footer id="contact" className="bg-white pt-20 pb-10 px-6 border-t border-gray-100 scroll-mt-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-7xl mx-auto flex flex-col items-center text-center"
        >
          <img src={`${import.meta.env.BASE_URL}stuff-logo.png`} alt="Stuff.Jo" className="h-20 object-contain mb-8" />
          <h2 className="text-2xl font-bold mb-2">{t.footer.followers}</h2>
          <p className="text-gray-500 mb-8">{t.contact.subtitle}</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <a href="https://instagram.com/stuffsjo" target="_blank" rel="noreferrer" className="flex items-center gap-2 bg-gradient-to-tr from-[#FF5A1F] to-[#FF8C1F] text-white px-8 py-4 rounded-full font-bold hover:shadow-lg hover:shadow-primary/30 transition-all">
              <Instagram className="w-5 h-5" />
              @stuffsjo
            </a>
            <a href="https://wa.me/962798542135" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 bg-[#25D366] text-white px-8 py-4 rounded-full font-bold hover:shadow-lg hover:shadow-[#25D366]/30 transition-all">
              <MessageCircle className="w-5 h-5" />
              {t.contact.whatsapp}
            </a>
            <a href="tel:+962798542135" className="flex items-center gap-2 bg-gray-900 text-white px-8 py-4 rounded-full font-bold hover:shadow-lg hover:shadow-gray-900/30 transition-all">
              <Phone className="w-5 h-5" />
              <span dir="ltr">+962 79 854 2135</span>
            </a>
          </div>
          
          <div className="w-full flex flex-col md:flex-row items-center justify-between pt-8 border-t border-gray-100 text-sm text-gray-400 font-medium">
            <p>© {new Date().getFullYear()} Stuff.Jo. {t.footer.rights}</p>
            <p className="mt-4 md:mt-0">{t.footer.tagline}</p>
          </div>
        </motion.div>
      </footer>

      {/* Interactive Product Modal */}
      <AnimatePresence>
        {selected && <ProductModal product={selected} onClose={() => setSelected(null)} />}
      </AnimatePresence>

      {/* Cart Drawer */}
      <CartDrawer />
    </div>
  );
}
