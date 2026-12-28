import { describe, expect, it } from "vitest";
import {
  type StoneId,
  type Turn,
  WISHES,
  addToCollection,
  findStone,
  giveStone,
  rank,
  score,
  wishesGranted,
} from "../src/game";

const perfect: StoneId[] = ["water", "fire", "thunder", "leaf", "ice"];
const play = (stones: StoneId[]) => stones.reduce<Turn[]>(giveStone, []);

describe("stones", () => {
  it.each([
    ["fire", "Flareon"],
    ["water", "Vaporeon"],
    ["thunder", "Jolteon"],
    ["leaf", "Leafeon"],
    ["ice", "Glaceon"],
  ] as const)("the %s stone gives %s", (id, evolution) => {
    expect(findStone(id).evolution).toBe(evolution);
  });
});

describe("score", () => {
  it("gives 10 points for a wish, plus 5 for each wish that continues a streak", () => {
    const turns = play(perfect);
    expect(turns.map((turn) => turn.points)).toEqual([10, 15, 15, 15, 15]);
    expect(score(turns)).toBe(70);
  });

  it("gives nothing for the wrong stone, and ends the streak", () => {
    const turns = play(["water", "water", "thunder", "leaf", "ice"]);
    expect(turns.map((turn) => turn.points)).toEqual([10, 0, 10, 15, 15]);
    expect(wishesGranted(turns)).toBe(4);
  });

  it("refuses a stone after the last Eevee", () => {
    expect(play(perfect)).toHaveLength(WISHES.length);
    expect(() => giveStone(play(perfect), "fire")).toThrow("The game is over.");
  });
});

describe("rank", () => {
  it("depends on how many wishes were granted", () => {
    expect(rank(play(perfect))).toBe("Stone Master");
    expect(rank(play(["water", "fire", "thunder", "fire", "fire"]))).toBe("Evolution Expert");
    expect(rank(play(["fire", "fire", "fire", "fire", "fire"]))).toBe("Curious Trainer");
  });
});

it("adds each evolution to the collection once", () => {
  expect(addToCollection(["fire"], "ice")).toEqual(["fire", "ice"]);
  expect(addToCollection(["fire"], "fire")).toEqual(["fire"]);
});
