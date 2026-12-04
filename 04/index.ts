import { readFileSync } from "node:fs";

const parse = (input: string): string[] => input.split("\n");

const CHARS = ["r", "o", "y", "g", "b", "v"] as const;
type Char = (typeof CHARS)[number];
type Program = Char | "?";

const printCandidate = (barcode: string, input: string) =>
  input
    .repeat(Math.ceil(barcode.length / input.length))
    .slice(0, barcode.length);

const isValidProgram = (input: string) => !input.includes("?");

const testCandidate = (barcode: string, input: string) => {
  let candidate = printCandidate(barcode, input);
  for (let i = 0; i < candidate.length; i++) {
    if (barcode[i] === candidate[i] || barcode[i] === "?") continue;
    else return false;
  }
  return true;
};

export const part1 = (input: string) => {
  const lines = parse(input);
  let result = 0;

  for (let line of lines) {
    // let min = [...new Set(line)].length + Math.floor(line.length / CHARS.length);
    const uniqueProgramCharacters = [...new Set(line)].filter((c) => c !== "?");

    let candidates: string[] = [];

    // special case for all ?? programs
    if (uniqueProgramCharacters.length == 0) {
      console.log("Empty program");
      result += 1;
    }

    outerLoop: for (let i = 0; i < line.length; i++) {
      let newCandidates: string[] = [];
      if (line[i] == "?") {
        if (i == 0) {
          newCandidates = uniqueProgramCharacters.map((c) => c);
        } else {
          for (let char of uniqueProgramCharacters) {
            newCandidates = candidates.map((c) => c + char);
          }
        }
      } else {
        if (i == 0) {
          newCandidates = [line[i]];
        } else newCandidates = candidates.map((c) => c + line[i]);
      }

      for (let candidate of newCandidates) {
        if (testCandidate(line, candidate)) {
          // console.log(line, candidate, candidates.length);
          result += candidate.length;
          break outerLoop;
        }
      }
      candidates = candidates.concat(newCandidates);
    }

    // console.log(candidates)

    // // console.log(testCandidate(line, "ovyvo"))
    // for (let char of line) {
    //   if (CHARS.includes(char as Char)) {
    //     candidate += char;
    //     console.log("a", line, candidate, testCandidate(line, candidate));
    //     if (testCandidate(line, candidate)) break;

    //   } else {
    //     for (let option of uniqueProgramCharacters) {
    //       console.log(line, candidate + option, testCandidate(line, candidate + option));
    //       if (testCandidate(line, candidate + option)) {
    //         candidate = candidate + option;
    //         break;
    //       }
    //     }
    //   }
    // }
    // console.log(candidate);
    // result += candidate.length;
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
