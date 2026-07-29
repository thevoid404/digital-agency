'use client';

import { useState, useRef } from 'react';
import dynamic from 'next/dynamic';
import { PORTFOLIO_PROJECTS } from '@/lib/constants';

const PortfolioGSAP = dynamic(
  () => import('@/components/animations/PortfolioGSAP'),
  { ssr: false }
);

const CATEGORIES = ['All', 'AI', 'Web App', 'Automation', 'SaaS'];

export default function PortfolioSection() {
  const [activeTab, setActiveTab] = useState('All');
  const sectionRef = useRef<HTMLElement>(null);

  const filteredProjects = activeTab === 'All'
    ? PORTFOLIO_PROJECTS
    : PORTFOLIO_PROJECTS.filter((p) => p.category === activeTab || p.tags.includes(activeTab));

  return (
    <section
      ref={sectionRef}
      id="work"
      aria-label="Featured work and portfolio"
      className="relative py-32 lg:py-44 bg-[hsl(230_14%_4%)] overflow-hidden"
    >
      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div>
            <div data-portfolio="label" className="flex items-center gap-3 mb-6 opacity-0">
              <span className="h-px w-12 bg-gradient-to-r from-transparent to-[hsl(258_80%_70%/0.8)]" />
              <span className="text-xs font-semibold uppercase tracking-widest text-[hsl(258_80%_70%)]">
                Selected Work
              </span>
            </div>
            <h2 data-portfolio="title" className="font-display text-display font-black text-white leading-tight opacity-0">
              Crafting <span className="gradient-brand-text">Digital Excellence</span>.
            </h2>
          </div>

          {/* Filter Tabs */}
          <div data-portfolio="tabs" className="flex flex-wrap gap-2 glass p-1.5 rounded-full border border-white/6 opacity-0">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveTab(cat)}
                className={`px-5 py-2 rounded-full text-xs font-medium transition-all duration-300 ${
                  activeTab === cat
                    ? 'bg-white text-[hsl(230_14%_4%)] font-semibold shadow-lg'
                    : 'text-[hsl(215_16%_70%)] hover:text-white hover:bg-white/5'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              data-portfolio="card"
              className="group relative rounded-3xl p-8 glass overflow-hidden border border-white/6 hover:border-white/20 transition-all duration-500 flex flex-col justify-between min-h-[380px] opacity-0"
            >
              {/* Background Ambient Glow */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-20 group-hover:opacity-70 transition-opacity duration-500`}
              />

              <div className="relative z-10">
                <div className="flex items-center justify-between mb-6">
                  <span className="px-3 py-1 rounded-full text-[10px] font-mono uppercase tracking-widest glass-light text-white">
                    {project.category}
                  </span>
                  <span className="text-xs text-[hsl(215_16%_50%)] group-hover:text-white transition-colors">
                    Case Study ↗
                  </span>
                </div>

                <h3 className="font-display font-bold text-2xl text-white mb-3 group-hover:text-[hsl(185_80%_58%)] transition-colors">
                  {project.title}
                </h3>
                <p className="text-xs text-[hsl(215_16%_65%)] leading-relaxed mb-6">
                  {project.description}
                </p>
              </div>

              <div className="relative z-10">
                <div className="flex flex-wrap gap-2 pt-6 border-t border-white/6">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-lg text-[11px] font-mono glass-light text-[hsl(215_16%_75%)]"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <PortfolioGSAP containerRef={sectionRef} />
    </section>
  );
}
