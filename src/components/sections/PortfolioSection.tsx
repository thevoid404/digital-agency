'use client';

import { useState, useRef } from 'react';
import Image from 'next/image';
import dynamic from 'next/dynamic';
import { PORTFOLIO_PROJECTS } from '@/lib/constants';

const PortfolioGSAP = dynamic(
  () => import('@/components/animations/PortfolioGSAP'),
  { ssr: false }
);

const CATEGORIES = ['All', 'AI', 'Web App', 'Automation', 'SaaS'];

// Assign 12-col span per index for a balanced rhythm
const COL_SPANS = [
  'lg:col-span-7', // 0 — featured hero card
  'lg:col-span-5', // 1 — companion card
  'lg:col-span-4', // 2
  'lg:col-span-4', // 3
  'lg:col-span-4', // 4
  'lg:col-span-6', // 5
];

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
      {/* Ambient background glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/4 -left-40 w-[600px] h-[600px] rounded-full z-0"
        style={{
          background: 'radial-gradient(ellipse at center, hsl(258 80% 56% / 0.08) 0%, transparent 70%)',
          filter: 'blur(60px)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-1/4 -right-40 w-[600px] h-[600px] rounded-full z-0"
        style={{
          background: 'radial-gradient(ellipse at center, hsl(185 80% 42% / 0.08) 0%, transparent 70%)',
          filter: 'blur(60px)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">

        {/* ── Section Header ─────────────────────────────────────────────── */}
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

        {/* ── 12-col Balanced Bento Grid ─────────────────────────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {filteredProjects.map((project, idx) => {
            const isFeatured = project.featured && activeTab === 'All' && idx === 0;
            const colSpan = activeTab === 'All'
              ? (COL_SPANS[idx] ?? 'lg:col-span-4')
              : 'lg:col-span-6';

            return (
              <div
                key={project.id}
                data-portfolio="card"
                className={`group relative rounded-3xl glass border border-white/10 hover:border-cyan-500/50 transition-all duration-300 flex flex-col overflow-hidden opacity-0 hover:scale-[1.01] hover:shadow-2xl hover:shadow-[hsl(258_80%_56%/0.12)] ${colSpan}`}
              >
                {/* Ambient gradient fill */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-20 group-hover:opacity-50 transition-opacity duration-500 pointer-events-none`}
                />

                {/* Card inner padded content */}
                <div className="relative z-10 flex flex-col flex-1 p-7 md:p-8">

                  {/* ── Top Row: pills + action buttons ─────────────────── */}
                  <div className="flex items-center justify-between gap-3 mb-5">
                    {/* Category + featured pill */}
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="px-2.5 py-1 rounded-full text-[10px] font-mono uppercase tracking-widest bg-white/5 text-white border border-white/10">
                        {project.category}
                      </span>
                      {isFeatured && (
                        <span className="px-2.5 py-1 rounded-full text-[10px] font-mono uppercase tracking-widest bg-[hsl(258_80%_56%/0.25)] text-[hsl(185_80%_70%)] border border-[hsl(258_80%_56%/0.35)] flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-[hsl(185_80%_52%)] animate-pulse" />
                          Featured
                        </span>
                      )}
                    </div>

                    {/* Action icon buttons */}
                    <div className="flex items-center gap-1.5 shrink-0">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          title="View Live Demo"
                          aria-label={`View live demo for ${project.title}`}
                          className="flex items-center justify-center w-8 h-8 rounded-full bg-white/8 border border-white/12 text-[hsl(215_16%_70%)] hover:bg-white hover:text-[hsl(230_14%_4%)] hover:border-white hover:scale-110 transition-all duration-200"
                        >
                          <ExternalLinkIcon />
                        </a>
                      )}
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          title="View Source Code"
                          aria-label={`View GitHub repository for ${project.title}`}
                          className="flex items-center justify-center w-8 h-8 rounded-full bg-white/8 border border-white/12 text-[hsl(215_16%_70%)] hover:bg-white hover:text-[hsl(230_14%_4%)] hover:border-white hover:scale-110 transition-all duration-200"
                        >
                          <GithubIcon />
                        </a>
                      )}
                    </div>
                  </div>

                  {/* ── Visual Mockup Container ───────────────────────── */}
                  <div className="relative w-full h-44 md:h-56 rounded-xl overflow-hidden bg-gradient-to-tr from-[hsl(230_14%_7%)] to-[hsl(228_18%_10%)] border border-white/8 mb-6 shrink-0 group-hover:border-white/15 transition-colors duration-300">
                    {project.image ? (
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        className="object-cover object-top"
                      />
                    ) : (
                      <>
                        {/* Inner grid lines */}
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 opacity-30"
                          style={{
                            backgroundImage: 'linear-gradient(hsl(0 0% 100% / 0.04) 1px, transparent 1px), linear-gradient(90deg, hsl(0 0% 100% / 0.04) 1px, transparent 1px)',
                            backgroundSize: '24px 24px',
                          }}
                        />

                        {/* Project-colour ambient glow inside mockup */}
                        <div
                          className="absolute inset-0 opacity-25 group-hover:opacity-40 transition-opacity duration-500"
                          style={{
                            background: `radial-gradient(ellipse 70% 60% at 50% 80%, ${project.color} 0%, transparent 70%)`,
                          }}
                        />

                        {/* Abstract UI chrome — top bar */}
                        <div className="absolute top-3 left-3 right-3 flex items-center gap-2">
                          <div className="flex gap-1.5">
                            <span className="w-2.5 h-2.5 rounded-full bg-white/10" />
                            <span className="w-2.5 h-2.5 rounded-full bg-white/10" />
                            <span className="w-2.5 h-2.5 rounded-full bg-white/10" />
                          </div>
                          <div className="flex-1 h-2 rounded-full bg-white/6 ml-1" />
                        </div>

                        {/* Abstract chart / data visual */}
                        <div className="absolute bottom-0 left-0 right-0 px-3 pb-3 flex items-end gap-2 h-28">
                          {[40, 65, 45, 80, 55, 90, 70, 85, 60, 75].map((h, i) => (
                            <div
                              key={i}
                              className="flex-1 rounded-t-md transition-all duration-700 group-hover:opacity-90"
                              style={{
                                height: `${h}%`,
                                background: `linear-gradient(to top, ${project.color}60, ${project.color}15)`,
                                opacity: 0.5 + i * 0.04,
                              }}
                            />
                          ))}
                        </div>
                      </>
                    )}

                    {/* Floating metric badge */}
                    {project.highlightMetric && (
                      <div className="absolute top-7 right-3 z-10 px-2.5 py-1 rounded-lg bg-black/60 backdrop-blur-sm border border-white/10 text-[10px] font-mono font-semibold text-[hsl(185_80%_65%)] flex items-center gap-1">
                        <span className="text-[hsl(185_80%_52%)]">⚡</span>
                        {project.highlightMetric}
                      </div>
                    )}
                  </div>

                  {/* ── Text Content ─────────────────────────────────────── */}
                  <div className="flex flex-col flex-1">
                    <h3 className={`font-display font-bold text-white mb-2 group-hover:text-[hsl(185_80%_62%)] transition-colors duration-300 ${
                      isFeatured ? 'text-2xl md:text-3xl leading-tight' : 'text-lg md:text-xl'
                    }`}>
                      {project.title}
                    </h3>

                    <p className="text-sm text-[hsl(215_16%_62%)] leading-relaxed line-clamp-2 mb-5 flex-1">
                      {project.description}
                    </p>

                    {/* ── Bottom: tags + case study CTA ──────────────────── */}
                    <div className="pt-4 border-t border-white/6 flex flex-wrap items-center justify-between gap-3 mt-auto">
                      <div className="flex flex-wrap gap-1.5">
                        {project.tags.slice(0, 3).map((tag) => (
                          <span
                            key={tag}
                            className="px-2 py-0.5 rounded-md text-[10px] font-mono bg-white/5 text-[hsl(215_16%_65%)] border border-white/8"
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>

                      <a
                        href={project.caseStudyUrl}
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1 text-[11px] font-semibold text-[hsl(258_80%_72%)] hover:text-white transition-colors duration-200 group/cta"
                      >
                        Case Study
                        <ArrowUpRightIcon />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <PortfolioGSAP containerRef={sectionRef} />
    </section>
  );
}

/* ── Inline SVG Icons ──────────────────────────────────────────────────────── */

function ExternalLinkIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
      aria-hidden="true">
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      <polyline points="15 3 21 3 21 9" />
      <line x1="10" y1="14" x2="21" y2="3" />
    </svg>
  );
}

function GithubIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
      aria-hidden="true">
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

function ArrowUpRightIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
      aria-hidden="true"
      className="transition-transform duration-200 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5">
      <line x1="7" y1="17" x2="17" y2="7" />
      <polyline points="7 7 17 7 17 17" />
    </svg>
  );
}
