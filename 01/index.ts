import { readFileSync } from "node:fs";

const parse = (input: string) =>
  input.split("\n").map((f) => parseInt(f.trim()));

export const part1 = (input: string) => {
  let x = parse(input);

  let y = x.reduce(
    (prev, current) => {
      prev[current] = (prev[current] || 0) + 1;
      return prev;
    },
    {} as Record<number, number>,
  );

  return Object.entries(y)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 3)
    .map(([k]) => parseInt(k))
    .reduce((prev, current) => prev * current, 1);
};

export const part2 = (input: string) => {
  let x = parse(input);

  let y = x.reduce(
    (prev, current) => {
      prev[current] = (prev[current] || 0) + 1;
      return prev;
    },
    {} as Record<number, number>,
  );

  return Object.entries(y)
    .sort(([, a], [, b]) => a - b)
    .slice(0, 3)
    .map(([k]) => parseInt(k))
    .reduce((prev, current) => prev * current, 1);
};

if (import.meta.main) {
  const input = readFileSync(
    new URL("./input.txt", import.meta.url),
    "utf8",
  ).trim();
  console.log("part 1:", part1(input));
  console.log("part 2:", part2(input));
}
