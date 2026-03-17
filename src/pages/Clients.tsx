import { LiquidButton } from "@/components/ui/liquid-glass-button";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import AnimateIn from "@/components/AnimateIn";
import { ArrowRight, Quote } from "lucide-react";

const testimonials = [
  { name: "Rajesh Sharma",  company: "ABC Corp",         text: "Hardikprint has been our printing partner for over 5 years. The quality and reliability are unmatched." },
  { name: "Priya Mehta",    company: "XYZ Industries",   text: "Their German machinery delivers print quality that consistently exceeds our expectations." },
  { name: "Vikram Singh",   company: "Global Retail Ltd", text: "From packaging to catalogs, Hardikprint handles everything with precision and professionalism." },
];

const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.08 } } };
const fadeUp  = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] } } };

const Clients = () => (
  <div>
    {/* Hero */}
    <section className="relative bg-ink py-32 lg:py-44 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-ink/80 to-ink" />
      <div className="relative z-10 container mx-auto px-4 lg:px-8 text-center">
        <motion.p className="section-label mb-5" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}>
          Our Clients
        </motion.p>
        <motion.div className="w-12 h-1 bg-brand mx-auto mb-6" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.6, delay: 0.3 }} />
        <motion.h1 className="text-white mb-5" initial={{ opacity: 0, y: 32 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.3 }}>
          Trusted Partners
        </motion.h1>
        <motion.p className="text-white/55 max-w-xl mx-auto text-lg leading-relaxed" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.5 }}>
          Trusted by 100+ businesses for premium print quality and reliable service.
        </motion.p>
      </div>
    </section>

    {/* Logo Grid */}
    <section className="py-24 lg:py-32 bg-white">
      <div className="container mx-auto px-4 lg:px-8">
        <AnimateIn className="mb-14">
          <span className="section-label block mb-3">Who We Serve</span>
          <h2 className="text-ink">100+ Businesses Across India</h2>
          <p className="text-ink/50 mt-3 leading-relaxed text-base max-w-xl">
            We are proud to serve businesses across corporate, education, healthcare, retail, and FMCG industries.
          </p>
        </AnimateIn>
        <motion.div
          className="grid grid-cols-3 md:grid-cols-5 lg:grid-cols-6 gap-3 lg:gap-4"
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {Array.from({ length: 18 }).map((_, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              className="border border-ink/10 h-20 flex items-center justify-center hover:border-brand/30 transition-colors duration-300"
            >
              <span className="text-xs font-medium text-ink/20">Client {i + 1}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>

    {/* Testimonials */}
    <section className="py-24 lg:py-32 bg-mist">
      <div className="container mx-auto px-4 lg:px-8">
        <AnimateIn className="mb-14 text-center max-w-xl mx-auto">
          <span className="section-label block mb-3">Testimonials</span>
          <h2 className="text-ink">What Our Clients Say</h2>
        </AnimateIn>
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-px bg-ink/8"
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {testimonials.map(t => (
            <motion.div key={t.name} variants={fadeUp} className="bg-white p-8 lg:p-10 group hover:bg-mist transition-colors duration-300">
              <Quote className="w-8 h-8 text-brand/20 mb-5 group-hover:text-brand/30 transition-colors" />
              <p className="text-sm text-ink/60 leading-relaxed mb-6">"{t.text}"</p>
              <div className="border-t border-ink/8 pt-5">
                <div className="w-6 h-0.5 bg-brand mb-3" />
                <p className="font-bold text-sm text-ink">{t.name}</p>
                <p className="text-xs text-ink/40 mt-0.5">{t.company}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>

    {/* CTA */}
    <section className="py-24 bg-brand relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.05] pointer-events-none select-none flex items-end justify-end overflow-hidden">
        <span className="font-extrabold text-[22rem] text-white leading-none -mb-16 -mr-8">H</span>
      </div>
      <AnimateIn className="container mx-auto px-4 lg:px-8 text-center relative z-10">
        <h2 className="text-white mb-5">Become Our Next Success Story</h2>
        <p className="text-white/70 max-w-lg mx-auto mb-10 leading-relaxed text-base">
          Join 100+ businesses that trust Hardikprint for their printing needs.
        </p>
        <Link to="/contact">
          <LiquidButton color="white" size="lg" textClass="text-brand font-extrabold">
            Get Started <ArrowRight className="w-4 h-4" />
          </LiquidButton>
        </Link>
      </AnimateIn>
    </section>
  </div>
);

export default Clients;
