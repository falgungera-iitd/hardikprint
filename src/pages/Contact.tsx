import { LiquidButton } from "@/components/ui/liquid-glass-button";
import { motion } from "framer-motion";
import AnimateIn from "@/components/AnimateIn";
import QuoteForm from "@/components/QuoteForm";
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";

const contactInfo = [
  { icon: Phone, label: "Phone", value: "+91 81683 31550", href: "tel:+918168331550" },
  { icon: Mail, label: "Email", value: "hardikprint@gmail.com", href: "mailto:hardikprint@gmail.com" },
  { icon: MapPin, label: "Office", value: "Okhla Industrial Area, Phase II, New Delhi, India - 110020", href: undefined },
];

const Contact = () => (
  <div>
    {/* Hero */}
    <section className="relative bg-ink py-32 lg:py-44 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-ink/80 to-ink" />
      <div className="relative z-10 container mx-auto px-4 lg:px-8 text-center">
        <motion.p className="section-label mb-5" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}>
          Contact Us
        </motion.p>
        <motion.div className="w-12 h-1 bg-brand mx-auto mb-6" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.6, delay: 0.3 }} />
        <motion.h1 className="text-white mb-5" initial={{ opacity: 0, y: 32 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.3 }}>
          Let's Talk
        </motion.h1>
        <motion.p className="text-white/55 max-w-xl mx-auto text-lg leading-relaxed" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.5 }}>
          Ready to discuss your printing needs? Get in touch and receive a custom quote within 24 hours.
        </motion.p>
      </div>
    </section>

    <section className="py-24 lg:py-32 bg-white">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">

          {/* Contact Info */}
          <div className="lg:col-span-2 space-y-8">
            <AnimateIn variant="slideLeft">
              <div>
                <span className="section-label block mb-3">Get in Touch</span>
                <div className="divider-red mb-5" />
                <h2 className="text-ink mb-3">We'd love to<br />hear from you.</h2>
                <p className="text-ink/50 text-base leading-relaxed">Reach out through any of the channels below and our team will respond within 24 hours.</p>
              </div>
            </AnimateIn>

            <AnimateIn variant="slideLeft" delay={0.1}>
              <div className="space-y-3">
                {contactInfo.map(c => (
                  <div key={c.label} className="flex items-start gap-4 bg-mist p-4 border-l-2 border-brand">
                    <div className="w-9 h-9 bg-brand/10 flex items-center justify-center shrink-0">
                      <c.icon className="w-4 h-4 text-brand" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-ink/40 uppercase tracking-wider">{c.label}</p>
                      {c.href ? (
                        <a href={c.href} className="text-sm font-semibold text-ink hover:text-brand transition-colors">{c.value}</a>
                      ) : (
                        <p className="text-sm font-semibold text-ink">{c.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </AnimateIn>

            <AnimateIn variant="slideLeft" delay={0.15}>
              <div className="flex gap-3">
                <a href="tel:+918168331550">
                  <LiquidButton color="red" size="sm" textClass="text-white font-bold">
                    <Phone className="w-4 h-4" /> Call Now
                  </LiquidButton>
                </a>
                <a href="https://wa.me/918168331550" target="_blank" rel="noopener noreferrer">
                  <LiquidButton color="green" size="sm" textClass="text-white font-bold">
                    <MessageCircle className="w-4 h-4" /> WhatsApp
                  </LiquidButton>
                </a>
              </div>
            </AnimateIn>

            {/* Map placeholder */}
            <AnimateIn variant="slideLeft" delay={0.2}>
              <div className="border border-ink/10 h-48 bg-mist flex items-center justify-center">
                <span className="text-sm text-ink/30">Map — Okhla Industrial Area, Phase II, New Delhi</span>
              </div>
            </AnimateIn>
          </div>

          {/* Form */}
          <div className="lg:col-span-3">
            <AnimateIn variant="slideRight">
              <QuoteForm source="contact_page" />
            </AnimateIn>
          </div>
        </div>
      </div>
    </section>
  </div>
);

export default Contact;
