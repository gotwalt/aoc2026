import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { part1, part2 } from "./index.ts";

describe("part1", () => {
  const cases: [input: string, want: number][] = [
    ["rgbrgbrgbr", 3],
    ["?rv", 2],
    ["o??v???y", 5],
    ["??bg?v??", 4],
    ["??b?????", 1],
    ["???", 1],
  ];

  for (const [i, [input, want]] of cases.entries()) {
    it(`case ${i + 1}`, () => {
      assert.equal(part1(input), want);
    });
  }
});

describe("part2", () => {
  const cases: [input: string, want: number][] = [
    [
      "rro???g?g?????r???????g???yy?v?o???vb?g???y??v?or????r?o????????r??v?r",
      16,
    ],
  ];

  for (const [i, [input, want]] of cases.entries()) {
    it(`case ${i + 1}`, () => {
      assert.equal(part2(input), want);
    });
  }
});
