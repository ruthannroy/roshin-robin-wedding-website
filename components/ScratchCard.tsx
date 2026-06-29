"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { weddingConfig as config } from "@/app/wedding-config";

const petals = Array.from({ length: 28 }, (_, index) => index);

export default function ScratchCard() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const drawing = useRef(false);
  const lastProgressCheck = useRef(0);
  const [revealed, setRevealed] = useState(false);
  const [progress, setProgress] = useState(0);

  const playCelebrationChime = () => {
    try {
      const AudioContextClass = window.AudioContext ||
        (window as typeof window & { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const audioContext = new AudioContextClass();
      const gain = audioContext.createGain();
      gain.gain.setValueAtTime(0.0001, audioContext.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.08, audioContext.currentTime + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, audioContext.currentTime + 1.1);
      gain.connect(audioContext.destination);
      [523.25, 659.25, 783.99].forEach((frequency, index) => {
        const oscillator = audioContext.createOscillator();
        oscillator.type = "sine";
        oscillator.frequency.value = frequency;
        oscillator.connect(gain);
        oscillator.start(audioContext.currentTime + index * 0.12);
        oscillator.stop(audioContext.currentTime + 1.15);
      });
    } catch {
      // The visual celebration remains available if Web Audio is restricted.
    }
  };

  const paint = useCallback(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = container.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    canvas.style.width = `${rect.width}px`;
    canvas.style.height = `${rect.height}px`;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.scale(dpr, dpr);
    const gradient = ctx.createLinearGradient(0, 0, rect.width, rect.height);
    gradient.addColorStop(0, "#70501e");
    gradient.addColorStop(0.18, "#d0a95b");
    gradient.addColorStop(0.38, "#fff0b7");
    gradient.addColorStop(0.52, "#a7792d");
    gradient.addColorStop(0.72, "#e6c77e");
    gradient.addColorStop(1, "#76531d");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, rect.width, rect.height);
    ctx.globalCompositeOperation = "source-over";
    for (let i = 0; i < 850; i++) {
      const x = (i * 67) % rect.width;
      const y = (i * 113) % rect.height;
      ctx.fillStyle = i % 3 === 0 ? "rgba(255,255,255,.13)" : "rgba(69,38,5,.08)";
      ctx.fillRect(x, y, 1, 1);
    }
    ctx.fillStyle = "rgba(255,255,255,.88)";
    ctx.textAlign = "center";
    ctx.font = `600 12px Manrope, sans-serif`;
    ctx.letterSpacing = "3px";
    ctx.fillText("SCRATCH TO REVEAL", rect.width / 2, rect.height / 2 - 4);
    ctx.font = `italic 24px Georgia, serif`;
    ctx.fillText("our day", rect.width / 2, rect.height / 2 + 28);
  }, []);

  useEffect(() => {
    paint();
    window.addEventListener("resize", paint);
    return () => window.removeEventListener("resize", paint);
  }, [paint]);

  const scratch = (clientX: number, clientY: number) => {
    if (!drawing.current || revealed) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(clientX - rect.left, clientY - rect.top, 30, 0, Math.PI * 2);
    ctx.fill();

    const now = performance.now();
    if (now - lastProgressCheck.current < 120) return;
    lastProgressCheck.current = now;
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    let clear = 0;
    for (let i = 3; i < imageData.length; i += 40) if (imageData[i] === 0) clear++;
    const percent = Math.round((clear / (imageData.length / 40)) * 100);
    setProgress(Math.min(percent, 100));
    if (percent >= 60) {
      setRevealed(true);
      playCelebrationChime();
      if ("vibrate" in navigator) navigator.vibrate?.([30, 30, 60]);
    }
  };

  return (
    <div className="relative mx-auto w-full max-w-md">
      <div ref={containerRef} className="scratch-card">
        <div className="relative z-0 text-center">
          <p className="eyebrow text-champagne">Save our date</p>
          <p className="mt-5 font-serif text-4xl font-medium text-forest">{config.date}</p>
          <div className="mx-auto my-4 h-px w-20 bg-champagne/50" />
          <p className="font-sans text-sm tracking-[0.28em] text-ink/65">{config.time}</p>
        </div>
        <canvas
          ref={canvasRef}
          className={`absolute inset-0 z-10 touch-none rounded-[1.75rem] transition-opacity duration-700 ${
            revealed ? "pointer-events-none opacity-0" : "opacity-100"
          }`}
          onPointerDown={(event) => {
            drawing.current = true;
            event.currentTarget.setPointerCapture(event.pointerId);
            scratch(event.clientX, event.clientY);
          }}
          onPointerMove={(event) => scratch(event.clientX, event.clientY)}
          onPointerUp={() => (drawing.current = false)}
          onPointerCancel={() => (drawing.current = false)}
          aria-label="Scratch the gold surface to reveal the wedding date"
        />
      </div>
      {!revealed && (
        <p className="mt-4 text-center font-sans text-[10px] uppercase tracking-[0.2em] text-ink/45">
          {progress}% revealed · use your finger
        </p>
      )}
      <AnimatePresence>
        {revealed && (
          <div className="pointer-events-none absolute inset-0 overflow-visible" aria-hidden="true">
            {petals.map((petal) => {
              const angle = (petal / petals.length) * Math.PI * 2;
              const distance = 130 + (petal % 6) * 22;
              return (
                <motion.span
                  key={petal}
                  className={`absolute left-1/2 top-1/2 h-3 w-2 rounded-[100%_0_100%_0] ${
                    petal % 3 === 0 ? "bg-champagne" : petal % 3 === 1 ? "bg-white" : "bg-sage"
                  }`}
                  initial={{ x: 0, y: 0, opacity: 1, scale: 0 }}
                  animate={{
                    x: Math.cos(angle) * distance,
                    y: Math.sin(angle) * distance + 70,
                    opacity: 0,
                    rotate: petal * 80,
                    scale: [0, 1, 0.8],
                  }}
                  transition={{ duration: 1.8, delay: (petal % 5) * 0.04, ease: "easeOut" }}
                />
              );
            })}
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
