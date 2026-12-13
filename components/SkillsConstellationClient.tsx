'use client';

import Link from 'next/link';
import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowUpRight, RotateCcw } from 'lucide-react';
import {
  CONSTELLATION_EDGES,
  CONSTELLATION_NODES,
  SkillDomain,
} from '@/lib/portfolio-data';
import { SiteFooter } from '@/components/SiteFooter';
import { SiteHeader } from '@/components/SiteHeader';

const FILTER_OPTIONS: { id: SkillDomain; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'Languages', label: 'Languages' },
  { id: 'Frontend', label: 'Frontend' },
  { id: 'Backend', label: 'Backend' },
  { id: 'ML', label: 'ML / Data' },
];

export function SkillsConstellationClient() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [selectedIdx, setSelectedIdx] = useState<number>(1); // TypeScript default
  const [activeFilter, setActiveFilter] = useState<SkillDomain>('all');

  const selectedIdxRef = useRef(selectedIdx);
  const activeFilterRef = useRef(activeFilter);
  const orbitRef = useRef({ angleY: 0.2, angleX: 0.12 });

  useEffect(() => {
    selectedIdxRef.current = selectedIdx;
  }, [selectedIdx]);

  useEffect(() => {
    activeFilterRef.current = activeFilter;
  }, [activeFilter]);

  const filteredStats = useMemo(() => {
    const visibleIndices = new Set(
      CONSTELLATION_NODES.map((n, idx) =>
        activeFilter === 'all' || n.group === activeFilter ? idx : -1
      ).filter((idx) => idx >= 0)
    );
    const edgeCount = CONSTELLATION_EDGES.filter(
      ([a, b]) => visibleIndices.has(a) || visibleIndices.has(b)
    ).length;
    return {
      nodes: visibleIndices.size,
      edges: edgeCount,
    };
  }, [activeFilter]);

  const selectedNode = CONSTELLATION_NODES[selectedIdx] ?? CONSTELLATION_NODES[1];

  const neighborIndices = useMemo(() => {
    const list: number[] = [];
    CONSTELLATION_EDGES.forEach(([a, b]) => {
      if (a === selectedIdx) list.push(b);
      if (b === selectedIdx) list.push(a);
    });
    return list;
  }, [selectedIdx]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let dragging = false;
    let moved = false;
    let lastX = 0;
    let lastY = 0;
    let hoveredIdx = -1;
    let mx = -999;
    let my = -999;
    let animId = 0;

    function resize() {
      if (!canvas || !canvas.parentElement || !ctx) return;
      const rect = canvas.parentElement.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    resize();
    window.addEventListener('resize', resize);

    const onPointerDown = (e: PointerEvent) => {
      dragging = true;
      moved = false;
      lastX = e.clientX;
      lastY = e.clientY;
    };

    const onPointerUp = () => {
      dragging = false;
    };

    const onPointerMoveWindow = (e: PointerEvent) => {
      if (dragging) {
        const dx = e.clientX - lastX;
        const dy = e.clientY - lastY;
        if (Math.abs(dx) > 2 || Math.abs(dy) > 2) moved = true;
        orbitRef.current.angleY += dx * 0.008;
        orbitRef.current.angleX += dy * 0.006;
        lastX = e.clientX;
        lastY = e.clientY;
      }
    };

    const onPointerMoveCanvas = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      mx = e.clientX - r.left;
      my = e.clientY - r.top;
    };

    const onPointerLeaveCanvas = () => {
      mx = -999;
      my = -999;
      hoveredIdx = -1;
    };

    const onClickCanvas = () => {
      if (!moved && hoveredIdx >= 0) {
        setSelectedIdx(hoveredIdx);
      }
    };

    canvas.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('pointermove', onPointerMoveWindow);
    canvas.addEventListener('pointermove', onPointerMoveCanvas);
    canvas.addEventListener('pointerleave', onPointerLeaveCanvas);
    canvas.addEventListener('click', onClickCanvas);

    function draw() {
      if (!canvas || !ctx) return;
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (w === 0 || h === 0) {
        animId = requestAnimationFrame(draw);
        return;
      }

      ctx.clearRect(0, 0, w, h);
      if (!dragging && !prefersReducedMotion) {
        orbitRef.current.angleY += 0.0022;
      }

      const cosY = Math.cos(orbitRef.current.angleY);
      const sinY = Math.sin(orbitRef.current.angleY);
      const cosX = Math.cos(orbitRef.current.angleX);
      const sinX = Math.sin(orbitRef.current.angleX);
      const filter = activeFilterRef.current;

      const proj = CONSTELLATION_NODES.map((n, i) => {
        const rx = n.x * cosY - n.z * sinY;
        const rz = n.x * sinY + n.z * cosY;
        const ry = n.y * cosX - rz * sinX;
        const fz = n.y * sinX + rz * cosX;
        const scale = 2.6 / (3.4 - fz);
        return {
          px: w / 2 + rx * (w * 0.3) * scale,
          py: h / 2 + ry * (h * 0.3) * scale,
          scale,
          idx: i,
          visible: filter === 'all' || n.group === filter,
        };
      });

      hoveredIdx = -1;
      if (mx > 0) {
        proj.forEach((p) => {
          if (p.visible && Math.hypot(p.px - mx, p.py - my) < 22) {
            hoveredIdx = p.idx;
          }
        });
      }

      const focusIdx = hoveredIdx >= 0 ? hoveredIdx : selectedIdxRef.current;

      CONSTELLATION_EDGES.forEach(([aIdx, bIdx]) => {
        const a = proj[aIdx];
        const b = proj[bIdx];
        if (!a.visible && !b.visible) return;
        const hot = aIdx === focusIdx || bIdx === focusIdx;
        ctx.beginPath();
        ctx.moveTo(a.px, a.py);
        ctx.lineTo(b.px, b.py);
        ctx.strokeStyle = hot
          ? 'rgba(34, 211, 238, 0.85)'
          : 'rgba(255, 255, 255, 0.10)';
        ctx.lineWidth = hot ? 1.6 : 1;
        ctx.stroke();
      });

      proj.forEach((p) => {
        const isHot = p.idx === focusIdx;
        const alpha = p.visible ? 1 : 0.2;
        const r = (isHot ? 7.5 : 4.5) * p.scale;
        ctx.globalAlpha = alpha;
        ctx.beginPath();
        ctx.arc(p.px, p.py, r, 0, Math.PI * 2);
        ctx.fillStyle = isHot ? '#22D3EE' : '#EDEDED';
        ctx.fill();

        ctx.font = `${isHot ? '600 13px' : '500 11px'} "Source Code Pro", monospace`;
        ctx.fillStyle = isHot ? '#FFFFFF' : '#A1A1AA';
        ctx.fillText(CONSTELLATION_NODES[p.idx].name, p.px + r + 7, p.py + 4);
        ctx.globalAlpha = 1;
      });

      if (!prefersReducedMotion) {
        animId = requestAnimationFrame(draw);
      }
    }

    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      canvas.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointermove', onPointerMoveWindow);
      canvas.removeEventListener('pointermove', onPointerMoveCanvas);
      canvas.removeEventListener('pointerleave', onPointerLeaveCanvas);
      canvas.removeEventListener('click', onClickCanvas);
    };
  }, []);

  function handleFilterChange(domain: SkillDomain) {
    setActiveFilter(domain);
    if (domain !== 'all') {
      const firstInDomain = CONSTELLATION_NODES.findIndex(
        (n) => n.group === domain
      );
      if (firstInDomain >= 0) {
        setSelectedIdx(firstInDomain);
      }
    }
  }

  function handleResetOrbit() {
    orbitRef.current = { angleY: 0.2, angleX: 0.12 };
  }

  const visibleNodes = CONSTELLATION_NODES.map((node, idx) => ({
    node,
    idx,
  })).filter(
    ({ node }) => activeFilter === 'all' || node.group === activeFilter
  );

  return (
    <>
      <SiteHeader activeSection="skills" />

      <main className="relative z-10 min-h-screen max-w-[1200px] mx-auto px-4 sm:px-8 py-6 sm:py-8 flex flex-col gap-6">
        {/* Header & Category Filter Strip */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-outline">
          <div>
            <Link
              href="/#skills"
              className="inline-flex items-center gap-1.5 font-label text-[12px] text-subtle hover:text-on-surface mb-2 transition-colors whitespace-nowrap shrink-0"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back to Portfolio</span>
            </Link>
            <h1 className="font-display text-[28px] sm:text-[48px] leading-[34px] sm:leading-[52px] tracking-[-0.8px] sm:tracking-[-1.6px] font-semibold text-on-surface text-balance">
              Interactive Skills Constellation
            </h1>
            <p className="font-body text-[15px] leading-[24px] text-subtle mt-1">
              Explore how languages, frameworks, and ML tools connect across
              shipped systems.
            </p>
          </div>

          <div
            className="flex flex-wrap items-center gap-1 p-1 rounded-lg bg-surface-card border border-outline self-start md:self-auto"
            role="group"
            aria-label="Filter skill domain"
          >
            {FILTER_OPTIONS.map((opt) => {
              const active = activeFilter === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => handleFilterChange(opt.id)}
                  className={`px-3.5 py-1.5 min-h-[34px] rounded-md font-label text-[12px] whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan-bright ${
                    active
                      ? 'bg-primary text-on-primary font-medium'
                      : 'text-subtle hover:text-on-surface'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Mobile Tag-Grid Selector */}
        <div className="md:hidden p-4 rounded-xl bg-surface-card border border-outline flex flex-col gap-3">
          <span className="font-label text-[11px] text-subtle">
            TAP ANY NODE TO INSPECT
          </span>
          <div className="flex flex-wrap gap-1.5">
            {visibleNodes.map(({ node, idx }) => {
              const active = idx === selectedIdx;
              return (
                <button
                  key={node.name}
                  type="button"
                  onClick={() => setSelectedIdx(idx)}
                  className={`px-3 py-1.5 min-h-[36px] rounded-md border font-label text-[12px] whitespace-nowrap shrink-0 transition-colors ${
                    active
                      ? 'bg-primary text-on-primary border-primary font-medium'
                      : 'bg-surface-elevated border-outline text-subtle hover:text-on-surface'
                  }`}
                >
                  {node.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Main 3D Constellation + Inspector Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* 3D Constellation Viewport */}
          <div className="flex lg:col-span-8 relative rounded-2xl border border-outline bg-surface-card overflow-hidden min-h-[320px] md:min-h-[540px] flex-col justify-between p-4 sm:p-6">
            <div className="flex items-center justify-between z-10 pointer-events-none">
              <span className="font-label text-[12px] text-subtle">
                3D NEURAL GRAPH · DRAG TO ORBIT
              </span>
              <span className="font-label text-[12px] text-accent-cyan tabular-nums">
                {filteredStats.nodes} Nodes · {filteredStats.edges} Connections
              </span>
            </div>

            <canvas
              ref={canvasRef}
              aria-label="Interactive 3D skills constellation graph"
              className="absolute inset-0 w-full h-full cursor-grab active:cursor-grabbing touch-none"
            />

            <div className="flex items-center justify-between z-10">
              <span className="font-label text-[11px] text-subtle pointer-events-none">
                CLICK OR HOVER A NODE TO INSPECT
              </span>
              <button
                type="button"
                onClick={handleResetOrbit}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 min-h-[34px] rounded-md bg-surface border border-outline font-label text-[11px] text-subtle hover:text-on-surface hover:border-outline-hover transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan-bright"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Reset orbit</span>
              </button>
            </div>
          </div>

          {/* Node Inspector Panel */}
          <aside className="lg:col-span-4 flex flex-col gap-4">
            <div className="p-6 rounded-2xl border border-outline bg-surface-card flex flex-col gap-5 h-full justify-between">
              <div className="flex flex-col gap-5">
                <div>
                  <span className="font-label text-[11px] text-accent-cyan block mb-1">
                    {selectedNode.group.toUpperCase()} · NODE
                  </span>
                  <h2 className="font-headline text-[24px] leading-[30px] tracking-[-0.5px] font-semibold text-on-surface">
                    {selectedNode.name}
                  </h2>
                  <p className="font-body text-[15px] leading-[24px] text-subtle mt-1 text-pretty">
                    {selectedNode.desc}
                  </p>
                </div>

                <div className="border-t border-outline pt-4">
                  <span className="font-label text-[11px] text-subtle block mb-2.5">
                    CONNECTED PROJECTS
                  </span>
                  <div className="flex flex-col gap-2">
                    {selectedNode.projects.map((proj) => (
                      <Link
                        key={proj.title}
                        href={proj.href}
                        className="p-3 rounded-lg bg-surface-elevated border border-outline hover:border-outline-hover flex items-center justify-between transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan-bright"
                      >
                        <span className="font-title text-[15px] font-medium text-on-surface">
                          {proj.title}
                        </span>
                        <span className="inline-flex items-center gap-1 font-label text-[11px] text-accent-cyan whitespace-nowrap shrink-0">
                          <span>View</span>
                          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="border-t border-outline pt-4">
                  <span className="font-label text-[11px] text-subtle block mb-2.5">
                    NEIGHBOR NODES
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {neighborIndices.map((ni) => {
                      const neighbor = CONSTELLATION_NODES[ni];
                      return (
                        <button
                          key={neighbor.name}
                          type="button"
                          onClick={() => setSelectedIdx(ni)}
                          className="px-3 py-1.5 min-h-[32px] rounded-md bg-surface-elevated border border-outline hover:border-outline-hover font-label text-[11px] text-subtle hover:text-on-surface whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan-bright"
                        >
                          {neighbor.name}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="border-t border-outline pt-4 flex items-center justify-between">
                <span className="font-label text-[11px] text-subtle">
                  PROFICIENCY
                </span>
                <span className="font-label text-[12px] text-on-surface">
                  {selectedNode.level}
                </span>
              </div>
            </div>
          </aside>
        </div>

        <SiteFooter rightNote="INTERACTIVE 3D CONSTELLATION" />
      </main>
    </>
  );
}
