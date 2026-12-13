'use client';

import Link from 'next/link';
import { useCallback, useEffect, useState } from 'react';
import { ArrowDown, ArrowUpRight, Check, Copy, FileText } from 'lucide-react';
import {
  CONTACT_EMAIL,
  CONTACT_ORB_IMAGE,
  GITHUB_URL,
  HIGHLIGHTS,
  LINKEDIN_URL,
  PROJECTS,
  RESUME_URL,
  TIMELINE,
} from '@/lib/portfolio-data';
import { HeroSculptureCanvas } from '@/components/HeroSculptureCanvas';
import { MiniSkillsConstellation } from '@/components/MiniSkillsConstellation';
import { PortfolioImage } from '@/components/PortfolioImage';
import { SiteFooter } from '@/components/SiteFooter';
import { SiteHeader } from '@/components/SiteHeader';

export function PortfolioHomeClient() {
  const [copied, setCopied] = useState(false);
  const [activeSection, setActiveSection] = useState<
    'work' | 'about' | 'skills' | 'contact' | undefined
  >(undefined);

  const handleCopyEmail = useCallback(() => {
    window.dispatchEvent(new CustomEvent('portfolio:copy-email'));
    setCopied(true);
    window.setTimeout(() => {
      setCopied(false);
    }, 1800);
  }, []);

  useEffect(() => {
    const sections: Array<'about' | 'work' | 'skills' | 'contact'> = [
      'about',
      'work',
      'skills',
      'contact',
    ];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(
              entry.target.id as 'about' | 'work' | 'skills' | 'contact'
            );
          }
        }
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
    );

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  function handleSpotlightMove(e: React.MouseEvent<HTMLElement>) {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
    el.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
  }

  function handleProjectTiltMove(e: React.MouseEvent<HTMLElement>) {
    handleSpotlightMove(e);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.transform = `perspective(1000px) rotateX(${(-y * 4).toFixed(
      2
    )}deg) rotateY(${(x * 4).toFixed(2)}deg)`;
  }

  function handleProjectTiltLeave(e: React.MouseEvent<HTMLElement>) {
    e.currentTarget.style.transform =
      'perspective(1000px) rotateX(0deg) rotateY(0deg)';
  }

  return (
    <>
      <SiteHeader activeSection={activeSection} />

      <main id="top" className="relative z-10 min-h-screen">
        {/* 2. HERO SECTION */}
        <section className="relative overflow-x-clip max-w-[1200px] mx-auto px-4 sm:px-8 pt-10 pb-14 sm:pt-24 sm:pb-24">
          <div
            className="pointer-events-none absolute -top-24 right-12 w-[520px] h-[520px] rounded-full opacity-20 blur-3xl bg-gradient-to-tr from-accent-cyan via-accent-cyan-bright to-accent-teal"
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Right column on mobile-first order, right on desktop */}
            <div className="lg:col-span-5 lg:order-2 relative flex flex-col items-center justify-center">
              <HeroSculptureCanvas />
            </div>

            {/* Left column: Typography & Actions */}
            <div className="lg:col-span-7 lg:order-1 flex flex-col gap-5 sm:gap-6">
              <p className="font-label text-[12px] tracking-[0.4px] text-subtle">
                ASTU · Computer Science &amp; Engineering
              </p>

              <h1 className="font-display text-[34px] sm:text-[64px] leading-[38px] sm:leading-[68px] tracking-[-1.1px] sm:tracking-[-2.4px] font-bold text-on-surface text-balance">
                I build software that scales.
              </h1>

              <p className="font-body text-[15px] sm:text-[18px] leading-[24px] sm:leading-[28px] text-subtle max-w-prose text-pretty">
                Software engineer and competitive programmer crafting resilient
                full-stack systems, ML pipelines, and high-precision developer
                tools.
              </p>

              {/* Primary & Secondary CTA Row */}
              <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3 sm:gap-4 pt-1">
                <a
                  href="#work"
                  className="inline-flex items-center justify-center gap-2 px-6 py-2.5 min-h-[44px] rounded bg-primary text-on-primary font-label text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan-bright"
                >
                  <span>View work</span>
                  <ArrowDown className="w-4 h-4" aria-hidden="true" />
                </a>

                <a
                  href="#contact"
                  className="inline-flex items-center justify-center gap-2 px-6 py-2.5 min-h-[44px] rounded bg-surface-card text-on-surface border border-outline font-label text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-outline-hover hover:bg-surface-elevated focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan-bright"
                >
                  <span>Get in touch</span>
                  <kbd className="hidden sm:inline-block px-1.5 py-0.5 rounded bg-surface-elevated border border-outline font-label text-[11px] text-subtle">
                    C
                  </kbd>
                </a>

                <a
                  href={RESUME_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[44px] rounded bg-transparent text-subtle border border-outline font-label text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-on-surface hover:border-outline-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan-bright"
                >
                  <FileText className="w-4 h-4" aria-hidden="true" />
                  <span>Resume</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>

              {/* Clean unboxed highlight metadata */}
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 pt-2 font-label text-[12px] text-subtle">
                <span>ALX National Award ’25</span>
                <span aria-hidden="true" className="text-muted">
                  ·
                </span>
                <span>VP, CSEC ASTU</span>
                <span aria-hidden="true" className="text-muted">
                  ·
                </span>
                <span>A2SV Intern</span>
              </div>
            </div>
          </div>
        </section>

        {/* Wireframe horizon transition */}
        <div
          className="hidden sm:block relative h-24 overflow-hidden pointer-events-none"
          aria-hidden="true"
        >
          <div className="horizon-grid w-full h-48" />
        </div>

        {/* 3. ABOUT + HIGHLIGHTS BENTO STRIP */}
        <section
          id="about"
          className="max-w-[1200px] mx-auto px-4 sm:px-8 py-12"
        >
          <div className="flex flex-col gap-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-outline pb-6">
              <div>
                <span className="font-label text-[12px] text-subtle block mb-1">
                  01 · ABOUT &amp; HIGHLIGHTS
                </span>
                <h2 className="font-headline text-[24px] sm:text-[36px] leading-[30px] sm:leading-[42px] tracking-[-0.6px] sm:tracking-[-1.1px] font-semibold text-on-surface text-balance">
                  Engineering with algorithmic rigor.
                </h2>
              </div>
              <p className="font-body text-[15px] leading-[24px] text-subtle max-w-prose text-pretty">
                I’m a Computer Science and Engineering undergraduate at ASTU
                (expected 2027) and an A2SV intern. My work bridges competitive
                programming, scalable backend architecture, and applied machine
                learning.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch">
              {HIGHLIGHTS.map((item) => (
                <article
                  key={item.title}
                  onMouseMove={handleSpotlightMove}
                  className="spotlight-card h-full flex flex-col justify-between p-6 rounded-xl bg-surface-card border border-outline transition-colors duration-150 hover:border-outline-hover"
                >
                  <div>
                    <span className="font-label text-[11px] tracking-[0.5px] text-subtle block mb-2">
                      {item.kicker}
                    </span>
                    <h3 className="font-title text-[16px] leading-[24px] font-medium text-on-surface-card mb-1">
                      {item.title}
                    </h3>
                  </div>
                  <p className="font-label text-[12px] text-subtle pt-4">
                    {item.organization}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 4. WORK: LARGE PROJECT CARDS IN A CLEAN BENTO GRID */}
        <section
          id="work"
          className="max-w-[1200px] mx-auto px-4 sm:px-8 py-12 sm:py-24"
        >
          <div className="flex flex-col gap-8">
            <div className="flex items-end justify-between gap-4">
              <div>
                <span className="font-label text-[12px] text-subtle block mb-1">
                  02 · SELECTED WORK
                </span>
                <h2 className="font-headline text-[24px] sm:text-[36px] leading-[30px] sm:leading-[42px] tracking-[-0.6px] sm:tracking-[-1.1px] font-semibold text-on-surface">
                  Systems &amp; shipped products.
                </h2>
              </div>
              <span className="font-label text-[12px] text-subtle hidden md:inline">
                Hover cards for 3D depth separation
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
              {PROJECTS.map((project, idx) => (
                <article
                  key={project.slug}
                  onMouseMove={handleProjectTiltMove}
                  onMouseLeave={handleProjectTiltLeave}
                  className="spotlight-card project-tilt-card h-full flex flex-col justify-between p-5 sm:p-6 rounded-xl bg-surface-card border border-outline hover:border-outline-hover"
                >
                  <div>
                    {/* Layered 3D preview container */}
                    <Link
                      href={`/projects?project=${project.slug}`}
                      className="block relative mb-5 sm:mb-6 rounded border border-outline bg-surface overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan-bright"
                    >
                      <div
                        className="pointer-events-none absolute inset-x-8 -bottom-6 h-16 rounded-full bg-gradient-to-r from-accent-cyan to-accent-teal opacity-20 blur-xl"
                        aria-hidden="true"
                      />
                      <PortfolioImage
                        src={project.image}
                        alt={project.imageAlt}
                        fallbackTitle={project.title}
                        priority={idx < 2}
                        className="project-preview-layer w-full h-48 sm:h-56"
                      />
                    </Link>

                    <header className="mb-2">
                      <Link
                        href={`/projects?project=${project.slug}`}
                        className="hover:text-accent-cyan transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan-bright rounded-sm"
                      >
                        <h3 className="font-title text-[20px] leading-[28px] tracking-[-0.4px] font-semibold text-on-surface-card">
                          {project.title}
                        </h3>
                      </Link>
                      <p className="font-body text-[15px] leading-[24px] text-subtle mt-1">
                        {project.cardSummary}
                      </p>
                    </header>

                    {/* Unboxed inline metadata for tech stack */}
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 mt-4 mb-6 font-label text-[11px] text-subtle">
                      {project.tags.map((tag, tagIdx) => (
                        <span key={tag} className="inline-flex items-center gap-2">
                          <span>{tag}</span>
                          {tagIdx < project.tags.length - 1 ? (
                            <span aria-hidden="true" className="text-muted">
                              ·
                            </span>
                          ) : null}
                        </span>
                      ))}
                    </div>
                  </div>

                  <footer className="flex items-center justify-between pt-4 border-t border-outline">
                    <span className="font-label text-[12px] text-subtle">
                      {project.shortCategory}
                    </span>
                    <div className="flex items-center gap-4">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 font-label text-[12px] text-subtle hover:text-on-surface transition-colors duration-150 whitespace-nowrap shrink-0"
                      >
                        <span>GitHub</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                      <Link
                        href={`/projects?project=${project.slug}`}
                        className="inline-flex items-center gap-1 font-label text-[12px] text-on-surface hover:text-accent-cyan transition-colors duration-150 whitespace-nowrap shrink-0"
                      >
                        <span>Inspect 3D</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </footer>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 5. SKILLS: 3D CONSTELLATION + GROUPED SELECTORS */}
        <section
          id="skills"
          className="max-w-[1200px] mx-auto px-4 sm:px-8 py-12 sm:py-24"
        >
          <MiniSkillsConstellation />
        </section>

        {/* 6. EXPERIENCE TIMELINE */}
        <section
          id="experience"
          className="max-w-[1200px] mx-auto px-4 sm:px-8 py-12 sm:py-24"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-4">
              <span className="font-label text-[12px] text-subtle block mb-1">
                04 · TIMELINE
              </span>
              <h2 className="font-headline text-[24px] sm:text-[36px] leading-[30px] sm:leading-[42px] tracking-[-0.6px] sm:tracking-[-1.1px] font-semibold text-on-surface text-balance">
                Experience &amp; milestones.
              </h2>
              <p className="font-body text-[15px] leading-[24px] text-subtle mt-2 text-pretty">
                Consistent progression across competitive algorithms, student
                engineering leadership, and production software.
              </p>
            </div>

            <div className="lg:col-span-8 relative pl-6 sm:pl-8 border-l border-outline flex flex-col gap-8">
              {TIMELINE.map((entry) => (
                <div key={entry.title} className="relative">
                  <span
                    className={`absolute -left-[29px] sm:-left-[37px] top-1.5 w-2.5 h-2.5 rounded-full ring-4 ring-surface ${
                      entry.featured
                        ? 'bg-gradient-to-tr from-accent-cyan to-accent-teal'
                        : 'bg-surface-elevated border border-outline-hover'
                    }`}
                    aria-hidden="true"
                  />
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                    <h3 className="font-title text-[18px] sm:text-[20px] leading-[26px] sm:leading-[28px] tracking-[-0.4px] font-semibold text-on-surface">
                      {entry.title}
                    </h3>
                    <span className="font-label text-[12px] text-subtle tabular-nums shrink-0">
                      {entry.period}
                    </span>
                  </div>
                  <p className="font-body text-[15px] leading-[24px] text-subtle mt-1">
                    {entry.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 7. CONTACT + FOOTER */}
        <section
          id="contact"
          className="max-w-[1200px] mx-auto px-4 sm:px-8 pt-12 sm:pt-24 pb-12"
        >
          <div className="relative rounded-2xl border border-outline bg-surface-card overflow-hidden p-6 sm:p-12">
            {/* 3D Glowing Orb Background Visual */}
            <div
              className="pointer-events-none absolute inset-0 opacity-45"
              aria-hidden="true"
            >
              <PortfolioImage
                src={CONTACT_ORB_IMAGE}
                alt=""
                className="w-full h-full animate-float-slow"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-surface-card via-surface-card/75 to-surface-card/40" />
            </div>

            <div className="relative z-10 max-w-2xl mx-auto text-center flex flex-col items-center gap-5 sm:gap-6">
              <span className="font-label text-[12px] text-subtle">
                05 · GET IN TOUCH
              </span>
              <h2 className="font-display text-[28px] sm:text-[48px] leading-[34px] sm:leading-[52px] tracking-[-0.8px] sm:tracking-[-1.6px] font-semibold text-on-surface text-balance">
                Let’s build something enduring.
              </h2>
              <p className="font-body text-[15px] leading-[24px] text-subtle text-pretty">
                Open to software engineering internships, backend/ML
                collaborations, and ambitious product teams.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 pt-1 w-full">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-2.5 min-h-[44px] rounded bg-primary text-on-primary font-label text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan-bright"
                >
                  {copied ? (
                    <Check className="w-4 h-4 text-status-available" aria-hidden="true" />
                  ) : (
                    <Copy className="w-4 h-4" aria-hidden="true" />
                  )}
                  <span>
                    {copied ? 'Copied to clipboard' : CONTACT_EMAIL}
                  </span>
                  <kbd className="hidden sm:inline-block px-1.5 py-0.5 rounded bg-surface-card text-on-surface font-label text-[11px]">
                    C
                  </kbd>
                </button>

                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="inline-flex items-center justify-center gap-1.5 px-6 py-2.5 min-h-[44px] rounded bg-surface border border-outline text-on-surface font-label text-[13px] font-medium whitespace-nowrap shrink-0 hover:border-outline-hover transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan-bright"
                >
                  <span>Open mail client</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-6 pt-2">
                <a
                  href={GITHUB_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-label text-[12px] text-subtle hover:text-on-surface transition-colors duration-150"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-label text-[12px] text-subtle hover:text-on-surface transition-colors duration-150"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
                <a
                  href={RESUME_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-label text-[12px] text-subtle hover:text-on-surface transition-colors duration-150"
                >
                  <span>Resume</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </section>

        <SiteFooter />
      </main>
    </>
  );
}
