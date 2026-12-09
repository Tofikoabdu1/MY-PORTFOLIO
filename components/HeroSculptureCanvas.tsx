'use client';

import { useEffect, useRef } from 'react';

const PHI = (1 + Math.sqrt(5)) / 2;

const RAW_VERTS: [number, number, number][] = [
  [-1, PHI, 0],
  [1, PHI, 0],
  [-1, -PHI, 0],
  [1, -PHI, 0],
  [0, -1, PHI],
  [0, 1, PHI],
  [0, -1, -PHI],
  [0, 1, -PHI],
  [PHI, 0, -1],
  [PHI, 0, 1],
  [-PHI, 0, -1],
  [-PHI, 0, 1],
].map((v) => {
  const len = Math.hypot(v[0], v[1], v[2]);
  return [v[0] / len, v[1] / len, v[2] / len] as [number, number, number];
});

const FACES: [number, number, number][] = [
  [0, 11, 5],
  [0, 5, 1],
  [0, 1, 7],
  [0, 7, 10],
  [0, 10, 11],
  [1, 5, 9],
  [5, 11, 4],
  [11, 10, 2],
  [10, 7, 6],
  [7, 1, 8],
  [3, 9, 4],
  [3, 4, 2],
  [3, 2, 6],
  [3, 6, 8],
  [3, 8, 9],
  [4, 9, 5],
  [2, 4, 11],
  [6, 2, 10],
  [8, 6, 7],
  [9, 8, 1],
];

function rotPoint(
  p: [number, number, number],
  rx: number,
  ry: number,
  rz: number
): [number, number, number] {
  const [x, y, z] = p;
  const cy = Math.cos(ry);
  const sy = Math.sin(ry);
  const x1 = x * cy - z * sy;
  const z1 = x * sy + z * cy;
  const cx = Math.cos(rx);
  const sx = Math.sin(rx);
  const y2 = y * cx - z1 * sx;
  const z2 = y * sx + z1 * cx;
  const cz = Math.cos(rz);
  const sz = Math.sin(rz);
  return [x1 * cz - y2 * sz, x1 * sz + y2 * cz, z2];
}

export function HeroSculptureCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let ax = 0.4;
    let ay = 0.2;
    let az = 0.1;
    let targetTiltX = 0;
    let targetTiltY = 0;
    let dragging = false;
    let lastX = 0;
    let lastY = 0;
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
      lastX = e.clientX;
      lastY = e.clientY;
    };

    const onPointerUp = () => {
      dragging = false;
    };

    const onPointerMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      if (dragging) {
        ay += (e.clientX - lastX) * 0.01;
        ax += (e.clientY - lastY) * 0.01;
        lastX = e.clientX;
        lastY = e.clientY;
      } else {
        targetTiltY = ((e.clientX - r.left) / Math.max(1, r.width) - 0.5) * 0.5;
        targetTiltX = ((e.clientY - r.top) / Math.max(1, r.height) - 0.5) * 0.5;
      }
    };

    const onPointerLeave = () => {
      targetTiltX = 0;
      targetTiltY = 0;
    };

    canvas.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointerup', onPointerUp);
    canvas.addEventListener('pointermove', onPointerMove);
    canvas.addEventListener('pointerleave', onPointerLeave);

    function renderFrame() {
      if (!canvas || !ctx) return;
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (w === 0 || h === 0) {
        animId = requestAnimationFrame(renderFrame);
        return;
      }

      ctx.clearRect(0, 0, w, h);

      if (!dragging && !prefersReducedMotion) {
        ay += 0.0065;
        ax += 0.0032;
        az += 0.0018;
      }

      const curX = ax + targetTiltX;
      const curY = ay + targetTiltY;
      const radius = Math.min(w, h) * 0.25;

      // Subtle cyan radial core glow
      const grad = ctx.createRadialGradient(
        w / 2,
        h / 2,
        10,
        w / 2,
        h / 2,
        radius * 1.9
      );
      grad.addColorStop(0, 'rgba(34, 211, 238, 0.18)');
      grad.addColorStop(0.5, 'rgba(6, 182, 212, 0.06)');
      grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // Draw 2 interlocking 3D gyroscopic rings
      [0, 1].forEach((ringIdx) => {
        const segs = 48;
        ctx.beginPath();
        for (let s = 0; s <= segs; s++) {
          const t = (s / segs) * Math.PI * 2;
          const rp: [number, number, number] =
            ringIdx === 0
              ? [Math.cos(t) * 1.38, Math.sin(t) * 1.38, 0]
              : [Math.cos(t) * 1.52, 0, Math.sin(t) * 1.52];
          const rr = rotPoint(
            rp,
            curX * (ringIdx === 0 ? 0.8 : -0.6),
            curY * (ringIdx === 0 ? -0.7 : 0.9),
            az
          );
          const sc = 3.2 / (4.2 - rr[2]);
          const px = w / 2 + rr[0] * radius * sc;
          const py = h / 2 + rr[1] * radius * sc;
          if (s === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.strokeStyle =
          ringIdx === 0
            ? 'rgba(34, 211, 238, 0.42)'
            : 'rgba(255, 255, 255, 0.18)';
        ctx.lineWidth = ringIdx === 0 ? 1.4 : 1;
        ctx.stroke();
      });

      // Transform icosahedron vertices
      const tv = RAW_VERTS.map((v) => rotPoint(v, curX, curY, az));
      const sortedFaces = FACES.map((f) => {
        const a = tv[f[0]];
        const b = tv[f[1]];
        const c = tv[f[2]];
        const zAvg = (a[2] + b[2] + c[2]) / 3;
        const ux = b[0] - a[0];
        const uy = b[1] - a[1];
        const uz = b[2] - a[2];
        const vx = c[0] - a[0];
        const vy = c[1] - a[1];
        const vz = c[2] - a[2];
        const nx = uy * vz - uz * vy;
        const ny = uz * vx - ux * vz;
        const nz = ux * vy - uy * vx;
        const nLen = Math.hypot(nx, ny, nz) || 1;
        return {
          a,
          b,
          c,
          z: zAvg,
          nx: nx / nLen,
          ny: ny / nLen,
          nz: nz / nLen,
        };
      }).sort((f1, f2) => f1.z - f2.z);

      sortedFaces.forEach((face) => {
        if (face.nz < -0.15) return;
        const pts = [face.a, face.b, face.c].map((p) => {
          const sc = 3.2 / (4.2 - p[2]);
          return [w / 2 + p[0] * radius * sc, h / 2 + p[1] * radius * sc];
        });
        const light = Math.max(
          0,
          face.nx * -0.4 + face.ny * -0.5 + face.nz * 0.77
        );
        const cyanRim = Math.pow(Math.max(0, 1 - Math.abs(face.nz)), 2);

        ctx.beginPath();
        ctx.moveTo(pts[0][0], pts[0][1]);
        ctx.lineTo(pts[1][0], pts[1][1]);
        ctx.lineTo(pts[2][0], pts[2][1]);
        ctx.closePath();

        const shade = Math.round(12 + light * 42);
        ctx.fillStyle = `rgba(${shade}, ${Math.round(
          shade + cyanRim * 38
        )}, ${Math.round(shade + cyanRim * 48)}, 0.86)`;
        ctx.fill();

        ctx.strokeStyle =
          cyanRim > 0.35
            ? 'rgba(34, 211, 238, 0.72)'
            : 'rgba(255, 255, 255, 0.22)';
        ctx.lineWidth = 1;
        ctx.stroke();
      });

      if (!prefersReducedMotion) {
        animId = requestAnimationFrame(renderFrame);
      }
    }

    renderFrame();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      canvas.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerleave', onPointerLeave);
    };
  }, []);

  return (
    <div className="relative w-full max-w-[440px] aspect-square max-h-[280px] sm:max-h-[440px] rounded-2xl border border-outline bg-surface-card overflow-hidden">
      <canvas
        ref={canvasRef}
        aria-label="Interactive 3D glass-and-chrome geometric icosahedron sculpture"
        className="w-full h-full block cursor-grab active:cursor-grabbing touch-none"
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-surface via-surface/50 to-transparent"
        aria-hidden="true"
      />
      <div className="pointer-events-none absolute bottom-4 left-4 right-4 flex items-center justify-between">
        <span className="font-label text-[11px] tracking-[0.5px] text-subtle">
          LIVE 3D · DRAG OR MOVE CURSOR
        </span>
        <span className="font-label text-[11px] tracking-[0.5px] text-accent-cyan tabular-nums">
          60 FPS
        </span>
      </div>
    </div>
  );
}
