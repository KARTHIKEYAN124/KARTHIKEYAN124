import fs from "node:fs";
import { validate } from "./validate.mjs";
import { draw } from "./art.mjs";

// README.md is hand-edited. Only regenerate the artwork.
const d = JSON.parse(fs.readFileSync("snapshot.json"));
validate(d);
for (const theme of [true, false]) draw(d, theme);
