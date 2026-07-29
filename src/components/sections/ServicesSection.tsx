'use client';

import { useRef } from 'react';
import dynamic from 'next/dynamic';
import { SERVICES } from '@/lib/constants';
import { ServiceIcon } from '@/components/ui/Icons';

const ServicesGSAP = dynamic(
  () => import('@/components/animations/ServicesGSAP'),
  { ssr: false }
);

export default function ServicesSection() {
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <section
      ref={sectionRef}
      id="services"
      aria-label="Agency services grid"
      className="relative py-32 lg:py-40 bg-[hsl(230_14%_4%)] overflow-hidden"
    >
      {/* Background radial ambient lights */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/4 right-0 w-[600px] h-[600px] rounded-full"
        style={{
          background: 'radial-gradient(ellipse at center, hsl(258 80% 56% / 0.08) 0%, transparent 70%)',
          filter: 'blur(50px)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 left-10 w-[500px] h-[500px] rounded-full"
        style={{
          background: 'radial-gradient(ellipse at center, hsl(185 80% 42% / 0.06) 0%, transparent 70%)',
          filter: 'blur(50px)',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-20">
          <div data-services="label" className="flex items-center gap-3 mb-6 opacity-0">
            <span className="h-px w-12 bg-gradient-to-r from-transparent to-[hsl(185_80%_52%/0.8)]" />
            <span className="text-xs font-semibold uppercase tracking-widest text-[hsl(185_80%_58%)]">
              Core Capabilities
            </span>
          </div>
          <h2 data-services="title" className="font-display text-display font-black text-white mb-6 leading-tight opacity-0">
            Engineering Solutions for <span className="gradient-brand-text">Complex Challenges</span>.
          </h2>
          <p data-services="sub" className="text-lg text-[hsl(215_16%_70%)] leading-relaxed opacity-0">
            From high-throughput cloud architectures to autonomous AI agents, we deliver modular, scalable, and battle-tested digital products.
          </p>
        </div>

        {/* 10 Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service, index) => (
            <div
              key={service.id}
              data-services="card"
              className="group relative rounded-3xl p-8 glass transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl border border-white/6 hover:border-white/20 flex flex-col justify-between overflow-hidden opacity-0"
            >
              {/* Subtle top-right accent glow on hover */}
              <div
                className="pointer-events-none absolute -top-24 -right-24 w-48 h-48 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-2xl"
                style={{
                  background: 'radial-gradient(circle, hsl(258 80% 56% / 0.25) 0%, transparent 70%)',
                }}
              />

              <div>
                {/* Icon header */}
                <div className="flex items-center justify-between mb-8">
                  <div className="w-14 h-14 rounded-2xl glass-light flex items-center justify-center text-white group-hover:scale-110 group-hover:bg-white/10 transition-all duration-300">
                    <ServiceIcon name={service.icon} size={28} className="text-[hsl(185_80%_58%)] group-hover:text-white transition-colors" />
                  </div>
                  <span className="font-mono text-xs font-bold text-[hsl(215_16%_45%)] group-hover:text-[hsl(258_80%_70%)] transition-colors">
                    0{index + 1}
                  </span>
                </div>

                {/* Title & description */}
                <h3 className="font-display font-bold text-xl text-white mb-3 group-hover:text-[hsl(185_80%_58%)] transition-colors">
                  {service.title}
                </h3>
                <p className="text-sm font-medium text-[hsl(258_80%_75%)] mb-4">
                  {service.short}
                </p>
                <p className="text-xs leading-relaxed text-[hsl(215_16%_65%)] mb-6">
                  {service.description}
                </p>
              </div>

              {/* Bottom interactive action */}
              <div className="pt-4 border-t border-white/6 flex items-center justify-between">
                <span className="text-xs font-semibold text-[hsl(215_16%_70%)] group-hover:text-white transition-colors">
                  Explore Capabilities
                </span>
                <span className="w-8 h-8 rounded-full flex items-center justify-center text-white opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
                  →
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <ServicesGSAP containerRef={sectionRef} />
    </section>
  );
}
