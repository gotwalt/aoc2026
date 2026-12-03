// Scaffolds a new day: `npm run new 3` creates 03/, `npm run new` creates the next one.
import { existsSync, mkdirSync, readdirSync, writeFileSync } from "node:fs";

const root = new URL("../", import.meta.url);

const existing = readdirSync(root)
  .filter((name) => /^\d\d$/.test(name))
  .map(Number);

const arg = process.argv[2];
const day = arg === undefined ? Math.max(0, ...existing) + 1 : Number(arg);

if (!Number.isInteger(day) || day < 1 || day > 99) {
  console.error(`Not a valid day: ${arg}`);
  process.exit(1);
}

const name = String(day).padStart(2, "0");
const dir = new URL(`${name}/`, root);

if (existsSync(dir)) {
  console.error(`${name}/ already exists, leaving it alone.`);
  process.exit(1);
}

const index = `import { readFileSync } from "node:fs";

const parse = (input: string) => input.split("\\n");

export const part1 = (input: string) => {
  const lines = parse(input);
  return lines.length;
};

export const part2 = (input: string) => {
  const lines = parse(input);
  return lines.length;
};

if (import.meta.main) {
  const input = readFileSync(
    new URL("./input.txt", import.meta.url),
    "utf8",
  ).trim();
  console.log("part 1:", part1(input));
  console.log("part 2:", part2(input));
}
`;

const test = `import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { part1, part2 } from "./index.ts";

describe("part1", () => {
  const cases: [input: string, want: number][] = [];

  for (const [i, [input, want]] of cases.entries()) {
    it(\`case \${i + 1}\`, () => {
      assert.equal(part1(input), want);
    });
  }
});

describe("part2", () => {
  const cases: [input: string, want: number][] = [];

  for (const [i, [input, want]] of cases.entries()) {
    it(\`case \${i + 1}\`, () => {
      assert.equal(part2(input), want);
    });
  }
});
`;

mkdirSync(dir);
writeFileSync(new URL("index.ts", dir), index);
writeFileSync(new URL("index.test.ts", dir), test);
writeFileSync(new URL("input.txt", dir), "");

console.log(`Created ${name}/ (index.ts, index.test.ts, input.txt)`);
console.log(
  `Paste your input into ${name}/input.txt, then: npm run dev ${day}`,
);
