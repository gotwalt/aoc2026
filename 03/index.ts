import { readFileSync } from "node:fs";

const parse = (input: string) =>
  input.split("\n").map((s) => [...s.trim()].map((c) => c === "#"));

export const part1 = (input: string) => {
  const lines = parse(input);
  const width = lines[0].length;
  const height = lines.length;
  let result = 0;
  for (let pos = 0; pos < width * height; pos++) {
    const current_x = pos % width;
    const current_y = Math.floor(pos / width);
    if (lines[current_y][current_x]) {
      // if the starting position has a tree
      for (let next_x = current_x + 1; next_x < width; next_x++) {
        if (lines[current_y][next_x]) {
          // we've got two trees on the same row
          const size = next_x - current_x;
          // the size dictates where we look for the other row
          if (
            lines[current_y + size] &&
            lines[current_y + size][current_x] &&
            lines[current_y + size][next_x]
          )
            result++;
        }
      }
    }
  }
  return result;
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
