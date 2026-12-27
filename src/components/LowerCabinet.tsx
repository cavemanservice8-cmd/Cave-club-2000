import {
  ONDERSPEL_PAYOUTS,
  ONDERSPEL_TWO_CHERRY_PAYOUT,
  REEL_STRIPS,
} from '../game/constants';
import type {
  GameMode,
  MachinePhase,
  ReelStop,
  SymbolId,
  WinHighlight,
} from '../game/types';
import { SevenSegment } from './SevenSegment';
import { SymbolIcon } from './SymbolIcon';

interface LowerCabinetProps {
  mode: GameMode;
  phase: MachinePhase;
  credits: number;
  pendingWin: number;
  clubMeter: number;
  reels: [ReelStop, ReelStop, ReelStop];
  spinningReels: [boolean, boolean, boolean];
  heldReels: [boolean, boolean, boolean];
  canHold: boolean;
  highlights: WinHighlight[];
  statusMessage: string;
  onToggleMode: () => void;
  onToggleHold: (reelIndex: 0 | 1 | 2) => void;
  onMoveToClub: () => void;
  onCollect: () => void;
  onStart: () => void;
}

const ONDERSPEL_GRID: Array<{ label: string; sym: SymbolId; count: 2 | 3; prize: number }> = [
  { label: '3× Club', sym: 'club', count: 3, prize: ONDERSPEL_PAYOUTS.club },
  { label: '3× Ster', sym: 'star', count: 3, prize: ONDERSPEL_PAYOUTS.star },
  { label: '3× Bel', sym: 'bell', count: 3, prize: ONDERSPEL_PAYOUTS.bell },
  { label: '3× Meloen', sym: 'melon', count: 3, prize: ONDERSPEL_PAYOUTS.melon },
  { label: '3× Druif', sym: 'grape', count: 3, prize: ONDERSPEL_PAYOUTS.grape },
  { label: '3× Pruim', sym: 'plum', count: 3, prize: ONDERSPEL_PAYOUTS.plum },
  { label: '3× Sinaas', sym: 'orange', count: 3, prize: ONDERSPEL_PAYOUTS.orange },
  { label: '3× Citroen', sym: 'lemon', count: 3, prize: ONDERSPEL_PAYOUTS.lemon },
  { label: '3× Kers', sym: 'cherry', count: 3, prize: ONDERSPEL_PAYOUTS.cherry },
  { label: '2× Kers', sym: 'cherry', count: 2, prize: ONDERSPEL_TWO_CHERRY_PAYOUT },
];

export function LowerCabinet({
  mode,
  phase,
  credits,
  pendingWin,
  clubMeter,
  reels,
  spinningReels,
  heldReels,
  canHold,
  highlights,
  statusMessage,
  onToggleMode,
  onToggleHold,
  onMoveToClub,
  onCollect,
  onStart,
}: LowerCabinetProps) {
  const isBusy = phase === 'spinning' || phase === 'wheel_spinning';
  const isBoven = mode === 'bovenspel';

  const isCellHighlighted = (reelIndex: number, rowIndex: 0 | 1 | 2) =>
    highlights.some(
      (h) => h.reelIndex === reelIndex && h.rowIndex === rowIndex
    );

  const canMoveToClub = !isBusy && pendingWin > 0 && clubMeter < 200;
  const canCollect = !isBusy && (pendingWin > 0 || (isBoven && clubMeter > 0) || (!isBoven && clubMeter > 0 && pendingWin === 0));
  const canToggleMode = !isBusy && pendingWin === 0 && (isBoven || clubMeter >= 4);
  const canSpin =
    !isBusy &&
    (pendingWin > 0 || (isBoven ? clubMeter >= 4 : credits >= 1));

  return (
    <div className="relative rounded-b-2xl bg-[#0b0c10] border-x-2 border-b-2 border-zinc-700/80 shadow-2xl overflow-hidden">
      {/* Chrome divider bar between Upper & Lower Cabinet */}
      <div className="h-3 bg-gradient-to-b from-zinc-400 via-zinc-700 to-zinc-900 border-y border-zinc-950" />

      {/* Slanted Lower Glass Desk */}
      <div className="p-3 sm:p-4 bg-gradient-to-b from-[#14171f] to-[#0c0e13]">
        <div className="grid grid-cols-1 lg:grid-cols-[1.35fr_1fr] gap-3.5 items-stretch">
          {/* LEFT: 3 Spinning Reels + Onderspel Paytable */}
          <div className="flex flex-col gap-3">
            {/* Reel Cabinet Frame */}
            <div
              className={`relative rounded-xl p-2.5 sm:p-3 border-2 transition-all ${
                isBoven
                  ? 'bg-[#17130a] border-amber-500/60 shadow-[inset_0_0_24px_rgba(245,158,11,0.18)]'
                  : 'bg-[#101218] border-zinc-700 shadow-[inset_0_4px_16px_rgba(0,0,0,0.85)]'
              }`}
            >
              {/* Winline Indicator Bar (Onderspel) or Criss-Cross Frame (Bovenspel) */}
              {!isBoven ? (
                <div
                  className="pointer-events-none absolute left-1 right-1 top-1/2 -translate-y-1/2 h-[66px] sm:h-[74px] border-y-2 border-red-500/80 bg-red-500/[0.06] z-20 flex items-center justify-between px-0.5"
                  aria-hidden="true"
                >
                  <div className="w-2.5 h-5 bg-red-500 rounded-r shadow-[0_0_8px_rgba(239,68,68,0.9)]" />
                  <div className="w-2.5 h-5 bg-red-500 rounded-l shadow-[0_0_8px_rgba(239,68,68,0.9)]" />
                </div>
              ) : (
                <div className="pointer-events-none absolute inset-1.5 rounded-lg border-2 border-amber-400/50 z-20" />
              )}

              {/* 3 Reels Grid */}
              <div className="relative z-10 grid grid-cols-3 gap-2 sm:gap-3">
                {[0, 1, 2].map((reelIdx) => {
                  const rIdx = reelIdx as 0 | 1 | 2;
                  const isSpinning = spinningReels[rIdx];
                  const isHeld = !isBoven && heldReels[rIdx];
                  const stop = reels[rIdx];
                  const rows: Array<{ sym: SymbolId; rowIdx: 0 | 1 | 2 }> = [
                    { sym: stop.top, rowIdx: 0 },
                    { sym: stop.mid, rowIdx: 1 },
                    { sym: stop.bot, rowIdx: 2 },
                  ];

                  // Build spinning loop slice (duplicate 8 symbols for seamless 50% scroll)
                  const spinStrip = REEL_STRIPS[rIdx].slice(0, 8);
                  const loopSymbols = [...spinStrip, ...spinStrip];

                  return (
                    <div key={rIdx} className="relative flex flex-col items-center">
                      {/* Reel Window */}
                      <div
                        className={`relative w-full h-[192px] sm:h-[216px] rounded-lg overflow-hidden border-2 reel-paper transition-shadow ${
                          isHeld
                            ? 'border-red-500 shadow-[0_0_14px_rgba(239,68,68,0.65)]'
                            : 'border-zinc-900 shadow-inner'
                        }`}
                      >
                        {isSpinning ? (
                          <div className="animate-reel-spin flex flex-col">
                            {loopSymbols.map((sym, idx) => (
                              <div
                                key={idx}
                                className="h-[64px] sm:h-[72px] flex items-center justify-center shrink-0 blur-[0.6px]"
                              >
                                <SymbolIcon
                                  symbol={sym}
                                  className="w-11 h-11 sm:w-13 sm:h-13"
                                />
                              </div>
                            ))}
                          </div>
                        ) : (
                          <div className="flex flex-col h-full justify-between">
                            {rows.map(({ sym, rowIdx }) => {
                              const lit = isCellHighlighted(rIdx, rowIdx);
                              const dimmed =
                                !isBoven && rowIdx !== 1 && highlights.length > 0;
                              return (
                                <div
                                  key={rowIdx}
                                  className={`h-[64px] sm:h-[72px] flex items-center justify-center relative transition-opacity ${
                                    lit
                                      ? 'bg-amber-300/35 z-10'
                                      : dimmed
                                        ? 'opacity-55'
                                        : ''
                                  }`}
                                >
                                  {lit && (
                                    <div className="absolute inset-1 rounded border-2 border-amber-500 shadow-[0_0_10px_rgba(245,158,11,0.75)] pointer-events-none" />
                                  )}
                                  <div className={lit ? 'animate-win-symbol' : ''}>
                                    <SymbolIcon
                                      symbol={sym}
                                      className="w-11 h-11 sm:w-13 sm:h-13 drop-shadow-sm"
                                    />
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        )}

                        {/* Cylindrical Reel Glass Shading */}
                        <div className="pointer-events-none absolute inset-0 reel-window-glass" />

                        {/* HOLD Overlay Badge */}
                        {isHeld && (
                          <div className="absolute top-1.5 left-1/2 -translate-x-1/2 z-30 px-2 py-0.5 rounded bg-red-600 text-white font-display font-bold text-xs tracking-widest shadow-md border border-red-300">
                            HOLD
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Compact Onderspel Paytable beneath reels */}
            <div
              className={`rounded-lg border p-2 transition-opacity ${
                !isBoven
                  ? 'bg-[#0f131b] border-zinc-700/80'
                  : 'bg-[#0b0d12] border-zinc-800/70 opacity-60'
              }`}
            >
              <div className="flex items-center justify-between mb-1.5 px-1">
                <span className="font-display font-bold text-xs tracking-wide text-zinc-200">
                  ONDERSPEL WINLIJN (INZET 1)
                </span>
                <span className="text-[11px] text-zinc-400">
                  Middelste rij · Hold actief
                </span>
              </div>
              <div className="grid grid-cols-5 gap-1">
                {ONDERSPEL_GRID.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center justify-between bg-zinc-900/90 border border-zinc-800 rounded px-1.5 py-1"
                  >
                    <div className="flex items-center gap-1 min-w-0">
                      <SymbolIcon symbol={item.sym} className="w-4 h-4 shrink-0" />
                      <span className="text-[10px] font-medium text-zinc-300 truncate">
                        {item.count}×
                      </span>
                    </div>
                    <span className="font-led text-[11px] font-bold text-amber-300">
                      {item.prize}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT: Blue Digital Meters (Credits & Win) + Classic Red Club-Transfer Graphic */}
          <div className="flex flex-col justify-between gap-3 rounded-xl bg-[#0e1118] border border-zinc-800 p-3">
            {/* Digital Meters */}
            <div className="grid grid-cols-2 gap-2.5">
              <div className="flex flex-col items-center rounded-lg bg-zinc-950/90 border border-zinc-800 p-2">
                <span className="text-[11px] font-display font-bold tracking-wider text-sky-300 mb-1">
                  CREDITS
                </span>
                <SevenSegment
                  value={credits}
                  digits={4}
                  color="cyan"
                  size="md"
                  label="Credits"
                />
              </div>

              <div className="flex flex-col items-center rounded-lg bg-zinc-950/90 border border-zinc-800 p-2">
                <span className="text-[11px] font-display font-bold tracking-wider text-amber-300 mb-1">
                  GEWONNEN
                </span>
                <SevenSegment
                  value={pendingWin}
                  digits={3}
                  color="amber"
                  size="md"
                  label="Gewonnen"
                />
              </div>
            </div>

            {/* Iconic Red Wedge Graphic ("Naar Club-Meter" / "Kop of Munt" inspired by photo) */}
            <div className="relative rounded-lg overflow-hidden border border-red-900/70 bg-gradient-to-br from-[#7f1d1d] via-[#991b1b] to-[#450a0a] p-3 flex items-center justify-between gap-3 shadow-inner">
              <div className="flex flex-col gap-1 z-10">
                <span className="font-display font-extrabold text-base tracking-wide text-amber-200 leading-tight">
                  NAAR CLUB-METER
                </span>
                <p className="text-xs text-red-100/85 leading-snug max-w-[200px]">
                  Verplaats gewonnen punten naar de Club-meter om het Bovenspel (inzet 4) te spelen.
                </p>
              </div>

              {/* Dual Coin Wheel Graphic from Cabinet */}
              <div className="flex items-center gap-2 shrink-0 z-10">
                <div className="w-11 h-11 rounded-full bg-zinc-950 border-2 border-amber-300/80 flex items-center justify-center shadow-[0_0_12px_rgba(251,191,36,0.3)]">
                  <span className="font-display font-bold text-lg text-emerald-300">
                    ▲
                  </span>
                </div>
                <div className="w-11 h-11 rounded-full bg-zinc-950 border-2 border-sky-300/80 flex items-center justify-center shadow-[0_0_12px_rgba(56,189,248,0.25)]">
                  <span className="font-led font-bold text-xs text-amber-300">
                    200
                  </span>
                </div>
              </div>
            </div>

            {/* Live Cabinet Message Strip */}
            <div className="rounded-lg bg-zinc-950 border border-zinc-800 px-3 py-2.5 flex items-center justify-between gap-2 min-h-[46px]">
              <span className="text-xs sm:text-sm font-medium text-zinc-100 leading-snug">
                {statusMessage}
              </span>
              <span className="font-led text-xs text-zinc-400 shrink-0 whitespace-nowrap">
                {isBoven ? 'Inzet: 4' : 'Inzet: 1'}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Physical Illuminated Arcade Button Deck */}
      <div className="bg-[#090a0d] border-t-2 border-zinc-800 px-3 sm:px-4 py-3.5">
        <div className="grid grid-cols-3 sm:grid-cols-7 gap-2">
          {/* INZET (Mode Toggle) */}
          <button
            type="button"
            onClick={onToggleMode}
            disabled={!canToggleMode}
            title="Wissel tussen Onderspel (1) en Bovenspel (4)"
            className={`min-h-[48px] px-2.5 py-2 rounded-md border-2 font-display font-bold text-xs sm:text-sm tracking-wide transition-all whitespace-nowrap shrink-0 cursor-pointer disabled:cursor-not-allowed ${
              isBoven
                ? 'bg-gradient-to-b from-amber-400 to-amber-600 border-amber-200 text-zinc-950 shadow-[0_0_14px_rgba(251,191,36,0.75)]'
                : canToggleMode
                  ? 'bg-gradient-to-b from-amber-600/80 to-amber-800/90 border-amber-400/70 text-amber-50 hover:brightness-110'
                  : 'bg-zinc-900 border-zinc-700 text-zinc-500 opacity-60'
            }`}
          >
            INZET {isBoven ? '4' : '1'}
          </button>

          {/* HOLD 1, 2, 3 */}
          {([0, 1, 2] as const).map((idx) => {
            const held = !isBoven && heldReels[idx];
            const active = !isBoven && canHold && !isBusy;
            return (
              <button
                key={idx}
                type="button"
                onClick={() => onToggleHold(idx)}
                disabled={!active}
                title={`Zet rol ${idx + 1} vast (toets ${idx + 1})`}
                className={`min-h-[48px] px-2 py-2 rounded-md border-2 font-display font-bold text-xs sm:text-sm tracking-wide transition-all whitespace-nowrap shrink-0 cursor-pointer disabled:cursor-not-allowed ${
                  held
                    ? 'bg-gradient-to-b from-red-500 to-red-700 border-red-200 text-white shadow-[0_0_14px_rgba(239,68,68,0.8)]'
                    : active
                      ? 'bg-gradient-to-b from-red-900/70 to-red-950 border-red-500/70 text-red-100 hover:brightness-125'
                      : 'bg-zinc-900 border-zinc-700 text-zinc-500 opacity-55'
                }`}
              >
                HOLD {idx + 1}
              </button>
            );
          })}

          {/* NAAR CLUB */}
          <button
            type="button"
            onClick={onMoveToClub}
            disabled={!canMoveToClub}
            title="Verplaats gewonnen punten naar Club-meter (toets N)"
            className={`min-h-[48px] px-2 py-2 rounded-md border-2 font-display font-bold text-xs sm:text-sm tracking-wide transition-all whitespace-nowrap shrink-0 cursor-pointer disabled:cursor-not-allowed ${
              canMoveToClub
                ? 'bg-gradient-to-b from-emerald-400 to-emerald-600 border-emerald-200 text-zinc-950 animate-lamp-pulse hover:brightness-110'
                : 'bg-zinc-900 border-zinc-700 text-zinc-500 opacity-55'
            }`}
          >
            NAAR CLUB
          </button>

          {/* COLLECT */}
          <button
            type="button"
            onClick={onCollect}
            disabled={!canCollect}
            title="In de punten naar Credits (toets C)"
            className={`min-h-[48px] px-2 py-2 rounded-md border-2 font-display font-bold text-xs sm:text-sm tracking-wide transition-all whitespace-nowrap shrink-0 cursor-pointer disabled:cursor-not-allowed ${
              pendingWin > 0 && !isBusy
                ? 'bg-gradient-to-b from-sky-400 to-sky-600 border-sky-200 text-zinc-950 shadow-[0_0_14px_rgba(56,189,248,0.75)] hover:brightness-110'
                : canCollect
                  ? 'bg-gradient-to-b from-sky-900/70 to-sky-950 border-sky-600/60 text-sky-100 hover:brightness-125'
                  : 'bg-zinc-900 border-zinc-700 text-zinc-500 opacity-55'
            }`}
          >
            COLLECT
          </button>

          {/* START / SPIN */}
          <button
            type="button"
            onClick={onStart}
            disabled={!canSpin}
            title="Draai de rollen (Spatiebalk)"
            className={`col-span-3 sm:col-span-1 min-h-[48px] px-3 py-2 rounded-md border-2 font-display font-extrabold text-sm sm:text-base tracking-wider transition-all whitespace-nowrap shrink-0 cursor-pointer disabled:cursor-not-allowed ${
              canSpin
                ? 'bg-gradient-to-b from-amber-300 via-amber-400 to-orange-600 border-amber-100 text-zinc-950 shadow-[0_0_18px_rgba(251,191,36,0.85)] hover:brightness-110 active:translate-y-0.5'
                : 'bg-zinc-900 border-zinc-700 text-zinc-500 opacity-55'
            }`}
          >
            {isBusy ? 'DRAAIT...' : 'START'}
          </button>
        </div>
      </div>

      {/* Bottom Belly Glass + Coin Tray (matching photo bottom section) */}
      <div className="grid grid-cols-[1.4fr_1fr] border-t-2 border-zinc-800 h-16 sm:h-20">
        <div className="retro-perspective-grid flex items-center justify-center px-4 border-r-2 border-zinc-800">
          <div className="flex items-baseline gap-2">
            <span
              className="font-display italic font-extrabold text-2xl sm:text-3xl text-emerald-400"
              style={{ textShadow: '0 0 10px rgba(52,211,153,0.7)' }}
            >
              Club
            </span>
            <span
              className="font-display font-extrabold text-2xl sm:text-4xl text-orange-500"
              style={{ textShadow: '0 0 10px rgba(249,115,22,0.7)' }}
            >
              2000
            </span>
          </div>
        </div>
        <div className="bg-gradient-to-b from-zinc-900 via-zinc-950 to-black flex items-center justify-center px-3">
          <div className="w-full h-10 sm:h-12 rounded bg-zinc-950 border border-zinc-800 shadow-[inset_0_4px_12px_rgba(0,0,0,0.95)] flex items-center justify-center">
            <span className="font-display text-xs tracking-widest text-zinc-600">
              UITBETAALBAK
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
