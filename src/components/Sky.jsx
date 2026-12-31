// The sky moves from dusk to midnight as she goes; the moon travels with her.
const NAMES = ["dusk", "evening", "universe", "plum", "candle", "midnight"];
const CLOUD = "M0 120V74c40-34 92-30 118-6 14-40 84-52 118-14 34-30 88-22 104 14 40-26 96-14 112 18 34-24 84-18 104 8 30-44 108-46 138-2 30-24 82-18 98 12 38-30 98-22 112 10 38-24 96-20 122 6 40-36 114-30 134 10 30-16 62-14 80 0v-10 0Z";

function Clouds({ y, scale, k }) {
  return (
    <svg className={`cloud cloud-${k}`} viewBox="0 0 1240 120" preserveAspectRatio="xMidYMax slice" style={{ bottom: y, height: scale }} aria-hidden="true">
      <path d={CLOUD} />
      <rect y="112" width="1240" height="900" />
    </svg>
  );
}

export default function Sky({ scene }) {
  return (
    <div className="sky fixed inset-0 -z-10 overflow-hidden" data-scene={NAMES[scene]} aria-hidden="true">
      {NAMES.map((n, i) => <div key={n} className={`sky-layer sky-${n}`} style={{ opacity: i === scene ? 1 : 0 }} />)}
      <div className="galaxy" />
      <div className="moon"><i /><i /><i /><i /></div>
      <div className="clouds">
        <Clouds k="far" y="7vh" scale="30vh" />
        <Clouds k="mid" y="0" scale="24vh" />
        <Clouds k="near" y="-7vh" scale="22vh" />
      </div>
    </div>
  );
}
