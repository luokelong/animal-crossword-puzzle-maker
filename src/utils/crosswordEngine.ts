import type { AnimalWordEntry } from '../data/animalPacks';

export type CrosswordDirection = 'across' | 'down';

export interface PlacedCrosswordWord {
  id: string;
  number: number;
  word: string;
  clue: string;
  row: number;
  col: number;
  direction: CrosswordDirection;
}

export interface CrosswordCell {
  letter: string;
  number: number | null;
}

export interface CrosswordLayout {
  rows: number;
  cols: number;
  grid: (CrosswordCell | null)[][];
  placedWords: PlacedCrosswordWord[];
  across: PlacedCrosswordWord[];
  down: PlacedCrosswordWord[];
  unplacedWords: string[];
  wordBank: string[];
}

interface NormalizedEntry {
  id: string;
  word: string;
  clue: string;
}

interface InternalPlaced {
  entry: NormalizedEntry;
  row: number;
  col: number;
  direction: CrosswordDirection;
}

interface InternalCell {
  letter: string;
  across: boolean;
  down: boolean;
}

export function normalizeCrosswordWord(raw: string): string {
  return raw
    .toUpperCase()
    .replace(/[^A-Z]/g, '')
    .slice(0, 14);
}

function createPrng(seed: number): () => number {
  let state = (seed + 0x6d2b79f5) | 0;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function cellKey(row: number, col: number): string {
  return `${row},${col}`;
}

function canPlaceAt(
  board: Map<string, InternalCell>,
  word: string,
  row: number,
  col: number,
  direction: CrosswordDirection,
  requireIntersection: boolean
): { valid: boolean; intersections: number } {
  const dr = direction === 'down' ? 1 : 0;
  const dc = direction === 'across' ? 1 : 0;

  // Cell immediately before start and after end must be empty
  if (board.has(cellKey(row - dr, col - dc))) {
    return { valid: false, intersections: 0 };
  }
  if (board.has(cellKey(row + word.length * dr, col + word.length * dc))) {
    return { valid: false, intersections: 0 };
  }

  let intersections = 0;

  for (let i = 0; i < word.length; i++) {
    const r = row + i * dr;
    const c = col + i * dc;
    const existing = board.get(cellKey(r, c));

    if (existing) {
      if (existing.letter !== word[i]) {
        return { valid: false, intersections: 0 };
      }
      // Do not overlap a word running in the same orientation
      if (direction === 'across' && existing.across) {
        return { valid: false, intersections: 0 };
      }
      if (direction === 'down' && existing.down) {
        return { valid: false, intersections: 0 };
      }
      intersections += 1;
    } else {
      // Perpendicular neighbors must remain empty to prevent invalid adjacent words
      if (direction === 'across') {
        if (board.has(cellKey(r - 1, c)) || board.has(cellKey(r + 1, c))) {
          return { valid: false, intersections: 0 };
        }
      } else {
        if (board.has(cellKey(r, c - 1)) || board.has(cellKey(r, c + 1))) {
          return { valid: false, intersections: 0 };
        }
      }
    }
  }

  if (requireIntersection && intersections === 0) {
    return { valid: false, intersections: 0 };
  }

  return { valid: true, intersections };
}

function placeWordOnBoard(
  board: Map<string, InternalCell>,
  word: string,
  row: number,
  col: number,
  direction: CrosswordDirection
): void {
  const dr = direction === 'down' ? 1 : 0;
  const dc = direction === 'across' ? 1 : 0;

  for (let i = 0; i < word.length; i++) {
    const r = row + i * dr;
    const c = col + i * dc;
    const key = cellKey(r, c);
    const existing = board.get(key);
    if (existing) {
      if (direction === 'across') {
        existing.across = true;
      } else {
        existing.down = true;
      }
    } else {
      board.set(key, {
        letter: word[i],
        across: direction === 'across',
        down: direction === 'down',
      });
    }
  }
}

function computeBoardBounds(board: Map<string, InternalCell>) {
  let minR = Infinity;
  let maxR = -Infinity;
  let minC = Infinity;
  let maxC = -Infinity;

  board.forEach((_, key) => {
    const [rStr, cStr] = key.split(',');
    const r = Number(rStr);
    const c = Number(cStr);
    if (r < minR) minR = r;
    if (r > maxR) maxR = r;
    if (c < minC) minC = c;
    if (c > maxC) maxC = c;
  });

  if (!Number.isFinite(minR)) {
    return { minR: 0, maxR: 0, minC: 0, maxC: 0, rows: 0, cols: 0 };
  }

  return {
    minR,
    maxR,
    minC,
    maxC,
    rows: maxR - minR + 1,
    cols: maxC - minC + 1,
  };
}

function runSingleAttempt(
  orderedEntries: NormalizedEntry[],
  firstDirection: CrosswordDirection,
  rand: () => number
) {
  const board = new Map<string, InternalCell>();
  const placed: InternalPlaced[] = [];
  let remaining = [...orderedEntries];

  if (remaining.length === 0) {
    return { board, placed, unplaced: [] as NormalizedEntry[], totalIntersections: 0 };
  }

  const first = remaining.shift()!;
  placeWordOnBoard(board, first.word, 0, 0, firstDirection);
  placed.push({ entry: first, row: 0, col: 0, direction: firstDirection });

  let totalIntersections = 0;
  let madeProgress = true;

  while (madeProgress && remaining.length > 0) {
    madeProgress = false;
    const nextRemaining: NormalizedEntry[] = [];

    for (const entry of remaining) {
      const candidates: Array<{
        row: number;
        col: number;
        direction: CrosswordDirection;
        intersections: number;
        score: number;
      }> = [];

      const bounds = computeBoardBounds(board);

      // Scan every existing board cell for matching letters
      board.forEach((cell, key) => {
        const [rStr, cStr] = key.split(',');
        const cellR = Number(rStr);
        const cellC = Number(cStr);

        for (let idx = 0; idx < entry.word.length; idx++) {
          if (entry.word[idx] !== cell.letter) {
            continue;
          }

          const tryDirs: CrosswordDirection[] = [];
          if (!cell.across) tryDirs.push('across');
          if (!cell.down) tryDirs.push('down');

          for (const dir of tryDirs) {
            const startR = dir === 'down' ? cellR - idx : cellR;
            const startC = dir === 'across' ? cellC - idx : cellC;
            const check = canPlaceAt(board, entry.word, startR, startC, dir, true);
            if (!check.valid) {
              continue;
            }

            const endR = dir === 'down' ? startR + entry.word.length - 1 : startR;
            const endC = dir === 'across' ? startC + entry.word.length - 1 : startC;

            const newMinR = Math.min(bounds.minR, startR);
            const newMaxR = Math.max(bounds.maxR, endR);
            const newMinC = Math.min(bounds.minC, startC);
            const newMaxC = Math.max(bounds.maxC, endC);

            const newRows = newMaxR - newMinR + 1;
            const newCols = newMaxC - newMinC + 1;
            const area = newRows * newCols;
            // Favor compact, slightly wide-or-square grids ideal for printable sheets
            const aspectPenalty = Math.abs(newCols - newRows * 1.15) * 4;

            // Balance across and down word counts
            const acrossCount = placed.filter((p) => p.direction === 'across').length;
            const downCount = placed.length - acrossCount;
            const balanceBonus =
              (dir === 'across' && acrossCount <= downCount) ||
              (dir === 'down' && downCount <= acrossCount)
                ? 10
                : 0;

            const score =
              check.intersections * 55 +
              balanceBonus -
              area * 0.45 -
              aspectPenalty +
              rand() * 4;

            candidates.push({
              row: startR,
              col: startC,
              direction: dir,
              intersections: check.intersections,
              score,
            });
          }
        }
      });

      if (candidates.length > 0) {
        candidates.sort((a, b) => b.score - a.score);
        const best = candidates[0];
        placeWordOnBoard(board, entry.word, best.row, best.col, best.direction);
        placed.push({
          entry,
          row: best.row,
          col: best.col,
          direction: best.direction,
        });
        totalIntersections += best.intersections;
        madeProgress = true;
      } else {
        nextRemaining.push(entry);
      }
    }

    remaining = nextRemaining;
  }

  return { board, placed, unplaced: remaining, totalIntersections };
}

function scoreAttempt(
  placedCount: number,
  totalWords: number,
  acrossCount: number,
  downCount: number,
  intersections: number,
  rows: number,
  cols: number
): number {
  const placementScore = placedCount * 10000;
  const fullBonus = placedCount === totalWords ? 5000 : 0;
  const balanceScore = Math.min(acrossCount, downCount) * 120;
  const intersectionScore = intersections * 90;
  const maxSpan = Math.max(rows, cols);
  const areaPenalty = rows * cols * 1.8;
  const tallPenalty = rows > cols + 2 ? (rows - cols - 2) * 35 : 0;
  const aspectPenalty = Math.abs(cols - rows * 1.1) * 14;

  return (
    placementScore +
    fullBonus +
    balanceScore +
    intersectionScore -
    areaPenalty -
    maxSpan * 12 -
    tallPenalty -
    aspectPenalty
  );
}

export function generateCrosswordLayout(
  entries: AnimalWordEntry[],
  layoutSeed = 0
): CrosswordLayout {
  // Normalize & deduplicate valid words
  const seenWords = new Set<string>();
  const normalized: NormalizedEntry[] = [];

  for (const item of entries) {
    const cleanWord = normalizeCrosswordWord(item.word);
    if (cleanWord.length < 2 || seenWords.has(cleanWord)) {
      continue;
    }
    seenWords.add(cleanWord);
    normalized.push({
      id: item.id,
      word: cleanWord,
      clue: item.clue.trim() || `Animal word (${cleanWord.length} letters)`,
    });
  }

  if (normalized.length === 0) {
    return {
      rows: 0,
      cols: 0,
      grid: [],
      placedWords: [],
      across: [],
      down: [],
      unplacedWords: [],
      wordBank: [],
    };
  }

  // Compute connectivity heuristic (how many shared letters each word has with others)
  const connectivity = new Map<string, number>();
  for (const a of normalized) {
    const charsA = new Set(a.word.split(''));
    let shared = 0;
    for (const b of normalized) {
      if (a.id === b.id) continue;
      for (const ch of charsA) {
        if (b.word.includes(ch)) shared += 1;
      }
    }
    connectivity.set(a.id, shared);
  }

  const baseSorted = [...normalized].sort((a, b) => {
    const scoreA = a.word.length * 2 + (connectivity.get(a.id) ?? 0);
    const scoreB = b.word.length * 2 + (connectivity.get(b.id) ?? 0);
    return scoreB - scoreA;
  });

  const attemptCount = 16;
  let bestAttempt: ReturnType<typeof runSingleAttempt> | null = null;
  let bestScore = -Infinity;

  for (let attemptIdx = 0; attemptIdx < attemptCount; attemptIdx++) {
    const rand = createPrng(layoutSeed * 9973 + attemptIdx * 313 + 17);
    let ordered: NormalizedEntry[];

    if (attemptIdx === 0 && layoutSeed === 0) {
      ordered = baseSorted;
    } else {
      // Pick a varied anchor word from the top half of connected words, then shuffle rest with length bias
      const anchorPoolSize = Math.max(1, Math.min(baseSorted.length, 6));
      const anchorIndex = Math.floor(rand() * anchorPoolSize);
      const anchor = baseSorted[anchorIndex];
      const others = baseSorted
        .filter((item) => item.id !== anchor.id)
        .map((item) => ({
          item,
          weight:
            item.word.length * 1.4 +
            (connectivity.get(item.id) ?? 0) * 0.6 +
            rand() * 14,
        }))
        .sort((a, b) => b.weight - a.weight)
        .map((wrapped) => wrapped.item);
      ordered = [anchor, ...others];
    }

    const firstDir: CrosswordDirection =
      (attemptIdx + layoutSeed) % 2 === 0 ? 'across' : 'down';

    const result = runSingleAttempt(ordered, firstDir, rand);
    const bounds = computeBoardBounds(result.board);
    const acrossCount = result.placed.filter((p) => p.direction === 'across').length;
    const downCount = result.placed.length - acrossCount;
    const score = scoreAttempt(
      result.placed.length,
      normalized.length,
      acrossCount,
      downCount,
      result.totalIntersections,
      bounds.rows,
      bounds.cols
    );

    if (score > bestScore) {
      bestScore = score;
      bestAttempt = result;
    }
  }

  const winner = bestAttempt!;
  const bounds = computeBoardBounds(winner.board);
  const rows = bounds.rows;
  const cols = bounds.cols;

  // Build normalized 0-indexed grid
  const grid: (CrosswordCell | null)[][] = Array.from({ length: rows }, () =>
    Array.from({ length: cols }, () => null)
  );

  winner.board.forEach((cell, key) => {
    const [rStr, cStr] = key.split(',');
    const r = Number(rStr) - bounds.minR;
    const c = Number(cStr) - bounds.minC;
    grid[r][c] = { letter: cell.letter, number: null };
  });

  // Map start positions to placed words
  const acrossByStart = new Map<string, InternalPlaced>();
  const downByStart = new Map<string, InternalPlaced>();

  for (const item of winner.placed) {
    const r = item.row - bounds.minR;
    const c = item.col - bounds.minC;
    const key = cellKey(r, c);
    if (item.direction === 'across') {
      acrossByStart.set(key, { ...item, row: r, col: c });
    } else {
      downByStart.set(key, { ...item, row: r, col: c });
    }
  }

  // Assign standard top-to-bottom, left-to-right crossword numbers
  let clueCounter = 1;
  const across: PlacedCrosswordWord[] = [];
  const down: PlacedCrosswordWord[] = [];

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const key = cellKey(r, c);
      const aWord = acrossByStart.get(key);
      const dWord = downByStart.get(key);

      if (aWord || dWord) {
        const num = clueCounter++;
        const cell = grid[r][c];
        if (cell) {
          cell.number = num;
        }
        if (aWord) {
          across.push({
            id: aWord.entry.id,
            number: num,
            word: aWord.entry.word,
            clue: aWord.entry.clue,
            row: r,
            col: c,
            direction: 'across',
          });
        }
        if (dWord) {
          down.push({
            id: dWord.entry.id,
            number: num,
            word: dWord.entry.word,
            clue: dWord.entry.clue,
            row: r,
            col: c,
            direction: 'down',
          });
        }
      }
    }
  }

  const placedWords = [...across, ...down];
  const wordBank = placedWords
    .map((item) => item.word)
    .sort((a, b) => a.localeCompare(b));

  return {
    rows,
    cols,
    grid,
    placedWords,
    across,
    down,
    unplacedWords: winner.unplaced.map((item) => item.word),
    wordBank,
  };
}
