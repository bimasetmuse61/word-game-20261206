// Painting Ladder Leap: every screen is plain DOM, so what the player sees is exactly what
// a screenshot shows. The ladder reads top to bottom: the target word at the top, the rungs
// the player has climbed below it, the start word at the foot, and dashed empty rungs for the
// rungs par still allows. The letter that changed on each rung is highlighted gold.
import { changedLetters, currentRound } from './ladder.js';

/** "1:30" for 90 seconds, "0:07" for 7. */
export function formatTime(seconds) {
  const total = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, '0')}`;
}

function tileRow(doc, word, label, rowClass, changed) {
  const row = doc.createElement('div');
  row.className = `ladder-row ${rowClass}`;
  for (let index = 0; index < 4; index += 1) {
    const tile = doc.createElement('span');
    tile.className = 'tile' + (changed && changed.includes(index) ? ' changed' : '');
    tile.textContent = word[index].toUpperCase();
    row.appendChild(tile);
  }
  const tag = doc.createElement('span');
  tag.className = 'row-label';
  tag.textContent = label;
  row.appendChild(tag);
  return row;
}

function emptyRow(doc) {
  const row = doc.createElement('div');
  row.className = 'ladder-row row-empty';
  for (let index = 0; index < 4; index += 1) {
    const tile = doc.createElement('span');
    tile.className = 'tile';
    tile.textContent = '?';
    row.appendChild(tile);
  }
  const tag = doc.createElement('span');
  tag.className = 'row-label';
  tag.textContent = 'A RUNG TO CLIMB';
  row.appendChild(tag);
  return row;
}

export function createRenderer(doc) {
  const els = {
    round: doc.getElementById('stat-round'),
    score: doc.getElementById('stat-score'),
    best: doc.getElementById('stat-best'),
    time: doc.getElementById('stat-time'),
    timeStat: doc.querySelector('.stat-time'),
    clue: doc.getElementById('round-clue'),
    par: doc.getElementById('round-par'),
    ladder: doc.getElementById('ladder'),
    message: doc.getElementById('message'),
    titleScreen: doc.getElementById('screen-title'),
    overScreen: doc.getElementById('screen-over'),
    titleBest: doc.getElementById('title-best'),
    overScore: doc.getElementById('over-score'),
    overRank: doc.getElementById('over-rank'),
    overRows: doc.getElementById('over-rows'),
    overNote: doc.getElementById('over-note'),
    overBest: doc.getElementById('over-best'),
    overTitle: doc.getElementById('over-title'),
    status: doc.getElementById('status'),
  };

  /** Repaint the play screen from the game state. */
  function draw(game, best) {
    const round = currentRound(game);
    els.round.textContent = `${game.roundIndex + 1} / 3`;
    els.score.textContent = String(game.score);
    els.best.textContent = String(Math.max(best, game.score));
    els.time.textContent = formatTime(game.secondsLeft);
    els.timeStat.classList.toggle('low', game.secondsLeft <= 15);
    els.clue.textContent = round.clue;
    els.par.textContent = `Par ${game.par} rungs`;
    els.message.textContent = game.message;
    els.message.className = game.messageKind;

    els.ladder.textContent = '';
    els.ladder.appendChild(tileRow(doc, round.target, 'TARGET — REACH THIS', 'row-target', null));
    const rungs = game.rungs;
    for (let index = rungs.length - 1; index >= 1; index -= 1) {
      const label = index === rungs.length - 1 ? 'YOU ARE HERE' : `RUNG ${index}`;
      els.ladder.appendChild(
        tileRow(doc, rungs[index], label, index === rungs.length - 1 ? 'row-current' : '', changedLetters(rungs[index - 1], rungs[index])),
      );
    }
    els.ladder.appendChild(tileRow(doc, rungs[0], 'START', 'row-start', null));
    const remaining = Math.max(0, game.par - (rungs.length - 1));
    for (let index = 0; index < remaining; index += 1) els.ladder.appendChild(emptyRow(doc));
  }

  function showTitle(best) {
    els.titleScreen.classList.remove('hidden');
    els.overScreen.classList.add('hidden');
    els.titleBest.textContent = String(best);
    els.status.textContent = 'Ladder Leap. Press Start or Enter to climb.';
  }

  function showOver(game, best, rank) {
    els.overScreen.classList.remove('hidden');
    els.titleScreen.classList.add('hidden');
    els.overScore.textContent = String(game.score);
    els.overRank.textContent = rank;
    els.overBest.textContent = String(Math.max(best, game.score));
    els.overTitle.textContent = game.roundsCleared === 3 ? 'CLIMB COMPLETE!' : 'THE CLOCK WON…';
    els.overRows.textContent = '';
    for (const result of game.roundResults) {
      const row = doc.createElement('tr');
      const cells = [
        `${result.start.toUpperCase()} → ${result.target.toUpperCase()}`,
        result.timedOut ? '—' : String(result.rungsUsed),
        String(result.par),
        result.roundScore > 0 ? `+${result.roundScore}` : '—',
      ];
      for (const text of cells) {
        const cell = doc.createElement('td');
        cell.textContent = text;
        row.appendChild(cell);
      }
      els.overRows.appendChild(row);
    }
    const timedOut = game.roundResults.filter((result) => result.timedOut).length;
    els.overNote.textContent =
      game.roundsCleared === 3
        ? 'All three climbs cleared. The shortest climb is the whole game — can you beat par on every round?'
        : `${timedOut} climb${timedOut === 1 ? '' : 's'} ran out of time. The ladder waits — climb again!`;
    els.status.textContent = `Climb complete. Score ${game.score}. Rank ${rank}.`;
  }

  return { draw, showTitle, showOver, els };
}
