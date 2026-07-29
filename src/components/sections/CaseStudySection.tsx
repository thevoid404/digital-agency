'use client';

import { useRef } from 'react';
import dynamic from 'next/dynamic';
import { FLAGSHIP_CASE_STUDY } from '@/lib/constants';

const CaseStudyGSAP = dynamic(
  () => import('@/components/animations/CaseStudyGSAP'),
  { ssr: false }
);

export default function CaseStudySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const cs = FLAGSHIP_CASE_STUDY;

  return (
    <section
      ref={sectionRef}
      id="case-study"
      aria-label="Flagship case study deep dive"
      className="relative py-32 lg:py-44 bg-[hsl(228_14%_6%)] border-y border-white/6 overflow-hidden"
    >
      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <span className="h-px w-12 bg-gradient-to-r from-transparent to-[hsl(185_80%_52%/0.8)]" />
          <span className="text-xs font-semibold uppercase tracking-widest text-[hsl(185_80%_58%)]">
            Flagship Case Study
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start mb-16">
          <div className="lg:col-span-7">
            <span className="text-xs font-mono text-[hsl(215_16%_50%)] uppercase tracking-wider block mb-2">
              Client: {cs.client}
            </span>
            <h2 className="font-display text-3xl md:text-5xl font-black text-white leading-tight mb-8">
              {cs.title}
            </h2>

            <div className="space-y-6">
              <div className="p-6 rounded-2xl glass border border-white/6">
                <h3 className="text-xs font-mono text-[hsl(350_80%_60%)] uppercase tracking-wider mb-2 font-bold">
                  01. The Challenge
                </h3>
                <p className="text-sm text-[hsl(215_16%_70%)] leading-relaxed">
                  {cs.problem}
                </p>
              </div>

              <div className="p-6 rounded-2xl glass border border-white/6">
                <h3 className="text-xs font-mono text-[hsl(158_64%_52%)] uppercase tracking-wider mb-2 font-bold">
                  02. Engineering Solution
                </h3>
                <p className="text-sm text-[hsl(215_16%_70%)] leading-relaxed">
                  {cs.solution}
                </p>
              </div>
            </div>
          </div>

          {/* Architecture Visual Diagram Component */}
          <div className="lg:col-span-5 border-gradient rounded-3xl p-8 glass-light">
            <h3 className="font-display font-bold text-lg text-white mb-6 flex items-center justify-between">
              <span>System Architecture</span>
              <span className="text-xs font-mono text-[hsl(185_80%_58%)]">HIPAA Verified</span>
            </h3>

            <div className="space-y-4">
              {cs.architecture.map((arch, idx) => (
                <div key={arch.title} className="p-4 rounded-xl glass border border-white/5 relative">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-bold text-white">
                      {idx + 1}. {arch.title}
                    </span>
                    <span className="w-2 h-2 rounded-full bg-[hsl(185_80%_52%)]" />
                  </div>
                  <p className="text-[11px] text-[hsl(215_16%_60%)] font-mono">
                    {arch.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ROI Metrics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-12 border-t border-white/6">
          {cs.results.map((res) => (
            <div key={res.label} className="text-center p-6 rounded-2xl glass-light">
              <p className="font-display font-black text-3xl lg:text-4xl gradient-brand-text mb-1">
                {res.value}
              </p>
              <p className="text-xs text-[hsl(215_16%_65%)] font-medium">
                {res.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      <CaseStudyGSAP containerRef={sectionRef} />
    </section>
  );
}
