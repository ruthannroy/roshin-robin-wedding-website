"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { weddingConfig as config } from "@/app/wedding-config";

type TimeLeft = { days: number; hours: number; minutes: number; seconds: number };

function calculate(): TimeLeft {
  const difference = Math.max(0, new Date(config.dateTimeISO).getTime() - Date.now());
  return {
    days: Math.floor(difference / 86400000),
    hours: Math.floor((difference / 3600000) % 24),
    minutes: Math.floor((difference / 60000) % 60),
    seconds: Math.floor((difference / 1000) % 60),
  };
}

export default function Countdown() {
  const [time, setTime] = useState<TimeLeft | null>(null);

  useEffect(() => {
    setTime(calculate());
    const timer = window.setInterval(() => setTime(calculate()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="grid grid-cols-4 gap-2 sm:gap-5" aria-label="Countdown to the wedding">
      {(Object.keys(time || { days: 0, hours: 0, minutes: 0, seconds: 0 }) as (keyof TimeLeft)[]).map(
        (unit) => (
          <div key={unit} className="countdown-cell">
            <AnimatePresence mode="popLayout">
              <motion.span
                key={time?.[unit] ?? 0}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="relative z-10 block font-serif text-3xl text-forest sm:text-6xl"
              >
                {String(time?.[unit] ?? 0).padStart(2, "0")}
              </motion.span>
            </AnimatePresence>
            <span className="mt-2 block font-sans text-[8px] uppercase tracking-[0.2em] text-ink/45 sm:text-[10px]">
              {unit}
            </span>
          </div>
        ),
      )}
    </div>
  );
}
