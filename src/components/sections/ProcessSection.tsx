'use client';

import { useRef } from 'react';
import dynamic from 'next/dynamic';
import { PROCESS_STEPS } from '@/lib/constants';

const ProcessGSAP = dynamic(
  () => import('@/components/animations/ProcessGSAP'),
  { ssr: false }
);

export default function ProcessSection() {
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <section
      ref={sectionRef}
      id="process"
      aria-label="Development process timeline"
      className="relative py-32 lg:py-44 bg-[hsl(230_14%_4%)] overflow-hidden"
    >
      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-24">
          <div data-process="label" className="flex items-center gap-3 mb-6 opacity-0">
            <span className="h-px w-12 bg-gradient-to-r from-transparent to-[hsl(258_80%_70%/0.8)]" />
            <span className="text-xs font-semibold uppercase tracking-widest text-[hsl(258_80%_70%)]">
              Execution Methodology
            </span>
          </div>
          <h2 data-process="title" className="font-display text-display font-black text-white mb-6 leading-tight opacity-0">
            Our 4-Step <span className="gradient-brand-text">Engineering Workflow</span>.
          </h2>
          <p data-process="sub" className="text-lg text-[hsl(215_16%_70%)] leading-relaxed opacity-0">
            Transparent, agile, and disciplined from initial discovery call to production AI deployment.
          </p>
        </div>

        {/* Process Timeline Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {PROCESS_STEPS.map((proc) => (
            <div
              key={proc.step}
              data-process="step"
              className="group relative rounded-3xl p-8 glass border border-white/6 hover:border-white/20 transition-all duration-500 flex flex-col justify-between opacity-0"
            >
              <div>
                <div className="flex items-center justify-between mb-8">
                  <span className="font-mono text-3xl font-bold gradient-brand-text">
                    {proc.step}
                  </span>
                  <span className="w-2 h-2 rounded-full bg-[hsl(258_80%_70%)]" />
                </div>

                <h3 className="font-display font-bold text-xl text-white mb-3">
                  {proc.title}
                </h3>
                <p className="text-xs text-[hsl(215_16%_65%)] leading-relaxed mb-6">
                  {proc.description}
                </p>
              </div>

              <div className="pt-6 border-t border-white/6 space-y-2">
                {proc.details.map((detail) => (
                  <div key={detail} className="flex items-center gap-2">
                    <span className="text-[hsl(185_80%_58%)] text-xs">✓</span>
                    <span className="text-[11px] text-[hsl(215_16%_75%)] font-mono">
                      {detail}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <ProcessGSAP containerRef={sectionRef} />
    </section>
  );
}
