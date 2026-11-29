import { readFileSync } from "node:fs";
import { join } from "node:path";

// Embed the exact first frame so even a blocked image request cannot blank the hero.
const firstFrame = (set: "m" | "d") =>
  `data:image/webp;base64,${readFileSync(join(process.cwd(), "public", "frames", set, "0001.webp")).toString("base64")}`;

export const heroFrameFallbackCss = `
  .hero-first-frame { background: center / cover no-repeat url("${firstFrame("m")}"); }
  @media (min-width: 768px) {
    .hero-first-frame { background-image: url("${firstFrame("d")}"); }
  }
`;
