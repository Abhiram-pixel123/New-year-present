import { useState } from "react";
import Button from "../components/Button.jsx";
import Typewriter from "../components/Typewriter.jsx";
import { useCalm, useLater } from "../lib/calm.js";
import { personal } from "../lib/personal.js";
import { play } from "../lib/sound.js";

// closed -> open (flap turns) -> rise (letter slides out) -> read (letter fills the screen)
export default function Envelope({ next }) {
  const [phase, setPhase] = useState("closed");
  const [line, setLine] = useState(0);
  const [all, setAll] = useState(false);
  const calm = useCalm();
  const later = useLater();
  const lines = personal.envelope;
  const finished = line >= lines.length;

  const open = () => {
    if (phase !== "closed") return;
    play("open");
    setPhase("open");
    later(() => { setPhase("rise"); play("paper"); }, calm ? 50 : 850);
    later(() => setPhase("read"), calm ? 100 : 2350);
  };

  return (
    <section className="mx-auto flex min-h-svh w-full max-w-3xl flex-col items-center justify-center px-5 pb-[14vh] pt-20 text-center">
      {phase !== "read" ? (
        <>
          <h2 className={`rise mb-[clamp(3rem,13vh,8rem)] font-serif text-[clamp(2rem,7vw,3.2rem)] leading-tight text-balance transition-opacity duration-500 ${phase === "closed" ? "" : "!opacity-0"}`}>Something arrived for you</h2>
          <button type="button" className={`envelope env-${phase}`} onClick={open} aria-label="Open the envelope">
            <span className="env-shadow" />
            <span className="env-back" />
            <span className="env-letter"><i /><i /><i /><i /></span>
            <svg className="env-front" viewBox="0 0 300 200" aria-hidden="true">
              <path className="f-side" d="M0 8Q0 0 8 5L152 112 8 197Q0 200 0 192Z" />
              <path className="f-side" d="M300 8Q300 0 292 5L148 112 292 197Q300 200 300 192Z" />
              <path className="f-bottom" d="M6 199 138 96Q150 87 162 96L294 199Q292 200 290 200H10Q8 200 6 199Z" />
            </svg>
            <span className="env-flap">
              <svg viewBox="0 0 300 130" aria-hidden="true"><path d="M8 0H292Q302 2 294 10L162 122Q150 132 138 122L6 10Q-2 2 8 0Z" /></svg>
              <svg className="env-seal" viewBox="-30 -30 60 60" aria-hidden="true">
                <path className="s-wax" d="M0-26C9-29 15-22 21-17 29-11 26-4 27 3 28 12 20 16 15 22 8 29 1 25-6 26-15 27-19 19-23 13-29 5-26-3-24-10-21-20-10-24 0-26Z" />
                <circle className="s-rim" r="18" />
                <path className="s-heart" d="M0 12C-19-1-10-14 0-5 10-14 19-1 0 12Z" />
              </svg>
            </span>
          </button>
          <p className={`mt-9 text-[17px] transition-opacity duration-500 ${phase === "closed" ? "" : "opacity-0"}`}>Tap the heart to open it</p>
        </>
      ) : (
        <div className="unveil w-full max-w-xl" onClick={() => setAll(true)}>
          <div className="note px-7 py-9 text-left sm:px-12 sm:py-12">
            {lines.map((t, i) => (
              <p key={i} className={`font-hand text-[clamp(1.45rem,5.4vw,1.8rem)] leading-[1.5] ${i ? "mt-4" : ""}`}>
                <Typewriter text={t} start={line >= i} instant={all} onDone={() => setLine((l) => Math.max(l, i + 1))} />
              </p>
            ))}
          </div>
          <div className={`mt-8 transition-opacity duration-700 ${finished ? "" : "invisible opacity-0"}`}>
            <Button onClick={next}>There's more for you...</Button>
          </div>
        </div>
      )}
    </section>
  );
}
