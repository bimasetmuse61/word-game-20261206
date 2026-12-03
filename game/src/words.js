// The word list and the ladder math for Ladder Leap: every word is four letters, all common
// English, so a player can trust that a word they know is in here. ROUNDS names the three
// climbs; each round's par is the shortest possible path, worked out by shortestPath, so the
// par a player sees is always honest.
export const WORDS = [
  'able', 'acid', 'aged', 'also', 'area', 'army', 'away',
  'baby', 'back', 'bake', 'ball', 'band', 'bank', 'bare', 'bark', 'barn', 'base',
  'bath', 'beam', 'bean', 'bear', 'beat', 'beef', 'beer', 'bell', 'belt', 'bend',
  'bent', 'best', 'bike', 'bill', 'bind', 'bird', 'bite', 'blow', 'blue', 'boat',
  'body', 'boil', 'bold', 'bolt', 'bomb', 'bone', 'book', 'boom', 'boot', 'bore',
  'born', 'boss', 'both', 'bout', 'bowl', 'bulk', 'bull', 'bump', 'burn', 'bury',
  'bush', 'busy',
  'cake', 'calf', 'call', 'calm', 'came', 'camp', 'cane', 'cape', 'card', 'care',
  'carp', 'cart', 'case', 'cash', 'cast', 'cave', 'cell', 'cent', 'chap', 'char',
  'chat', 'chef', 'chew', 'chin', 'chip', 'chop', 'city', 'clad', 'clam', 'clan',
  'clap', 'claw', 'clay', 'clip', 'club', 'clue', 'coal', 'coat', 'code', 'coil',
  'coin', 'cold', 'colt', 'come', 'cone', 'cook', 'cool', 'cope', 'copy', 'cord',
  'core', 'corn', 'cost', 'cozy', 'crab', 'crew', 'crib', 'crop', 'crow', 'cube',
  'cute',
  'damp', 'dare', 'dark', 'dart', 'dash', 'data', 'date', 'dawn', 'daze', 'dead',
  'deaf', 'deal', 'dear', 'debt', 'deck', 'deed', 'deem', 'deep', 'deer', 'demo',
  'dent', 'deny', 'desk', 'dial', 'dice', 'died', 'diet', 'dill', 'dime', 'dine',
  'ding', 'dirt', 'dish', 'dive', 'dock', 'doll', 'dome', 'done', 'door', 'dose',
  'dove', 'down', 'drag', 'draw', 'drew', 'drip', 
  'drop', 'drum', 'duck', 'dude', 'dull', 'dump', 'dust', 'duty',
  'each', 'earl', 'earn', 'ears', 'ease', 'east', 'easy', 'edge', 'edit', 'eggs',
  'else', 'emit', 'epic', 'even', 'ever', 'evil', 'exam',
  'face', 'fact', 'fade', 'fail', 'fair', 'fall', 'fame', 'farm', 'fast', 'fate',
  'fear', 'feat', 'feed', 'feel', 'feet', 'fell', 'felt', 'fern', 'fiat',
  'fill', 'film', 'find', 'fine', 'fire', 'firm', 'fish', 'fist', 'flag', 'flap',
  'flat', 'flea', 'fled', 'flee', 'flex', 'flip', 'flow', 'foam', 'foil', 'fold',
  'folk', 'fond', 'font', 'food', 'fool', 'foot', 'ford', 'fore', 'fork', 'form',
  'fort', 'foul', 'four', 'fowl', 'free', 'frog', 'from', 'fuel', 'full', 'fund',
  'gain', 'game', 'gate', 'gave', 'gaze', 'gear', 'gift', 'girl', 'give', 'glad',
  'glee', 'glow', 'glue', 'goal', 'goat', 'gold', 'golf', 'gone', 'good', 'gore',
  'gown', 'grab', 'gram', 'gray', 'grid', 'grin', 'grip', 'grit', 'grow', 'grub',
  'hair', 'half', 'hall', 'hand', 'hang', 'hard', 'harm', 'harp', 'hate', 'haul',
  'have', 'hawk', 'head', 'heal', 'heap', 'hear', 'heat', 'heel', 'held', 'hell',
  'help', 'herb', 'herd', 'here', 'hero', 'hers', 'hide', 'high', 'hill', 'hint',
  'hire', 'hold', 'hole', 'holy', 'home', 'hone', 'hood', 'hoof', 'hook', 'hope',
  'horn', 'hose', 'host', 'hour', 'huge', 'hunt', 'hurl', 'hurt',
  'icon', 'idea', 'inch', 'into', 'iron', 'itch', 'item',
  'jazz', 'join', 'joke', 'jump', 'june', 'just',
  'keen', 'keep', 'kept', 'kick', 'kill', 'kind', 'king', 'kiss', 'kite', 'knee',
  'knew', 'knit', 'knot', 'know',
  'lack', 'lady', 'laid', 'lake', 'lamb', 'lamp', 'land', 'lane', 'lash', 'last',
  'late', 'lawn', 'lead', 'leaf', 'leak', 'lean', 'leap', 'left',
  'lend', 'lens', 'less', 'liar', 'life', 'lift', 'like', 'limb', 'line', 'link',
  'lion', 'list', 'live', 'load', 'loan', 'lock', 'lone', 'long', 'look', 'lord',
  'lose', 'loss', 'lost', 'loud', 'love', 'luck', 'lump', 'lung',
  'made', 'mail', 'main', 'make', 'male', 'mall', 'many', 'mare', 'mark', 'mars',
  'mart', 'mask', 'mass', 'mast', 'mate', 'math', 'meal', 'mean', 'meat', 'meet',
  'melt', 'mend', 'menu', 'mere', 'mess', 'mice', 'mild', 'mile', 'milk', 'mill',
  'mind', 'mine', 'mint', 'miss', 'mist', 'mode', 'mole', 'moon', 'more', 'most',
  'move', 'much', 'mule', 'must', 'myth',
  'nail', 'name', 'near', 'neat', 'neck', 'need', 'nest', 'news', 'next',
  'nice', 'nine', 'none', 'noon', 'nose', 'note',
  'oath', 'obey', 'once', 'only', 'onto', 'open', 'oral', 'oven', 'over',
  'pace', 'pack', 'page', 'pain', 'pair', 'pale', 'pane', 'park', 'part', 'pass',
  'past', 'path', 'peak', 'pear', 'peas', 'pick', 'pile', 'pill', 'pink', 'pipe',
  'pity', 'plan', 'play', 'plot', 'plug', 'plus', 'poem',
  'poet', 'pole', 'pond', 'pool', 'poor', 'port', 'pose', 'post', 'pull', 
  'pump', 'pure', 'push',
  'race', 'rail', 'rain', 'rank', 'rare', 'rate', 'read', 'real', 'rent', 'rest',
  'rice', 'rich', 'ride', 'ring', 'rise', 'risk', 'road', 'rock', 'role', 'roll',
  'roof', 'room', 'root', 'rope', 'rose', 'rude', 'rule', 'rush',
  'safe', 'sail', 'sale', 'salt', 'same', 'sand', 'sane', 'sang', 'save', 'scan',
  'scar', 'seat', 'seed', 'seek', 'seem', 'seen', 'self', 'sell', 'send', 'sent',
  'shed', 
  'ship', 'shoe',
  'shop', 'shot', 'show', 'shut', 'sick', 'side', 'sigh', 
  'sign', 'silk', 'sing', 'sink', 'site', 'size', 'skin', 'slam',
  'slap', 'slip', 'slow', 'snap', 'snow', 'soap',
  'sock', 'soda', 'soft', 'soil', 'sold', 'sole', 'some', 'song',
  'soon', 'sore', 'sort', 'soul', 'soup', 'sour', 'spin', 'spot', 'star', 'stay',
  'step', 'stir', 'stop', 'such', 'suit', 'swim',
  'tail', 'take', 'tale', 'talk', 'tall', 'tank', 'tape', 'task', 'team',
  'tear', 'tell', 'tend', 'term', 'test', 'text', 'than', 'that', 'them', 'then',
  'they', 'thin', 'this', 'thus', 'tide', 'till', 'time', 'tiny', 'tire', 'told',
  'tone', 'took', 'tool', 'tour', 'town', 
  'tree', 'trip', 'true', 'tube', 'tune', 'turn', 'twin',
  'type',
  'unit', 'upon', 'used', 'user',
  'veil', 'verb', 'very', 'view', 'vile', 'vine', 'visa', 'void', 'vote',
  'wait', 'wake', 'walk', 'wall', 'want', 'ward', 'warm', 'warn', 'wash', 'wave',
  'weak', 'wear', 'week', 'well', 'west', 'when', 'wide', 'wife', 'wild', 'wind',
  'wine', 'wing', 'wipe', 'wire', 'wise', 'wish', 'wolf', 'wood', 'wool', 'word',
  'work', 'worm', 'worn', 'wrap', 
  'yard', 'year', 'yell', 
  'zero', 'zone',
];

const WORD_SET = new Set(WORDS);

/** The three climbs: start word, target word, seconds on the clock, and a clue for the target. */
export const ROUNDS = [
  { start: 'cold', target: 'warm', seconds: 90, clue: 'From chilly to cosy' },
  { start: 'head', target: 'tail', seconds: 90, clue: 'From front to back' },
  { start: 'love', target: 'hate', seconds: 90, clue: 'From fond to furious' },
];

/** True when the word is in the dictionary (case-insensitive, four letters). */
export function isWord(word) {
  return typeof word === 'string' && word.length === 4 && WORD_SET.has(word.toLowerCase());
}

/** How many letters differ between two words; a legal rung differs by exactly one. */
export function letterDiff(a, b) {
  let diff = 0;
  for (let index = 0; index < 4; index += 1) if (a[index] !== b[index]) diff += 1;
  return diff;
}

/** True when `word` is a legal next rung after `from`: a real word, one letter changed. */
export function isLegalRung(word, from) {
  return isWord(word) && letterDiff(word.toLowerCase(), from.toLowerCase()) === 1;
}

/**
 * The shortest climb from `from` to `to` as a list of words (not counting `from` itself),
 * found by breadth-first search over the dictionary. Empty when no climb exists.
 */
export function shortestPath(from, to) {
  const start = from.toLowerCase();
  const goal = to.toLowerCase();
  if (start === goal) return [];
  const previous = new Map([[start, null]]);
  const queue = [start];
  while (queue.length > 0) {
    const current = queue.shift();
    for (const word of WORDS) {
      if (previous.has(word) || letterDiff(word, current) !== 1) continue;
      previous.set(word, current);
      if (word === goal) {
        const path = [goal];
        let step = goal;
        while (previous.get(step) !== null) {
          step = previous.get(step);
          path.unshift(step);
        }
        return path.slice(1);
      }
      queue.push(word);
    }
  }
  return [];
}

/** The par for a round: the length of its shortest climb. */
export function parFor(round) {
  return shortestPath(round.start, round.target).length;
}
