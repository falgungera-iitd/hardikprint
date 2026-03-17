import { motion } from "framer-motion";
import { ReactNode } from "react";

type Variant = "fadeUp" | "scaleIn" | "fadeIn" | "slideLeft" | "slideRight";

const variantMap = {
  fadeUp:     { hidden: { opacity: 0, y: 40 },    visible: { opacity: 1, y: 0 } },
  scaleIn:    { hidden: { opacity: 0, scale: 0.93 }, visible: { opacity: 1, scale: 1 } },
  fadeIn:     { hidden: { opacity: 0 },            visible: { opacity: 1 } },
  slideLeft:  { hidden: { opacity: 0, x: -48 },   visible: { opacity: 1, x: 0 } },
  slideRight: { hidden: { opacity: 0, x: 48 },    visible: { opacity: 1, x: 0 } },
};

interface Props {
  children: ReactNode;
  variant?: Variant;
  delay?: number;
  duration?: number;
  className?: string;
}

const AnimateIn = ({ children, variant = "fadeUp", delay = 0, duration = 0.7, className }: Props) => (
  <motion.div
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, margin: "-60px" }}
    variants={variantMap[variant]}
    transition={{ duration, ease: [0.25, 0.1, 0.25, 1], delay }}
    className={className}
  >
    {children}
  </motion.div>
);

export default AnimateIn;
