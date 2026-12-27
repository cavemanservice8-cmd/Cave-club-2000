export type SymbolId =
  | 'cherry'
  | 'lemon'
  | 'orange'
  | 'plum'
  | 'grape'
  | 'melon'
  | 'bell'
  | 'star'
  | 'club';

export type GameMode = 'onderspel' | 'bovenspel';

export type MachinePhase =
  | 'idle'
  | 'spinning'
  | 'wheel_spinning'
  | 'awaiting_transfer';

export interface ReelStop {
  top: SymbolId;
  mid: SymbolId;
  bot: SymbolId;
}

export interface WinHighlight {
  reelIndex: number;
  rowIndex: 0 | 1 | 2; // 0 = top, 1 = mid, 2 = bot
}

export interface SpinOutcome {
  totalWin: number;
  description: string;
  highlights: WinHighlight[];
  mysteryTrigger: 0 | 2 | 3; // number of club symbols triggering wheel
}

export interface WheelSegment {
  id: number;
  value: 10 | 20 | 40 | 100;
  side: 'left' | 'right';
  angleDeg: number;
}
