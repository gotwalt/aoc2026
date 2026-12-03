import { readFileSync } from "node:fs";

const parse = (input: string) =>
  input.split("\n").map((f) => parseInt(f.trim()));

const getEntriesWithCounts = (input: string) =>
  parse(input).reduce(
    (prev, current) => {
      prev[current] = (prev[current] || 0) + 1;
      return prev;
    },
    {} as Record<number, number>,
  );

const parseEntriesFilterAndSort = (
  input: string,
  comparator: (a: number, b: number) => number,
  limit: number,
) =>
  Object.entries(getEntriesWithCounts(input))
    .sort(([, a], [, b]) => comparator(a, b))
    .slice(0, limit)
    .map(([k]) => parseInt(k))
    .reduce((prev, current) => prev * current, 1);

export const part1 = (input: string) =>
  parseEntriesFilterAndSort(input, (a, b) => b - a, 3);

export const part2 = (input: string) =>
  parseEntriesFilterAndSort(input, (a, b) => a - b, 3);

if (import.meta.main) {
  const input = readFileSync(
    new URL("./input.txt", import.meta.url),
    "utf8",
  ).trim();
  console.log("part 1:", part1(input));
  console.log("part 2:", part2(input));
}
