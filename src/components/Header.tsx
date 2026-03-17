import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";

import { LiquidButton } from "@/components/ui/liquid-glass-button";

const navLinks = [
  { label: "Home", to: "/" },
  { label: "About Us", to: "/about" },
  { label: "Products", to: "/products" },
  { label: "Contact", to: "/contact" },
];

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setMobileOpen(false), [location]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled
        ? "glass shadow-sm border-b-0"
        : "bg-white/90 border-b border-ink/8"
        }`}
      style={isScrolled ? {} : { backdropFilter: "blur(8px)", WebkitBackdropFilter: "blur(8px)" }}
    >
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between py-3">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-3">
            <img src="/logo_res.png" alt="Hardikprint" className="h-16 w-auto object-contain" />
            <div className="flex flex-col leading-tight">
              <span className="font-extrabold text-lg text-ink tracking-tight">Hardikprint</span>
              <span className="text-[10px] text-ink/60 font-medium whitespace-nowrap">Premium Print Solutions</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map(l => (
              <Link
                key={l.to}
                to={l.to}
                className={`text-sm font-medium transition-colors duration-200 ${location.pathname === l.to
                  ? "text-brand font-semibold"
                  : "text-ink/60 hover:text-ink"
                  }`}
              >
                {l.label}
              </Link>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <Link to="/contact">
              <LiquidButton size="sm" className="text-ink font-bold text-xs px-5">
                Get a Quote
              </LiquidButton>
            </Link>
          </div>

          {/* Mobile */}
          <div className="flex lg:hidden items-center gap-3">
            <Link to="/contact">
              <LiquidButton size="sm" className="text-ink font-bold text-xs px-4">
                Quote
              </LiquidButton>
            </Link>
            <button onClick={() => setMobileOpen(!mobileOpen)} className="p-1.5 text-ink">
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden glass border-t border-white/30">
          <div className="container mx-auto px-4 py-3 flex flex-col">
            {navLinks.map(l => (
              <Link
                key={l.to}
                to={l.to}
                className={`py-3 px-2 text-sm font-medium border-b border-ink/5 transition-colors ${location.pathname === l.to ? "text-brand font-semibold" : "text-ink/60 hover:text-ink"
                  }`}
              >
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
