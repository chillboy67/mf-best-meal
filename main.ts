import { mkdirSync, writeFileSync } from "node:fs";

// One sentence, under 200 characters: a concrete late-night meal memory,
// specific place, dish and texture, ending on a small defiant image.
const O = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(O, { recursive: true });
writeFileSync(
  O + "/entry.txt",
  "The best meal I ever had was a 2 a.m. bowl of wonton noodles at a Hong Kong dai pai dong, steam fogging my glasses, the broth so good I drank it straight from the bowl and apologised to nobody."
);
