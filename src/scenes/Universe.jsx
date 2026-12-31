import { useMemo, useState } from "react";
import Button from "../components/Button.jsx";
import { useLater } from "../lib/calm.js";
import { personal } from "../lib/personal.js";
import { play } from "../lib/sound.js";

// Wider on a computer, taller on a phone.
const WIDE = innerWidth >= 640;
const VB = WIDE ? { x: -23, y: -15.5, w: 46, h: 36 } : { x: -18.5, y: -15.5, w: 37, h: 36 };

// The stars sit on a heart, evenly spaced, however many messages there are.
// She only sees the shape as neighbouring stars are found and join up.
function heartStars(count) {
  const pts = Array.from({ length: 721 }, (_, i) => {
    const t = Math.PI + (i / 720) * Math.PI * 2;
    return [16 * (WIDE ? 1.22 : 1) * Math.sin(t) ** 3, -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t))];
  });
  const len = [0];
  for (let i = 1; i < pts.length; i++) len.push(len[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  const at = Array.from({ length: count + 1 }, (_, i) => (i === count ? 720 : len.findIndex((l) => l >= (len[720] * i) / count)));
  const path = (a, b) => "M" + pts.slice(a, b + 1).map((p) => p.map((n) => n.toFixed(2)).join(" ")).join("L");
  return { stars: at.slice(0, count).map((i) => pts[i]), arcs: at.slice(0, count).map((a, i) => path(a, at[i + 1])), whole: path(0, 720) };
}

export default function Universe({ next }) {
  const messages = personal.stars;
  const total = messages.length;
  const { stars, arcs, whole } = useMemo(() => heartStars(total), [total]);
  const [found, setFound] = useState([]);
  const [current, setCurrent] = useState(null);
  const [complete, setComplete] = useState(total === 0);
  const later = useLater();

  const pick = (i) => {
    setCurrent(i);
    play("star", i);
    if (found.includes(i)) return;
    const now = [...found, i];
    setFound(now);
    // Leave time to read the last star before the secret appears.
    if (now.length === total) later(() => { setComplete(true); setCurrent(null); play("done"); }, 3800);
  };

  const words = current !== null ? messages[current] : complete ? personal.starsSecret : null;
  return (
    <section className="mx-auto flex min-h-svh w-full max-w-5xl flex-col items-center justify-center px-3 pb-8 pt-16 text-center">
      <h2 className="rise font-serif text-[clamp(2.1rem,7vw,3.4rem)] leading-tight">Our little universe</h2>
      <p className="rise mt-1 text-[17px]" style={{ "--d": ".2s" }}>
        {found.length === total ? "You found every one of them." : `${found.length} of ${total} stars found`}
      </p>

      <div className={`constellation relative mt-3 ${complete ? "is-complete" : ""}`} style={{ aspectRatio: `${VB.w}/${VB.h}` }}>
        <svg className="absolute inset-0 h-full w-full overflow-visible" viewBox={`${VB.x} ${VB.y} ${VB.w} ${VB.h}`} aria-hidden="true">
          <path className="heart-fill" d={whole} />
          {arcs.map((d, i) => <path key={i} d={d} pathLength="1" className={`arc ${found.includes(i) && found.includes((i + 1) % total) ? "arc-on" : ""}`} />)}
        </svg>
        {stars.map(([x, y], i) => (
          <button key={i} type="button" className={`star ${found.includes(i) ? "found" : ""} ${current === i ? "current" : ""}`} onClick={() => pick(i)}
            aria-label={`Star ${i + 1}${found.includes(i) ? ", found" : ""}`}
            style={{ left: `${((x - VB.x) / VB.w) * 100}%`, top: `${((y - VB.y) / VB.h) * 100}%`, "--d": `${-i * 0.7}s` }}>
            <svg viewBox="-20 -20 40 40" aria-hidden="true"><circle r="19" /><path d="M0-15Q1.5-1.5 15 0 1.5 1.5 0 15-1.5 1.5-15 0-1.5-1.5 0-15Z" /></svg>
          </button>
        ))}
        <div className="pointer-events-none absolute left-1/2 top-[44%] w-[50%] sm:top-[46.5%] sm:w-[46%] -translate-x-1/2 -translate-y-1/2" aria-live="polite">
          {words
            ? <p key={words} className={`appear leading-[1.35] text-balance ${complete && current === null ? "font-serif text-[clamp(1.25rem,5vw,2.1rem)]" : "font-hand text-[clamp(1.25rem,5vw,2rem)]"}`}>{words}</p>
            : <p className="text-[17px] text-balance">Touch a star. Each one is keeping something for you.</p>}
        </div>
      </div>

      <div className={`mt-4 min-h-12 transition-opacity duration-1000 ${complete ? "" : "invisible opacity-0"}`}>
        <Button onClick={next}>See what's next</Button>
      </div>
    </section>
  );
}
