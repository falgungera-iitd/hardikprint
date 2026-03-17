import { useState, useEffect } from "react";
import { X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import MiniContactForm from "./MiniContactForm";

const ExitIntentPopup = () => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    let shown = false;
    const handler = (e: MouseEvent) => {
      if (e.clientY < 10 && !shown) {
        shown = true;
        setShow(true);
      }
    };
    document.addEventListener("mouseleave", handler);
    return () => document.removeEventListener("mouseleave", handler);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-ink/40 backdrop-blur-md p-4"
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 16 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
            className="glass max-w-sm w-full p-8 relative"
          >
            <button
              onClick={() => setShow(false)}
              className="absolute top-4 right-4 text-ink/30 hover:text-ink transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="w-2 h-10 bg-brand mb-5" />
            <h3 className="text-xl font-extrabold text-ink mb-1">
              Let's get in touch
            </h3>
            <p className="text-sm text-ink/50 mb-6 leading-relaxed">
              Leave your details and we'll reach out in the next few hours.
            </p>

            <MiniContactForm source="exit_intent" onSuccess={() => setShow(false)} />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ExitIntentPopup;
