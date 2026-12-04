import { readFileSync } from "node:fs";

const parse = (input: string): string[] => input.split("\n");

const fits = (line: string, period: number) => {
  const slots: string[] = [];
  return [...line].every((c, i) => {
    if (c === "?") return true;
    const k = i % period;
    if (slots[k] === undefined) slots[k] = c; // first real color seen in this slot: record it
    const want = slots[k]; // the color this slot is committed to
    return want === c;
  });
};

const shortestProgram = (line: string) => {
  for (let p = 1; p < line.length; p++) if (fits(line, p)) return p;
  return line.length;
};

export const part1 = (input: string) =>
  parse(input).reduce((sum, line) => sum + shortestProgram(line), 0);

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
