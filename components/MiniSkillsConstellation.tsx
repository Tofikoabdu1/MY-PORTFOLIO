'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SKILL_GROUPS } from '@/lib/portfolio-data';

interface MiniNode {
  name: string;
  projects: string;
  x: number;
  y: number;
  z: number;
}

const MINI_NODES: MiniNode[] = [
  { name: 'Python', projects: 'Insurance Risk Analytics (ML)', x: -0.7, y: -0.4, z: 0.3 },
  { name: 'TypeScript', projects: 'Blog Application, Project Tracker', x: 0.6, y: -0.5, z: 0.4 },
  { name: 'C++', projects: 'Competitive Programming (ALX Award)', x: -0.8, y: 0.4, z: -0.3 },
  { name: 'React', projects: 'Library System, Project Tracker', x: 0.2, y: 0.0, z: 0.7 },
  { name: 'Next.js', projects: 'Blog Application', x: 0.8, y: 0.2, z: -0.2 },
  { name: 'Node.js', projects: 'Library System, Project Tracker', x: -0.1, y: 0.6, z: 0.2 },
  { name: 'MongoDB', projects: 'Library Management System', x: -0.4, y: 0.7, z: -0.4 },
  { name: 'PostgreSQL', projects: 'Blog Application', x: 0.5, y: 0.6, z: -0.5 },
  { name: 'scikit-learn', projects: 'Insurance Risk Analytics (ML)', x: -0.3, y: -0.7, z: -0.2 },
  { name: 'Docker', projects: 'Production Deployments', x: 0.1, y: -0.6, z: -0.6 },
];

const MINI_EDGES: [number, number][] = [
  [0, 8],
  [0, 2],
  [1, 3],
  [1, 4],
  [3, 5],
  [5, 6],
  [4, 7],
  [1, 7],
  [8, 9],
  [5, 9],
  [3, 4],
];

const SKILL_CONNECTIONS: Record<string, string> = {
  Python: 'Insurance Risk Analytics (ML)',
  TypeScript: 'Blog Application · Project Tracker',
  'C++': 'Competitive Programming (ALX Award)',
  JavaScript: 'Library System · Project Tracker',
  SQL: 'Blog Application (PostgreSQL)',
  React: 'Library System · Project Tracker',
  'Next.js': 'Blog Application',
  'Tailwind CSS': 'Blog Application · Project Tracker',
  'Node.js': 'Library System · Project Tracker',
  Express: 'Library Management System',
  MongoDB: 'Library Management System',
  PostgreSQL: 'Blog Application',
  'scikit-learn': 'Insurance Risk Analytics (ML)',
  Pandas: 'Insurance Risk Analytics (ML)',
  Docker: 'Library System · Project Tracker',
  Git: 'All shipped repositories',
};

export function MiniSkillsConstellation() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const activeSkillRef = useRef<string | null>(null);
  const [activeSkill, setActiveSkill] = useState<string | null>(null);
  const [readout, setReadout] = useState<string>('All systems active');

  useEffect(() => {
    activeSkillRef.current = activeSkill;
  }, [activeSkill]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let angleY = 0.2;
    let hoveredIdx = -1;
    let mouseX = -999;
    let mouseY = -999;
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

    const onMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseX = e.clientX - rect.left;
      mouseY = e.clientY - rect.top;
    };

    const onMouseLeave = () => {
      mouseX = -999;
      mouseY = -999;
      hoveredIdx = -1;
      if (!activeSkillRef.current) {
        setReadout('All systems active');
      }
    };

    canvas.addEventListener('mousemove', onMouseMove);
    canvas.addEventListener('mouseleave', onMouseLeave);

    function render() {
      if (!canvas || !ctx) return;
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (w === 0 || h === 0) {
        animId = requestAnimationFrame(render);
        return;
      }

      ctx.clearRect(0, 0, w, h);
      if (!prefersReducedMotion) {
        angleY += 0.003;
      }

      const cosY = Math.cos(angleY);
      const sinY = Math.sin(angleY);

      const projected = MINI_NODES.map((n, idx) => {
        const rx = n.x * cosY - n.z * sinY;
        const rz = n.x * sinY + n.z * cosY;
        const scale = 2.4 / (3.2 - rz);
        const px = w / 2 + rx * (w * 0.28) * scale;
        const py = h / 2 + n.y * (h * 0.28) * scale;
        return { px, py, scale, idx, name: n.name };
      });

      let focusIdx = -1;
      if (activeSkillRef.current) {
        focusIdx = MINI_NODES.findIndex(
          (n) => n.name === activeSkillRef.current
        );
      }

      if (mouseX > 0) {
        let found = -1;
        projected.forEach((p) => {
          if (Math.hypot(p.px - mouseX, p.py - mouseY) < 24) {
            found = p.idx;
          }
        });
        if (found !== -1) {
          hoveredIdx = found;
          focusIdx = found;
          setReadout(`${MINI_NODES[found].name} → ${MINI_NODES[found].projects}`);
        } else if (hoveredIdx !== -1) {
          hoveredIdx = -1;
          if (!activeSkillRef.current) {
            setReadout('All systems active');
          }
        }
      }

      MINI_EDGES.forEach((edge) => {
        const a = projected[edge[0]];
        const b = projected[edge[1]];
        const active = focusIdx === edge[0] || focusIdx === edge[1];
        ctx.beginPath();
        ctx.moveTo(a.px, a.py);
        ctx.lineTo(b.px, b.py);
        ctx.strokeStyle = active
          ? 'rgba(34, 211, 238, 0.85)'
          : 'rgba(255, 255, 255, 0.12)';
        ctx.lineWidth = active ? 1.5 : 1;
        ctx.stroke();
      });

      projected.forEach((p) => {
        const isHot = focusIdx === p.idx;
        const r = (isHot ? 7 : 4.5) * p.scale;
        ctx.beginPath();
        ctx.arc(p.px, p.py, r, 0, Math.PI * 2);
        ctx.fillStyle = isHot ? '#22D3EE' : '#EDEDED';
        ctx.fill();

        ctx.font = `${isHot ? '600 12px' : '500 11px'} "Source Code Pro", monospace`;
        ctx.fillStyle = isHot ? '#FFFFFF' : '#A1A1AA';
        ctx.fillText(p.name, p.px + r + 6, p.py + 4);
      });

      if (!prefersReducedMotion) {
        animId = requestAnimationFrame(render);
      }
    }

    render();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      canvas.removeEventListener('mousemove', onMouseMove);
      canvas.removeEventListener('mouseleave', onMouseLeave);
    };
  }, []);

  function handleSkillSelect(skillId: string) {
    setActiveSkill((prev) => {
      const next = prev === skillId ? null : skillId;
      if (next) {
        setReadout(`${next} → ${SKILL_CONNECTIONS[next] ?? 'Core stack'}`);
      } else {
        setReadout('All systems active');
      }
      return next;
    });
  }

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="font-label text-[12px] text-subtle block mb-1">
            03 · TECHNICAL CONSTELLATION
          </span>
          <h2 className="font-headline text-[24px] sm:text-[36px] leading-[30px] sm:leading-[42px] tracking-[-0.6px] sm:tracking-[-1.1px] font-semibold text-on-surface">
            Connected stack &amp; tools.
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <p className="font-label text-[12px] text-subtle">
            Hover or click a tag to inspect project connections
          </p>
          <Link
            href="/skills"
            className="inline-flex items-center gap-1.5 font-label text-[12px] text-accent-cyan hover:text-accent-cyan-bright transition-colors whitespace-nowrap shrink-0"
          >
            <span>Open 3D constellation</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Interactive 3D Constellation Canvas (Desktop & Tablet) */}
        <div className="hidden md:flex lg:col-span-7 relative rounded-xl bg-surface-card border border-outline overflow-hidden min-h-[380px] flex-col justify-between p-4">
          <div className="flex items-center justify-between z-10 pointer-events-none">
            <span className="font-label text-[11px] tracking-[0.5px] text-subtle">
              3D SKILL GRAPH
            </span>
            <span className="font-label text-[11px] tracking-[0.5px] text-accent-cyan">
              {readout}
            </span>
          </div>
          <canvas
            ref={canvasRef}
            aria-label="Interactive 3D skill graph"
            className="absolute inset-0 w-full h-full cursor-crosshair"
          />
          <div className="flex items-center justify-between z-10 pointer-events-none">
            <span className="font-label text-[11px] tracking-[0.5px] text-subtle">
              HOVER NODE TO TRACE CONNECTIONS
            </span>
          </div>
        </div>

        {/* Grouped Interactive Skill Selectors */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          <div className="p-6 rounded-xl bg-surface-card border border-outline flex flex-col gap-4 h-full justify-between">
            {SKILL_GROUPS.map((group, groupIndex) => (
              <div
                key={group.label}
                className={
                  groupIndex > 0 ? 'border-t border-outline pt-4' : ''
                }
              >
                <h3 className="font-label text-[12px] text-subtle mb-2.5">
                  {group.label}
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {group.skills.map((skill) => {
                    const isSelected = activeSkill === skill.id;
                    return (
                      <button
                        key={skill.id}
                        type="button"
                        onClick={() => handleSkillSelect(skill.id)}
                        onMouseEnter={() => {
                          setActiveSkill(skill.id);
                          setReadout(
                            `${skill.label} → ${
                              SKILL_CONNECTIONS[skill.id] ?? 'Core stack'
                            }`
                          );
                        }}
                        onMouseLeave={() => {
                          setActiveSkill(null);
                          setReadout('All systems active');
                        }}
                        className={`px-3 py-1.5 min-h-[34px] rounded-md border font-label text-[12px] whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan-bright ${
                          isSelected
                            ? 'bg-primary text-on-primary border-primary'
                            : 'bg-surface-elevated border-outline text-subtle hover:text-on-surface hover:border-outline-hover'
                        }`}
                      >
                        {skill.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}

            <div className="md:hidden border-t border-outline pt-4 flex items-center justify-between gap-2">
              <span className="font-label text-[11px] text-accent-cyan truncate">
                {readout}
              </span>
              <Link
                href="/skills"
                className="font-label text-[11px] text-on-surface underline underline-offset-4 whitespace-nowrap shrink-0"
              >
                Explorer ↗
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
