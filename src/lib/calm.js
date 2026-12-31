import { createContext, useContext, useEffect, useRef } from "react";

// true when motion should be reduced (device setting, or the button in the top bar)
export const Calm = createContext(false);
export const useCalm = () => useContext(Calm);

// Timers that clean up after themselves when a scene is left.
export function useLater() {
  const ids = useRef([]);
  useEffect(() => () => ids.current.forEach(clearTimeout), []);
  return (fn, ms) => ids.current.push(setTimeout(fn, ms));
}
