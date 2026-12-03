// Boot and the one loop: the game moves between three screens — title, play and game over.
// The clock ticks once a second while playing; a round that runs out of time is scored and
// the next climb opens. ?shot=start|play|end (with &seed=N, ignored: the game is fully
// deterministic) stages that scene instead of running the loop, paints it twice and sets
// window.__shotReady for a screenshot.
import { createGame, currentRound, rankForScore, submitGuess, tickClock, useHint } from './ladder.js';
import { createInput } from './input.js';
import { createRenderer } from './render.js';
import { stageShot } from './shots.js';

const BEST_KEY = 'ladder-leap-best';

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');

const renderer = createRenderer(document);
const status = document.getElementById('status');

function readBest() {
  try {
    return Number.parseInt(window.localStorage.getItem(BEST_KEY) ?? '0', 10) || 0;
  } catch {
    return 0;
  }
}

function saveBest(value) {
  try {
    window.localStorage.setItem(BEST_KEY, String(value));
  } catch {
    // Storage can be off (private windows): the best score then lasts this visit only.
  }
}

function announce(message) {
  status.textContent = message;
}

function runShot(name) {
  const scene = stageShot(name);
  // The on-screen keyboard is built by createInput, which the live game calls — a staged
  // scene needs it built too, or the keyboard is missing from the screenshot.
  createInput(document, { onClimb: () => {}, onConfirm: () => {}, onHint: () => {}, onEscape: () => {} });
  let painted = 0;
  function paint() {
    // The title overlay is visible in the markup (a fresh visit starts there), so a staged
    // play or end scene must hide it first — otherwise it covers the game behind it.
    renderer.els.titleScreen.classList.add('hidden');
    renderer.els.overScreen.classList.add('hidden');
    renderer.draw(scene.game, scene.best);
    if (scene.screen === 'title') renderer.showTitle(scene.best);
    else if (scene.screen === 'over') renderer.showOver(scene.game, scene.best, rankForScore(scene.game.score));
    painted += 1;
    if (painted < 2) requestAnimationFrame(paint);
    else window.__shotReady = true;
  }
  requestAnimationFrame(paint);
}

function runGame() {
  let game = createGame();
  let best = readBest();
  let screen = 'title';
  const input = createInput(document, {
    onClimb: () => climb(),
    onConfirm: () => {
      if (screen === 'title' || screen === 'over') startGame();
      else climb();
    },
    onHint: () => {
      if (screen !== 'play') return;
      const hinted = useHint(game);
      if (hinted !== null) input.setGuess(hinted);
      renderer.draw(game, best);
      announce(game.message);
    },
    onEscape: () => {
      input.clearGuess();
    },
  });

  function startGame() {
    game = createGame();
    screen = 'play';
    input.clearGuess();
    renderer.draw(game, best);
    document.getElementById('screen-title').classList.add('hidden');
    document.getElementById('screen-over').classList.add('hidden');
    input.focus();
    announce(`Round 1: turn ${currentRound(game).start.toUpperCase()} into ${currentRound(game).target.toUpperCase()}.`);
  }

  function endGame() {
    screen = 'over';
    if (game.score > best) {
      best = game.score;
      saveBest(best);
    }
    renderer.showOver(game, best, rankForScore(game.score));
  }

  function climb() {
    if (screen !== 'play') return;
    const result = submitGuess(game, input.takeGuess());
    if (result === 'climb' || result === 'finish') input.clearGuess();
    if (game.over) {
      endGame();
      return;
    }
    renderer.draw(game, best);
    announce(game.message);
    input.focus();
  }

  document.getElementById('start-btn').addEventListener('click', startGame);
  document.getElementById('again-btn').addEventListener('click', startGame);

  renderer.showTitle(best);
  renderer.draw(game, best);

  window.setInterval(() => {
    if (screen !== 'play' || game.over) return;
    tickClock(game);
    if (game.over) endGame();
    else renderer.draw(game, best);
  }, 1000);
  // A hidden tab throttles the one-second interval, so the clock effectively pauses while
  // the player is away instead of running out unseen.
}

if (shot) runShot(shot);
else runGame();
