// Reads public/personalize.js and fills in {her} and {me}.
const raw = window.PERSONAL ?? {};
const her = raw.herName?.trim() || "[HER NAME]";
const me = raw.myName?.trim() || "[YOUR NAME]";

const fill = (v) => {
  if (typeof v === "string") return v.replaceAll("{her}", her).replaceAll("{me}", me);
  if (Array.isArray(v)) return v.map(fill);
  if (v && typeof v === "object") return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, fill(x)]));
  return v;
};

const filled = fill(raw);
const memories = (filled.memories ?? []).filter((m) => m?.trim());

export const personal = {
  welcome: {}, finale: {}, envelope: [], stars: [], gifts: [], photos: [],
  ...filled,
  her,
  me,
  letter: (filled.letter ?? []).flatMap((p) => (p === "{memories}" ? memories : [p])),
};
