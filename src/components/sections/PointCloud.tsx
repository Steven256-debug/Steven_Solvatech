"use client";

import { useEffect, useRef } from "react";

/**
 * Signature terrain point cloud with a radar sweep.
 * Performance: preallocated buffers, paused off-screen and in background tabs,
 * single static frame for reduced-motion users, DPR capped at 2.
 */
export default function PointCloud() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d", { alpha: true });
    if (!canvas || !ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isSmall = window.matchMedia("(max-width: 640px)").matches;
    const COUNT = isSmall ? 520 : 1100;

    // Terrain samples inside a disc.
    const px = new Float32Array(COUNT);
    const py = new Float32Array(COUNT);
    const pz = new Float32Array(COUNT);
    const pi = new Float32Array(COUNT);
    let n = 0;
    while (n < COUNT) {
      const u = Math.random() * 2 - 1;
      const v = Math.random() * 2 - 1;
      const r = Math.hypot(u, v);
      if (r > 1) continue;
      const x = u * 500;
      const z = v * 440;
      const y = Math.sin(x * 0.012) * Math.cos(z * 0.012) * 46 + Math.sin(r * 5) * 18;
      px[n] = x;
      py[n] = y;
      pz[n] = z;
      pi[n] = (y + 64) / 128;
      n++;
    }

    const sx = new Float32Array(COUNT);
    const sy = new Float32Array(COUNT);
    const depth = new Float32Array(COUNT);
    const order = new Uint16Array(COUNT).map((_, i) => i);

    let w = 0;
    let h = 0;
    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = rect.width;
      h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (reduce) draw();
    };

    let angle = 0.6;
    let sweep = 0;
    let tx = 0;
    let ty = 0;
    let cx = 0;
    let cy = 0;
    let mx = -9999;
    let my = -9999;

    const onPointer = (e: PointerEvent) => {
      tx = (e.clientX / window.innerWidth - 0.5) * 0.3;
      ty = (e.clientY / window.innerHeight - 0.5) * 0.3;
      const r = canvas.getBoundingClientRect();
      mx = e.clientX - r.left;
      my = e.clientY - r.top;
    };

    // Palette per theme: lime on night, deep green on daylight.
    const PALETTES = {
      dark: { hi: "214, 255, 92", mid: "180, 196, 216", lo: "96, 114, 140", glow: 0.09 },
      light: { hi: "74, 138, 24", mid: "88, 104, 124", lo: "140, 152, 168", glow: 0.1 },
    } as const;

    function draw() {
      const pal = PALETTES[document.documentElement.dataset.theme === "light" ? "light" : "dark"];
      ctx!.clearRect(0, 0, w, h);
      cx += (tx - cx) * 0.05;
      cy += (ty - cy) * 0.05;

      const ox = w > 1024 ? w * 0.66 : w * 0.5;
      const oy = h * (w > 1024 ? 0.5 : 0.42);
      const scaleBase = Math.min(1.15, Math.max(0.6, w / 1400));

      // Sweep glow
      const sr = Math.min(w, h) * 0.5;
      const gx = ox + Math.cos(sweep) * sr;
      const gy = oy + Math.sin(sweep) * sr * 0.35;
      const grad = ctx!.createRadialGradient(gx, gy, 0, gx, gy, sr * 0.9);
      grad.addColorStop(0, `rgba(${pal.hi}, ${pal.glow})`);
      grad.addColorStop(1, `rgba(${pal.hi}, 0)`);
      ctx!.fillStyle = grad;
      ctx!.fillRect(0, 0, w, h);

      const a = angle + cx;
      const cosA = Math.cos(a);
      const sinA = Math.sin(a);
      for (let i = 0; i < COUNT; i++) {
        const rx = px[i] * cosA - pz[i] * sinA;
        const rz = px[i] * sinA + pz[i] * cosA;
        const ry = py[i] * (0.85 + cy) - rz * 0.32;
        const d = rz + 480;
        const s = (430 / Math.max(d, 60)) * scaleBase;
        sx[i] = ox + rx * s;
        sy[i] = oy + ry * s;
        depth[i] = d;
      }
      order.sort((i, j) => depth[j] - depth[i]);

      // Sweep direction in screen space lights up nearby points.
      const swx = Math.cos(sweep);
      const swy = Math.sin(sweep);
      for (let k = 0; k < COUNT; k++) {
        const i = order[k];
        const alpha = Math.max(0.1, Math.min(0.9, (depth[i] - 60) / 540));
        const dx = sx[i] - ox;
        const dy = (sy[i] - oy) / 0.35;
        const len = Math.hypot(dx, dy) || 1;
        const lit = Math.max(0, (dx / len) * swx + (dy / len) * swy);
        const beam = lit > 0.97 ? (lit - 0.97) / 0.03 : 0;
        const near = Math.max(0, 1 - Math.hypot(sx[i] - mx, sy[i] - my) / 140);
        const boost = Math.max(beam, near);

        if (pi[i] > 0.78 || boost > 0.35) {
          ctx!.fillStyle = `rgba(${pal.hi}, ${Math.min(1, alpha * (0.85 + boost))})`;
          const sz = 2.4 + boost * 1.4;
          ctx!.fillRect(sx[i] - sz / 2, sy[i] - sz / 2, sz, sz);
        } else if (pi[i] > 0.42) {
          ctx!.fillStyle = `rgba(${pal.mid}, ${alpha * 0.7})`;
          ctx!.fillRect(sx[i] - 1, sy[i] - 1, 2, 2);
        } else {
          ctx!.fillStyle = `rgba(${pal.lo}, ${alpha * 0.45})`;
          ctx!.fillRect(sx[i] - 0.75, sy[i] - 0.75, 1.5, 1.5);
        }
      }
    }

    let raf = 0;
    let running = false;
    const loop = () => {
      draw();
      angle += 0.0026;
      sweep += 0.008;
      raf = requestAnimationFrame(loop);
    };
    const start = () => {
      if (running || reduce) return;
      running = true;
      raf = requestAnimationFrame(loop);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    resize();
    if (reduce) draw();

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    let visible = true;
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !document.hidden) start();
      else stop();
    });
    io.observe(canvas);

    const onVis = () => (document.hidden || !visible ? stop() : start());
    document.addEventListener("visibilitychange", onVis);
    window.addEventListener("pointermove", onPointer, { passive: true });

    const themeObserver = new MutationObserver(() => {
      if (!running) draw();
    });
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
      themeObserver.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("pointermove", onPointer);
    };
  }, []);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
      <canvas ref={canvasRef} className="w-full h-full block opacity-80" />
      <div className="absolute inset-0 bg-gradient-to-r from-[var(--color-paper)] via-[var(--color-paper)]/70 to-transparent lg:via-[var(--color-paper)]/40" />
      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[var(--color-paper)] to-transparent" />
    </div>
  );
}
