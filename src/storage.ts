import { type StoneId, STONES } from "./game";

// The collection lives only in this browser. There is no server or database, so
// every new browser (and every automated test run) starts with an empty one.
const KEY = "eevee-stones.collection";

export function loadCollection(): StoneId[] {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(KEY) ?? "[]");
    if (!Array.isArray(saved)) return [];
    return STONES.map((stone) => stone.id).filter((id) => saved.includes(id));
  } catch {
    return [];
  }
}

export function saveCollection(collection: StoneId[]): void {
  localStorage.setItem(KEY, JSON.stringify(collection));
}
