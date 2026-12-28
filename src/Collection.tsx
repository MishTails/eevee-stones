import { useState } from "react";
import { Creature } from "./Creature";
import { type StoneId, STONES } from "./game";

type Props = { collection: StoneId[]; onClear: () => void };

export function Collection({ collection, onClear }: Props) {
  const [message, setMessage] = useState("");

  return (
    <section>
      <h1>My collection</h1>
      <p>
        {collection.length} of {STONES.length} evolutions discovered
      </p>
      <p>Grant wishes to discover more.</p>
      {message && (
        <p role="status" className="good">
          {message}
        </p>
      )}
      <ul className="cards" aria-label="Evolutions">
        {STONES.map((stone) => {
          const found = collection.includes(stone.id);
          return (
            <li key={stone.id} className={found ? "" : "hidden-evolution"}>
              <Creature kind={found ? stone.id : "eevee"} label={found ? stone.evolution : "Not discovered"} />
              <h2>{found ? stone.evolution : "???"}</h2>
              <p>{found ? stone.name : "Not discovered yet"}</p>
            </li>
          );
        })}
      </ul>
      <button
        disabled={collection.length === 0}
        onClick={() => {
          onClear();
          setMessage("Your collection was cleared.");
        }}
      >
        Clear collection
      </button>
    </section>
  );
}
