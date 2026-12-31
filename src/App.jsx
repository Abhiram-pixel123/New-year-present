import { useEffect, useRef, useState } from "react";
import { Calm } from "./lib/calm.js";
import { personal } from "./lib/personal.js";
import * as sound from "./lib/sound.js";
import Sky from "./components/Sky.jsx";
import Particles from "./components/Particles.jsx";
import TopBar from "./components/TopBar.jsx";
import Welcome from "./scenes/Welcome.jsx";
import Envelope from "./scenes/Envelope.jsx";
import Universe from "./scenes/Universe.jsx";
import GiftBox from "./scenes/GiftBox.jsx";
import Letter from "./scenes/Letter.jsx";
import Finale from "./scenes/Finale.jsx";

const SCENES = [
  ["Welcome", Welcome], ["The envelope", Envelope], ["Our little universe", Universe],
  ["The gift box", GiftBox], ["The letter", Letter], ["The new year", Finale],
];

export default function App() {
  const [scene, setScene] = useState(0);
  const [visit, setVisit] = useState(0); // changes on every move, so a scene always starts fresh
  const [reached, setReached] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const [music, setMusic] = useState(false);
  const [sfx, setSfx] = useState(false);
  const [calm, setCalm] = useState(() => matchMedia("(prefers-reduced-motion: reduce)").matches);
  const main = useRef();
  const busy = useRef(false);

  const go = (to) => {
    if (busy.current) return;
    busy.current = true;
    setLeaving(true);
    sound.play("tap");
    setTimeout(() => {
      scrollTo({ top: 0, behavior: "instant" });
      setScene(to);
      setVisit((v) => v + 1);
      setReached((r) => Math.max(r, to));
      setLeaving(false);
      busy.current = false;
      main.current?.focus({ preventScroll: true });
    }, calm ? 60 : 650);
  };

  useEffect(() => { document.documentElement.toggleAttribute("data-calm", calm); }, [calm]);
  useEffect(() => { document.documentElement.dataset.tone = scene < 2 ? "light" : "dark"; }, [scene]);

  const Scene = SCENES[scene][1];
  return (
    <Calm.Provider value={calm}>
      <Sky scene={scene} />
      <Particles scene={scene} />
      <TopBar scenes={SCENES.map((s) => s[0])} {...{ scene, reached, go, music, sfx, calm, setCalm }}
        setMusic={(on) => { setMusic(on); sound.setMusic(on, personal.musicFile); }}
        setSfx={(on) => { setSfx(on); sound.setSfx(on); }} />
      <main ref={main} tabIndex={-1} key={visit} aria-label={SCENES[scene][0]} className={`scene ${leaving ? "scene-leaving" : ""}`}>
        <Scene next={() => go(scene + 1)} restart={() => go(0)} />
      </main>
    </Calm.Provider>
  );
}
