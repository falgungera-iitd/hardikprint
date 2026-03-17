import { LiquidButton } from "@/components/ui/liquid-glass-button";
import { Link } from "react-router-dom";
import { CheckCircle, Phone, MessageCircle } from "lucide-react";

const ThankYou = () => (
  <div className="min-h-[70vh] flex items-center justify-center bg-white">
    <div className="container mx-auto px-4 max-w-lg text-center space-y-6 py-20">
      <div className="w-16 h-16 bg-brand flex items-center justify-center mx-auto">
        <CheckCircle className="w-8 h-8 text-white" />
      </div>
      <div className="w-12 h-1 bg-brand mx-auto" />
      <h1 className="text-ink">Thank You!</h1>
      <p className="text-ink/60 leading-relaxed text-base">
        Our team will review your requirements and get back to you within{" "}
        <strong className="text-ink font-bold">24 hours</strong> with a detailed quote.
      </p>
      <p className="text-sm text-ink/40">For urgent requirements, contact us directly:</p>
      <div className="flex gap-3 justify-center mb-8">
        <a href="tel:+918168331550">
          <LiquidButton color="glass" size="sm" textClass="text-ink font-bold">
            <Phone className="w-4 h-4" /> Call Now
          </LiquidButton>
        </a>
        <a href="https://wa.me/918168331550" target="_blank" rel="noopener noreferrer">
          <LiquidButton color="green" size="sm" textClass="text-white font-bold">
            <MessageCircle className="w-4 h-4" /> WhatsApp
          </LiquidButton>
        </a>
      </div>
      <Link to="/">
        <LiquidButton color="red" size="default" textClass="text-white font-bold">Back to Home</LiquidButton>
      </Link>
    </div>
  </div>
);

export default ThankYou;
