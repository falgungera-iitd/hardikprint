import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Phone, MessageCircle, Loader2 } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { LiquidButton } from "@/components/ui/liquid-glass-button";

interface Props {
  source?: string;
  onSuccess?: () => void;
}

const GlassInput = ({ children }: { children: React.ReactNode }) => (
  <div className="glass-input">{children}</div>
);

const MiniContactForm = ({ source = "popup", onSuccess }: Props) => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", mobile: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.mobile.trim()) e.mobile = "Mobile number is required";
    else if (!/^[+]?[\d\s-]{8,15}$/.test(form.mobile.trim())) e.mobile = "Enter a valid number";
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
      source,
    });
    setLoading(false);
    if (error) {
      console.error("Supabase insert error:", error);
      setSubmitError("Something went wrong. Please try again.");
      return;
    }
    onSuccess?.();
    navigate("/thank-you");
  };

  const update = (key: string, value: string) => {
    setForm(p => ({ ...p, [key]: value }));
    if (errors[key]) setErrors(p => ({ ...p, [key]: "" }));
  };

  return (
    <div>
      <form onSubmit={handleSubmit} className="space-y-3">
        <div>
          <GlassInput>
            <input
              value={form.name}
              onChange={e => update("name", e.target.value)}
              placeholder="Your name"
              className="w-full bg-transparent text-sm px-4 py-3 focus:outline-none text-ink placeholder:text-ink/40"
              maxLength={100}
            />
          </GlassInput>
          {errors.name && <p className="text-xs text-brand mt-1">{errors.name}</p>}
        </div>
        <div>
          <GlassInput>
            <input
              value={form.mobile}
              onChange={e => update("mobile", e.target.value)}
              placeholder="Mobile number"
              className="w-full bg-transparent text-sm px-4 py-3 focus:outline-none text-ink placeholder:text-ink/40"
              maxLength={15}
            />
          </GlassInput>
          {errors.mobile && <p className="text-xs text-brand mt-1">{errors.mobile}</p>}
        </div>

        {submitError && (
          <p className="text-xs text-brand bg-brand/5 border border-brand/20 px-3 py-2">
            {submitError}
          </p>
        )}

        <LiquidButton
          type="submit"
          color="red"
          size="lg"
          disabled={loading}
          className="w-full disabled:opacity-60 disabled:cursor-not-allowed"
          textClass="text-white font-bold"
        >
          {loading ? <><Loader2 className="w-4 h-4 animate-spin" /> Sending…</> : "We'll Reach Out Shortly"}
        </LiquidButton>
      </form>

      <p className="text-xs text-ink/40 text-center mt-3">
        We'll reach out in the next few hours.
      </p>

      <div className="flex gap-3 mt-4">
        <a href="tel:+918168331550" className="flex-1">
          <LiquidButton color="glass" size="sm" className="w-full" textClass="text-ink font-bold">
            <Phone className="w-3.5 h-3.5" /> Call Now
          </LiquidButton>
        </a>
        <a href="https://wa.me/918168331550" target="_blank" rel="noopener noreferrer" className="flex-1">
          <LiquidButton color="green" size="sm" className="w-full" textClass="text-white font-bold">
            <MessageCircle className="w-3.5 h-3.5" /> Text on WhatsApp
          </LiquidButton>
        </a>
      </div>
    </div>
  );
};

export default MiniContactForm;
