// The screenshot scenes behind ?shot=start|play|end. Each one plays the real rules forward
// from a fresh game with a fixed script of legal moves, so the frame is what a real game
// looks like — the same script always gives the same frame, and nothing here is drawn by hand.
import { createGame, submitGuess } from './ladder.js';
import { parFor, ROUNDS } from './words.js';

const ROUND_ONE_MOVES = ['cord', 'card', 'ward', 'warm'];
const ROUND_TWO_MOVES = ['heal', 'hell', 'hall', 'tall', 'tail'];
const ROUND_THREE_MOVES = ['lone', 'lane', 'late', 'hate'];

/** Play a whole round from the script, leaving `secondsLeft` on the clock for the last rung. */
function playRound(game, moves, secondsLeft) {
  for (const move of moves) {
    if (move === moves[moves.length - 1]) game.secondsLeft = secondsLeft;
    submitGuess(game, move);
  }
}

/**
 * Set `game` to the named scene (start, play or end; any other name is start) and return the
 * screen to show and the best score to display.
 */
export function stageShot(name) {
  const game = createGame();
  if (name === 'play') {
    playRound(game, ROUND_ONE_MOVES, 62);
    playRound(game, ['heal', 'hell', 'hall'], 47);
    game.secondsLeft = 47;
    game.message = 'Nice climb! HALL is a rung. +20 points.';
    game.messageKind = 'good';
    return { screen: 'play', game, best: 0 };
  }
  if (name === 'end') {
    playRound(game, ROUND_ONE_MOVES, 62);
    playRound(game, ROUND_TWO_MOVES, 41);
    playRound(game, ROUND_THREE_MOVES, 58);
    return { screen: 'over', game, best: game.score };
  }
  game.par = parFor(ROUNDS[0]);
  return { screen: 'title', game, best: 0 };
}
