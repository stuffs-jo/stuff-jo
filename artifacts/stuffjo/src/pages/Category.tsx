import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRoute, Link } from 'wouter';
import { ArrowLeft } from 'lucide-react';
import { useLanguage, categories, type Product } from '@/i18n';
import { Header, Footer, CartDrawer, ProductCard, ProductModal, StickyCartBar } from '@/components/store';
import NotFound from '@/pages/not-found';

export default function Category() {
  const { t } = useLanguage();
  const [, params] = useRoute("/category/:slug");
  const [selected, setSelected] = useState<Product | null>(null);
  const slug = params?.slug;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [slug]);

  const cat = categories.find((c) => c.slug === slug);
  if (!cat) return <NotFound />;

  const section = (t.sections as Record<string, { title: string; subtitle: string }>)[cat.sectionKey];

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-white overflow-hidden font-sans">
      <Header />

      <section className="pt-28 md:pt-32 pb-8 md:pb-12 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-gray-500 dark:text-gray-400 hover:text-primary transition-colors mb-6 md:mb-8"
          >
            <ArrowLeft className="w-4 h-4 rtl:rotate-180" />
            {t.nav.home}
          </Link>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-3xl sm:text-4xl md:text-6xl font-extrabold mb-4 font-display tracking-tight text-gray-900 dark:text-white"
          >
            {section.title}
          </motion.h1>
          <p className="text-gray-500 dark:text-gray-400 max-w-2xl mx-auto text-base md:text-lg">{section.subtitle}</p>
        </div>
      </section>

      <section className="pb-12 md:pb-24 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-8">
          {cat.products.map((product, i) => (
            <ProductCard key={i} product={product} index={i} onOpen={() => setSelected(product)} />
          ))}
        </div>
      </section>

      <Footer />

      <AnimatePresence>
        {selected && <ProductModal product={selected} onClose={() => setSelected(null)} />}
      </AnimatePresence>

      <CartDrawer />
      <StickyCartBar />
    </div>
  );
}
