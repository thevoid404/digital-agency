'use client';

import { useRef } from 'react';
import dynamic from 'next/dynamic';
import { SITE } from '@/lib/constants';

// Dynamically import GSAP animator to keep it client-only and out of SSR
const HeroGSAP = dynamic(() => import('@/components/animations/HeroGSAP'), { ssr: false });

const HEADLINE_WORDS = ['We Build', 'Digital', 'Experiences', 'That Convert.'];

const METRICS = [
  { value: '150+', label: 'Projects' },
  { value: '98%', label: 'Satisfaction' },
  { value: '12+', label: 'Years' },
  { value: '40+', label: 'Experts' },
];

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <section
      ref={sectionRef}
      id="hero"
      data-hero="section"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden gradient-hero-bg noise-overlay"
      aria-label="Hero — premium digital agency"
    >
      {/* ── Background Video Layer ────────────────────────────────────── */}
      <video
        autoPlay
        muted
        loop
        playsInline
        src="/myvedio.mp4"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 w-full h-full object-cover z-0"
      />

      {/* ── Dark Overlay for Contrast & Legibility ──────────────────────── */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-black/60 backdrop-blur-sm z-0"
      />

      {/* ── Decorative background orbs ─────────────────────────────────── */}
      <div
        data-hero="orb-1"
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 -left-40 w-[700px] h-[700px] rounded-full z-0"
        style={{
          background:
            'radial-gradient(ellipse at center, hsl(258 80% 56% / 0.12) 0%, transparent 70%)',
          filter: 'blur(40px)',
        }}
      />
      <div
        data-hero="orb-2"
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-20 -right-20 w-[600px] h-[600px] rounded-full z-0"
        style={{
          background:
            'radial-gradient(ellipse at center, hsl(185 80% 42% / 0.1) 0%, transparent 70%)',
          filter: 'blur(40px)',
        }}
      />

      {/* ── Grid overlay ──────────────────────────────────────────────── */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          backgroundImage:
            'linear-gradient(hsl(0 0% 100% / 0.025) 1px, transparent 1px), linear-gradient(90deg, hsl(0 0% 100% / 0.025) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
          maskImage: 'radial-gradient(ellipse 80% 60% at 50% 50%, black 40%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 80% 60% at 50% 50%, black 40%, transparent 100%)',
        }}
      />

      {/* ── Main content ──────────────────────────────────────────────── */}
      <div
        data-hero="content"
        className="relative z-10 flex flex-col items-center text-center px-6 pt-28 pb-16 max-w-5xl mx-auto"
      >
        {/* Badge pill */}
        <div
          data-hero="badge"
          className="mb-8 inline-flex items-center gap-2 glass rounded-full px-4 py-2 opacity-0"
        >
          <span
            className="w-2 h-2 rounded-full animate-pulse"
            style={{ background: 'hsl(185 80% 52%)' }}
            aria-hidden="true"
          />
          <span className="text-xs font-semibold tracking-widest uppercase text-[hsl(185_80%_58%)]">
            Premium Digital Agency
          </span>
        </div>

        {/* Headline */}
        <h1
          data-hero="headline"
          className="font-display text-hero font-black text-white mb-6 overflow-hidden"
        >
          {HEADLINE_WORDS.map((word, i) => (
            <span key={i} className="block overflow-hidden leading-none">
              <span
                className={`word inline-block select-none cursor-grab active:cursor-grabbing ${
                  i === 2 ? 'gradient-brand-text' : ''
                }`}
                style={{ display: 'inline-block' }}
              >
                {word}
              </span>
            </span>
          ))}
        </h1>

        {/* Sub-headline */}
        <p
          data-hero="sub"
          className="max-w-2xl text-lg md:text-xl text-[hsl(215_16%_70%)] leading-relaxed mb-10 opacity-0"
        >
          {SITE.description} We partner with ambitious companies to craft scalable software,
          AI-powered systems, and stunning digital products.
        </p>

        {/* CTA buttons */}
        <div
          data-hero="cta"
          className="flex flex-col sm:flex-row items-center gap-4 mb-16"
        >
          <a
            id="hero-cta-primary"
            href="#contact"
            className="btn btn-primary text-base px-8 py-4 min-w-[200px]"
          >
            <span>Start Your Project</span>
            <ArrowRightIcon />
          </a>
          <a
            id="hero-cta-secondary"
            href="#work"
            className="btn btn-secondary text-base px-8 py-4 min-w-[200px]"
          >
            View Our Work
          </a>
        </div>

        {/* Metrics strip */}
        <div
          data-hero="metrics"
          role="list"
          aria-label="Agency metrics"
          className="grid grid-cols-2 sm:grid-cols-4 gap-px w-full max-w-lg border border-white/8 rounded-2xl overflow-hidden glass"
        >
          {METRICS.map((m) => (
            <div
              key={m.label}
              role="listitem"
              className="flex flex-col items-center justify-center px-4 py-5 opacity-0"
            >
              <span className="font-display font-bold text-2xl gradient-brand-text">
                {m.value}
              </span>
              <span className="text-xs text-[hsl(215_16%_60%)] mt-0.5 uppercase tracking-widest">
                {m.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* ── Scroll indicator ──────────────────────────────────────────── */}
      <div
        data-hero="scroll-indicator"
        aria-hidden="true"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-0"
      >
        <span className="text-[10px] uppercase tracking-widest text-[hsl(215_16%_50%)]">
          Scroll
        </span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-[hsl(258_80%_56%/0.6)] to-transparent" />
      </div>

      {/* ── GSAP animator (client-only, no SSR) ──────────────────────── */}
      <HeroGSAP containerRef={sectionRef} />
    </section>
  );
}

/* ── Icons ──────────────────────────────────────────────────────────────────── */
function ArrowRightIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M3 8h10M9 4l4 4-4 4" />
    </svg>
  );
}
