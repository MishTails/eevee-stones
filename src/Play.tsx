import { useState } from "react";
import { Creature } from "./Creature";
import {
  type StoneId,
  type Turn,
  STONES,
  WISHES,
  findStone,
  giveStone,
  rank,
  score,
  wishesGranted,
} from "./game";
import { StoneIcon } from "./StoneIcon";

type Props = {
  turns: Turn[];
  showResult: boolean;
  onShowResult: (show: boolean) => void;
  onTurns: (turns: Turn[]) => void;
  onEvolved: (stone: StoneId) => void;
  onViewCollection: () => void;
};

export function Play({ turns, showResult, onShowResult, onTurns, onEvolved, onViewCollection }: Props) {
  const [selected, setSelected] = useState<StoneId | null>(null);
  const [confirming, setConfirming] = useState(false);

  const last = turns.at(-1);
  const allPlayed = turns.length === WISHES.length;
  const finished = allPlayed && !showResult;

  function pickAnother() {
    setSelected(null);
    setConfirming(false);
  }

  function evolve() {
    if (!selected) return;
    onTurns(giveStone(turns, selected));
    onEvolved(selected);
    setSelected(null);
    setConfirming(false);
    onShowResult(true);
  }

  if (finished) {
    return (
      <section className="panel center">
        <h1>Game complete</h1>
        <p className="big">Final score: {score(turns)}</p>
        <p role="status">
          You granted {wishesGranted(turns)} of {WISHES.length} wishes. Your rank is {rank(turns)}.
        </p>
        <div className="actions">
          <button className="primary" onClick={() => onTurns([])}>
            Play again
          </button>
          <button onClick={onViewCollection}>View collection</button>
        </div>
      </section>
    );
  }

  if (showResult && last) {
    const stone = findStone(last.stone);
    return (
      <section className="panel center">
        <Progress number={turns.length} turns={turns} />
        <div key={turns.length} className={`evolve ${stone.id}`}>
          <Creature kind={stone.id} label={stone.evolution} />
        </div>
        <h1>Eevee evolved into {stone.evolution}!</h1>
        <p role="status" className={last.granted ? "good" : "bad"}>
          {last.granted
            ? `Wish granted! +${last.points} points`
            : `That wasn't the wish. This Eevee hoped for the ${findStone(last.wish.stone).name}.`}
        </p>
        <button className="primary" onClick={() => onShowResult(false)}>
          {allPlayed ? "See final score" : "Next Eevee"}
        </button>
      </section>
    );
  }

  if (confirming && selected) {
    return (
      <section className="panel center">
        <Progress number={turns.length + 1} turns={turns} />
        <h1>Are you sure?</h1>
        <p>You're about to give Eevee the {findStone(selected).name}.</p>
        <Creature kind="eevee" label="Eevee" />
        <div className="actions">
          <button className="primary" onClick={evolve}>
            Yes, evolve
          </button>
          <button onClick={pickAnother}>Pick another stone</button>
        </div>
      </section>
    );
  }

  return (
    <section className="panel center">
      <Progress number={turns.length + 1} turns={turns} />
      <h1>Which stone should Eevee choose?</h1>
      <blockquote>“{WISHES[turns.length].text}”</blockquote>
      <Creature kind="eevee" label="Eevee" />
      <div className="stones" role="group" aria-label="Evolution stones">
        {STONES.map((stone) => (
          <button key={stone.id} aria-pressed={selected === stone.id} onClick={() => setSelected(stone.id)}>
            <StoneIcon id={stone.id} />
            <strong>{stone.name}</strong>
            <small>{stone.description}</small>
          </button>
        ))}
      </div>
      <button className="primary" disabled={!selected} onClick={() => setConfirming(true)}>
        {selected ? `Give the ${findStone(selected).name}` : "Choose a stone"}
      </button>
    </section>
  );
}

function Progress({ number, turns }: { number: number; turns: Turn[] }) {
  return (
    <div className="progress">
      <span>
        Eevee {number} of {WISHES.length}
      </span>
      <span>Score: {score(turns)}</span>
    </div>
  );
}
