import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'wouter';
import { ShieldCheck, CheckCircle, ArrowRight, Globe, Award, ChevronDown, Users } from 'lucide-react';
import { useLanguage, categories, categoryItems, audioProducts, smartPenProducts, phoneHolderProducts, chargerProducts } from '@/i18n';
import { Header, Footer, CartDrawer, ProductCard, ProductModal, StickyCartBar, useActiveVisitors } from '@/components/store';
import type { Product } from '@/i18n';

const bestSellerProducts: Product[] = [
  ...smartPenProducts,
  ...audioProducts,
  ...phoneHolderProducts,
  ...chargerProducts,
].filter((p) => p.bestseller);

/* ─── Active Visitors Badge ─────────────────────────────────────────── */
function ActiveVisitorsBadge() {
  const { t } = useLanguage();
  const count = useActiveVisitors();
  if (!count || count < 2) return null;
  const label = (t as { checkout?: { activeVisitors?: string } }).checkout?.activeVisitors ?? "people browsing now";
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.5 }}
      className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-green-50 dark:bg-green-900/30 text-green-700 dark:text-green-400 text-sm font-semibold border border-green-100 dark:border-green-800"
    >
      <span className="relative flex h-2 w-2">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
        <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
      </span>
      <Users className="w-3.5 h-3.5" />
      {count} {label}
    </motion.div>
  );
}

/* ─── Best Sellers Section ──────────────────────────────────────────── */
function BestSellers() {
  const { t } = useLanguage();
  const [selected, setSelected] = useState<Product | null>(null);
  const bs = (t as { bestSellers?: { tag: string; title: string; subtitle: string } }).bestSellers;
  if (!bs || bestSellerProducts.length === 0) return null;

  return (
    <section className="py-12 md:py-24 px-4 sm:px-6 bg-gray-50 dark:bg-gray-900 border-y border-gray-100 dark:border-gray-800">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10 md:mb-16"
        >
          <span className="inline-block text-sm font-bold text-primary uppercase tracking-wider mb-3">{bs.tag}</span>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 font-display text-gray-900 dark:text-white">{bs.title}</h2>
          <p className="text-gray-500 dark:text-gray-400 max-w-2xl mx-auto">{bs.subtitle}</p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
          {bestSellerProducts.map((product, i) => (
            <ProductCard
              key={product.name}
              product={product}
              index={i}
              onOpen={() => setSelected(product)}
            />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selected && <ProductModal product={selected} onClose={() => setSelected(null)} />}
      </AnimatePresence>
    </section>
  );
}

/* ─── FAQ Section ───────────────────────────────────────────────────── */
function FaqItem({ q, a, isOpen, onToggle, idx }: { q: string; a: string; isOpen: boolean; onToggle: () => void; idx: number }) {
  const btnId = `faq-q-${idx}`;
  const panelId = `faq-a-${idx}`;
  return (
    <div className={`rounded-2xl overflow-hidden bg-white dark:bg-gray-800 transition-all duration-300 border ${isOpen ? "border-primary/40 shadow-xl shadow-primary/10" : "border-gray-200 dark:border-gray-700 shadow-sm hover:shadow-md hover:-translate-y-0.5"}`}>
      <h3>
        <button
          id={btnId}
          onClick={onToggle}
          aria-expanded={isOpen}
          aria-controls={panelId}
          className="w-full flex items-center justify-between gap-4 p-5 md:p-6 ltr:text-left rtl:text-right hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors font-bold text-base md:text-lg text-gray-900 dark:text-white"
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
            <p className="px-5 md:px-6 pb-5 md:pb-6 text-gray-600 dark:text-gray-300 leading-relaxed">{a}</p>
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
    <section id="faq" className="py-12 md:py-24 px-4 sm:px-6 bg-gradient-to-b from-gray-50 dark:from-gray-900 to-white dark:to-gray-950 border-y border-gray-100 dark:border-gray-800">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10 md:mb-12"
        >
          <span className="inline-block text-sm font-bold text-primary uppercase tracking-wider mb-3">{t.faq.tag}</span>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 font-display text-gray-900 dark:text-white">{t.faq.title}</h2>
          <p className="text-gray-600 dark:text-gray-400 text-base md:text-lg">{t.faq.subtitle}</p>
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

/* ─── Category Grid ─────────────────────────────────────────────────── */
function CategoryGrid() {
  const { lang, t } = useLanguage();
  return (
    <section id="categories" className="py-12 md:py-24 px-4 sm:px-6 dark:bg-gray-950">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10 md:mb-16"
        >
          <span className="inline-block text-sm font-bold text-primary uppercase tracking-wider mb-3">{t.nav.shopByCategory}</span>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 font-display text-gray-900 dark:text-white">{t.categoryGrid.title}</h2>
          <p className="text-gray-500 dark:text-gray-400 max-w-2xl mx-auto">{t.categoryGrid.subtitle}</p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
          {categories.map((c, i) => {
            const meta = categoryItems.find((ci) => ci.key === c.slug);
            const img = c.products[0]?.img;
            return (
              <motion.div
                key={c.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
              >
                <Link
                  href={`/category/${c.slug}`}
                  className="group block h-full rounded-3xl p-5 md:p-6 bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 shadow-xl shadow-gray-200/40 dark:shadow-none hover:shadow-2xl hover:border-primary/30 hover:-translate-y-1.5 transition-all"
                >
                  <div className="aspect-square rounded-2xl mb-5 md:mb-6 overflow-hidden bg-gray-50 dark:bg-gray-700 flex items-center justify-center p-8">
                    {img && (
                      <img
                        src={img}
                        alt={meta?.name[lang] ?? c.slug}
                        className="w-full h-full object-contain mix-blend-multiply dark:mix-blend-normal group-hover:scale-105 transition-transform duration-500"
                      />
                    )}
                  </div>
                  <h3 className="text-lg md:text-xl font-bold mb-2 text-gray-900 dark:text-white">{meta?.name[lang]}</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mb-4 md:mb-5">{meta?.desc[lang]}</p>
                  <span className="inline-flex items-center gap-2 text-sm font-semibold text-primary">
                    {t.categoryGrid.browse}
                    <ArrowRight className="w-4 h-4 rtl:rotate-180 group-hover:translate-x-1 rtl:group-hover:-translate-x-1 transition-transform" />
                  </span>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ─── Home Page ─────────────────────────────────────────────────────── */
export default function Home() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-white overflow-hidden font-sans">
      <Header />

      {/* Hero */}
      <section id="home" className="relative pt-24 sm:pt-28 md:pt-32 pb-16 md:pb-20 px-4 sm:px-6 max-w-4xl mx-auto flex flex-col items-center text-center min-h-[88vh] justify-center">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[18rem] sm:w-[24rem] md:w-[28rem] h-[18rem] sm:h-[24rem] md:h-[28rem] bg-primary/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-10 right-1/4 w-32 md:w-40 h-32 md:h-40 bg-[#FF8C1F]/20 rounded-full blur-3xl pointer-events-none" />

        <motion.img
          src={`${import.meta.env.BASE_URL}stuff-logo.png`}
          alt="Stuff.Jo"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          whileHover={{ scale: 1.12 }}
          transition={{ opacity: { duration: 0.7 }, scale: { duration: 0.4, ease: "easeOut" } }}
          style={{ filter: 'drop-shadow(0 0 32px rgba(255,90,31,0.55)) drop-shadow(0 0 12px rgba(255,90,31,0.35))' }}
          className="relative h-44 sm:h-64 md:h-96 w-auto object-contain mb-6 md:mb-10 cursor-pointer"
        />

        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="relative mb-3"
        >
          <ActiveVisitorsBadge />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="relative text-4xl sm:text-5xl md:text-7xl font-extrabold leading-[1.05] mb-5 md:mb-6 font-display tracking-tight"
        >
          {t.hero.titlePre}{' '}
          <span className="bg-gradient-to-r from-[#FF5A1F] to-[#FF8C1F] bg-clip-text text-transparent">{t.hero.titleHighlight}</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-5 md:mb-6"
        >
          <ShieldCheck className="w-4 h-4" />
          {t.hero.badge}
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="relative text-base md:text-lg text-gray-600 dark:text-gray-300 mb-8 md:mb-10 max-w-xl leading-relaxed"
        >
          {t.hero.paragraph}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="relative flex flex-col items-center gap-4 md:gap-6"
        >
          <Link href="/category/pens" className="bg-primary text-white px-8 py-4 rounded-full font-semibold hover:bg-primary/90 transition-all flex items-center gap-2 shadow-lg shadow-primary/20 min-h-[44px]">
            {t.hero.cta} <ArrowRight className="w-4 h-4 rtl:rotate-180" />
          </Link>
          <p className="text-sm font-medium text-gray-400">{t.hero.tagline}</p>
        </motion.div>
      </section>

      {/* Best Sellers */}
      <BestSellers />

      {/* Shop by Category */}
      <CategoryGrid />

      {/* FAQ */}
      <FaqSection />

      {/* About Remax */}
      <section id="about-remax" className="py-12 md:py-24 px-4 sm:px-6 bg-gray-50 dark:bg-gray-900 border-y border-gray-100 dark:border-gray-800">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 md:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-5 md:mb-6">
              <Globe className="w-4 h-4" />
              {t.aboutRemax.tag}
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-5 md:mb-6 font-display text-gray-900 dark:text-white">{t.aboutRemax.title}</h2>
            <p className="text-gray-600 dark:text-gray-300 text-base md:text-lg leading-relaxed mb-5 md:mb-6">{t.aboutRemax.para1}</p>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-8 md:mb-10">
              {t.aboutRemax.para2Pre}<span className="font-semibold text-gray-900 dark:text-white">{t.aboutRemax.para2Bold}</span>{t.aboutRemax.para2Post}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-4">
              {t.aboutRemax.stats.map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 + i * 0.1 }}
                  className="text-center sm:ltr:text-left sm:rtl:text-right py-4 sm:py-0 border-b sm:border-b-0 last:border-b-0 border-gray-200 dark:border-gray-700"
                >
                  <div className="text-3xl font-bold text-primary font-display">{stat.num}</div>
                  <div className="text-sm text-gray-500 dark:text-gray-400 mt-1">{stat.label}</div>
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
            <div className="rounded-3xl bg-gradient-to-br from-primary to-[#FF8C1F] p-8 md:p-10 text-white shadow-2xl shadow-primary/20">
              <Award className="w-10 md:w-12 h-10 md:h-12 mb-5 md:mb-6 opacity-90" />
              <h3 className="text-xl md:text-2xl font-bold mb-4">{t.aboutRemax.assuredTitle}</h3>
              <p className="text-white/90 leading-relaxed mb-6 md:mb-8">{t.aboutRemax.assuredPara}</p>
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

      {/* Why Us */}
      <section id="about" className="py-12 md:py-24 bg-gray-900 dark:bg-black text-white px-4 sm:px-6">
        <div className="max-w-7xl mx-auto text-center">
          <img src={`${import.meta.env.BASE_URL}stuff-logo.png`} alt="Mark" className="w-14 md:w-16 h-14 md:h-16 mx-auto mb-6 md:mb-8 opacity-50" />
          <h2 className="text-3xl md:text-4xl font-bold mb-8 md:mb-12 font-display">{t.why.title}</h2>
          <div className="grid md:grid-cols-3 gap-4 md:gap-8 ltr:text-left rtl:text-right">
            {t.why.items.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-6 md:p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-sm"
              >
                <CheckCircle className="w-8 h-8 text-primary mb-5 md:mb-6" />
                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-gray-400">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
      <CartDrawer />
      <StickyCartBar />
    </div>
  );
}
