'use client';

import { useRef } from 'react';
import dynamic from 'next/dynamic';
import { METRICS, TECH_PILLARS } from '@/lib/constants';
import { ServiceIcon } from '@/components/ui/Icons';

const MetricsGSAP = dynamic(
  () => import('@/components/animations/MetricsGSAP'),
  { ssr: false }
);

export default function MetricsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <section
      ref={sectionRef}
      id="metrics"
      aria-label="Technology Philosophy and Success Metrics"
      className="relative py-32 lg:py-44 bg-[hsl(228_14%_6%)] overflow-hidden border-y border-white/6"
    >
      {/* Background Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] rounded-full"
        style={{
          background: 'radial-gradient(ellipse at center, hsl(258 80% 56% / 0.05) 0%, transparent 70%)',
          filter: 'blur(60px)',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div data-metrics="label" className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 mb-6 opacity-0">
            <span className="w-2 h-2 rounded-full bg-[hsl(258_80%_70%)] animate-pulse" />
            <span className="text-xs font-semibold uppercase tracking-widest text-[hsl(258_80%_70%)]">
              Proven Results & Engineering Rigor
            </span>
          </div>
          <h2 data-metrics="title" className="font-display text-display font-black text-white mb-6 leading-tight opacity-0">
            Technology Philosophy & <span className="gradient-brand-text">Client Success Metrics</span>.
          </h2>
          <p data-metrics="sub" className="text-lg text-[hsl(215_16%_70%)] leading-relaxed opacity-0">
            We measure our success by the uptime of your systems, the speed of your deployment, and the value created for your business.
          </p>
        </div>

        {/* Success Metrics Counters Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mb-28">
          {METRICS.map((metric) => (
            <div
              key={metric.id}
              data-metrics="card"
              className="border-gradient rounded-3xl p-8 glass-light flex flex-col justify-between opacity-0 hover:bg-white/[0.06] transition-all duration-300"
            >
              <div className="flex items-center justify-between mb-6">
                <div className="w-12 h-12 rounded-xl glass flex items-center justify-center text-[hsl(185_80%_58%)]">
                  <ServiceIcon name={metric.icon} size={24} />
                </div>
                <span className="text-xs font-mono text-[hsl(215_16%_45%)] uppercase tracking-wider">
                  Verified
                </span>
              </div>

              <div>
                <div className="flex items-baseline gap-1 font-display font-black text-4xl lg:text-5xl text-white mb-2">
                  <span>{metric.prefix}</span>
                  <span
                    data-counter-val={metric.value}
                    data-counter-decimal={metric.value % 1 !== 0}
                    className="metric-counter"
                  >
                    0
                  </span>
                  <span className="gradient-brand-text">{metric.suffix}</span>
                </div>
                <h3 className="font-display font-bold text-lg text-white mb-1">
                  {metric.label}
                </h3>
                <p className="text-xs text-[hsl(215_16%_60%)]">
                  {metric.sublabel}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Tech Philosophy Pillars Grid */}
        <div>
          <h3 data-metrics="pillars-title" className="font-display text-2xl font-bold text-white mb-10 text-center opacity-0">
            Our Architectural Foundations
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {TECH_PILLARS.map((pillar) => (
              <div
                key={pillar.id}
                data-metrics="pillar"
                className="p-6 rounded-2xl glass border border-white/5 opacity-0 hover:border-white/15 transition-colors"
              >
                <div className="w-10 h-10 rounded-lg glass-light flex items-center justify-center text-[hsl(258_80%_70%)] mb-4">
                  <ServiceIcon name={pillar.icon} size={20} />
                </div>
                <h4 className="font-display font-bold text-base text-white mb-2">
                  {pillar.title}
                </h4>
                <p className="text-xs text-[hsl(215_16%_65%)] leading-relaxed">
                  {pillar.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <MetricsGSAP containerRef={sectionRef} />
    </section>
  );
}
