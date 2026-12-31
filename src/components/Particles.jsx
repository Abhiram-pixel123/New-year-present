import { useEffect, useRef } from "react";
import { useCalm } from "../lib/calm.js";

// How many of each drift through every scene.
const MIX = [
  { star: 26, heart: 7, spark: 10 }, { star: 26, heart: 8, spark: 8 }, { star: 130, heart: 0, spark: 10 },
  { star: 60, heart: 9, spark: 12 }, { star: 40, heart: 6, spark: 6 }, { star: 100, heart: 14, spark: 12 },
];

export function heartPath(c, s) {
  c.beginPath();
  c.moveTo(0, s * 0.9);
  c.bezierCurveTo(-s * 1.5, -s * 0.1, -s * 0.8, -s * 1.1, 0, -s * 0.35);
  c.bezierCurveTo(s * 0.8, -s * 1.1, s * 1.5, -s * 0.1, 0, s * 0.9);
  c.closePath();
}

function sparkPath(c, s) {
  c.beginPath();
  c.moveTo(0, -s);
  c.quadraticCurveTo(0, 0, s, 0);
  c.quadraticCurveTo(0, 0, 0, s);
  c.quadraticCurveTo(0, 0, -s, 0);
  c.quadraticCurveTo(0, 0, 0, -s);
}

export default function Particles({ scene }) {
  const ref = useRef();
  const calm = useCalm();

  useEffect(() => {
    const cv = ref.current, c = cv.getContext("2d"), dpr = Math.min(devicePixelRatio || 1, 2);
    let w, h, id, items;
    const light = scene > 1;
    const R = Math.random;
    const build = () => {
      w = innerWidth;
      h = innerHeight;
      cv.width = w * dpr;
      cv.height = h * dpr;
      const m = MIX[scene], few = w < 640 ? 0.6 : 1;
      items = ["star", "heart", "spark"].flatMap((kind) =>
        Array.from({ length: Math.round(m[kind] * few) }, () => ({
          kind, x: R() * w, y: R() * h, p: R() * 6.3, v: 0.4 + R() * 0.8,
          s: kind === "star" ? 0.5 + R() * 1.2 : kind === "heart" ? 4 + R() * 7 : 4 + R() * 6,
          pink: R() < 0.5,
        })));
    };
    // Stars and sparkles stay faint behind the words in the middle.
    const quiet = (o) => (Math.abs(o.x - w / 2) < Math.min(w * 0.44, 430) && o.y > h * 0.1 && o.y < h * 0.8 ? 0.3 : 1);
    const draw = (t) => {
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      c.clearRect(0, 0, w, h);
      for (const o of items) {
        const wave = 0.5 + 0.5 * Math.sin(t / 900 * o.v + o.p);
        let y = o.y, x = o.x;
        if (o.kind === "heart") {
          y = (((o.y - t * 0.014 * o.v) % (h + 40)) + h + 40) % (h + 40) - 20;
          x += Math.sin(t / 2600 + o.p) * 18;
        }
        c.save();
        c.translate(x, y);
        if (o.kind === "star") {
          c.globalAlpha = (0.25 + 0.7 * wave) * quiet(o);
          c.fillStyle = "#fff";
          c.beginPath();
          c.arc(0, 0, o.s, 0, 6.3);
        } else if (o.kind === "heart") {
          c.globalAlpha = light ? 0.5 : 0.42;
          c.rotate(Math.sin(t / 1900 + o.p) * 0.3);
          c.fillStyle = o.pink ? "#f58fb0" : light ? "#d9b8ff" : "#fff";
          heartPath(c, o.s);
        } else {
          c.globalAlpha = wave * quiet(o);
          c.fillStyle = light ? "#ffe6f1" : "#fff";
          sparkPath(c, o.s * (0.5 + 0.5 * wave));
        }
        c.fill();
        c.restore();
      }
    };
    const loop = (t) => { draw(t); id = requestAnimationFrame(loop); };
    const resize = () => { build(); if (calm) draw(1200); };
    build();
    if (calm) draw(1200); else id = requestAnimationFrame(loop);
    addEventListener("resize", resize);
    return () => { cancelAnimationFrame(id); removeEventListener("resize", resize); };
  }, [scene, calm]);

  return <canvas ref={ref} className="pointer-events-none fixed inset-0 -z-10 h-full w-full" aria-hidden="true" />;
}
