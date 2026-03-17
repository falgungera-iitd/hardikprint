import { MessageCircle } from "lucide-react";
import { LiquidButton } from "@/components/ui/liquid-glass-button";

const FloatingWidget = () => (
  <div className="fixed bottom-6 right-6 z-40">
    <a
      href="https://wa.me/918168331550?text=Hi%2C%20I%27m%20interested%20in%20your%20printing%20services."
      target="_blank"
      rel="noopener noreferrer"
    >
      <LiquidButton color="green" size="icon" className="group w-auto px-0 has-[span:not(:empty)]:px-5" textClass="text-white font-semibold text-sm">
        <div className="w-14 h-14 flex items-center justify-center shrink-0">
          <MessageCircle className="w-6 h-6 text-white" />
        </div>
        <span className="hidden group-hover:inline whitespace-nowrap pr-2 text-white font-semibold text-sm">
          Chat on WhatsApp
        </span>
      </LiquidButton>
    </a>
  </div>
);

export default FloatingWidget;
