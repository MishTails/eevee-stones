import { useState } from "react";
import { Collection } from "./Collection";
import { type StoneId, type Turn, STONES, addToCollection } from "./game";
import { Play } from "./Play";
import { loadCollection, saveCollection } from "./storage";

export function App() {
  const [view, setView] = useState<"play" | "collection">("play");
  const [turns, setTurns] = useState<Turn[]>([]);
  const [showResult, setShowResult] = useState(false);
  const [collection, setCollection] = useState<StoneId[]>(loadCollection);

  const playing = view === "play";

  function updateCollection(next: StoneId[]) {
    setCollection(next);
    saveCollection(next);
  }

  return (
    <>
      <header>
        <div className="bar">
          <p className="brand">Eevee and the Evolution Stones</p>
          <nav aria-label="Main">
            <button aria-current={playing ? "page" : undefined} onClick={() => setView("play")}>
              Play
            </button>
            <button aria-current={view === "collection" ? "page" : undefined} onClick={() => setView("collection")}>
              Collection ({collection.length}/{STONES.length})
            </button>
          </nav>
        </div>
      </header>

      <main>
        {playing ? (
          <Play
            turns={turns}
            showResult={showResult}
            onShowResult={setShowResult}
            onTurns={setTurns}
            onEvolved={(stone) => updateCollection(addToCollection(collection, stone))}
            onViewCollection={() => setView("collection")}
          />
        ) : (
          <Collection collection={collection} onClear={() => updateCollection([])} />
        )}
      </main>

      <footer>
        <span>Unofficial fan project with original drawings. Not affiliated with Nintendo or The Pokémon Company.</span>
        <span data-testid="build-info">
          Build {__COMMIT__} · {__BRANCH__}
        </span>
      </footer>
    </>
  );
}
