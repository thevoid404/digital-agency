'use client';

import { useRef } from 'react';
import dynamic from 'next/dynamic';

const AgencyIntroGSAP = dynamic(
  () => import('@/components/animations/AgencyIntroGSAP'),
  { ssr: false }
);

const INTRO_LINES = [
  "Great software doesn't start with code.",
  "It starts with your problem.",
];

const PILLARS = [
  {
    number: '01',
    title: 'Problem-Driven',
    body: "We don't sell technologies. We solve the business problems that keep you up at night — then select exactly the right stack to do it.",
  },
  {
    number: '02',
    title: 'Outcome-Focused',
    body: 'Every decision we make — architecture, UX, deployment strategy — traces back to a measurable business outcome. Vanity metrics are not our currency.',
  },
  {
    number: '03',
    title: 'Long-Term Partners',
    body: 'We build relationships alongside the software. Our average client engagement is 3+ years, because we invest in your growth, not just the next sprint.',
  },
];

export default function AgencyIntroSection() {
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <section
      ref={sectionRef}
      id="about"
      aria-label="Agency introduction"
      className="relative py-32 lg:py-44 overflow-hidden"
      style={{
        background:
          'linear-gradient(180deg, hsl(230 14% 4%) 0%, hsl(228 14% 6%) 50%, hsl(226 12% 8%) 100%)',
      }}
    >
      {/* Subtle side glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-64 top-1/3 w-[500px] h-[500px] rounded-full"
        style={{
          background: 'radial-gradient(ellipse, hsl(258 80% 56% / 0.07) 0%, transparent 70%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-64 bottom-1/4 w-[400px] h-[400px] rounded-full"
        style={{
          background: 'radial-gradient(ellipse, hsl(185 80% 42% / 0.06) 0%, transparent 70%)',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* ── Section label ───────────────────────────────────────────── */}
        <div
          data-intro="label"
          className="flex items-center gap-3 mb-16 opacity-0"
        >
          <span className="h-px w-12 bg-gradient-to-r from-transparent to-[hsl(258_80%_56%/0.8)]" />
          <span className="text-xs font-semibold uppercase tracking-widest text-[hsl(258_80%_70%)]">
            Who We Are
          </span>
        </div>

        {/* ── Large headline lines ──────────────────────────────────── */}
        <div
          data-intro="headline"
          className="mb-24 overflow-hidden"
          aria-label={INTRO_LINES.join(' ')}
        >
          {INTRO_LINES.map((line, i) => (
            <div key={i} className="overflow-hidden">
              <p
                className="intro-line text-display font-display font-black text-white leading-none opacity-0"
                style={{ letterSpacing: '-0.03em' }}
              >
                {i === 1 ? (
                  <span className="gradient-brand-text">{line}</span>
                ) : (
                  line
                )}
              </p>
            </div>
          ))}
        </div>

        {/* ── Split layout: statement + body ───────────────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 mb-28">
          {/* Left: bold statement */}
          <div data-intro="statement" className="opacity-0">
            <p className="text-xl md:text-2xl text-white font-medium leading-relaxed mb-8">
              We are a team of{' '}
              <span className="text-[hsl(258_80%_70%)]">engineers, designers,</span> and{' '}
              <span className="text-[hsl(185_80%_58%)]">AI specialists</span> who believe
              technology should feel invisible — solving real problems without getting in the way.
            </p>
            <p className="text-[hsl(215_16%_65%)] leading-relaxed">
              Founded with a simple belief: that world-class software should be accessible
              to any ambitious company, regardless of size. From scrappy startups to
              established enterprises, we bring the same precision, care, and craft.
            </p>
          </div>

          {/* Right: two-stat callout */}
          <div
            data-intro="callout"
            className="opacity-0 grid grid-cols-2 gap-4 content-start"
          >
            {[
              { value: '3+', unit: 'Years avg.', desc: 'client engagement' },
              { value: '$0', unit: 'Hidden costs', desc: 'radical transparency' },
              { value: '100%', unit: 'In-house', desc: 'no outsourcing, ever' },
              { value: '24h', unit: 'Response time', desc: 'guaranteed SLA' },
            ].map((item) => (
              <div
                key={item.desc}
                className="border-gradient rounded-2xl p-5 glass-light"
              >
                <p className="font-display font-black text-3xl gradient-brand-text leading-none mb-1">
                  {item.value}
                </p>
                <p className="text-xs font-semibold text-white uppercase tracking-wider mb-0.5">
                  {item.unit}
                </p>
                <p className="text-xs text-[hsl(215_16%_55%)]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* ── Three pillars ─────────────────────────────────────────── */}
        <div
          data-intro="pillars"
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {PILLARS.map((p) => (
            <div
              key={p.number}
              className="pillar-card opacity-0 group"
            >
              {/* Number */}
              <span
                className="inline-block font-mono text-5xl font-bold mb-6 opacity-20 group-hover:opacity-40 transition-opacity duration-500"
                style={{ color: 'hsl(258 80% 70%)' }}
              >
                {p.number}
              </span>
              <h3 className="font-display font-bold text-xl text-white mb-3">
                {p.title}
              </h3>
              <p className="text-[hsl(215_16%_62%)] text-sm leading-relaxed">
                {p.body}
              </p>

              {/* Bottom accent line */}
              <div className="mt-6 h-px w-0 group-hover:w-full bg-gradient-to-r from-[hsl(258_80%_56%/0.6)] to-transparent transition-all duration-700" />
            </div>
          ))}
        </div>
      </div>

      <AgencyIntroGSAP containerRef={sectionRef} />
    </section>
  );
}
