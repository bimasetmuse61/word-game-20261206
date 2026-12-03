# Ladder Leap — a word-ladder race

Turn **COLD** into **WARM**, **HEAD** into **TAIL**, **LOVE** into **HATE** — one letter at a time.

## The game

Three climbs. Each round gives you a start word at the foot of a ladder and a target word
at the top. Every rung you climb must be a **real 4-letter word** that changes **exactly one
letter** of the word below it. Reach the target before the 90-second clock runs out.

## The twist

There is always a shortest climb, and the game shows you its par. Beat par for a
**clean-climb bonus** (+50), chain rungs without a miss to build a **combo** (+5 per rung),
and bank your leftover seconds as bonus points (+2/sec). Stuck? A **hint** (−25) reveals
the next rung on the shortest climb.

## Scoring

| | |
|---|---|
| Rung climbed | +10 |
| Combo rung | +5 each |
| Reach the top | +100 |
| Time left | +2 / sec |
| Clean climb (≤ par) | +50 |
| Hint | −25 |

## Controls

- Type letters (or tap the on-screen keyboard), **Enter** to climb, **Backspace** to fix a letter, **H** for a hint.
- Mouse and keyboard only; no install, no network — open `game/index.html` from any static server.

## Play it

```sh
node serve.ts        # serves game/ on http://localhost:8080
```

## Entry

Built for the make.fun bounty **"Build a Word Game People Want to Play"**
(`u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01`). `main.ts` hands the game
in with the vendored `makefun-game.ts` dossier library.
