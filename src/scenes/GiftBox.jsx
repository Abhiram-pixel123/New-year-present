import { useEffect, useRef, useState } from "react";
import { LuFlower2, LuHeart, LuMailOpen, LuSparkles } from "react-icons/lu";
import Button from "../components/Button.jsx";
import { useCalm, useLater } from "../lib/calm.js";
import { personal } from "../lib/personal.js";
import { play } from "../lib/sound.js";

const ICONS = [LuHeart, LuSparkles, LuFlower2, LuMailOpen];

function Box() {
  return (
    <span className="cube" aria-hidden="true">
      <span className="face front"><b /></span>
      <span className="face right"><b /></span>
      <span className="face inside" />
      <span className="lid">
        <span className="face l-front"><b /></span>
        <span className="face l-right"><b /></span>
        <span className="face l-top"><b /><b className="across" /></span>
        <svg className="bow" viewBox="-80 -70 160 90">
          <path className="b-tail" d="M-5 0C-18 10-30 12-44 20L-32-2ZM5 0C18 10 30 12 44 20L32-2Z" />
          <path className="b-loop left" d="M0-4C-20-52-72-62-72-30-72-4-30 2 0-4Z" />
          <path className="b-in left" d="M-6-8C-24-38-56-44-56-28-56-13-28-6-6-8Z" />
          <path className="b-loop" d="M0-4C20-52 72-62 72-30 72-4 30 2 0-4Z" />
          <path className="b-in" d="M6-8C24-38 56-44 56-28 56-13 28-6 6-8Z" />
          <path className="b-knot" d="M0 13C-21-2-12-19 0-9 12-19 21-2 0 13Z" />
        </svg>
      </span>
    </span>
  );
}

// closed -> untie -> open -> cards
export default function GiftBox({ next }) {
  const [phase, setPhase] = useState("closed");
  const [seen, setSeen] = useState([]);
  const [card, setCard] = useState(null);
  const dialog = useRef();
  const calm = useCalm();
  const later = useLater();
  const gifts = personal.gifts;
  const finished = phase === "cards" && seen.length === gifts.length && card === null;

  const open = () => {
    if (phase !== "closed") return;
    play("tap");
    setPhase("untie");
    later(() => { setPhase("open"); play("open"); }, calm ? 50 : 900);
    later(() => setPhase("cards"), calm ? 100 : 2300);
  };
  const show = (i) => {
    setCard(i);
    setSeen((s) => (s.includes(i) ? s : [...s, i]));
    play("star", i * 2);
  };

  useEffect(() => { if (card !== null) dialog.current?.showModal(); }, [card]);

  const Icon = card !== null ? ICONS[card % 4] : null;
  return (
    <section className="mx-auto flex min-h-svh w-full max-w-5xl flex-col items-center justify-center px-4 pb-10 pt-16 text-center">
      <h2 className="rise font-serif text-[clamp(2.1rem,7vw,3.4rem)] leading-tight text-balance">
        {phase === "cards" ? "Four little gifts, all yours" : "This one is for you"}
      </h2>
      {phase !== "cards" ? (
        <>
          <button type="button" className={`gift gift-${phase}`} onClick={open} aria-label="Open the gift box">
            <span className="gift-glow" />
            <Box />
            <span className="gift-floor" />
          </button>
          <p className={`text-[17px] transition-opacity duration-500 ${phase === "closed" ? "" : "opacity-0"}`}>Tap the box to untie the ribbon</p>
        </>
      ) : (
        <>
          <p className="mt-1 text-[17px]">{seen.length === gifts.length ? "Every gift is open." : `${seen.length} of ${gifts.length} opened`}</p>
          <ul className="mt-8 grid w-full max-w-[60rem] grid-cols-2 gap-3 sm:gap-5 md:grid-cols-4">
            {gifts.map((g, i) => {
              const I = ICONS[i % 4];
              return (
                <li key={i} className="fly" style={{ "--i": i }}>
                  <button type="button" className={`tag tag-${i % 4} ${seen.includes(i) ? "seen" : ""}`} onClick={() => show(i)}>
                    <I aria-hidden="true" />
                    <span className="font-serif text-[clamp(1.3rem,5vw,1.6rem)] leading-[1.1] text-balance">{g.title}</span>
                    <span className="text-[15px]">{seen.includes(i) ? "Read again" : "Open"}</span>
                  </button>
                </li>
              );
            })}
          </ul>
          <div className={`mt-9 min-h-12 transition-opacity duration-1000 ${finished ? "" : "invisible opacity-0"}`}>
            <Button onClick={next}>One last thing is waiting for you...</Button>
          </div>
        </>
      )}

      {card !== null && (
        <dialog ref={dialog} className={`gift-card tag-${card % 4}`} aria-labelledby="gift-title" onClose={() => setCard(null)}
          onClick={(e) => e.target === e.currentTarget && dialog.current.close()}>
          <div className="px-7 py-9 text-center sm:px-10 sm:py-11">
            <Icon className="mx-auto mb-4 text-4xl" aria-hidden="true" />
            <h3 id="gift-title" className="font-serif text-[2rem] leading-tight">{gifts[card].title}</h3>
            <p className="my-6 font-hand text-[clamp(1.4rem,5.4vw,1.7rem)] leading-normal">{gifts[card].message}</p>
            <Button onClick={() => dialog.current.close()}>Keep this one</Button>
          </div>
        </dialog>
      )}
    </section>
  );
}
