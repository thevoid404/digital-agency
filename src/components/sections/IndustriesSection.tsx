'use client';

import { useRef } from 'react';
import dynamic from 'next/dynamic';
import { INDUSTRIES } from '@/lib/constants';
import { ServiceIcon } from '@/components/ui/Icons';

const IndustriesGSAP = dynamic(
  () => import('@/components/animations/IndustriesGSAP'),
  { ssr: false }
);

export default function IndustriesSection() {
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <section
      ref={sectionRef}
      id="industries"
      aria-label="Industries served"
      className="relative py-32 lg:py-40 bg-[hsl(230_14%_4%)] overflow-hidden"
    >
      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-20">
          <div data-industries="label" className="flex items-center gap-3 mb-6 opacity-0">
            <span className="h-px w-12 bg-gradient-to-r from-transparent to-[hsl(258_80%_56%/0.8)]" />
            <span className="text-xs font-semibold uppercase tracking-widest text-[hsl(258_80%_70%)]">
              Domain Expertise
            </span>
          </div>
          <h2 data-industries="title" className="font-display text-display font-black text-white mb-6 leading-tight opacity-0">
            Tailored Solutions Across <span className="gradient-brand-text">Critical Sectors</span>.
          </h2>
          <p data-industries="sub" className="text-lg text-[hsl(215_16%_70%)] leading-relaxed opacity-0">
            We bring deep domain knowledge and specialized technical frameworks to high-growth industries.
          </p>
        </div>

        {/* Industries Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {INDUSTRIES.map((industry) => (
            <div
              key={industry.id}
              data-industries="card"
              className="group relative rounded-3xl p-8 glass overflow-hidden border border-white/6 hover:border-white/20 transition-all duration-500 opacity-0"
            >
              {/* Background Gradient Fill */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${industry.gradient} opacity-40 group-hover:opacity-100 transition-opacity duration-500`}
              />

              <div className="relative z-10">
                <div className="w-14 h-14 rounded-2xl glass-light flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform">
                  <ServiceIcon name={industry.icon} size={28} style={{ color: industry.accent }} />
                </div>

                <h3 className="font-display font-bold text-xl text-white mb-3">
                  {industry.title}
                </h3>
                <p className="text-xs text-[hsl(215_16%_65%)] leading-relaxed mb-6">
                  {industry.description}
                </p>

                {/* Tech tags */}
                <div className="flex flex-wrap gap-2">
                  {industry.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full text-[11px] font-mono font-medium glass-light text-[hsl(215_16%_80%)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <IndustriesGSAP containerRef={sectionRef} />
    </section>
  );
}
