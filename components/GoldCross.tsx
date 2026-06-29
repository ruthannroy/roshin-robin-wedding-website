"use client";

import { motion } from "framer-motion";

export default function GoldCross({ className = "" }: { className?: string }) {
  return (
    <motion.div
      aria-hidden="true"
      className={`cross-mark ${className}`}
      initial={{ opacity: 0, scale: 0.75 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
    >
      <span className="cross-vertical" />
      <span className="cross-horizontal" />
      <span className="cross-shine" />
    </motion.div>
  );
}
