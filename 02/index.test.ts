import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { part1, part2 } from "./index.ts";

describe("part1", () => {
  const cases = [
    ["obbvb", 16],
    ["roygbv", 11],
    ["vbgyor", 30],
    ["vvvvvv", 35],
  ] as const;

  for (const [input, want] of cases) {
    it(`${input} -> ${want}`, () => {
      assert.equal(part1(input), want);
    });
  }
});

describe("part2", () => {
  const cases = [
    ["rybryb", 32],
    ["vrvbvg", 33],
    ["groovyyoyo", 55],
    ["roygbvroygbvroygbv", 103],
  ] as const;

  for (const [input, want] of cases) {
    it(`${input} -> ${want}`, () => {
      assert.equal(part2(input), want);
    });
  }
});
