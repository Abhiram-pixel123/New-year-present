// Opens locked/photos.enc into <folder>. Needs the key in PHOTO_KEY.
// Usage: PHOTO_KEY=... node locked/unlock.mjs site/photos
import { createDecipheriv } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { basename, join } from "node:path";

const out = process.argv[2];
const b = readFileSync(new URL("./photos.enc", import.meta.url));
const d = createDecipheriv("aes-256-gcm", Buffer.from(process.env.PHOTO_KEY, "hex"), b.subarray(0, 12));
d.setAuthTag(b.subarray(12, 28));
const files = JSON.parse(Buffer.concat([d.update(b.subarray(28)), d.final()]));
mkdirSync(out, { recursive: true });
for (const [name, data] of Object.entries(files)) writeFileSync(join(out, basename(name)), Buffer.from(data, "base64"));
console.log("photos unlocked:", Object.keys(files).length);
