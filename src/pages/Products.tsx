import { LiquidButton } from "@/components/ui/liquid-glass-button";
import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import AnimateIn from "@/components/AnimateIn";
import { ArrowRight } from "lucide-react";

import productBrochure  from "@/assets/product-brochure.jpg";
import productPackaging from "@/assets/product-packaging.jpg";
import productBooks     from "@/assets/product-books.jpg";
import productCatalog   from "@/assets/product-catalog.jpg";
import productCarrybags from "@/assets/product-carrybags.jpg";
import productLeaflets  from "@/assets/product-leaflets.jpg";
import productFolders   from "@/assets/product-folders.jpg";

const allProducts = [
  { name: "Brochures",         desc: "Tri-fold, bi-fold, and custom brochures with premium paper and finishing.",          img: productBrochure,  category: "Marketing" },
  { name: "Leaflets & Flyers", desc: "Eye-catching promotional leaflets and flyers for campaigns and events.",             img: productLeaflets,  category: "Marketing" },
  { name: "Coupons",           desc: "Security-printed coupons and vouchers with numbering and coding.",                   img: productLeaflets,  category: "Marketing" },
  { name: "Marketing Material",desc: "POS displays, standees, danglers, and promotional print materials.",                 img: productLeaflets,  category: "Marketing" },
  { name: "Catalogs",          desc: "Product and service catalogs with high-quality imagery and binding.",                img: productCatalog,   category: "Corporate" },
  { name: "Books",             desc: "Hardcover and softcover books with professional printing and binding.",              img: productBooks,     category: "Corporate" },
  { name: "Annual Reports",    desc: "Premium annual reports with high-end finishing and binding.",                        img: productFolders,   category: "Corporate" },
  { name: "Corporate Folders", desc: "Presentation folders with custom pockets and premium finishing.",                    img: productFolders,   category: "Corporate" },
  { name: "Stationery",        desc: "Business cards, letterheads, envelopes, and corporate stationery.",                 img: productCatalog,   category: "Corporate" },
  { name: "Packaging",         desc: "Custom packaging boxes, cartons, and premium gift packaging solutions.",            img: productPackaging, category: "Packaging" },
  { name: "Carry Bags",        desc: "Branded paper carry bags with custom printing and finishing.",                      img: productCarrybags, category: "Packaging" },
  { name: "Answer Sheets",     desc: "OMR answer sheets and exam materials with precise printing.",                       img: productBrochure,  category: "Educational" },
];

const filters = ["All", "Marketing", "Corporate", "Packaging", "Educational"];

const Products = () => {
  const [active, setActive] = useState("All");
  const filtered = active === "All" ? allProducts : allProducts.filter(p => p.category === active);

  return (
    <div>
      {/* Hero */}
      <section className="relative bg-ink py-32 lg:py-44 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-ink/80 to-ink" />
        <div className="relative z-10 container mx-auto px-4 lg:px-8 text-center">
          <motion.p className="section-label mb-5" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}>
            Products
          </motion.p>
          <motion.div className="w-12 h-1 bg-brand mx-auto mb-6" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.6, delay: 0.3 }} />
          <motion.h1 className="text-white mb-5" initial={{ opacity: 0, y: 32 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.3, ease: [0.25, 0.1, 0.25, 1] }}>
            Product Catalog
          </motion.h1>
          <motion.p className="text-white/55 max-w-xl mx-auto text-lg leading-relaxed" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.5 }}>
            Explore our complete range of premium printing solutions.
          </motion.p>
        </div>
      </section>

      {/* Catalog */}
      <section className="py-24 lg:py-32 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          {/* Filters */}
          <AnimateIn className="flex flex-wrap gap-2 mb-14 justify-center">
            {filters.map(f => (
              <button
                key={f}
                onClick={() => setActive(f)}
                className={`px-6 py-2.5 text-sm font-semibold transition-all duration-200 ${
                  active === f
                    ? "bg-brand text-white"
                    : "bg-transparent border border-ink/15 text-ink/60 hover:border-brand hover:text-brand"
                }`}
              >
                {f}
              </button>
            ))}
          </AnimateIn>

          <motion.div
            key={active}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-ink/8"
            initial="hidden"
            animate="visible"
            variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.06 } } }}
          >
            {filtered.map((p, i) => (
              <motion.div
                key={p.name}
                variants={{ hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.25, 0.1, 0.25, 1], delay: i * 0.05 } } }}
                className="bg-white group"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img src={p.img} alt={p.name} className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105" />
                </div>
                <div className="p-7">
                  <span className="section-label">{p.category}</span>
                  <h3 className="font-extrabold text-xl text-ink mt-2 mb-2">{p.name}</h3>
                  <p className="text-sm text-ink/50 mb-5 leading-relaxed">{p.desc}</p>
                  <Link to="/contact">
                    <button className="inline-flex items-center gap-2 text-sm font-bold text-ink hover:text-brand transition-colors duration-200 group/btn">
                      Request Quote
                      <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover/btn:translate-x-1" />
                    </button>
                  </Link>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* PDF Catalog CTA */}
          <AnimateIn className="mt-16 py-12 px-8 border border-ink/10 bg-mist text-center">
            <span className="section-label block mb-3">Full Catalog</span>
            <h3 className="font-extrabold text-2xl text-ink mb-3">Need complete specifications?</h3>
            <p className="text-sm text-ink/50 mb-7 max-w-md mx-auto leading-relaxed">
              Contact us for a detailed PDF catalog with full specs and pricing.
            </p>
            <Link to="/contact">
              <LiquidButton color="red" size="default" textClass="text-white font-bold">Request PDF Catalog</LiquidButton>
            </Link>
          </AnimateIn>
        </div>
      </section>
    </div>
  );
};

export default Products;
