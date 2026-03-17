import { Link } from "react-router-dom";
import { Phone, Mail, MapPin } from "lucide-react";

const Footer = () => (
  <footer className="bg-ink text-white">
    <div className="container mx-auto px-4 lg:px-8 py-16 lg:py-20">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">

        {/* Brand */}
        <div className="space-y-5">
          <div className="flex items-center gap-2.5">
            <div className="bg-white p-0.5 shrink-0 rounded-full flex items-center justify-center w-16 h-16">
              <img src="/logo_res.png" alt="Hardikprint" className="h-12 w-12 object-contain" />
            </div>
            <div>
              <p className="font-extrabold text-sm text-white">Hardikprint</p>
              <p className="text-xs text-white/40">Premium Print Solutions</p>
            </div>
          </div>
          <p className="text-sm text-white/55 leading-relaxed">
            Premium B2B printing solutions in Delhi NCR backed by 20+ years of expertise. Precision machinery, quality materials, reliable delivery.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-bold text-xs tracking-[0.15em] uppercase text-white/40 mb-5">Quick Links</h4>
          <div className="flex flex-col gap-3">
            {[
              { label: "Home", to: "/" },
              { label: "About Us", to: "/about" },
              { label: "Products", to: "/products" },
              { label: "Contact", to: "/contact" },
            ].map(l => (
              <Link key={l.to} to={l.to} className="text-sm text-white/55 hover:text-brand transition-colors">
                {l.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Legal */}
        <div>
          <h4 className="font-bold text-xs tracking-[0.15em] uppercase text-white/40 mb-5">Legal</h4>
          <div className="flex flex-col gap-3">
            {[
              { label: "Privacy Policy", to: "/privacy" },
              { label: "Terms of Service", to: "/terms" },
              { label: "Cookie Policy", to: "/cookies" },
            ].map(l => (
              <Link key={l.to} to={l.to} className="text-sm text-white/55 hover:text-brand transition-colors">
                {l.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-bold text-xs tracking-[0.15em] uppercase text-white/40 mb-5">Contact</h4>
          <div className="flex flex-col gap-3.5">
            <a href="tel:+918168331550" className="flex items-start gap-2.5 text-sm text-white/55 hover:text-brand transition-colors">
              <Phone className="w-4 h-4 mt-0.5 shrink-0" />+91 81683 31550
            </a>
            <a href="mailto:hardikprint@gmail.com" className="flex items-start gap-2.5 text-sm text-white/55 hover:text-brand transition-colors">
              <Mail className="w-4 h-4 mt-0.5 shrink-0" />hardikprint@gmail.com
            </a>
            <div className="flex items-start gap-2.5 text-sm text-white/55">
              <MapPin className="w-4 h-4 mt-0.5 shrink-0" />
              <span>Okhla Industrial Area, Phase II,<br />New Delhi, India - 110020</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div className="border-t border-white/8">
      <div className="container mx-auto px-4 lg:px-8 py-5 flex flex-col md:flex-row items-center justify-between gap-3">
        <p className="text-xs text-white/30">© {new Date().getFullYear()} Hardikprint. All rights reserved.</p>
        <p className="text-xs text-white/20">Premium Printing Solutions Since 2004</p>
      </div>
    </div>
  </footer>
);

export default Footer;
