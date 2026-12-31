import { useEffect, useRef, useState } from "react";
import Button from "../components/Button.jsx";
import Gallery from "../components/Gallery.jsx";
import Typewriter from "../components/Typewriter.jsx";
import { useCalm, useLater } from "../lib/calm.js";
import { personal } from "../lib/personal.js";
import { play } from "../lib/sound.js";

function Sprig({ className }) {
  return (
    <svg className={`sprig ${className}`} viewBox="0 0 150 150" aria-hidden="true">
      <path className="stem" d="M8 8C46 26 84 58 132 66M8 8C24 48 30 88 62 136M52 32C64 26 78 26 92 20M26 60C22 74 24 88 16 102" />
      {[[78, 46, 20], [104, 58, 40], [34, 84, 100], [48, 114, 70], [70, 28, -30], [20, 82, 120]].map(([x, y, r], i) => (
        <path key={i} className="leaf" transform={`translate(${x} ${y}) rotate(${r})`} d="M0 0C6-10 18-10 25 0 18 7 7 8 0 0Z" />
      ))}
      {[[30, 30, 1], [134, 68, 0.62], [64, 138, 0.62], [95, 19, 0.5], [15, 105, 0.5]].map(([x, y, s], i) => (
        <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
          {[0, 72, 144, 216, 288].map((a) => <path key={a} className="petal" transform={`rotate(${a})`} d="M0 0C-13-8-12-23 0-21 12-23 13-8 0 0Z" />)}
          <circle className="heart-dot" r="4.5" />
        </g>
      ))}
    </svg>
  );
}

// folded -> unfolding -> written line by line -> signed
export default function Letter({ next }) {
  const [phase, setPhase] = useState("folded");
  const [line, setLine] = useState(0);
  const [all, setAll] = useState(false);
  const calm = useCalm();
  const later = useLater();
  const refs = useRef([]);
  const hands = useRef(false); // once she scrolls herself, the page stops following the pen
  const lines = personal.letter;
  const signed = phase === "open" && line >= lines.length;

  const unfold = () => {
    if (phase !== "folded") return;
    play("paper");
    setPhase("unfolding");
    later(() => play("paper"), 600);
    later(() => setPhase("open"), calm ? 60 : 2000);
  };

  useEffect(() => {
    const stop = () => { hands.current = true; };
    addEventListener("wheel", stop, { passive: true });
    addEventListener("touchmove", stop, { passive: true });
    return () => { removeEventListener("wheel", stop); removeEventListener("touchmove", stop); };
  }, []);

  useEffect(() => {
    if (phase === "open" && line > 0 && !all && !calm && !hands.current) refs.current[line]?.scrollIntoView({ block: "center", behavior: "smooth" });
  }, [line, phase]);

  if (phase !== "open") {
    return (
      <section className="mx-auto flex min-h-svh flex-col items-center justify-center px-4 pb-16 pt-20 text-center">
        <h2 className="rise mb-10 font-serif text-[clamp(2.1rem,7vw,3.4rem)] leading-tight">I wrote you a letter</h2>
        <button type="button" className={`folded ${phase}`} onClick={unfold} aria-label="Unfold the letter">
          <span className="fold middle" />
          <span className="fold bottom" />
          <span className="fold top"><span className="fold-out"><span className="font-hand text-[1.9rem]">For {personal.her}</span></span></span>
        </button>
        <p className={`mt-10 text-[17px] transition-opacity ${phase === "folded" ? "" : "opacity-0"}`}>Tap to unfold it</p>
      </section>
    );
  }

  return (
    <section className="mx-auto w-full max-w-3xl px-3 pb-24 pt-20 sm:px-6">
      <article className="paper unveil relative px-7 pb-14 pt-32 sm:px-20 sm:pb-24 sm:pt-44">
        <Sprig className="left-1 top-1" />
        <Sprig className="bottom-1 right-1 rotate-180" />
        {lines.map((t, i) => (
          <p key={i} ref={(el) => { refs.current[i] = el; }} className="relative mt-5 font-hand text-[clamp(1.45rem,5.2vw,1.75rem)] leading-[1.55] first-of-type:mt-0">
            <Typewriter text={t} start={line >= i} instant={all} onDone={() => setLine((l) => Math.max(l, i + 1))} />
          </p>
        ))}
        <div ref={(el) => { refs.current[lines.length] = el; }} className={`relative mt-10 font-hand text-[clamp(1.45rem,5.2vw,1.75rem)] ${signed ? "" : "invisible"}`}>
          <p>{personal.signOff}</p>
          <p className={signed ? "signature" : ""}><span>{personal.me}</span>
            <svg viewBox="0 0 260 40" aria-hidden="true"><path pathLength="1" d="M6 24C60 8 120 6 168 14 208 21 196 36 178 30 160 22 206 8 252 12" /></svg>
          </p>
        </div>
      </article>

      {!signed && <button type="button" className="glass fixed bottom-5 left-1/2 z-20 min-h-11 -translate-x-1/2 whitespace-nowrap rounded-full px-5 text-[15px]" onClick={() => setAll(true)}>Show the whole letter</button>}
      {signed && (
        <div className="late">
          {personal.showGallery && personal.photos.length > 0 && <Gallery photos={personal.photos} />}
          <div className="mt-14 text-center"><Button onClick={() => next()}>Step into the new year</Button></div>
        </div>
      )}
    </section>
  );
}
