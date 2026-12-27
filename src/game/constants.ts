import type { SymbolId, WheelSegment } from './types';

export const MAX_CLUB_METER = 200;
export const INITIAL_CREDITS = 100;
export const ONDERSPEL_BET = 1;
export const BOVENSPEL_BET = 4;

export const SYMBOL_NAMES: Record<SymbolId, string> = {
  cherry: 'Kersen',
  lemon: 'Citroen',
  orange: 'Sinaasappel',
  plum: 'Pruim',
  grape: 'Druiven',
  melon: 'Meloen',
  bell: 'Bel',
  star: 'Ster',
  club: 'Club 2000',
};

/**
 * 24-stop reel strips modeled after classic Dutch Club 2000 distributions.
 * Note: 'club' appears at most once per 3-symbol window (spaced >= 4 apart)
 * so 3 reels yield at most 3 Club symbols total.
 */
export const REEL_STRIPS: [SymbolId[], SymbolId[], SymbolId[]] = [
  // Reel 1
  [
    'cherry', 'lemon', 'orange', 'club', 'plum', 'cherry',
    'grape', 'lemon', 'melon', 'orange', 'cherry', 'bell',
    'plum', 'lemon', 'club', 'orange', 'grape', 'cherry',
    'star', 'melon', 'plum', 'orange', 'lemon', 'bell',
  ],
  // Reel 2
  [
    'lemon', 'cherry', 'plum', 'orange', 'club', 'grape',
    'cherry', 'melon', 'lemon', 'bell', 'orange', 'cherry',
    'plum', 'star', 'lemon', 'club', 'orange', 'cherry',
    'grape', 'melon', 'lemon', 'plum', 'bell', 'orange',
  ],
  // Reel 3
  [
    'orange', 'lemon', 'cherry', 'plum', 'club', 'lemon',
    'melon', 'cherry', 'grape', 'orange', 'bell', 'lemon',
    'cherry', 'plum', 'star', 'club', 'orange', 'grape',
    'lemon', 'melon', 'cherry', 'bell', 'plum', 'orange',
  ],
];

/**
 * Onderspel (1 credit, middle winline only)
 */
export const ONDERSPEL_PAYOUTS: Record<SymbolId, number> = {
  club: 100,
  star: 40,
  bell: 20,
  melon: 20,
  grape: 16,
  plum: 12,
  orange: 8,
  lemon: 4,
  cherry: 4,
};

export const ONDERSPEL_TWO_CHERRY_PAYOUT = 4;

/**
 * Bovenspel (4 credits, Criss-Cross across all 3x3 positions)
 * Classic Club 2000 upper glass prizes
 */
export const BOVENSPEL_PAYOUTS: Record<Exclude<SymbolId, 'club'>, number> = {
  star: 100,
  bell: 100,
  melon: 80,
  grape: 40,
  plum: 40,
  orange: 20,
  lemon: 20,
  cherry: 10,
};

/**
 * 12 curved arch tiles around the central circular dot-matrix wheel.
 * Left side ascends from 10 -> 100; right side descends from 100 -> 10.
 */
export const WHEEL_SEGMENTS: WheelSegment[] = [
  { id: 0, value: 10, side: 'left', angleDeg: -102 },
  { id: 1, value: 10, side: 'left', angleDeg: -82 },
  { id: 2, value: 20, side: 'left', angleDeg: -62 },
  { id: 3, value: 20, side: 'left', angleDeg: -42 },
  { id: 4, value: 40, side: 'left', angleDeg: -22 },
  { id: 5, value: 100, side: 'left', angleDeg: -4 },
  { id: 6, value: 100, side: 'right', angleDeg: 14 },
  { id: 7, value: 40, side: 'right', angleDeg: 32 },
  { id: 8, value: 20, side: 'right', angleDeg: 52 },
  { id: 9, value: 20, side: 'right', angleDeg: 72 },
  { id: 10, value: 10, side: 'right', angleDeg: 92 },
  { id: 11, value: 10, side: 'right', angleDeg: 112 },
];
