// The rules of Ladder Leap, with no drawing and no browser in it: three rounds, each a climb
// from a start word to a target word. A rung is legal when it is a real word that changes
// exactly one letter from the word below it. Points come from rungs, combos, clean climbs
// (finishing at or under par) and time left; a hint costs points and fills in the next rung
// on the shortest climb. The state is plain data, so the renderer and the screenshot stager
// can both read it.
import { isLegalRung, isWord, letterDiff, parFor, ROUNDS, shortestPath } from './words.js';

export const RUNG_POINTS = 10;
export const COMBO_BONUS = 5;
export const FINISH_POINTS = 100;
export const TIME_BONUS_PER_SECOND = 2;
export const CLEAN_CLIMB_BONUS = 50;
export const HINT_COST = 25;

/** A rank title for a final score, shown on the game-over screen. */
export function rankForScore(score) {
  if (score >= 700) return 'Word Wizard';
  if (score >= 550) return 'Ladder Legend';
  if (score >= 400) return 'Climbing Pro';
  if (score >= 250) return 'Rung Runner';
  if (score >= 120) return 'Word Walker';
  return 'First Steps';
}

/** A fresh game: round one, the start word on the ladder, the clock running. */
export function createGame() {
  const game = {
    roundIndex: 0,
    rungs: [ROUNDS[0].start],
    score: 0,
    combo: 0,
    bestCombo: 0,
    hintsUsed: 0,
    roundsCleared: 0,
    secondsLeft: ROUNDS[0].seconds,
    message: 'Type a word that changes ONE letter.',
    messageKind: 'info',
    over: false,
    roundResults: [],
  };
  game.par = parFor(ROUNDS[0]);
  return game;
}

/** The word at the top of the ladder right now. */
export function currentWord(game) {
  return game.rungs[game.rungs.length - 1];
}

/** The round being played. */
export function currentRound(game) {
  return ROUNDS[game.roundIndex];
}

/** The letters that changed between two rungs, as indexes, for highlighting. */
export function changedLetters(before, after) {
  const changed = [];
  for (let index = 0; index < 4; index += 1) {
    if (before[index] !== after[index]) changed.push(index);
  }
  return changed;
}

/**
 * Play a guess. Returns what happened: 'climb' (a legal rung), 'finish' (the target reached),
 * or 'reject' with the reason in game.message. The game never throws on a bad guess; it
 * explains it, breaks the combo, and lets the player try again.
 */
export function submitGuess(game, rawGuess) {
  if (game.over) return 'reject';
  const guess = (rawGuess ?? '').trim().toLowerCase();
  const from = currentWord(game);
  if (guess.length !== 4) {
    game.message = 'Four letters, please — every rung is a 4-letter word.';
    game.messageKind = 'bad';
    game.combo = 0;
    return 'reject';
  }
  if (!isWord(guess)) {
    game.message = `"${guess.toUpperCase()}" is not in the dictionary. Try another word.`;
    game.messageKind = 'bad';
    game.combo = 0;
    return 'reject';
  }
  if (guess === from) {
    game.message = 'That is the word you are standing on — change a letter!';
    game.messageKind = 'bad';
    game.combo = 0;
    return 'reject';
  }
  if (game.rungs.includes(guess)) {
    game.message = `"${guess.toUpperCase()}" is already on your ladder.`;
    game.messageKind = 'bad';
    game.combo = 0;
    return 'reject';
  }
  if (letterDiff(guess, from) !== 1) {
    game.message = `Change exactly ONE letter of ${from.toUpperCase()} — "${guess.toUpperCase()}" changes ${letterDiff(guess, from)}.`;
    game.messageKind = 'bad';
    game.combo = 0;
    return 'reject';
  }
  game.rungs.push(guess);
  game.combo += 1;
  game.bestCombo = Math.max(game.bestCombo, game.combo);
  const earned = RUNG_POINTS + (game.combo > 1 ? COMBO_BONUS * (game.combo - 1) : 0);
  game.score += earned;
  if (guess === currentRound(game).target) {
    return finishRound(game);
  }
  game.message = `Nice climb! ${guess.toUpperCase()} is a rung. +${earned} points.`;
  game.messageKind = 'good';
  return 'climb';
}

/** Score a finished round, then open the next one — or end the game after round three. */
function finishRound(game) {
  const round = currentRound(game);
  const rungsUsed = game.rungs.length - 1;
  const timeBonus = Math.round(game.secondsLeft) * TIME_BONUS_PER_SECOND;
  const clean = rungsUsed <= game.par ? CLEAN_CLIMB_BONUS : 0;
  const roundScore = FINISH_POINTS + timeBonus + clean;
  game.score += roundScore;
  game.roundsCleared += 1;
  game.roundResults.push({
    start: round.start,
    target: round.target,
    rungsUsed,
    par: game.par,
    timeBonus,
    clean,
    roundScore,
  });
  game.message = `Reached ${round.target.toUpperCase()} in ${rungsUsed} rungs (par ${game.par})! +${roundScore} points${clean > 0 ? ' — clean climb!' : ''}`;
  game.messageKind = 'good';
  if (game.roundIndex + 1 >= ROUNDS.length) {
    game.over = true;
    return 'finish';
  }
  game.roundIndex += 1;
  game.rungs = [ROUNDS[game.roundIndex].start];
  game.combo = 0;
  game.secondsLeft = ROUNDS[game.roundIndex].seconds;
  game.par = parFor(ROUNDS[game.roundIndex]);
  return 'finish';
}

/**
 * Spend points on a hint: the next rung on the shortest climb from here. Returns the hinted
 * word, or null when there is nothing to hint (already at the target, or no climb exists).
 */
export function useHint(game) {
  if (game.over) return null;
  const path = shortestPath(currentWord(game), currentRound(game).target);
  if (path.length === 0) return null;
  game.score = Math.max(0, game.score - HINT_COST);
  game.hintsUsed += 1;
  game.message = `Hint: the shortest climb continues with ${path[0].toUpperCase()} (−${HINT_COST} points).`;
  game.messageKind = 'info';
  return path[0];
}

/** One second of clock. Returns true when the round just ran out of time. */
export function tickClock(game) {
  if (game.over) return false;
  game.secondsLeft -= 1;
  if (game.secondsLeft > 0) return false;
  const round = currentRound(game);
  game.roundResults.push({
    start: round.start,
    target: round.target,
    rungsUsed: game.rungs.length - 1,
    par: game.par,
    timeBonus: 0,
    clean: 0,
    roundScore: 0,
    timedOut: true,
  });
  game.message = `Time up on ${round.start.toUpperCase()} → ${round.target.toUpperCase()}. On to the next climb!`;
  game.messageKind = 'bad';
  if (game.roundIndex + 1 >= ROUNDS.length) {
    game.over = true;
    return true;
  }
  game.roundIndex += 1;
  game.rungs = [ROUNDS[game.roundIndex].start];
  game.combo = 0;
  game.secondsLeft = ROUNDS[game.roundIndex].seconds;
  game.par = parFor(ROUNDS[game.roundIndex]);
  return true;
}
