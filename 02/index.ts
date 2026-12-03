import { readFileSync } from "node:fs";

const steps = "roygbv";
const len = steps.length;

const stepDistanceFrom = (step: string, start: string) =>
  (steps.indexOf(step) - steps.indexOf(start) + len) % len || len;

const measure = (program: string): number =>
  [...program].reduce(
    (acc, current, idx, arr) =>
      acc + stepDistanceFrom(current, arr[idx - 1] ?? steps[0]),
    0,
  );

const getOptimalStepFrom = (available: string[], start: string) =>
  available.reduce((acc, current) =>
    stepDistanceFrom(current, start) > stepDistanceFrom(acc, start)
      ? current
      : acc,
  );

const rearrangeForMax = (program: string): string => {
  const counts = [...program].reduce(
    (acc, step) => {
      acc[step] = (acc[step] || 0) + 1;
      return acc;
    },
    {} as Record<string, number>,
  );

  let current = steps[0];
  let out = "";
  while (Object.keys(counts).length) {
    current = getOptimalStepFrom(Object.keys(counts), current);
    out += current.repeat(counts[current]);
    delete counts[current];
  }
  return out;
};

export const part1 = (input: string) => measure(input);

export const part2 = (input: string) => measure(rearrangeForMax(input));

if (import.meta.main) {
  const input = readFileSync(
    new URL("./input.txt", import.meta.url),
    "utf8",
  ).trim();
  console.log("part 1:", part1(input));
  console.log("part 2:", part2(input));
}
