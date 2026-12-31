import { useState } from "react";
import { LuRotateCcw } from "react-icons/lu";
import Button from "../components/Button.jsx";
import Fireworks from "../components/Fireworks.jsx";
import { personal } from "../lib/personal.js";
import { play } from "../lib/sound.js";

export default function Finale({ restart }) {
  const [wish, setWish] = useState(false);
  const f = personal.finale;
  return (
    <section className="mx-auto flex min-h-svh w-full max-w-4xl flex-col items-center justify-center px-5 pb-10 pt-[20vh] text-center">
      <Fireworks encore={wish ? 1 : 0} />
      {!wish ? (
        <>
          <h2 className="rise finale-text font-serif text-[clamp(2rem,7.4vw,3.9rem)] leading-[1.08] text-balance" style={{ "--d": ".6s" }}>{f.message}</h2>
          <p className="rise finale-text mt-7 font-hand text-[clamp(1.6rem,6vw,2.3rem)]" style={{ "--d": "2.6s" }}>{f.chapter}</p>
          <p className="rise finale-text mt-3 font-serif text-[clamp(1.6rem,6vw,2.4rem)] leading-tight" style={{ "--d": "4s" }}>{f.greeting}</p>
          <div className="rise mt-9" style={{ "--d": "5.4s" }}><Button onClick={() => { setWish(true); play("done"); }}>One More Surprise...</Button></div>
        </>
      ) : (
        <>
          <svg className="glow-heart" viewBox="-60 -56 120 112" role="img" aria-label="A glowing heart">
            <defs>
              <radialGradient id="hg" cx=".38" cy=".3" r=".8"><stop offset="0" stopColor="#ffe3ec" /><stop offset=".45" stopColor="#ff8fb3" /><stop offset="1" stopColor="#d8447c" /></radialGradient>
              <radialGradient id="hh"><stop offset="0" stopColor="#ff9fc0" stopOpacity=".7" /><stop offset="1" stopColor="#ff9fc0" stopOpacity="0" /></radialGradient>
            </defs>
            <circle className="halo" r="58" fill="url(#hh)" />
            <path className="beat" fill="url(#hg)" d="M0 34C-56-2-30-42 0-15 30-42 56-2 0 34Z" />
          </svg>
          <p className="rise finale-text mt-5 font-hand text-[clamp(1.7rem,6.4vw,2.7rem)] leading-[1.4] text-balance" style={{ "--d": ".7s" }} role="status">{f.lastWish}</p>
          <div className="rise mt-10" style={{ "--d": "3s" }}>
            <button type="button" className="glass inline-flex min-h-11 items-center gap-2 rounded-full px-5 text-[16px]" onClick={restart}><LuRotateCcw aria-hidden="true" /> Live it again</button>
          </div>
        </>
      )}
    </section>
  );
}
