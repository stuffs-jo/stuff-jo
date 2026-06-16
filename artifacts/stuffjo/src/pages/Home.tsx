import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, PenTool, Headphones, MonitorSmartphone, Tablet, CheckCircle, ArrowRight, Instagram } from 'lucide-react';
import ModelViewer from '@/components/ModelViewer';

const products = [
  {
    name: "Nova-X (RB-705HB)",
    category: "Wireless Over-Ear Headphones",
    desc: "Deep bass, all-day comfort, foldable design.",
    img: `${import.meta.env.BASE_URL}products/nova-x.jpg`,
  },
  {
    name: "Phantom-X (RB-602HB)",
    category: "Premium Over-Ear Headphones",
    desc: "Metallic finish, immersive sound, premium build.",
    img: `${import.meta.env.BASE_URL}products/phantom-x.jpg`,
  },
  {
    name: "Wave-i (TWS-10i)",
    category: "True Wireless Earbuds",
    desc: "Bluetooth 5.1, 10m range, 13mm drivers.",
    img: `${import.meta.env.BASE_URL}products/wave-i.jpg`,
    specImg: `${import.meta.env.BASE_URL}products/wave-i-detail.jpg`
  }
];

const gearProducts = [
  {
    name: "Precision Smart Pen",
    category: "Stylus for iPad & Tablets",
    desc: "Palm rejection, tilt sensitivity, magnetic charging.",
    img: `${import.meta.env.BASE_URL}products/smart-pen.png`,
  },
  {
    name: "Folio Keyboard Case",
    category: "iPad & Tablet Accessory",
    desc: "Magnetic keyboard cover with adjustable stand.",
    img: `${import.meta.env.BASE_URL}products/ipad-case.png`,
  },
  {
    name: "Pro Tablet",
    category: "Tablets",
    desc: "Vivid display, all-day battery, slim aluminum body.",
    img: `${import.meta.env.BASE_URL}products/tablet.png`,
  },
];

const categories = [
  { name: "Smart Pens", icon: <PenTool className="w-6 h-6" />, desc: "Highest-quality stylus for iPad & tablets" },
  { name: "Remax Audio", icon: <Headphones className="w-6 h-6" />, desc: "Original headphones & earbuds" },
  { name: "Tablet Accessories", icon: <Tablet className="w-6 h-6" />, desc: "Cases, covers, and screen protectors" },
  { name: "Laptops & More", icon: <MonitorSmartphone className="w-6 h-6" />, desc: "Premium computing essentials" },
];

export default function Home() {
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
            <a href="#about" className="hover:text-primary transition-colors">About Us</a>
          </div>
          <a href="https://instagram.com/stuffsjo" target="_blank" rel="noreferrer" className="flex items-center gap-2 bg-gray-900 text-white px-5 py-2.5 rounded-full text-sm font-medium hover:bg-primary transition-colors">
            <Instagram className="w-4 h-4" />
            <span>@stuffsjo</span>
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center min-h-[90vh]">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-6">
            <ShieldCheck className="w-4 h-4" />
            Official Remax Distributor
          </div>
          <h1 className="text-5xl md:text-7xl font-bold leading-[1.1] mb-6 font-display">
            Elevate Your <br/> <span className="text-primary">Digital Life.</span>
          </h1>
          <p className="text-lg text-gray-600 mb-8 max-w-md leading-relaxed">
            Premium smart pens, immersive Remax audio, and essential accessories. We bring you the highest quality tech, guaranteed original.
          </p>
          <div className="flex flex-wrap gap-4">
            <a href="#products" className="bg-primary text-white px-8 py-4 rounded-full font-semibold hover:bg-primary/90 transition-all flex items-center gap-2 shadow-lg shadow-primary/20">
              Shop Collection <ArrowRight className="w-4 h-4" />
            </a>
          </div>
          <p className="mt-8 text-sm font-medium text-gray-400" dir="rtl">مختصين بأعلى جودة أقلام ذكية</p>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <ModelViewer />
        </motion.div>
      </section>

      {/* Featured Products */}
      <section id="products" className="py-24 bg-gray-50 border-y border-gray-100 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 font-display">Remax Audio Series</h2>
            <p className="text-gray-500 max-w-2xl mx-auto">Experience pristine sound quality with our curated selection of original Remax headphones and earbuds.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {products.map((product, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white rounded-3xl p-6 shadow-xl shadow-gray-200/40 border border-gray-100 group"
              >
                <div className="aspect-square bg-gray-50 rounded-2xl mb-6 overflow-hidden relative flex items-center justify-center p-8">
                  <img 
                    src={product.img} 
                    alt={product.name} 
                    className="w-full h-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="text-xs font-bold text-primary mb-2 uppercase tracking-wider">{product.category}</div>
                <h3 className="text-xl font-bold mb-2">{product.name}</h3>
                <p className="text-sm text-gray-500 mb-6">{product.desc}</p>
                <button className="w-full py-3 rounded-xl bg-gray-900 text-white font-medium hover:bg-primary transition-colors">
                  View Details
                </button>
              </motion.div>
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
            <p className="text-gray-500 max-w-2xl mx-auto">Our flagship specialty. Precision smart pens, tablet accessories, and tablets to power how you work and create.</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {gearProducts.map((product, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-gray-50 rounded-3xl p-6 border border-gray-100 hover:border-primary/30 hover:shadow-xl hover:shadow-gray-200/40 transition-all group"
              >
                <div className="aspect-square bg-white rounded-2xl mb-6 overflow-hidden relative flex items-center justify-center p-8">
                  <img 
                    src={product.img} 
                    alt={product.name} 
                    className="w-full h-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="text-xs font-bold text-primary mb-2 uppercase tracking-wider">{product.category}</div>
                <h3 className="text-xl font-bold mb-2">{product.name}</h3>
                <p className="text-sm text-gray-500 mb-6">{product.desc}</p>
                <button className="w-full py-3 rounded-xl bg-gray-900 text-white font-medium hover:bg-primary transition-colors">
                  View Details
                </button>
              </motion.div>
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
    </div>
  );
}
