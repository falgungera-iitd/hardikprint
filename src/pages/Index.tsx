import { useState, useEffect } from "react";
import { LiquidButton } from "@/components/ui/liquid-glass-button";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import AnimateIn from "@/components/AnimateIn";
import MiniContactForm from "@/components/MiniContactForm";
import {
  Award, Cog, FileText, Package, Truck, Users, Shield, Clock,
  CheckCircle, Printer, Layers, ArrowRight, Phone, X,
} from "lucide-react";

import heroPrinting from "@/assets/hero-printing.jpg";
import productsShowcase from "@/assets/products-showcase.jpg";
import facility from "@/assets/facility.jpg";
import productBrochure from "@/assets/product-brochure.jpg";
import productPackaging from "@/assets/product-packaging.jpg";
import productBooks from "@/assets/product-books.jpg";
import productCatalog from "@/assets/product-catalog.jpg";
import productCarrybags from "@/assets/product-carrybags.jpg";
import productLeaflets from "@/assets/product-leaflets.jpg";
import productFolders from "@/assets/product-folders.jpg";

const stats = [
  { value: "20+", label: "Years Experience" },
  { value: "100+", label: "Clients Served" },
  { value: "E2E", label: "End-to-End Solutions" },
  { value: "German", label: "Precision Machinery" },
];

const whyChoose = [
  { icon: Cog, title: "Precision Printing Technology", desc: "State-of-the-art machinery ensures unmatched precision and color consistency in every print run." },
  { icon: Printer, title: "Precision Printing & Finishing", desc: "Advanced calibration and finishing techniques deliver flawless output every time." },
  { icon: FileText, title: "Premium Paper Quality", desc: "We source only the finest paper materials to ensure your prints look and feel exceptional." },
  { icon: Layers, title: "End-to-End Solutions", desc: "From design consultation to final delivery, we handle every aspect of your printing needs." },
  { icon: Truck, title: "Reliable Delivery Timelines", desc: "Systematic production planning ensures on-time delivery, every time." },
  { icon: Package, title: "Bulk & Custom Orders", desc: "Whether 500 or 500,000 units, we scale to meet your requirements with consistent quality." },
];

const products = [
  { name: "Brochures", img: productBrochure },
  { name: "Leaflets & Flyers", img: productLeaflets },
  { name: "Catalogs", img: productCatalog },
  { name: "Packaging", img: productPackaging },
  { name: "Books", img: productBooks },
  { name: "Carry Bags", img: productCarrybags },
  { name: "Annual Reports", img: productFolders },
  { name: "Corporate Folders", img: productFolders },
];

const processSteps = [
  { step: "01", title: "Consultation", desc: "Understanding your requirements and objectives" },
  { step: "02", title: "Requirement Discussion", desc: "Defining specifications, paper, and finishing" },
  { step: "03", title: "Design / Pre-Press", desc: "Artwork preparation and color proofing" },
  { step: "04", title: "Precision Printing", desc: "Production on advanced precision machinery" },
  { step: "05", title: "Finishing & Packaging", desc: "Professional finishing and quality checks" },
  { step: "06", title: "Delivery", desc: "On-time dispatch and delivery" },
];

const guarantees = [
  { icon: Shield, text: "Premium Print Quality" },
  { icon: FileText, text: "High-Grade Paper Materials" },
  { icon: CheckCircle, text: "Precision Finishing" },
  { icon: Clock, text: "On-Time Commitment" },
  { icon: Users, text: "Reliable Communication" },
  { icon: Award, text: "Quality-First Process" },
];

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] } },
};

const Index = () => {
  const [showPopup, setShowPopup] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setShowPopup(true), 10000);
    return () => clearTimeout(t);
  }, []);

  return (
    <div>
      {/* Timed Popup */}
      <AnimatePresence>
        {showPopup && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-ink/40 backdrop-blur-md p-4"
          >
            <motion.div
              initial={{ scale: 0.95, y: 16, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
              className="glass max-w-sm w-full p-8 relative"
            >
              <button onClick={() => setShowPopup(false)} className="absolute top-4 right-4 text-ink/30 hover:text-ink">
                <X className="w-5 h-5" />
              </button>
              <div className="w-2 h-10 bg-brand mb-5" />
              <h3 className="text-xl font-extrabold text-ink mb-1">Let's get in touch</h3>
              <p className="text-sm text-ink/50 mb-6 leading-relaxed">Leave your details and we'll reach out in the next few hours.</p>
              <MiniContactForm source="homepage_popup" onSuccess={() => setShowPopup(false)} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Hero ── */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-white">
        <div className="absolute inset-0">
          <img
            src={heroPrinting}
            alt="Premium printing machinery"
            className="w-full h-full object-cover opacity-10"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-white via-white/90 to-white/30" />
        </div>

        <div className="relative z-10 container mx-auto px-4 lg:px-8 py-28 lg:py-36">
          <div className="max-w-3xl">
            <motion.p
              className="section-label mb-6"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              Hardikprint — B2B Print Solutions
            </motion.p>

            <motion.h1
              className="text-ink mb-6"
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
            >
              Print.<br />
              <span className="text-brand">Precise.</span><br />
              Premium.
            </motion.h1>

            <motion.p
              className="text-ink/60 text-lg max-w-md leading-relaxed mb-10"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
            >
              Two decades of ink, craft, and trust. End-to-end printing solutions using advanced precision machinery for businesses that demand the best.
            </motion.p>

            <motion.div
              className="flex flex-wrap gap-4"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.55 }}
            >
              <Link to="/contact">
                <LiquidButton size="lg" className="text-ink font-bold text-sm px-8">
                  Start a Project <ArrowRight className="w-4 h-4" />
                </LiquidButton>
              </Link>
              <Link to="/products">
                <LiquidButton size="lg" className="text-ink font-bold text-sm px-8">
                  Explore Products
                </LiquidButton>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Stats ── */}
      <section className="bg-brand">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            className="grid grid-cols-2 lg:grid-cols-4"
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {stats.map(s => (
              <motion.div
                key={s.label}
                variants={fadeUp}
                className="text-center py-10 px-6 border-l border-white/15 first:border-l-0"
              >
                <p className="text-4xl lg:text-5xl font-extrabold text-white leading-none mb-1">{s.value}</p>
                <p className="text-xs font-medium tracking-[0.15em] uppercase text-white/60">{s.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Story ── */}
      <section className="py-24 lg:py-32 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            <AnimateIn variant="slideLeft">
              <div className="space-y-6">
                <span className="section-label">Who We Are</span>
                <div className="divider-red" />
                <h2 className="text-ink">Printing excellence,<br />end to end.</h2>
                <p className="text-ink/60 leading-relaxed text-base">
                  Founded over two decades ago, Hardikprint has grown into one of the most trusted names in B2B printing. Advanced precision machinery, premium materials, and a relentless focus on quality — every project, every time.
                </p>
                <div className="space-y-2.5 pt-1">
                  {[
                    "Advanced Precision Printing Machinery",
                    "100+ Business Clients Served",
                    "End-to-End Project Execution",
                  ].map(item => (
                    <div key={item} className="flex items-center gap-3">
                      <div className="w-4 h-4 bg-brand flex items-center justify-center shrink-0">
                        <div className="w-1.5 h-1.5 bg-white" />
                      </div>
                      <span className="text-sm text-ink/65">{item}</span>
                    </div>
                  ))}
                </div>
                <Link to="/about" className="inline-flex items-center gap-2 text-sm font-bold text-brand hover:gap-3 transition-all duration-200 pt-1">
                  Our Story <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </AnimateIn>

            <AnimateIn variant="scaleIn" delay={0.15}>
              <div className="relative overflow-hidden aspect-[4/3]">
                <img src={facility} alt="Hardikprint facility" className="w-full h-full object-cover" />
              </div>
            </AnimateIn>
          </div>
        </div>
      </section>

      {/* ── Products ── */}
      <section className="py-24 lg:py-32 bg-mist">
        <div className="container mx-auto px-4 lg:px-8">
          <AnimateIn>
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
              <div>
                <span className="section-label block mb-3">What We Print</span>
                <h2 className="text-ink">Our Product Range</h2>
              </div>
              <Link to="/products" className="flex items-center gap-2 text-sm font-bold text-ink/40 hover:text-brand transition-colors shrink-0">
                View All Products <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </AnimateIn>

          <motion.div
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3"
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
          >
            {products.map(p => (
              <motion.div
                key={p.name}
                variants={fadeUp}
                className="group relative overflow-hidden cursor-default"
              >
                <div className="aspect-square overflow-hidden">
                  <img
                    src={p.img}
                    alt={p.name}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-transparent" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <div className="w-5 h-0.5 bg-brand mb-2" />
                  <h3 className="font-bold text-sm text-white">{p.name}</h3>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Why Choose ── */}
      <section className="py-24 lg:py-32 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <AnimateIn className="mb-14 max-w-2xl">
            <span className="section-label block mb-3">Why Us</span>
            <h2 className="text-ink">Built on quality,<br />precision, and trust.</h2>
          </AnimateIn>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-ink/8"
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
          >
            {whyChoose.map(c => (
              <motion.div
                key={c.title}
                variants={fadeUp}
                className="bg-white p-8 lg:p-10 group hover:bg-mist transition-colors duration-300"
              >
                <div className="w-10 h-10 bg-brand/10 flex items-center justify-center mb-6 group-hover:bg-brand/15 transition-colors">
                  <c.icon className="w-5 h-5 text-brand" />
                </div>
                <h3 className="font-extrabold text-base text-ink mb-3">{c.title}</h3>
                <p className="text-sm text-ink/50 leading-relaxed">{c.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Technology ── */}
      <section className="py-24 lg:py-32 bg-ink">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            <AnimateIn variant="scaleIn">
              <div className="relative overflow-hidden aspect-[4/3]">
                <img src={productsShowcase} alt="Print products showcase" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/30 to-transparent" />
              </div>
            </AnimateIn>

            <AnimateIn variant="slideRight" delay={0.15}>
              <div className="space-y-6">
                <span className="section-label">Technology</span>
                <div className="divider-red" />
                <h2 className="text-white">State-of-the-Art<br />German Printing</h2>
                <p className="text-white/55 leading-relaxed text-base">
                  Our investment in advanced precision printing machinery means every job — regardless of scale — is executed with precision color calibration, consistent output, and professional finishing.
                </p>
                <div className="space-y-3 pt-1">
                  {[
                    "Advanced precision machinery",
                    "Precision color calibration",
                    "High-quality, consistent output",
                    "Professional finishing",
                    "Bulk & custom order capability",
                  ].map(b => (
                    <div key={b} className="flex items-center gap-3">
                      <div className="w-4 h-4 bg-brand flex items-center justify-center shrink-0">
                        <div className="w-1.5 h-1.5 bg-white" />
                      </div>
                      <span className="text-sm text-white/65">{b}</span>
                    </div>
                  ))}
                </div>
                <Link to="/contact" className="mt-8 inline-block">
                  <LiquidButton color="red" size="default" textClass="text-white font-bold">Request a Quote <ArrowRight className="w-4 h-4" /></LiquidButton>
                </Link>
              </div>
            </AnimateIn>
          </div>
        </div>
      </section>

      {/* ── Process ── */}
      <section className="py-24 lg:py-32 bg-mist">
        <div className="container mx-auto px-4 lg:px-8">
          <AnimateIn className="mb-14 max-w-2xl">
            <span className="section-label block mb-3">How We Work</span>
            <h2 className="text-ink">From brief<br />to delivery.</h2>
          </AnimateIn>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border border-ink/10"
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
          >
            {processSteps.map(s => (
              <motion.div
                key={s.step}
                variants={fadeUp}
                className="p-8 lg:p-10 border-b border-r border-ink/10 bg-white group hover:bg-mist transition-colors duration-300"
              >
                <span className="text-5xl font-extrabold text-brand/15 group-hover:text-brand/25 transition-colors duration-300">
                  {s.step}
                </span>
                <h3 className="font-extrabold text-base text-ink mt-5 mb-2">{s.title}</h3>
                <p className="text-sm text-ink/50 leading-relaxed">{s.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>



      {/* ── Quality Guarantees ── */}
      <section className="py-20 bg-mist">
        <div className="container mx-auto px-4 lg:px-8">
          <AnimateIn className="mb-12 max-w-xl">
            <span className="section-label block mb-3">Our Promise</span>
            <h2 className="text-ink">Quality you can count on.</h2>
          </AnimateIn>

          <motion.div
            className="grid grid-cols-2 md:grid-cols-3 gap-px bg-ink/8"
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {guarantees.map(g => (
              <motion.div
                key={g.text}
                variants={fadeUp}
                className="flex items-center gap-3 py-6 px-7 bg-white hover:bg-mist transition-colors duration-300"
              >
                <g.icon className="w-5 h-5 text-brand shrink-0" />
                <span className="text-sm text-ink/70 font-semibold">{g.text}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Quote Form ── */}
      <section id="quote" className="py-24 lg:py-32 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
            <AnimateIn variant="slideLeft">
              <div className="space-y-6">
                <span className="section-label">Get Started</span>
                <div className="divider-red" />
                <h2 className="text-ink">Request a<br />Custom Quote</h2>
                <p className="text-ink/60 leading-relaxed text-base max-w-sm">
                  Tell us about your project. Our team will respond within 24 hours with a detailed, competitive quote.
                </p>
                <div className="space-y-3.5 pt-1">
                  {[
                    { icon: Clock, text: "Response within 24 hours" },
                    { icon: Shield, text: "Your information is secure" },
                    { icon: CheckCircle, text: "No commitment required" },
                  ].map(({ icon: Icon, text }) => (
                    <div key={text} className="flex items-center gap-3">
                      <Icon className="w-5 h-5 text-brand shrink-0" />
                      <span className="text-sm text-ink/60">{text}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-6 overflow-hidden aspect-[4/3]">
                  <img src={productsShowcase} alt="Our work" className="w-full h-full object-cover" />
                </div>
              </div>
            </AnimateIn>

            <AnimateIn variant="slideRight" delay={0.15}>
              <MiniContactForm source="homepage_form" />
            </AnimateIn>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-24 bg-brand relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.05] pointer-events-none select-none flex items-end justify-end overflow-hidden">
          <span className="font-extrabold text-[22rem] text-white leading-none -mb-16 -mr-8">H</span>
        </div>
        <AnimateIn className="container mx-auto px-4 lg:px-8 text-center relative z-10">
          <h2 className="text-white mb-5">Ready to print with confidence?</h2>
          <p className="text-white/70 max-w-xl mx-auto mb-10 leading-relaxed text-base">
            Partner with Hardikprint for premium printing, reliable service, and end-to-end execution.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/contact">
              <LiquidButton color="white" size="lg" textClass="text-brand font-extrabold">Request a Quote</LiquidButton>
            </Link>
            <a href="tel:+918168331550">
              <LiquidButton color="glass" size="lg" textClass="text-white font-bold"><Phone className="w-4 h-4" /> Call Now</LiquidButton>
            </a>
          </div>
        </AnimateIn>
      </section>
    </div>
  );
};

export default Index;
