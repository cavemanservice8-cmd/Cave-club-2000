import {
  BOVENSPEL_PAYOUTS,
  ONDERSPEL_PAYOUTS,
  ONDERSPEL_TWO_CHERRY_PAYOUT,
  REEL_STRIPS,
  SYMBOL_NAMES,
  WHEEL_SEGMENTS,
} from './constants';
import type { ReelStop, SpinOutcome, SymbolId, WinHighlight } from './types';

export function getReelWindow(reelIndex: number, centerIndex: number): ReelStop {
  const strip = REEL_STRIPS[reelIndex];
  const len = strip.length;
  const topIdx = (centerIndex - 1 + len) % len;
  const midIdx = (centerIndex + len) % len;
  const botIdx = (centerIndex + 1 + len) % len;

  return {
    top: strip[topIdx],
    mid: strip[midIdx],
    bot: strip[botIdx],
  };
}

export function pickRandomStopIndex(reelIndex: number): number {
  return Math.floor(Math.random() * REEL_STRIPS[reelIndex].length);
}

/**
 * Evaluate Onderspel (middle row only, 1 credit)
 */
export function evaluateOnderspel(stops: [ReelStop, ReelStop, ReelStop]): SpinOutcome {
  const mid: [SymbolId, SymbolId, SymbolId] = [
    stops[0].mid,
    stops[1].mid,
    stops[2].mid,
  ];

  // 3 of a kind on middle row
  if (mid[0] === mid[1] && mid[1] === mid[2]) {
    const sym = mid[0];
    const win = ONDERSPEL_PAYOUTS[sym];
    return {
      totalWin: win,
      description: `3× ${SYMBOL_NAMES[sym]} op winlijn (+${win})`,
      highlights: [
        { reelIndex: 0, rowIndex: 1 },
        { reelIndex: 1, rowIndex: 1 },
        { reelIndex: 2, rowIndex: 1 },
      ],
      mysteryTrigger: 0,
    };
  }

  // 2 Cherries on left+mid, mid+right, or left+right
  const cherryReels = mid
    .map((sym, idx) => (sym === 'cherry' ? idx : -1))
    .filter((idx) => idx !== -1);

  if (cherryReels.length === 2) {
    return {
      totalWin: ONDERSPEL_TWO_CHERRY_PAYOUT,
      description: `2× Kersen op winlijn (+${ONDERSPEL_TWO_CHERRY_PAYOUT})`,
      highlights: cherryReels.map((r) => ({ reelIndex: r, rowIndex: 1 as const })),
      mysteryTrigger: 0,
    };
  }

  return {
    totalWin: 0,
    description: 'Geen prijs · Gebruik Hold of draai opnieuw',
    highlights: [],
    mysteryTrigger: 0,
  };
}

/**
 * Suggest smart Hold reels in Onderspel when 2 matching symbols land on the middle line
 * (players can still freely toggle any Hold buttons).
 */
export function getSuggestedHolds(stops: [ReelStop, ReelStop, ReelStop]): [boolean, boolean, boolean] {
  const mid = [stops[0].mid, stops[1].mid, stops[2].mid];
  if (mid[0] === mid[1]) return [true, true, false];
  if (mid[1] === mid[2]) return [false, true, true];
  if (mid[0] === mid[2]) return [true, false, true];
  return [false, false, false];
}

/**
 * Evaluate Bovenspel (4 credits, all 3x3 symbols active Criss-Cross + Club Mystery)
 */
export function evaluateBovenspel(stops: [ReelStop, ReelStop, ReelStop]): SpinOutcome {
  const grid: [SymbolId[], SymbolId[], SymbolId[]] = [
    [stops[0].top, stops[0].mid, stops[0].bot],
    [stops[1].top, stops[1].mid, stops[1].bot],
    [stops[2].top, stops[2].mid, stops[2].bot],
  ];

  let totalWin = 0;
  const highlights: WinHighlight[] = [];
  const winParts: string[] = [];

  // 1. Check Criss-Cross for every non-club symbol
  const fruitSymbols = Object.keys(BOVENSPEL_PAYOUTS) as Array<
    Exclude<SymbolId, 'club'>
  >;

  for (const sym of fruitSymbols) {
    const r0Rows = [0, 1, 2].filter((r) => grid[0][r] === sym);
    const r1Rows = [0, 1, 2].filter((r) => grid[1][r] === sym);
    const r2Rows = [0, 1, 2].filter((r) => grid[2][r] === sym);

    if (r0Rows.length > 0 && r1Rows.length > 0 && r2Rows.length > 0) {
      const combos = r0Rows.length * r1Rows.length * r2Rows.length;
      const prize = BOVENSPEL_PAYOUTS[sym] * combos;
      totalWin += prize;
      winParts.push(
        combos > 1
          ? `${combos}× Criss-Cross ${SYMBOL_NAMES[sym]} (+${prize})`
          : `Criss-Cross ${SYMBOL_NAMES[sym]} (+${prize})`
      );

      for (const r of r0Rows) highlights.push({ reelIndex: 0, rowIndex: r as 0 | 1 | 2 });
      for (const r of r1Rows) highlights.push({ reelIndex: 1, rowIndex: r as 0 | 1 | 2 });
      for (const r of r2Rows) highlights.push({ reelIndex: 2, rowIndex: r as 0 | 1 | 2 });
    }
  }

  // 2. Check Club 2000 Mystery symbols anywhere across the 3 reels
  const clubPositions: WinHighlight[] = [];
  for (let reelIndex = 0; reelIndex < 3; reelIndex++) {
    for (let rowIndex = 0; rowIndex < 3; rowIndex++) {
      if (grid[reelIndex][rowIndex] === 'club') {
        clubPositions.push({
          reelIndex,
          rowIndex: rowIndex as 0 | 1 | 2,
        });
      }
    }
  }

  const mysteryTrigger: 0 | 2 | 3 =
    clubPositions.length >= 3 ? 3 : clubPositions.length === 2 ? 2 : 0;

  if (mysteryTrigger > 0) {
    highlights.push(...clubPositions);
    winParts.push(`${mysteryTrigger}× Club 2000 · Mystery Wiel!`);
  }

  return {
    totalWin,
    description:
      winParts.length > 0
        ? winParts.join(' · ')
        : 'Geen Criss-Cross · Draai opnieuw',
    highlights,
    mysteryTrigger,
  };
}

/**
 * Roll weighted Mystery Wheel target segment index.
 * 2 Club symbols: weighted across 10, 20, 40, 100
 * 3 Club symbols: boosted chances for 40 and 100
 */
export function rollMysteryWheelSegment(clubCount: 2 | 3): number {
  const weights2: Record<10 | 20 | 40 | 100, number> = {
    10: 42,
    20: 32,
    40: 18,
    100: 8,
  };
  const weights3: Record<10 | 20 | 40 | 100, number> = {
    10: 10,
    20: 25,
    40: 35,
    100: 30,
  };

  const weights = clubCount === 3 ? weights3 : weights2;
  const r = Math.random() * 100;
  let targetValue: 10 | 20 | 40 | 100 = 10;

  if (r < weights[10]) targetValue = 10;
  else if (r < weights[10] + weights[20]) targetValue = 20;
  else if (r < weights[10] + weights[20] + weights[40]) targetValue = 40;
  else targetValue = 100;

  const matchingIndices = WHEEL_SEGMENTS.map((seg, idx) =>
    seg.value === targetValue ? idx : -1
  ).filter((idx) => idx !== -1);

  return matchingIndices[Math.floor(Math.random() * matchingIndices.length)];
}
