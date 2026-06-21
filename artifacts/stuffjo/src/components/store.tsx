import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useMotionValue, animate } from 'framer-motion';
import { Link } from 'wouter';
import { CheckCircle, Instagram, X, Sparkles, Languages, ShoppingCart, Plus, Minus, Trash2, ChevronDown, MessageCircle, Menu } from 'lucide-react';
import { useLanguage, categories, type Product } from '@/i18n';
import { useCart, buildWhatsappUrl } from '@/cart';

export function ProductCard({ product, index, dark, onOpen }: { product: Product; index: number; dark?: boolean; onOpen: () => void }) {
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

  const applyMove = (clientX: number, clientY: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const dx = (clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    const dy = (clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
    rotateY.set(dx * 22);
    rotateX.set(-dy * 18);
    animate(scale, 1.06, { duration: 0.2 });
  };

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    applyMove(e.clientX, e.clientY);
  };

  const onTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    const touch = e.touches[0];
    if (touch) applyMove(touch.clientX, touch.clientY);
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
      onTouchMove={onTouchMove}
      onTouchEnd={onLeave}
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

export function ProductModal({ product, onClose }: { product: Product; onClose: () => void }) {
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

  const handleAdd = () => {
    add(product);
    onClose();
    open();
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm flex items-end sm:items-center justify-center sm:p-4 md:p-8"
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
        className="bg-white sm:rounded-3xl w-full max-w-4xl max-h-[92vh] sm:max-h-[90vh] overflow-hidden shadow-2xl relative flex flex-col rounded-t-3xl"
      >
        <button
          ref={closeRef}
          onClick={onClose}
          className="absolute top-4 ltr:right-4 rtl:left-4 z-10 w-10 h-10 rounded-full bg-gray-100 hover:bg-gray-900 hover:text-white flex items-center justify-center transition-colors"
          aria-label={t.product.close}
        >
          <X className="w-5 h-5" />
        </button>

        {/* Scrollable content area */}
        <div className="flex-1 overflow-y-auto">
          <div className="grid md:grid-cols-2 gap-6 p-6 md:p-10">
            <InteractiveImage src={product.img} alt={product.name} />

            <div className="flex flex-col">
              <div className="text-xs font-bold text-primary mb-2 uppercase tracking-wider">{product.category[lang]}</div>
              <h3 id={titleId} className="text-2xl md:text-3xl font-bold mb-3 font-display">{product.name}</h3>
              <p id={descId} className="text-gray-600 mb-5 leading-relaxed">{product.desc[lang]}</p>

              <div className="space-y-3 mb-6">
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

              <div className="grid grid-cols-2 gap-3 mb-6">
                {product.specs.map((s, i) => (
                  <div key={i} className="rounded-2xl bg-gray-50 border border-gray-100 p-4">
                    <div className="text-[11px] uppercase tracking-wider text-gray-400 font-semibold mb-1">{s.label[lang]}</div>
                    <div className="font-bold text-gray-900">{s.value[lang]}</div>
                  </div>
                ))}
              </div>

              {/* Desktop-only action row */}
              <div className="hidden md:flex mt-auto items-center gap-4">
                <span className="text-2xl font-extrabold whitespace-nowrap">
                  {product.price} <span className="text-base font-semibold text-gray-400">{t.cart.currency}</span>
                </span>
                <button
                  onClick={handleAdd}
                  className="flex-1 bg-primary text-white px-6 py-4 rounded-full font-semibold hover:bg-primary/90 transition-all flex items-center justify-center gap-2 shadow-lg shadow-primary/20"
                >
                  <ShoppingCart className="w-5 h-5" /> {t.cart.add}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile-only sticky action bar */}
        <div className="md:hidden border-t border-gray-100 px-6 py-4 bg-white flex items-center gap-4 shrink-0">
          <span className="text-xl font-extrabold whitespace-nowrap">
            {product.price} <span className="text-sm font-semibold text-gray-400">{t.cart.currency}</span>
          </span>
          <button
            onClick={handleAdd}
            className="flex-1 bg-primary text-white px-6 py-3.5 rounded-full font-semibold hover:bg-primary/90 transition-all flex items-center justify-center gap-2 shadow-lg shadow-primary/20 min-h-[44px]"
          >
            <ShoppingCart className="w-5 h-5" /> {t.cart.add}
          </button>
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

function CategoryMenu() {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const nav = t.nav as Record<string, string>;
  const links = categories.map((c) => ({ label: nav[c.navKey], slug: c.slug }));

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
            transition={{ duration: 0.16, ease: "easeOut" }}
            className="absolute start-0 top-full mt-3 w-56 bg-white border border-gray-100 rounded-2xl shadow-xl py-2 z-50"
          >
            {links.map((c) => (
              <Link
                key={c.slug}
                href={`/category/${c.slug}`}
                onClick={() => setOpen(false)}
                className="block px-5 py-2.5 text-sm text-gray-700 hover:text-primary hover:bg-orange-50 transition-colors"
              >
                {c.label}
              </Link>
            ))}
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

export function CartDrawer() {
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
  const exitX = dir === "rtl" ? "-100%" : "100%";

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
            initial={{ x: exitX }}
            animate={{ x: 0 }}
            exit={{ x: exitX }}
            transition={{ type: "spring", stiffness: 320, damping: 34 }}
            onClick={(e) => e.stopPropagation()}
            className={`absolute top-0 ${side} h-full w-full max-w-sm sm:max-w-md bg-white shadow-2xl flex flex-col`}
          >
            <div className="flex items-center justify-between p-5 sm:p-6 border-b border-gray-100">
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
                <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-4">
                  {items.map((item) => (
                    <div key={item.product.name} className="flex gap-4 items-center">
                      <div className="w-18 h-18 sm:w-20 sm:h-20 rounded-2xl bg-gray-50 border border-gray-100 flex items-center justify-center p-2 shrink-0" style={{ width: 72, height: 72 }}>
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

                <div className="border-t border-gray-100 p-5 sm:p-6 space-y-4">
                  <div className="flex items-center justify-between text-lg">
                    <span className="font-semibold text-gray-600">{t.cart.total}</span>
                    <span className="font-extrabold">{total} <span className="text-sm font-semibold text-gray-400">{t.cart.currency}</span></span>
                  </div>
                  <button
                    onClick={checkout}
                    className="w-full bg-primary text-white px-6 py-4 rounded-full font-bold hover:bg-primary/90 transition-all flex items-center justify-center gap-2 shadow-lg shadow-primary/20 min-h-[44px]"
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

export function Header() {
  const { t } = useLanguage();
  const base = import.meta.env.BASE_URL;
  const [mobileOpen, setMobileOpen] = useState(false);

  const nav = t.nav as Record<string, string>;
  const catLinks = categories.map((c) => ({ label: nav[c.navKey], slug: c.slug }));
  const sectionLinks = [
    { label: t.nav.faq, href: `${base}#faq` },
    { label: t.nav.aboutRemax, href: `${base}#about-remax` },
    { label: t.nav.whyUs, href: `${base}#about` },
    { label: t.nav.contact, href: `${base}#contact` },
  ];

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-md z-50 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <Link href="/" aria-label={t.nav.home} className="shrink-0">
            <img src={`${base}stuff-logo.png`} alt="Stuff.Jo" className="h-10 md:h-12 object-contain transition-transform hover:scale-105" />
          </Link>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium">
            <CategoryMenu />
            <a href={`${base}#faq`} className="hover:text-primary transition-colors">{t.nav.faq}</a>
            <a href={`${base}#about-remax`} className="hover:text-primary transition-colors">{t.nav.aboutRemax}</a>
            <a href={`${base}#about`} className="hover:text-primary transition-colors">{t.nav.whyUs}</a>
            <a href={`${base}#contact`} className="hover:text-primary transition-colors">{t.nav.contact}</a>
          </div>
        </div>
        <div className="flex items-center gap-2 md:gap-3">
          <LangToggle className="hidden sm:flex" />
          <CartButton />
          <button
            onClick={() => setMobileOpen((o) => !o)}
            aria-label={mobileOpen ? t.product.close : t.nav.shopByCategory}
            aria-expanded={mobileOpen}
            className="md:hidden flex items-center justify-center w-11 h-11 rounded-full border border-gray-200 hover:border-primary hover:text-primary transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="md:hidden fixed inset-0 top-20 bg-black/40 backdrop-blur-sm z-40"
            />
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="md:hidden absolute top-full left-0 right-0 bg-white border-b border-gray-100 shadow-xl z-50 max-h-[calc(100vh-5rem)] overflow-y-auto"
            >
              <div className="px-4 sm:px-6 py-6">
                <p className="text-xs font-bold text-primary uppercase tracking-wider mb-3">{t.nav.shopByCategory}</p>
                <div className="grid grid-cols-2 gap-2 mb-6">
                  {catLinks.map((c) => (
                    <Link
                      key={c.slug}
                      href={`/category/${c.slug}`}
                      onClick={() => setMobileOpen(false)}
                      className="rounded-xl bg-gray-50 px-3 py-3 text-sm font-semibold text-gray-700 hover:bg-orange-50 hover:text-primary transition-colors break-words leading-snug"
                    >
                      {c.label}
                    </Link>
                  ))}
                </div>
                <div className="flex flex-col border-t border-gray-100 pt-4">
                  {sectionLinks.map((s) => (
                    <a
                      key={s.href}
                      href={s.href}
                      onClick={() => setMobileOpen(false)}
                      className="py-3 text-base font-medium text-gray-700 hover:text-primary transition-colors"
                    >
                      {s.label}
                    </a>
                  ))}
                </div>
                <div className="sm:hidden pt-4 border-t border-gray-100 mt-2">
                  <LangToggle className="w-full justify-center" />
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </nav>
  );
}

export function Footer() {
  const { t } = useLanguage();
  const base = import.meta.env.BASE_URL;
  return (
    <footer id="contact" className="bg-white pt-12 md:pt-20 pb-10 px-4 sm:px-6 border-t border-gray-100 scroll-mt-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-7xl mx-auto flex flex-col items-center text-center"
      >
        <img src={`${base}stuff-logo.png`} alt="Stuff.Jo" className="h-16 md:h-20 object-contain mb-6 md:mb-8" />
        <h2 className="text-xl md:text-2xl font-bold mb-2">{t.footer.followers}</h2>
        <p className="text-gray-500 mb-8">{t.contact.subtitle}</p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12 md:mb-16 w-full sm:w-auto">
          <a href="https://instagram.com/stuffsjo" target="_blank" rel="noreferrer" className="w-full sm:w-auto flex items-center justify-center gap-2 bg-gradient-to-tr from-[#FF5A1F] to-[#FF8C1F] text-white px-8 py-4 rounded-full font-bold hover:shadow-lg hover:shadow-primary/30 transition-all min-h-[44px]">
            <Instagram className="w-5 h-5" />
            @stuffsjo
          </a>
          <a href="https://wa.me/962798542135" target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto flex items-center justify-center gap-2 bg-[#25D366] text-white px-8 py-4 rounded-full font-bold hover:shadow-lg hover:shadow-[#25D366]/30 transition-all min-h-[44px]">
            <MessageCircle className="w-5 h-5" />
            {t.contact.whatsapp}
          </a>
        </div>

        <div className="w-full flex flex-col md:flex-row items-center justify-between pt-8 border-t border-gray-100 text-sm text-gray-400 font-medium">
          <p>© {new Date().getFullYear()} Stuff.Jo. {t.footer.rights}</p>
          <p className="mt-4 md:mt-0">{t.footer.tagline}</p>
        </div>
      </motion.div>
    </footer>
  );
}
