"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useEffect, useState } from "react";
import { weddingConfig as config } from "@/app/wedding-config";

export default function Gallery() {
  const [active, setActive] = useState<number | null>(null);
  const total = config.gallery.length;
  const previous = () => setActive((current) => (current === null ? null : (current - 1 + total) % total));
  const next = () => setActive((current) => (current === null ? null : (current + 1) % total));

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (active === null) return;
      if (event.key === "Escape") setActive(null);
      if (event.key === "ArrowLeft") previous();
      if (event.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  return (
    <>
      <div className="gallery-grid">
        {config.gallery.map((photo, index) => (
          <motion.button
            key={photo.src}
            type="button"
            onClick={() => setActive(index)}
            className={`gallery-item gallery-item-${index + 1}`}
            whileTap={{ scale: 0.98 }}
            aria-label={`Open photo ${index + 1}: ${photo.alt}`}
          >
            <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 768px) 90vw, 45vw" className="object-cover" />
            <span className="absolute inset-0 bg-gradient-to-t from-forest/30 to-transparent opacity-30 transition-opacity hover:opacity-10" />
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {active !== null && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0b1713]/95 p-4 backdrop-blur-lg"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
            role="dialog"
            aria-modal="true"
            aria-label="Photo gallery lightbox"
          >
            <button className="lightbox-close" onClick={() => setActive(null)} aria-label="Close gallery">
              <X size={21} />
            </button>
            <button className="lightbox-nav left-3 sm:left-8" onClick={(e) => { e.stopPropagation(); previous(); }} aria-label="Previous photo">
              <ChevronLeft />
            </button>
            <motion.div
              key={active}
              className="relative h-[78vh] w-[88vw] max-w-5xl"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              onClick={(e) => e.stopPropagation()}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              onDragEnd={(_, info) => (info.offset.x > 80 ? previous() : info.offset.x < -80 ? next() : undefined)}
            >
              <Image
                src={config.gallery[active].src}
                alt={config.gallery[active].alt}
                fill
                priority
                sizes="90vw"
                className="object-contain"
              />
            </motion.div>
            <button className="lightbox-nav right-3 sm:right-8" onClick={(e) => { e.stopPropagation(); next(); }} aria-label="Next photo">
              <ChevronRight />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
