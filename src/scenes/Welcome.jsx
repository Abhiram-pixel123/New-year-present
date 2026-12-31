import Button from "../components/Button.jsx";
import { personal } from "../lib/personal.js";

export default function Welcome({ next }) {
  const { title, subtitle, note } = personal.welcome;
  return (
    <section className="mx-auto flex min-h-svh max-w-[min(34rem,84vw)] flex-col items-center justify-center pb-[13vh] pt-16 text-center">
      <h1 className="rise font-serif text-[clamp(3rem,13.5vw,5.6rem)] leading-[.95] text-balance">{title}</h1>
      <p className="rise mt-5 max-w-[21rem] text-[18px] leading-relaxed text-balance" style={{ "--d": ".35s" }}>{subtitle}</p>
      <div className="rise mt-7" style={{ "--d": ".7s" }}><Button className="btn-breathe" onClick={next}>Open Your Surprise ✨</Button></div>
      <p className="rise mt-5 text-[15px]" style={{ "--d": "1.1s" }}>{note}</p>
    </section>
  );
}
