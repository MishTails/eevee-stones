import type { StoneId } from "./game";

const COLORS: Record<StoneId, [string, string]> = {
  fire: ["#ee7f3b", "#ffd26b"],
  water: ["#3f93cc", "#a9dcf6"],
  thunder: ["#4d9a63", "#ffe25a"],
  leaf: ["#8dba5f", "#3f7a34"],
  ice: ["#8fd0e2", "#f2fcff"],
};

const MARKS: Record<StoneId, string> = {
  fire: "M32 16q12 12 8 24a9 9 0 0 1-16 0q-2-8 4-12 0 4 3 5 3-8 1-17z",
  water: "M32 15q14 16 10 26a11 11 0 0 1-20 0q-4-10 10-26z",
  thunder: "M36 14 21 35h10l-4 15 16-21H33z",
  leaf: "M20 44q-2-26 26-28-2 26-20 24l-4 8z",
  ice: "M32 14l9 18-9 18-9-18z",
};

export function StoneIcon({ id }: { id: StoneId }) {
  const [base, mark] = COLORS[id];
  return (
    <svg className="stone-icon" viewBox="0 0 64 64" aria-hidden="true">
      <path d="M20 6h24l14 16-4 26-16 10H22L8 46 6 22z" fill={base} />
      <path d="M20 6h24L32 14z" fill="#fff" opacity=".35" />
      <path d={MARKS[id]} fill={mark} />
    </svg>
  );
}
