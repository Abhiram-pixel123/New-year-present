import { LuMusic, LuVolume2, LuVolumeX, LuWind, LuRotateCcw } from "react-icons/lu";

function Toggle({ on, label, onClick, children }) {
  return (
    <button type="button" className="tool" aria-pressed={on} aria-label={label} title={`${label}: ${on ? "on" : "off"}`} onClick={onClick}>
      {children}
    </button>
  );
}

export default function TopBar({ scenes, scene, reached, go, music, sfx, calm, setMusic, setSfx, setCalm }) {
  return (
    <header className="fixed inset-x-0 top-0 z-30 flex items-center justify-between gap-1 px-2.5 py-2.5 sm:px-5">
      <nav aria-label="Progress" className="glass flex h-11 items-center rounded-full px-1.5">
        {scenes.map((s, i) => (
          <button key={s} type="button" className="step" disabled={i > reached} aria-current={i === scene ? "step" : undefined}
            aria-label={i > reached ? `Part ${i + 1}, still a surprise` : s} title={i > reached ? "Still a surprise" : s} onClick={() => go(i)}>
            <svg viewBox="-12 -12 24 24" aria-hidden="true"><path d="M0 9.5C-15-1-8-11 0-3.5 8-11 15-1 0 9.5Z" /></svg>
          </button>
        ))}
      </nav>
      <div className="glass flex h-11 items-center rounded-full px-1">
        <Toggle on={music} label="Music" onClick={() => setMusic(!music)}><LuMusic /></Toggle>
        <Toggle on={sfx} label="Sound effects" onClick={() => setSfx(!sfx)}>{sfx ? <LuVolume2 /> : <LuVolumeX />}</Toggle>
        <Toggle on={calm} label="Less motion" onClick={() => setCalm(!calm)}><LuWind /></Toggle>
        <button type="button" className="tool" aria-label="Start again" title="Start again" onClick={() => go(0)}><LuRotateCcw /></button>
      </div>
    </header>
  );
}
