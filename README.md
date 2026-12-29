# Eevee and the Evolution Stones

A small browser game. Five Eevee each make a wish, and you choose the stone that grants it. There is no login, payment, or email.

This is an unofficial fan project made for learning. The drawings are original. Pokémon and its character names belong to Nintendo, Creatures, and GAME FREAK, who are not involved.

## Run it

You need Node 22 or newer.

```bash
npm install
```

```bash
npm run dev
```

Open the address it prints, usually http://localhost:5173.

| Command | What it does |
| - | - |
| `npm test` | Runs the unit and page tests |
| `npm run build` | Checks types and builds the site into `dist/` |
| `npm run preview` | Serves the built site locally |

## How the game works

| Stone | Eevee becomes |
| - | - |
| Fire Stone | Flareon |
| Water Stone | Vaporeon |
| Thunder Stone | Jolteon |
| Leaf Stone | Leafeon |
| Ice Stone | Glaceon |

Soon we will add Day/Night for Espeon and Umbreon

- The five wishes always come in the same order: Water, Fire, Thunder, Leaf, Ice.
- After you give a stone, the game asks "Are you sure?". "Yes, evolve" uses the stone. "Pick another stone" goes back to the same Eevee without using a turn.
- A granted wish is worth 10 points. Each wish granted right after another earns 5 more. A perfect game scores 70.
- The wrong stone still evolves Eevee, but scores nothing and ends the streak.
- Ranks: all five wishes is Stone Master, three or four is Evolution Expert, fewer is Curious Trainer.

## Main journeys

| Journey | Success looks like |
| - | - |
| Play a perfect game | "Game complete", "Final score: 70", rank Stone Master |
| Choose the wrong stone | The evolution appears, with "That wasn't the wish." and the stone Eevee hoped for |
| Change your mind | "Pick another stone" returns to the same Eevee, with the score unchanged |
| View and clear the collection | The evolution is listed, then "Your collection was cleared." |

## Where progress is stored

The collection is saved in the browser's local storage. There is no server or database.

- A new browser starts with an empty collection.
- Progress doesn't follow you to another browser, device, or web address. Each preview, staging, and production has its own.
- Reloading the page restarts the current game but keeps the collection.

## Branches and deploys

| Branch | Deploys to |
| - | - |
| A pull request's branch | Its own preview |
| `staging` | Staging |
| `main` | Production |

The footer of every page shows the commit and branch it was built from.
