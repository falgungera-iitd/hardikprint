import { LiquidButton } from "@/components/ui/liquid-glass-button";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import AnimateIn from "@/components/AnimateIn";
import { Award, CheckCircle, Cog, Users, ArrowRight } from "lucide-react";
import facility from "@/assets/facility.jpg";
import heroPrinting from "@/assets/hero-printing.jpg";
import productsShowcase from "@/assets/products-showcase.jpg";

const values = [
  { icon: Award, title: "Quality First", desc: "Every print undergoes rigorous quality checks before delivery." },
  { icon: Cog, title: "German Technology", desc: "State-of-the-art machinery for precision and consistency." },
  { icon: Users, title: "Client Focus", desc: "We treat every project as a partnership, not a transaction." },
  { icon: CheckCircle, title: "Reliability", desc: "On-time delivery and dependable communication, always." },
];

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};
const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] } },
};

const About = () => (
  <div>
    {/* Hero */}
    <section className="relative bg-ink py-32 lg:py-44 overflow-hidden">
      <div className="absolute inset-0">
        <img src={facility} alt="Facility" className="w-full h-full object-cover opacity-15" />
        <div className="absolute inset-0 bg-ink/75" />
      </div>
      <div className="relative z-10 container mx-auto px-4 lg:px-8 text-center">
        <motion.p className="section-label mb-5" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}>
          About Us
        </motion.p>
        <motion.div className="w-12 h-1 bg-brand mx-auto mb-6" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.6, delay: 0.3 }} />
        <motion.h1 className="text-white mb-5" initial={{ opacity: 0, y: 32 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.3, ease: [0.25, 0.1, 0.25, 1] }}>
          A Legacy of Precision
        </motion.h1>
        <motion.p className="text-white/55 max-w-xl mx-auto text-lg leading-relaxed" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.5 }}>
          Built on quality, reliability, and 20+ years of printing excellence.
        </motion.p>
      </div>
    </section>

    {/* Story */}
    <section className="py-24 lg:py-32 bg-white">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <AnimateIn variant="slideLeft">
            <div className="space-y-6">
              <span className="section-label">Our Story</span>
              <div className="divider-red" />
              <h2 className="text-ink">Printing Excellence,<br />End to End.</h2>
              <p className="text-ink/60 leading-relaxed text-base">
                Founded over two decades ago, Hardikprint has grown from a small printing outfit into one of the most trusted names in the B2B printing industry. Our journey has been defined by an unwavering commitment to quality, precision, and client satisfaction.
              </p>
              <p className="text-ink/60 leading-relaxed text-base">
                We invested early in advanced precision printing machinery — a decision that set us apart and allowed us to deliver print quality that businesses across industries now rely on for their most critical materials.
              </p>
              <p className="text-ink/60 leading-relaxed text-base">
                Today, Hardikprint serves over 100 clients across corporate, education, FMCG, healthcare, and retail — delivering brochures, catalogs, packaging, books, and more with consistent quality and reliability.
              </p>
            </div>
          </AnimateIn>
          <AnimateIn variant="scaleIn" delay={0.15}>
            <div className="overflow-hidden aspect-[4/3]">
              <img src={facility} alt="Printing facility" className="w-full h-full object-cover" />
            </div>
          </AnimateIn>
        </div>
      </div>
    </section>

    {/* Values */}
    <section className="py-24 lg:py-32 bg-mist">
      <div className="container mx-auto px-4 lg:px-8">
        <AnimateIn className="mb-14 text-center max-w-2xl mx-auto">
          <span className="section-label block mb-3">Values</span>
          <h2 className="text-ink">What Drives Us</h2>
          <p className="text-ink/50 mt-4 leading-relaxed text-base">
            Our mission is simple: deliver the highest quality print solutions with reliability, precision, and care.
          </p>
        </AnimateIn>
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-ink/8"
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          {values.map(v => (
            <motion.div
              key={v.title}
              variants={fadeUp}
              className="bg-white p-8 lg:p-10 text-center group hover:bg-mist transition-colors duration-300"
            >
              <div className="w-12 h-12 bg-brand/10 flex items-center justify-center mx-auto mb-5 group-hover:bg-brand/15 transition-colors">
                <v.icon className="w-6 h-6 text-brand" />
              </div>
              <h3 className="font-extrabold text-base text-ink mb-3">{v.title}</h3>
              <p className="text-sm text-ink/50 leading-relaxed">{v.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>

    {/* Gallery */}
    <section className="py-24 lg:py-32 bg-white">
      <div className="container mx-auto px-4 lg:px-8">
        <AnimateIn className="mb-14 max-w-2xl">
          <span className="section-label block mb-3">Facility</span>
          <h2 className="text-ink">Our Facility & Work</h2>
          <p className="text-ink/50 mt-4 leading-relaxed text-base">
            A glimpse into our production capability and the quality we deliver.
          </p>
        </AnimateIn>
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-4"
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
        >
          {[heroPrinting, productsShowcase, facility].map((img, i) => (
            <motion.div
              key={i}
              variants={{ hidden: { opacity: 0, scale: 0.92 }, visible: { opacity: 1, scale: 1, transition: { duration: 0.7, ease: [0.25, 0.1, 0.25, 1], delay: i * 0.1 } } }}
              className="overflow-hidden aspect-[4/3] group"
            >
              <img src={img} alt="Facility" className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105" />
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
        <h2 className="text-white mb-5">Partner with Us</h2>
        <p className="text-white/70 max-w-lg mx-auto mb-10 leading-relaxed text-base">
          Experience the Hardikprint difference — premium quality, reliable service, and decades of expertise.
        </p>
        <Link to="/contact">
          <LiquidButton color="white" size="lg" textClass="text-brand font-extrabold">
            Get in Touch <ArrowRight className="w-4 h-4" />
          </LiquidButton>
        </Link>
      </AnimateIn>
    </section>
  </div>
);

export default About;
