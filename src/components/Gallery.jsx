import { useState } from "react";
import { LuImagePlus } from "react-icons/lu";

// A missing or broken picture becomes a neat empty frame, never a broken icon.
function Photo({ src, caption, big }) {
  const [ok, setOk] = useState(Boolean(src));
  const [ratio, setRatio] = useState(1); // width / height, so each picture keeps its own shape
  return (
    <figure className={`polaroid ${big ? "polaroid-big" : ""}`} style={{ "--r": ratio }}>
      {ok
        ? <img src={src} alt={caption || "A photo of us"} onLoad={(e) => setRatio(e.target.naturalWidth / e.target.naturalHeight || 1)} onError={() => setOk(false)} />
        : <div className="empty"><LuImagePlus aria-hidden="true" /><span>Your photo here</span></div>}
      <figcaption className="font-hand text-[1.35rem]">{caption}</figcaption>
    </figure>
  );
}

export default function Gallery({ photos }) {
  return (
    <section className="mt-16" aria-labelledby="gallery-title">
      <h2 id="gallery-title" className="text-center font-serif text-[clamp(2rem,6vw,2.8rem)]">Moments I keep</h2>
      <div className="mt-7 flex flex-wrap justify-center gap-x-7 gap-y-9">{photos.map((p, i) => <Photo key={i} {...p} />)}</div>
    </section>
  );
}
