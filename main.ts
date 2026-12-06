import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Your variable is called temp_final_v2_REAL, and the test it just broke is the one guarding production.";

if (line.length < 1 || line.length > 280) {
  throw new Error(`Entry line is ${line.length} chars; gate needs 1-280.`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(`Wrote ${line.length} chars to /output/entry.txt`);
