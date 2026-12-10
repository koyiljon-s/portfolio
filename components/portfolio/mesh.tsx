"use client";

import { useEffect, useRef } from "react";

/** A point on a ring-shaped surface, tilted and turned. Returns x, y and depth. */
function point(u: number, v: number, turn: number, tilt: number) {
  const r = 1 + 0.52 * Math.cos(v);
  const x = r * Math.cos(u + turn);
  const z = r * Math.sin(u + turn);
  const y = 0.52 * Math.sin(v);
  return [x, y * Math.cos(tilt) - z * Math.sin(tilt), y * Math.sin(tilt) + z * Math.cos(tilt)];
}

const TAU = Math.PI * 2;
const GROUND = [16, 16, 16];
const LINE = [92, 80, 72];
const COLORS = ["#ff6600", "#abc9e1", "#ccb39f"];

/** The turning mesh behind the hero. A few points on it carry skill names. */
export function Mesh({ labels, className }: { labels: string[]; className?: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = canvas.current;
    const ctx = el?.getContext("2d");
    if (!el || !ctx) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const font = getComputedStyle(el).fontFamily;
    let w = 0;
    let h = 0;
    let turn = 0.4;

    const draw = () => {
      const size = Math.max(w * 0.36, 260);
      const at = (u: number, v: number) => {
        const [x, y, z] = point(u, v, turn, 0.55);
        return [w / 2 + x * size, h * 0.5 + y * size * 0.8, z];
      };
      ctx.clearRect(0, 0, w, h);
      ctx.lineWidth = 1.5;
      const curve = (f: (t: number) => number[], steps: number) => {
        let [px, py] = f(0);
        for (let i = 1; i <= steps; i++) {
          const [x, y, z] = f(i / steps);
          const near = Math.min(1, Math.max(0.12, (1.3 - z) / 2.6));
          ctx.strokeStyle = `rgb(${LINE.map((c, k) => Math.round(GROUND[k] + (c - GROUND[k]) * near)).join(" ")})`;
          ctx.beginPath();
          ctx.moveTo(px, py);
          ctx.lineTo(x, y);
          ctx.stroke();
          px = x;
          py = y;
        }
      };
      for (let i = 0; i < 36; i++) curve((t) => at((i / 36) * TAU, t * TAU), 22);
      for (let i = 0; i < 14; i++) curve((t) => at(t * TAU, (i / 14) * TAU), 64);

      ctx.font = `500 12px ${font}`;
      labels.forEach((name, i) => {
        const [x, y, z] = at((i / labels.length) * TAU, 4.2 + (i % 3) * 0.5);
        ctx.globalAlpha = Math.min(1, Math.max(0, (0.9 - z) / 0.8));
        ctx.fillStyle = COLORS[i % COLORS.length];
        ctx.beginPath();
        ctx.arc(x, y, 4.5, 0, TAU);
        ctx.fill();
        ctx.fillStyle = "#e9e9e3";
        ctx.fillText(name, x + 11, y + 18);
        ctx.globalAlpha = 1;
      });
    };

    let frame = 0;
    let last = 0;
    const tick = (now: number) => {
      frame = requestAnimationFrame(tick);
      if (now - last < 32) return;
      turn += Math.min(now - last, 60) * 0.00007;
      last = now;
      draw();
    };
    const size = new ResizeObserver(() => {
      const ratio = Math.min(devicePixelRatio, 2);
      w = el.clientWidth;
      h = el.clientHeight;
      el.width = w * ratio;
      el.height = h * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      draw();
    });
    size.observe(el);
    const seen = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(frame);
      if (e.isIntersecting && !still) frame = requestAnimationFrame(tick);
    });
    seen.observe(el);
    return () => {
      cancelAnimationFrame(frame);
      size.disconnect();
      seen.disconnect();
    };
  }, [labels]);

  return <canvas ref={canvas} className={className} aria-hidden="true" />;
}

/** A still drawing of the same surface, for paper panels. */
export function Drawing({ turn, tilt, className }: { turn: number; tilt: number; className?: string }) {
  const path = (f: (t: number) => number[]) =>
    Array.from({ length: 41 }, (_, i) => {
      const [x, y] = f(i / 40);
      return `${i ? "L" : "M"}${(x * 100).toFixed(1)} ${(y * 100).toFixed(1)}`;
    }).join("");
  const d = [
    ...Array.from({ length: 22 }, (_, i) => path((t) => point((i / 22) * TAU, t * TAU, turn, tilt))),
    ...Array.from({ length: 7 }, (_, i) => path((t) => point(t * TAU, (i / 7) * TAU, turn, tilt))),
  ].join("");
  return (
    <svg viewBox="-155 -155 310 310" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden="true">
      <path d={d} fill="none" stroke="currentColor" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}
