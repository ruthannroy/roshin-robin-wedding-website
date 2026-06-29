"use client";

import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  CalendarDays,
  ChevronDown,
  Church,
  Clock3,
  Heart,
  MapPin,
  Music2,
  Pause,
  Play,
  Sparkles,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { weddingConfig as config } from "@/app/wedding-config";
import Countdown from "./Countdown";
import Gallery from "./Gallery";
import GoldCross from "./GoldCross";
import Reveal from "./Reveal";
import ScratchCard from "./ScratchCard";

const particles = Array.from({ length: 30 }, (_, index) => index);
const ambientPetals = Array.from({ length: 14 }, (_, index) => index);

function Atmosphere({ dark = false }: { dark?: boolean }) {
  return (
    <div className="atmosphere" aria-hidden="true">
      <div className={`aurora ${dark ? "aurora-dark" : ""}`} />
      <div className="light-ray ray-one" />
      <div className="light-ray ray-two" />
      <div className="light-ray ray-three" />
      {particles.map((particle) => (
        <i
          key={particle}
          className="dust-particle"
          style={
            {
              "--x": `${4 + ((particle * 37) % 92)}%`,
              "--y": `${3 + ((particle * 53) % 94)}%`,
              "--delay": `${(particle % 9) * -0.7}s`,
              "--duration": `${6 + (particle % 6)}s`,
              "--size": `${2 + (particle % 4)}px`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}

function FloatingPetals() {
  return (
    <div className="petal-field" aria-hidden="true">
      {ambientPetals.map((petal) => (
        <i
          key={petal}
          className="ambient-petal"
          style={
            {
              "--petal-x": `${3 + ((petal * 29) % 94)}%`,
              "--petal-delay": `${petal * -1.8}s`,
              "--petal-duration": `${13 + (petal % 7)}s`,
              "--petal-scale": `${0.55 + (petal % 4) * 0.18}`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}

export default function WeddingExperience() {
  const [opened, setOpened] = useState(false);
  const [opening, setOpening] = useState(false);
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const portraitRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const { scrollYProgress: portraitProgress } = useScroll({
    target: portraitRef,
    offset: ["start end", "end start"],
  });
  const heroImageY = useTransform(heroProgress, [0, 1], ["0%", reduceMotion ? "0%" : "16%"]);
  const heroCopyY = useTransform(heroProgress, [0, 1], ["0%", reduceMotion ? "0%" : "42%"]);
  const heroOpacity = useTransform(heroProgress, [0, 0.72], [1, 0]);
  const portraitY = useTransform(
    portraitProgress,
    [0, 1],
    reduceMotion ? ["0%", "0%"] : ["-7%", "7%"],
  );

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const sync = () => setPlaying(!audio.paused);
    audio.addEventListener("play", sync);
    audio.addEventListener("pause", sync);
    return () => {
      audio.removeEventListener("play", sync);
      audio.removeEventListener("pause", sync);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = opened ? "" : "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [opened]);

  const enter = async () => {
    setOpening(true);
    window.setTimeout(() => setOpened(true), 1650);
    try {
      if (audioRef.current) {
        audioRef.current.volume = 0;
        await audioRef.current.play();
        let volume = 0;
        const fade = window.setInterval(() => {
          volume = Math.min(0.42, volume + 0.035);
          if (audioRef.current) audioRef.current.volume = volume;
          if (volume >= 0.42) window.clearInterval(fade);
        }, 100);
      }
    } catch {
      setPlaying(false);
    }
  };

  const toggleMusic = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) await audio.play();
    else audio.pause();
  };

  return (
    <main className="wedding-shell">
      <audio ref={audioRef} src={config.audio} preload="metadata" loop />
      <FloatingPetals />

      <AnimatePresence>
        {!opened && (
          <motion.section
            className="invitation-gate"
            exit={{ opacity: 0, scale: 1.04 }}
            transition={{ duration: 1.1, ease: [0.76, 0, 0.24, 1] }}
          >
            <Image
              src="/images/couple-tower.jpg"
              alt=""
              fill
              priority
              sizes="100vw"
              className="gate-photo"
            />
            <div className="gate-vignette" />
            <Atmosphere dark />
            <div className="gate-copy">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.2, delay: 0.2 }}
              >
                <GoldCross className="mx-auto mb-7 scale-75 sm:scale-100" />
                <p className="gate-verse">“{config.bibleVerse.text}”</p>
                <p className="gate-reference">{config.bibleVerse.reference}</p>
              </motion.div>

              <motion.div
                className={`envelope-scene ${opening ? "is-opening" : ""}`}
                initial={{ opacity: 0, y: 35, rotateX: 8 }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                transition={{ duration: 1.2, delay: 0.65, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="envelope-letter">
                  <span className="letter-kicker">The wedding of</span>
                  <strong>Roshin</strong>
                  <em>&</em>
                  <strong>Robin</strong>
                </div>
                <div className="envelope-back" />
                <div className="envelope-pocket" />
                <div className="envelope-flap" />
                <motion.button
                  onClick={enter}
                  className="wax-seal"
                  whileTap={{ scale: 0.92 }}
                  aria-label="Open wedding invitation"
                >
                  <span>R</span><i>&</i><span>R</span>
                </motion.button>
              </motion.div>
              <motion.p
                className="open-caption"
                animate={{ opacity: [0.45, 1, 0.45] }}
                transition={{ duration: 2.4, repeat: Infinity }}
              >
                Touch the seal to open
              </motion.p>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      <section ref={heroRef} className="cinematic-hero">
        <motion.div className="hero-photo-wrap" style={{ y: heroImageY }}>
          <Image
            src={config.heroImage}
            alt={`${config.bride} and ${config.groom}`}
            fill
            priority
            sizes="100vw"
            className="hero-photo"
          />
        </motion.div>
        <div className="hero-film" />
        <Atmosphere dark />
        <motion.div className="hero-copy" style={{ y: heroCopyY, opacity: heroOpacity }}>
          <motion.p
            className="chapter-label"
            initial={{ opacity: 0, letterSpacing: "0.2em" }}
            animate={{ opacity: 1, letterSpacing: "0.48em" }}
            transition={{ duration: 1.4 }}
          >
            By the grace of God
          </motion.p>
          <h1 className="hero-names">
            <span className="foil-text">Roshin</span>
            <em>&</em>
            <span className="foil-text">Robin</span>
          </h1>
          <div className="hero-date-lockup">
            <span>27</span><i />
            <span>July</span><i />
            <span>2026</span>
          </div>
          <p className="hero-subtitle">We invite you into the beginning of our forever</p>
        </motion.div>
        <motion.div
          className="hero-scroll"
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2.2 }}
        >
          <span>Scroll to enter our story</span>
          <ChevronDown size={18} />
        </motion.div>
      </section>

      <section className="invitation-chapter">
        <Atmosphere />
        <div className="paper-grain" />
        <div className="invitation-editorial">
          <Reveal className="invitation-number">I</Reveal>
          <Reveal className="invitation-copy">
            <p className="chapter-label text-champagne">Together with our families</p>
            <h2 className="editorial-title">
              A sacred promise,<br />
              <span className="foil-text">beautifully begun.</span>
            </h2>
            <div className="gilded-rule"><Heart size={11} fill="currentColor" /></div>
            <p className="invitation-message">{config.invitation}</p>
            <p className="signature">With love, Roshin & Robin</p>
          </Reveal>
          <Reveal className="invitation-photo-card" delay={0.12}>
            <div className="photo-frame-outer">
              <div className="photo-frame-inner">
                <Image
                  src="/images/couple-walk.jpg"
                  alt="Roshin and Robin walking together"
                  fill
                  sizes="(max-width: 900px) 80vw, 36vw"
                  className="object-cover"
                />
              </div>
              <span className="frame-caption">Dubai · Our beginning</span>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="reveal-chapter">
        <Image
          src="/images/couple-steps.jpg"
          alt=""
          fill
          sizes="100vw"
          className="reveal-bg"
        />
        <div className="reveal-overlay" />
        <Atmosphere dark />
        <div className="reveal-layout">
          <Reveal className="reveal-heading">
            <p className="chapter-label text-champagne">A date written in gold</p>
            <h2>One little secret<br />before forever.</h2>
            <p>Brush away the gold to reveal the day that changes everything.</p>
          </Reveal>
          <Reveal className="scratch-stage" delay={0.12}>
            <span className="scratch-halo" />
            <ScratchCard />
          </Reveal>
        </div>
      </section>

      <section className="countdown-chapter">
        <Atmosphere />
        <div className="countdown-orbit orbit-one" />
        <div className="countdown-orbit orbit-two" />
        <div className="countdown-content">
          <Reveal>
            <Sparkles className="mx-auto mb-5 text-champagne" size={22} strokeWidth={1.2} />
            <p className="chapter-label text-sage">Every heartbeat brings us closer</p>
            <h2 className="editorial-title mt-5">Until we say <span className="foil-text">“I do”</span></h2>
          </Reveal>
          <Reveal className="countdown-glass" delay={0.1}>
            <Countdown />
          </Reveal>
          <Reveal className="countdown-note" delay={0.18}>
            <span>Monday</span><i /><span>Eleven in the morning</span><i /><span>Chennithala</span>
          </Reveal>
        </div>
      </section>

      <section className="story-chapter">
        <div className="story-sticky">
          <Image
            src="/images/couple-wings.jpg"
            alt=""
            fill
            sizes="100vw"
            className="object-cover"
          />
          <div className="story-photo-wash" />
          <div className="story-sticky-copy">
            <p className="chapter-label text-champagne">Chapter by chapter</p>
            <h2>Written<br />in grace.</h2>
          </div>
        </div>
        <div className="story-cards">
          {config.story.map((item, index) => (
            <Reveal key={item.title} className="story-glass-card" delay={index * 0.06}>
              <span className="story-index">0{index + 1}</span>
              <p className="chapter-label text-champagne">{item.year}</p>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
              <i className="story-card-cross">✦</i>
            </Reveal>
          ))}
        </div>
      </section>

      <section ref={portraitRef} className="portrait-chapter">
        <motion.div className="portrait-image" style={{ y: portraitY }}>
          <Image
            src="/images/couple-tower.jpg"
            alt="Roshin and Robin together"
            fill
            sizes="100vw"
            className="object-cover object-center"
          />
        </motion.div>
        <div className="portrait-film" />
        <Atmosphere dark />
        <Reveal className="portrait-quote">
          <p className="signature text-champagne">Forever looks beautiful</p>
          <blockquote>“I have found the one whom my soul loves.”</blockquote>
          <span>Song of Solomon 3:4</span>
        </Reveal>
      </section>

      <section className="gallery-chapter">
        <div className="gallery-heading">
          <Reveal>
            <p className="chapter-label text-sage">Fragments of our forever</p>
            <h2 className="editorial-title">A love seen<br /><span className="foil-text">in every frame.</span></h2>
          </Reveal>
          <Reveal className="gallery-intro" delay={0.1}>
            Four moments. One promise. Tap a photograph and linger with us awhile.
          </Reveal>
        </div>
        <Reveal className="gallery-stage">
          <Gallery />
        </Reveal>
      </section>

      <section className="details-chapter">
        <Atmosphere />
        <div className="details-scene">
          <Reveal className="details-heading">
            <p className="chapter-label text-champagne">The holy sacrament of marriage</p>
            <h2>Where our<br /><span className="foil-text">forever begins.</span></h2>
          </Reveal>
          <Reveal className="details-card" delay={0.1}>
            <div className="details-monogram">R<span>&</span>R</div>
            <div className="details-grid">
              <div className="detail-item"><CalendarDays /><span>Date</span><strong>{config.date}</strong></div>
              <div className="detail-item"><Clock3 /><span>Time</span><strong>{config.time}</strong></div>
              <div className="detail-item"><Church /><span>Holy Matrimony</span><strong>{config.venue}</strong><small>{config.locality}</small></div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="location-chapter">
        <Reveal className="map-card">
          <iframe
            src={config.mapEmbedUrl}
            title={`Map showing ${config.venue}`}
            className="absolute inset-0 h-full w-full border-0 grayscale-[30%] sepia-[10%]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
          <div className="map-wash" />
          <span className="map-location-pill"><MapPin size={14} /> Chennithala · Kerala</span>
        </Reveal>
        <Reveal className="location-copy" delay={0.08}>
          <span className="location-number">27</span>
          <p className="chapter-label text-sage">Come celebrate with us</p>
          <h2>Meet us at<br />the church.</h2>
          <p>{config.venue}, {config.locality}</p>
          <a href={config.mapUrl} target="_blank" rel="noreferrer" className="gold-button">
            <MapPin size={17} /> Get Directions
          </a>
        </Reveal>
      </section>

      <section className="blessing-chapter">
        <Image
          src="/images/couple-walk.jpg"
          alt=""
          fill
          sizes="100vw"
          className="blessing-photo"
        />
        <div className="blessing-wash" />
        <Atmosphere dark />
        <Reveal className="blessing-card">
          <GoldCross className="mx-auto mb-9" />
          <p className="chapter-label text-champagne">A prayer for our journey</p>
          <h2>{config.blessing}</h2>
          <div className="gilded-rule"><span>✦</span></div>
          <p className="signature text-champagne">Amen</p>
        </Reveal>
      </section>

      <footer className="cinematic-footer">
        <div className="footer-monogram">R<span>&</span>R</div>
        <p>{config.shortNames}</p>
        <span>Made with love · 27 July 2026</span>
      </footer>

      {opened && (
        <motion.button
          initial={{ opacity: 0, scale: 0, rotate: -30 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          onClick={toggleMusic}
          className="music-button"
          aria-label={playing ? "Pause background music" : "Play background music"}
        >
          {playing ? <Pause size={15} fill="currentColor" /> : <Play size={15} fill="currentColor" />}
          {playing && <span className="music-pulse" />}
          <Music2 className="music-note" size={12} />
        </motion.button>
      )}
    </main>
  );
}
