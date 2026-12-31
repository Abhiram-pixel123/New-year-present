import { useEffect, useRef } from "react";
import { useCalm } from "../lib/calm.js";

const COLORS = ["#ffb3cd", "#ff7fa8", "#e2c4ff", "#fff1d6", "#ffd1e3", "#b99cff"];

// Rockets rise and burst; every third one opens as a heart.
// Raising `encore` launches one large heart.
export default function Fireworks({ encore = 0 }) {
  const ref = useRef();
  const api = useRef();
  const calm = useCalm();

  useEffect(() => {
    const cv = ref.current, c = cv.getContext("2d"), dpr = Math.min(devicePixelRatio || 1, 1.75);
    let w, h, id, last = 0, wait = 300, count = 0, rockets = [], sparks = [];
    const R = Math.random;
    const size = () => { w = innerWidth; h = innerHeight; cv.width = w * dpr; cv.height = h * dpr; c.setTransform(dpr, 0, 0, dpr, 0, 0); };
    const burst = (x, y, heart, big = 1) => {
      const color = COLORS[(R() * COLORS.length) | 0], alt = COLORS[(R() * COLORS.length) | 0];
      const n = heart ? 70 : 60, power = Math.min(w, 900) / 900 * 2.8 + 1.5;
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2;
        let vx, vy;
        if (heart) {
          const k = power * big / 13;
          vx = 16 * Math.sin(a) ** 3 * k;
          vy = -(13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)) * k;
        } else {
          const s = power * (i % 3 ? 1 : 0.55) * (0.85 + R() * 0.3);
          vx = Math.cos(a) * s;
          vy = Math.sin(a) * s;
        }
        sparks.push({ x, y, vx, vy, life: 1, fade: heart ? 0.0085 / Math.sqrt(big) : 0.011 + R() * 0.006, color: i % 4 ? color : alt, r: heart ? 2.3 : 1.8 });
      }
    };
    const launch = (heart = ++count % 3 === 0, big = 1, x = w * (0.12 + R() * 0.76), top = h * (0.1 + R() * 0.24)) =>
      rockets.push({ x, y: h, top, heart, big });
    const dot = (o, alpha) => { c.globalAlpha = alpha; c.fillStyle = o.color ?? "#fff1d6"; c.beginPath(); c.arc(o.x, o.y, o.r ?? 1.8, 0, 6.3); c.fill(); };
    const step = (k) => {
      c.globalCompositeOperation = "destination-out";
      c.globalAlpha = Math.min(1, 0.14 * k);
      c.fillRect(0, 0, w, h);
      c.globalCompositeOperation = "source-over";
      rockets = rockets.filter((r) => {
        r.y -= Math.max(2, (r.y - r.top) * 0.045) * k;
        dot(r, 0.9);
        if (r.y > r.top + 6) return true;
        burst(r.x, r.y, r.heart, r.big);
        return false;
      });
      sparks = sparks.filter((s) => {
        const drag = 0.982 ** k;
        s.vx *= drag;
        s.vy = s.vy * drag + 0.012 * k;
        s.x += s.vx * k;
        s.y += s.vy * k;
        s.life -= s.fade * k;
        if (s.life > 0) dot(s, s.life);
        return s.life > 0;
      });
    };
    const loop = (t) => {
      const dt = Math.min(50, t - (last || t));
      last = t;
      wait -= dt;
      if (wait < 0 && sparks.length < 700) { launch(); wait = 650 + R() * 900; }
      step(dt / 16.7);
      id = requestAnimationFrame(loop);
    };
    // With reduced motion the sky holds one still picture of the fireworks.
    const still = () => {
      sparks = [];
      burst(w * 0.2, h * 0.2, false);
      burst(w * 0.8, h * 0.16, true);
      for (let i = 0; i < 45; i++) step(1);
    };
    const resize = () => { size(); if (calm) still(); };
    resize();
    if (!calm) id = requestAnimationFrame(loop);
    api.current = () => !calm && launch(true, 2.2, w / 2, h * 0.3);
    addEventListener("resize", resize);
    return () => { cancelAnimationFrame(id); removeEventListener("resize", resize); };
  }, [calm]);

  useEffect(() => { if (encore) api.current?.(); }, [encore]);

  return <canvas ref={ref} className="pointer-events-none fixed inset-0 -z-10 h-full w-full" aria-hidden="true" />;
}
