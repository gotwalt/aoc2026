import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { part1, part2 } from "./index.ts";

describe("part1", () => {
  const cases: [input: string, want: number][] = [
    [
      `#...#
      .....
      .....
      .....
      #...#`,
      1,
    ],
    [
      `.#..#
      .....
      .....
      .#..#
      .....`,
      1,
    ],
    [
      `.....
      .....
      .##..
      .##..
      .....`,
      1,
    ],
    [
      `#.###
      .##.#
      ##.##
      .#.#.
      .##.#`,
      1,
    ],
    [
      `#..#
      .##.
      .##.
      #..#`,
      2,
    ],
    [
      `#...#
      .....
      ..#.#
      .....
      #.#.#`,
      2,
    ],
    [
      `#...#..
      .......
      ..#...#
      .......
      #...#..
      .......
      ..#...#`,
      2,
    ],
    [
      `#.#.#
      .....
      #.#.#
      .....
      #.#.#`,
      5,
    ],
    [
      `#####
      #####
      #####
      #####
      #####`,
      30,
    ],
  ];

  for (const [i, [input, want]] of cases.entries()) {
    it(`case ${i + 1}`, () => {
      assert.equal(part1(input), want);
    });
  }
});

describe("part2", () => {
  const cases: [input: string, want: number][] = [];

  for (const [i, [input, want]] of cases.entries()) {
    it(`case ${i + 1}`, () => {
      assert.equal(part2(input), want);
    });
  }
});
