import { LiquidButton } from "@/components/ui/liquid-glass-button";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Clock, Shield, Phone, MessageCircle, Loader2 } from "lucide-react";
import { supabase } from "@/lib/supabase";

interface Props {
  source?: string;
}

const QuoteForm = ({ source = "contact_page" }: Props) => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "", mobile: "", company: "", email: "",
    product: "", quantity: "", paperType: "", timeline: "", message: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.mobile.trim()) e.mobile = "Mobile number is required";
    else if (!/^[+]?[\d\s-]{8,15}$/.test(form.mobile.trim())) e.mobile = "Enter a valid mobile number";
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Enter a valid email";
    if (form.name.length > 100) e.name = "Name too long";
    if (form.message.length > 2000) e.message = "Message too long";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    setSubmitError(null);

    const { error } = await supabase.from("leads").insert({
      name: form.name.trim(),
      mobile: form.mobile.trim(),
      company: form.company.trim() || null,
      email: form.email.trim() || null,
      product: form.product.trim() || null,
      quantity: form.quantity.trim() || null,
      paper_type: form.paperType.trim() || null,
      timeline: form.timeline.trim() || null,
      message: form.message.trim() || null,
      source,
    });

    setLoading(false);

    if (error) {
      console.error("Supabase insert error:", error);
      setSubmitError("Something went wrong. Please try again or contact us directly.");
      return;
    }

    navigate("/thank-you");
  };

  const update = (key: string, value: string) => {
    setForm(p => ({ ...p, [key]: value }));
    if (errors[key]) setErrors(p => ({ ...p, [key]: "" }));
  };

  const fieldClass = "rounded-none border-ink/20 focus-visible:ring-brand focus-visible:border-brand text-ink placeholder:text-ink/40";

  return (
    <div className="bg-white border border-ink/10 p-8 lg:p-10">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-ink mb-1.5">Full Name *</label>
            <Input value={form.name} onChange={e => update("name", e.target.value)} placeholder="Your full name" className={fieldClass} maxLength={100} />
            {errors.name && <p className="text-xs text-brand mt-1">{errors.name}</p>}
          </div>
          <div>
            <label className="block text-sm font-semibold text-ink mb-1.5">Mobile Number *</label>
            <Input value={form.mobile} onChange={e => update("mobile", e.target.value)} placeholder="+91 98765 43210" className={fieldClass} maxLength={15} />
            {errors.mobile && <p className="text-xs text-brand mt-1">{errors.mobile}</p>}
          </div>
          <div>
            <label className="block text-sm font-semibold text-ink mb-1.5">Company Name</label>
            <Input value={form.company} onChange={e => update("company", e.target.value)} placeholder="Your company" className={fieldClass} maxLength={100} />
          </div>
          <div>
            <label className="block text-sm font-semibold text-ink mb-1.5">Email</label>
            <Input value={form.email} onChange={e => update("email", e.target.value)} placeholder="email@company.com" className={fieldClass} maxLength={255} type="email" />
            {errors.email && <p className="text-xs text-brand mt-1">{errors.email}</p>}
          </div>
          <div>
            <label className="block text-sm font-semibold text-ink mb-1.5">Product Requirement</label>
            <Input value={form.product} onChange={e => update("product", e.target.value)} placeholder="e.g. Brochures, Catalogs" className={fieldClass} maxLength={200} />
          </div>
          <div>
            <label className="block text-sm font-semibold text-ink mb-1.5">Quantity</label>
            <Input value={form.quantity} onChange={e => update("quantity", e.target.value)} placeholder="e.g. 5,000 pcs" className={fieldClass} maxLength={50} />
          </div>
          <div>
            <label className="block text-sm font-semibold text-ink mb-1.5">Paper Type</label>
            <Input value={form.paperType} onChange={e => update("paperType", e.target.value)} placeholder="e.g. Art Card 300 GSM" className={fieldClass} maxLength={100} />
          </div>
          <div>
            <label className="block text-sm font-semibold text-ink mb-1.5">Timeline / Delivery Date</label>
            <Input value={form.timeline} onChange={e => update("timeline", e.target.value)} placeholder="e.g. 2 weeks" className={fieldClass} maxLength={50} />
          </div>
        </div>
        <div>
          <label className="block text-sm font-semibold text-ink mb-1.5">Project Details</label>
          <Textarea value={form.message} onChange={e => update("message", e.target.value)} placeholder="Tell us about your printing needs..." rows={4} className={`${fieldClass} resize-none`} maxLength={2000} />
          {errors.message && <p className="text-xs text-brand mt-1">{errors.message}</p>}
        </div>

        {submitError && (
          <p className="text-sm text-brand bg-brand/5 border border-brand/30 px-4 py-3">
            {submitError}
          </p>
        )}

        <LiquidButton type="submit" color="red" size="xl" disabled={loading} className="w-full disabled:opacity-60 disabled:cursor-not-allowed" textClass="text-white font-bold text-base">
          {loading ? (
            <><Loader2 className="w-4 h-4 animate-spin" /> Sending…</>
          ) : (
            "Get a Custom Quote"
          )}
        </LiquidButton>
      </form>

      <div className="mt-6 flex flex-wrap items-center justify-center gap-6 text-xs text-ink/50">
        <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" /> Response within 24 hours</span>
        <span className="flex items-center gap-1.5"><Shield className="w-3.5 h-3.5" /> Your info is secure</span>
      </div>

      <div className="mt-5 flex gap-3 justify-center">
        <a href="tel:+918168331550">
          <button className="btn-outline text-xs px-5 py-2.5">
            <Phone className="w-3.5 h-3.5" /> Call Now
          </button>
        </a>
        <a href="https://wa.me/918168331550" target="_blank" rel="noopener noreferrer">
          <button className="btn-outline text-xs px-5 py-2.5">
            <MessageCircle className="w-3.5 h-3.5" /> WhatsApp
          </button>
        </a>
      </div>
    </div>
  );
};

export default QuoteForm;
