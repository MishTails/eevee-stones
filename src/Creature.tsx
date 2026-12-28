import type { StoneId } from "./game";

type Look = { fur: string; dark: string; ruff: string };

const LOOKS: Record<StoneId | "eevee", Look> = {
  eevee: { fur: "#b98352", dark: "#6f4a2c", ruff: "#f3e2c0" },
  fire: { fur: "#ee7f3b", dark: "#a8431c", ruff: "#ffdf8e" },
  water: { fur: "#69b7e3", dark: "#2b6c9c", ruff: "#e4f6ff" },
  thunder: { fur: "#f6cf3c", dark: "#a17c08", ruff: "#fffbe6" },
  leaf: { fur: "#ecd9a0", dark: "#5c8f3e", ruff: "#a8cf7a" },
  ice: { fur: "#a9dcea", dark: "#3f8ba6", ruff: "#f2fcff" },
};

/** An original, simple drawing: the same animal with colors and a crest per stone. */
export function Creature({ kind, label }: { kind: StoneId | "eevee"; label: string }) {
  const { fur, dark, ruff } = LOOKS[kind];
  return (
    <svg className="creature" viewBox="0 0 200 200" role="img" aria-label={label}>
      <path d="M140 158q48 2 44-46-26 2-38 26z" fill={fur} />
      <path d="M184 112q-20 2-30 16l24 12q8-12 6-28z" fill={ruff} />
      <ellipse cx="100" cy="158" rx="42" ry="30" fill={fur} />
      <path d="M58 82 32 14q38 8 52 50z" fill={fur} />
      <path d="M142 82l26-68q-38 8-52 50z" fill={fur} />
      <path d="M58 70 42 28q22 10 30 36z" fill={dark} />
      <path d="M142 70l16-42q-22 10-30 36z" fill={dark} />
      <path d="M56 128q-4 16 12 16 4 14 18 8 14 14 28 0 14 6 18-8 16 0 12-16z" fill={ruff} />
      <ellipse cx="100" cy="98" rx="48" ry="42" fill={fur} />
      <Crest kind={kind} dark={dark} ruff={ruff} />
      <circle cx="80" cy="98" r="8" fill="#2a1d16" />
      <circle cx="120" cy="98" r="8" fill="#2a1d16" />
      <circle cx="83" cy="95" r="3" fill="#fff" />
      <circle cx="123" cy="95" r="3" fill="#fff" />
      <path d="M96 111h8l-4 5z" fill="#2a1d16" />
      <path d="M90 120q5 5 10 0 5 5 10 0" fill="none" stroke="#2a1d16" strokeWidth="2.5" strokeLinecap="round" />
      <ellipse cx="82" cy="184" rx="13" ry="8" fill={dark} />
      <ellipse cx="118" cy="184" rx="13" ry="8" fill={dark} />
    </svg>
  );
}

function Crest({ kind, dark, ruff }: { kind: StoneId | "eevee"; dark: string; ruff: string }) {
  switch (kind) {
    case "eevee":
      return null;
    case "fire":
      return <path d="M80 66q-4-20 12-32 0 12 8 14 2-14 12-20-2 14 8 22 4 10-4 18z" fill={ruff} />;
    case "water":
      return <path d="M100 66q-10-22 0-42 10 20 0 42zM54 104 26 92l4 18-8 14 32-4zM146 104l28-12-4 18 8 14-32-4z" fill={dark} />;
    case "thunder":
      return <path d="M72 68 66 44l16 12 4-26 14 22 14-22 4 26 16-12-6 24z" fill={ruff} />;
    case "leaf":
      return <path d="M100 66q-24-10-20-36 26 6 20 36zM100 66q-2-24 24-28-2 24-24 28z" fill={dark} />;
    case "ice":
      return <path d="M100 26l12 20-12 22-12-22zM76 44l8 12-6 12-10-12zM124 44l8 12-10 12-6-12z" fill={dark} />;
  }
}
