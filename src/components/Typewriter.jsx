import { useEffect, useRef, useState } from "react";
import { useCalm } from "../lib/calm.js";

// Types text out. The unwritten part is already laid out invisibly, so lines never jump.
export default function Typewriter({ text, start = true, instant = false, speed = 34, onDone }) {
  const calm = useCalm();
  const chars = Array.from(text);
  const [n, setN] = useState(0);
  const done = useRef(onDone);
  done.current = onDone;
  const all = instant || calm;

  useEffect(() => {
    if (!start) return;
    if (all) { setN(chars.length); done.current?.(); return; }
    let i = n, id;
    const step = () => {
      i++;
      setN(i);
      if (i >= chars.length) { done.current?.(); return; }
      const c = chars[i - 1];
      id = setTimeout(step, /[.!?]/.test(c) ? speed * 9 : c === "," ? speed * 5 : speed);
    };
    id = setTimeout(step, speed * 4);
    return () => clearTimeout(id);
  }, [start, all, text]);

  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {chars.slice(0, n).join("")}
        <span className="opacity-0">{chars.slice(n).join("")}</span>
      </span>
    </>
  );
}
