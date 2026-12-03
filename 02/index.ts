import { readFileSync } from "node:fs";

const steps = "roygbv";

const measure = (program: string): number => {
  const len = steps.length;
  return program.split("").reduce((acc, current, idx, arr) => {
    let current_steps = steps;
    if (idx > 0) {
      const cur_idx = steps.indexOf(arr[idx - 1]);
      const offset = ((cur_idx % len) + len) % len;
      current_steps = steps.slice(offset) + steps.slice(0, offset);
    }
    return (current_steps.indexOf(current) || len) + acc;
  }, 0);
};

const stepDistanceFrom = (step: string, start: string) => {
  const start_index = steps.indexOf(start);
  const len = steps.length;
  const offset = ((start_index % len) + len) % len;
  const current_steps = steps.slice(offset) + steps.slice(0, offset);
  return current_steps.indexOf(step) || len;
};

const getOptimalStepFrom = (program: string, start: string) =>
  Object.entries(
    [...new Set(program.split(""))].reduce(
      (acc, curr) => {
        acc[curr] = stepDistanceFrom(curr, start);
        return acc;
      },
      {} as Record<string, number>,
    ),
  ).sort(([, a], [, b]) => b - a)[0][0];

const rearrangeForMax = (program: string): string => {
  let moves = program.split("").reduce(
    (acc, current) => {
      acc[current] = (acc[current] || 0) + 1;
      return acc;
    },
    {} as Record<string, number>,
  );

  let current = "r";
  let out = [];
  while (Object.entries(moves).length) {
    let nextMove = getOptimalStepFrom(Object.keys(moves).join(""), current);
    if (moves[nextMove] == 1) {
      delete moves[nextMove];
    } else {
      moves[nextMove] -= 1;
    }
    current = nextMove;
    out.push(nextMove);
  }

  return out.join("");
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
