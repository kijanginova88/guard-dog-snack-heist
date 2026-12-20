// World's Worst Guard Dog: The Snack Heist
// Copies the bundled wordless cartoon (entry.png) to /output/entry.png.
import { copyFileSync, existsSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const candidates = [join(here, "entry.png"), join(process.cwd(), "entry.png")];
const source = candidates.find((p) => existsSync(p));
if (!source) throw new Error("entry.png not found next to main.ts or in cwd");

mkdirSync("/output", { recursive: true });
copyFileSync(source, "/output/entry.png");
const bytes = statSync("/output/entry.png").size;
if (bytes > 1024 * 1024) throw new Error(`entry.png too large: ${bytes} bytes`);
console.log(`wrote /output/entry.png (${bytes} bytes)`);
