export type StoneId = "fire" | "water" | "thunder" | "leaf" | "ice";

export type Stone = {
  id: StoneId;
  name: string;
  evolution: string;
  description: string;
};

export type Wish = { text: string; stone: StoneId };

export type Turn = {
  wish: Wish;
  stone: StoneId;
  granted: boolean;
  points: number;
};

export const STONES: Stone[] = [
  { id: "fire", name: "Fire Stone", evolution: "Flareon", description: "Warm to the touch." },
  { id: "water", name: "Water Stone", evolution: "Vaporeon", description: "Ripples like a pond." },
  { id: "thunder", name: "Thunder Stone", evolution: "Jolteon", description: "Crackles with sparks." },
  { id: "leaf", name: "Leaf Stone", evolution: "Leafeon", description: "Smells of fresh grass." },
  { id: "ice", name: "Ice Stone", evolution: "Glaceon", description: "Never seems to melt." },
];

// The order never changes, so every game can be played (and tested) the same way.
export const WISHES: Wish[] = [
  { text: "I want to swim to the bottom of the lake.", stone: "water" },
  { text: "I want to keep my friends warm at night.", stone: "fire" },
  { text: "I want to run as fast as a lightning bolt.", stone: "thunder" },
  { text: "I want to nap in the sun and smell like a garden.", stone: "leaf" },
  { text: "I want to skate across a frozen pond.", stone: "ice" },
];

export const WISH_POINTS = 10;
export const STREAK_BONUS = 5;

export function findStone(id: StoneId): Stone {
  const stone = STONES.find((candidate) => candidate.id === id);
  if (!stone) throw new Error(`Unknown stone: ${id}`);
  return stone;
}

/** Gives a stone to the next Eevee and returns the turns played so far. */
export function giveStone(turns: Turn[], stone: StoneId): Turn[] {
  const wish = WISHES[turns.length];
  if (!wish) throw new Error("The game is over.");
  const granted = wish.stone === stone;
  const onStreak = turns.at(-1)?.granted === true;
  const points = granted ? WISH_POINTS + (onStreak ? STREAK_BONUS : 0) : 0;
  return [...turns, { wish, stone, granted, points }];
}

export function score(turns: Turn[]): number {
  return turns.reduce((total, { points }) => total + points, 0);
}

export function wishesGranted(turns: Turn[]): number {
  return turns.filter(({ granted }) => granted).length;
}

export function rank(turns: Turn[]): string {
  const granted = wishesGranted(turns);
  if (granted === WISHES.length) return "Stone Master";
  if (granted >= 3) return "Evolution Expert";
  return "Curious Trainer";
}

export function addToCollection(collection: StoneId[], stone: StoneId): StoneId[] {
  return collection.includes(stone) ? collection : [...collection, stone];
}
