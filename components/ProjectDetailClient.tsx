'use client';

import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowUpRight, Layers, Maximize2, X } from 'lucide-react';
import { PROJECTS, ProjectSlug } from '@/lib/portfolio-data';
import { PortfolioImage } from '@/components/PortfolioImage';
import { SiteFooter } from '@/components/SiteFooter';
import { SiteHeader } from '@/components/SiteHeader';

export function ProjectDetailClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const paramSlug = searchParams.get('project') as ProjectSlug | null;

  const validParamSlug =
    paramSlug && PROJECTS.some((p) => p.slug === paramSlug)
      ? paramSlug
      : null;

  const [fallbackSlug, setFallbackSlug] = useState<ProjectSlug>(
    validParamSlug ?? PROJECTS[0].slug
  );
  const selectedSlug = validParamSlug ?? fallbackSlug;

  const [exploded, setExploded] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const lastFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!lightboxOpen) return;
    lastFocusRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
      lastFocusRef.current?.focus?.();
    };
  }, [lightboxOpen]);

  const project =
    PROJECTS.find((p) => p.slug === selectedSlug) ?? PROJECTS[0];

  function handleSelectProject(slug: ProjectSlug) {
    setFallbackSlug(slug);
    router.replace(`/projects?project=${slug}`, { scroll: false });
  }

  function handleStageMouseMove(e: React.MouseEvent<HTMLElement>) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: Number((-y * 7).toFixed(2)),
      ry: Number((x * 8).toFixed(2)),
    });
  }

  function handleStageMouseLeave() {
    setTilt({ rx: 0, ry: 0 });
  }

  return (
    <>
      <SiteHeader activeSection="work" />

      <main className="relative z-10 min-h-screen max-w-[1200px] mx-auto px-4 sm:px-8 py-6 sm:py-8">
        {/* Contextual Back & Project Switcher Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-outline">
          <Link
            href="/#work"
            className="inline-flex items-center gap-2 font-label text-[12px] text-subtle hover:text-on-surface transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Work</span>
          </Link>

          <div
            className="flex flex-wrap items-center gap-1.5 p-1 rounded-lg bg-surface-card border border-outline"
            role="tablist"
            aria-label="Select project"
          >
            {PROJECTS.map((item) => {
              const active = item.slug === project.slug;
              return (
                <button
                  key={item.slug}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleSelectProject(item.slug)}
                  className={`px-3.5 py-1.5 min-h-[34px] rounded-md font-label text-[12px] whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan-bright ${
                    active
                      ? 'bg-primary text-on-primary font-medium'
                      : 'text-subtle hover:text-on-surface'
                  }`}
                >
                  {item.shortLabel}
                </button>
              );
            })}
          </div>
        </div>

        {/* Header & Primary Actions */}
        <section className="pt-8 pb-6 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-end">
          <div className="lg:col-span-8 flex flex-col gap-2">
            <span className="font-label text-[12px] text-accent-cyan">
              {project.category}
            </span>
            <h1 className="font-display text-[28px] sm:text-[48px] leading-[34px] sm:leading-[52px] tracking-[-0.8px] sm:tracking-[-1.6px] font-semibold text-on-surface text-balance">
              {project.title}
            </h1>
            <p className="font-body text-[15px] sm:text-[18px] leading-[24px] sm:leading-[28px] text-subtle max-w-prose text-pretty">
              {project.detailSummary}
            </p>
          </div>

          <div className="lg:col-span-4 flex flex-col sm:flex-row lg:justify-end gap-2.5">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 min-h-[44px] rounded bg-surface-card text-on-surface border border-outline font-label text-[13px] font-medium whitespace-nowrap shrink-0 hover:border-outline-hover transition-colors duration-150"
            >
              <span>View source</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 min-h-[44px] rounded bg-primary text-on-primary font-label text-[13px] font-medium whitespace-nowrap shrink-0 hover:bg-on-surface transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan-bright"
              >
                <span>Live demo</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            ) : (
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 min-h-[44px] rounded bg-primary text-on-primary font-label text-[13px] font-medium whitespace-nowrap shrink-0 hover:bg-on-surface transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan-bright"
              >
                <span>Expand preview</span>
                <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
        </section>

        {/* 3D Layered Preview Stage */}
        <section
          id="preview-stage"
          onMouseMove={handleStageMouseMove}
          onMouseLeave={handleStageMouseLeave}
          className="relative rounded-2xl border border-outline bg-surface-card p-4 sm:p-8 overflow-hidden"
        >
          <div
            className="pointer-events-none absolute -bottom-24 left-1/2 -translate-x-1/2 w-[640px] h-[240px] rounded-full opacity-25 blur-3xl bg-gradient-to-r from-accent-cyan to-accent-teal"
            aria-hidden="true"
          />

          <div className="flex flex-wrap items-center justify-between gap-3 mb-6 relative z-10">
            <span className="font-label text-[11px] sm:text-[12px] text-subtle">
              INTERACTIVE 3D PREVIEW · MOVE CURSOR TO TILT
            </span>
            <button
              type="button"
              aria-pressed={exploded}
              onClick={() => setExploded((prev) => !prev)}
              className="inline-flex items-center gap-2 px-4 py-1.5 min-h-[36px] rounded-md bg-surface border border-outline font-label text-[12px] text-on-surface hover:border-outline-hover whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan-bright"
            >
              <Layers
                className="w-4 h-4 text-accent-cyan"
                aria-hidden="true"
              />
              <span>
                {exploded ? 'Collapse 3D planes' : 'Separate 3D planes'}
              </span>
            </button>
          </div>

          <div className="stage-3d-wrap py-4 sm:py-6">
            <div
              className={`stage-3d-assembly relative max-w-4xl mx-auto ${
                exploded ? 'is-exploded' : ''
              }`}
              style={{
                transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
              }}
            >
              {/* Glowing Base Plane */}
              <div
                className="layer-base absolute inset-x-8 -bottom-4 h-12 rounded-2xl bg-gradient-to-r from-accent-cyan/20 via-accent-cyan-bright/15 to-accent-teal/20 border border-outline blur-sm"
                aria-hidden="true"
              />

              {/* Floating Browser Mockup Plane */}
              <div className="layer-browser relative rounded-xl border border-outline bg-surface overflow-hidden">
                <div className="h-8 sm:h-9 px-3 sm:px-4 bg-surface-elevated border-b border-outline flex items-center justify-between gap-2">
                  <div className="hidden sm:flex items-center gap-1.5" aria-hidden="true">
                    <span className="w-2.5 h-2.5 rounded-full bg-outline-hover" />
                    <span className="w-2.5 h-2.5 rounded-full bg-outline-hover" />
                    <span className="w-2.5 h-2.5 rounded-full bg-outline-hover" />
                  </div>
                  <span className="font-label text-[11px] text-subtle truncate">
                    {project.url}
                  </span>
                  <span className="font-label text-[11px] text-accent-cyan whitespace-nowrap shrink-0">
                    HTTPS · TLS 1.3
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setLightboxOpen(true)}
                  className="block w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan-bright"
                  aria-label={`Open fullscreen preview of ${project.title}`}
                >
                  <PortfolioImage
                    src={project.image}
                    alt={`${project.title} 3D browser preview`}
                    fallbackTitle={project.title}
                    priority
                    className="w-full h-[220px] sm:h-[420px]"
                  />
                </button>
              </div>

              {/* Foreground HUD Plane */}
              <div className="layer-hud sm:absolute sm:-bottom-3 sm:right-6 mt-4 sm:mt-0 px-4 py-2.5 rounded-lg bg-surface-card/95 backdrop-blur-md border border-outline flex items-center justify-between sm:justify-start gap-6">
                <div>
                  <span className="font-label text-[11px] text-subtle block">
                    {project.metric1Label}
                  </span>
                  <span className="font-label text-[13px] font-medium text-on-surface tabular-nums">
                    {project.metric1Value}
                  </span>
                </div>
                <div className="w-px h-7 bg-outline" aria-hidden="true" />
                <div>
                  <span className="font-label text-[11px] text-subtle block">
                    {project.metric2Label}
                  </span>
                  <span className="font-label text-[13px] font-medium text-accent-cyan tabular-nums">
                    {project.metric2Value}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Architecture & Stack Bento */}
        <section className="py-10 sm:py-12 grid grid-cols-1 lg:grid-cols-12 gap-6">
          <article className="lg:col-span-7 p-6 rounded-xl bg-surface-card border border-outline flex flex-col gap-4">
            <span className="font-label text-[12px] text-subtle">
              ARCHITECTURE &amp; ENGINEERING DECISIONS
            </span>
            <h2 className="font-headline text-[22px] sm:text-[24px] leading-[28px] sm:leading-[30px] tracking-[-0.5px] font-semibold text-on-surface">
              {project.archHeadline}
            </h2>
            <p className="font-body text-[15px] leading-[24px] text-subtle text-pretty">
              {project.archBody}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-outline">
              {project.decisions.map((decision) => (
                <div key={decision.title}>
                  <h3 className="font-title text-[16px] font-medium text-on-surface mb-1">
                    {decision.title}
                  </h3>
                  <p className="font-body text-[13px] leading-[20px] text-subtle">
                    {decision.description}
                  </p>
                </div>
              ))}
            </div>
          </article>

          <article className="lg:col-span-5 p-6 rounded-xl bg-surface-card border border-outline flex flex-col justify-between gap-6">
            <div>
              <span className="font-label text-[12px] text-subtle block mb-4">
                TECH STACK
              </span>
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-2 font-label text-[13px] text-on-surface">
                {project.tags.map((tag, idx) => (
                  <span key={tag} className="inline-flex items-center gap-2.5">
                    <span>{tag}</span>
                    {idx < project.tags.length - 1 ? (
                      <span aria-hidden="true" className="text-muted">
                        ·
                      </span>
                    ) : null}
                  </span>
                ))}
              </div>
            </div>

            <div className="border-t border-outline pt-4 flex items-center justify-between">
              <span className="font-label text-[11px] text-subtle">STATUS</span>
              <span className="font-label text-[12px] text-accent-cyan">
                {project.status}
              </span>
            </div>
          </article>
        </section>

        <SiteFooter rightNote="3D DEPTH STAGE · LAYER SEPARATION" />
      </main>

      {/* Fullscreen Preview Lightbox */}
      {lightboxOpen ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} interactive preview`}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          onClick={() => setLightboxOpen(false)}
        >
          <div
            className="relative w-full max-w-5xl rounded-2xl border border-outline bg-surface-card overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="h-12 px-4 sm:px-6 bg-surface-elevated border-b border-outline flex items-center justify-between gap-4">
              <div className="flex items-center gap-3 min-w-0">
                <span className="font-title text-[15px] font-medium text-on-surface truncate">
                  {project.title}
                </span>
                <span className="hidden sm:inline font-label text-[12px] text-subtle">
                  · {project.url}
                </span>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => setLightboxOpen(false)}
                aria-label="Close preview"
                className="inline-flex items-center justify-center w-9 h-9 rounded-md bg-surface border border-outline text-subtle hover:text-on-surface hover:border-outline-hover transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan-bright"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <PortfolioImage
              src={project.image}
              alt={`${project.title} fullscreen view`}
              fallbackTitle={project.title}
              className="w-full h-[300px] sm:h-[540px]"
            />

            <div className="px-4 sm:px-6 py-3 bg-surface-elevated border-t border-outline flex flex-wrap items-center justify-between gap-3">
              <span className="font-label text-[12px] text-subtle">
                {project.metric1Label}: {project.metric1Value} ·{' '}
                {project.metric2Label}: {project.metric2Value}
              </span>
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 font-label text-[12px] text-accent-cyan hover:text-accent-cyan-bright"
              >
                <span>Open repository</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
