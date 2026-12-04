import { readFileSync } from "node:fs";

const parse = (input: string) =>
  input.split("\n").map((s) => [...s.trim()].map((c) => c === "#"));

export const part1 = (input: string) => {
  const lines = parse(input);
  const trees = lines.flat();
  const width = lines[0].length;
  const height = lines.length;
  let result = 0;
  for (let pos = 0; pos < width * height; pos++) {
    const current_x = pos % width;
    const current_y = Math.floor(pos / width);
    // if the starting position has a tree
    if (trees[pos]) {
      // for each of the other trees in this row
      for (
        let next_tree_x = current_x + 1;
        next_tree_x < width;
        next_tree_x++
      ) {
        if (lines[current_y][next_tree_x]) {
          let size = next_tree_x - current_x;
          if (
            lines[current_y + size] &&
            lines[current_y + size][current_x] &&
            lines[current_y + size][next_tree_x]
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
  const width = lines[0].length;
  const height = lines.length;
  let result = 0;
  for (let pos = 0; pos < width * height; pos++) {
    const x1 = pos % width;
    const y1 = Math.floor(pos / width);
    // if there's a tree at [x1, y1]
    if (lines[y1][x1]) {
      for (let x2 = x1; x2 < width; x2++) {
        for (let y2 = y1 + 1; y2 < height; y2++) {
          if (lines[y2][x2]) {
            // if there's a tree at [x2, y2]
            const x_offset = x2 - x1;
            const y_offset = y2 - y1;

            // compute [x3, y3]
            const x3 = x1 - y_offset;
            const y3 = y1 + x_offset;

            if (lines[y3] && lines[y3][x3]) {
              // if there's a tree, complete the check
              const x4 = x2 - y_offset;
              const y4 = y2 + x_offset;
              if (lines[y4] && lines[y4][x4]) {
                result++;
              }
            }
          }
        }
      }
    }
  }
  return result;
};

if (import.meta.main) {
  const input = readFileSync(
    new URL("./input.txt", import.meta.url),
    "utf8",
  ).trim();
  console.log("part 1:", part1(input));
  console.log("part 2:", part2(input));
}
