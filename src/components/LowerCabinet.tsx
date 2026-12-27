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
  onStop: () => void;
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
  onStop,
}: LowerCabinetProps) {
  const isSpinning = phase === 'spinning';
  const isBusy = phase === 'spinning' || phase === 'wheel_spinning';
  const isBoven = mode === 'bovenspel';

  const isCellHighlighted = (reelIndex: number, rowIndex: 0 | 1 | 2) =>
    highlights.some(
      (h) => h.reelIndex === reelIndex && h.rowIndex === rowIndex
    );

  const canMoveToClub = !isBusy && pendingWin > 0 && clubMeter < 200;
  const canCollect = !isBusy && (pendingWin > 0 || clubMeter > 0);
  const canToggleMode = !isBusy && pendingWin === 0 && (isBoven || clubMeter >= 4);
  const canSpin =
    !isBusy &&
    (pendingWin > 0 || (isBoven ? clubMeter >= 4 : credits >= 1));
  const canStop =
    isSpinning || (!isBusy && !isBoven && heldReels.some(Boolean));

  return (
    <div className="relative bg-[#14161c] border-x-4 border-b-4 border-zinc-800 rounded-b-xl overflow-hidden">
      {/* Horizontal cabinet seam bar */}
      <div className="h-3 bg-gradient-to-b from-zinc-950 via-zinc-700 to-zinc-950 border-y border-zinc-900" />

      {/* SLANTED LOWER GLASS DESK */}
      <div className="p-2.5 sm:p-4 bg-[#101218]">
        {/* Silver-White Chrome Bezel with Black & Red Pinstripe */}
        <div className="rounded-2xl p-[4px] bg-gradient-to-b from-zinc-100 via-zinc-500 to-zinc-300 shadow-[0_8px_24px_rgba(0,0,0,0.85)]">
          <div className="rounded-[13px] p-1 bg-red-600">
            <div className="rounded-[10px] p-2.5 sm:p-3.5 lower-glass-plate border-2 border-zinc-900 relative overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-[1.28fr_1fr] gap-3 items-stretch">
                {/* LEFT COLUMN: 3 Reels + Onderspel Dark Paytable */}
                <div className="flex flex-col gap-2.5">
                  {/* Reel Window Housing */}
                  <div
                    className={`relative rounded-xl p-2 border-2 transition-all ${
                      isBoven
                        ? 'bg-[#2b200b] border-amber-500 shadow-[0_0_16px_rgba(245,158,11,0.45)]'
                        : 'bg-[#1a1d24] border-zinc-900 shadow-inner'
                    }`}
                  >
                    {/* Middle Winline Bar (Onderspel) or Criss-Cross Frame */}
                    {!isBoven ? (
                      <div
                        className="pointer-events-none absolute left-1 right-1 top-1/2 -translate-y-1/2 h-[64px] sm:h-[70px] border-y-2 border-red-500/85 bg-red-500/[0.06] z-20 flex items-center justify-between"
                        aria-hidden="true"
                      >
                        <div className="w-2.5 h-5 bg-red-600 rounded-r border border-red-200 shadow-[0_0_8px_rgba(239,68,68,0.9)]" />
                        <div className="w-2.5 h-5 bg-red-600 rounded-l border border-red-200 shadow-[0_0_8px_rgba(239,68,68,0.9)]" />
                      </div>
                    ) : (
                      <div className="pointer-events-none absolute inset-1.5 rounded-lg border-2 border-amber-400/75 z-20" />
                    )}

                    {/* 3 Spinning Reels with Chrome Dividers */}
                    <div className="relative z-10 grid grid-cols-3 gap-2">
                      {[0, 1, 2].map((reelIdx) => {
                        const rIdx = reelIdx as 0 | 1 | 2;
                        const reelSpinning = spinningReels[rIdx];
                        const isHeld = !isBoven && heldReels[rIdx];
                        const stop = reels[rIdx];
                        const rows: Array<{ sym: SymbolId; rowIdx: 0 | 1 | 2 }> = [
                          { sym: stop.top, rowIdx: 0 },
                          { sym: stop.mid, rowIdx: 1 },
                          { sym: stop.bot, rowIdx: 2 },
                        ];

                        const spinStrip = REEL_STRIPS[rIdx].slice(0, 8);
                        const loopSymbols = [...spinStrip, ...spinStrip];

                        return (
                          <div
                            key={rIdx}
                            className={`relative h-[186px] sm:h-[204px] rounded-lg overflow-hidden border-2 reel-paper transition-shadow ${
                              isHeld
                                ? 'border-red-500 shadow-[0_0_14px_rgba(239,68,68,0.85)]'
                                : 'border-zinc-800 shadow-inner'
                            }`}
                          >
                            {reelSpinning ? (
                              <div className="animate-reel-spin flex flex-col">
                                {loopSymbols.map((sym, idx) => (
                                  <div
                                    key={idx}
                                    className="h-[62px] sm:h-[68px] flex items-center justify-center shrink-0 blur-[0.6px]"
                                  >
                                    <SymbolIcon
                                      symbol={sym}
                                      className="w-11 h-11 sm:w-12 sm:h-12"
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
                                      className={`h-[62px] sm:h-[68px] flex items-center justify-center relative transition-opacity ${
                                        lit
                                          ? 'bg-amber-300/45 z-10'
                                          : dimmed
                                            ? 'opacity-55'
                                            : ''
                                      }`}
                                    >
                                      {lit && (
                                        <div className="absolute inset-1 rounded border-2 border-amber-500 shadow-[0_0_10px_rgba(245,158,11,0.8)] pointer-events-none" />
                                      )}
                                      <div className={lit ? 'animate-win-symbol' : ''}>
                                        <SymbolIcon
                                          symbol={sym}
                                          className="w-11 h-11 sm:w-12 sm:h-12"
                                        />
                                      </div>
                                    </div>
                                  );
                                })}
                              </div>
                            )}

                            <div className="pointer-events-none absolute inset-0 reel-window-glass" />

                            {isHeld && (
                              <div className="absolute top-1.5 left-1/2 -translate-x-1/2 z-30 px-2 py-0.5 rounded bg-red-600 text-white font-display font-bold text-xs tracking-widest shadow-md border border-red-200">
                                HOLD
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Dark-Navy Compact Onderspel Payout Table (matching bottom-left of lower glass) */}
                  <div className="rounded-xl bg-[#0a1324] border-2 border-zinc-900 p-2 shadow-inner">
                    <div className="flex items-center justify-between px-1 mb-1.5 border-b border-blue-900/70 pb-1">
                      <span className="font-display font-bold text-xs tracking-wider text-sky-300">
                        ONDERSPEL WINLIJN (INZET 1)
                      </span>
                      <span className="font-led text-[11px] text-amber-300">
                        MIDDENSTE RIJ
                      </span>
                    </div>
                    <div className="grid grid-cols-5 gap-1">
                      {ONDERSPEL_GRID.map((item) => (
                        <div
                          key={item.label}
                          className="flex items-center justify-between bg-[#101c33] border border-blue-900/60 rounded px-1.5 py-1"
                        >
                          <div className="flex items-center gap-1 min-w-0">
                            <SymbolIcon symbol={item.sym} className="w-4 h-4 shrink-0" />
                            <span className="text-[10px] font-bold text-zinc-200">
                              {item.count}×
                            </span>
                          </div>
                          <span className="font-led text-[11px] font-extrabold text-amber-300">
                            {item.prize}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* RIGHT COLUMN: Cobalt Blue LED Display + Red Wedge + Curved Sky-Blue Fan */}
                <div className="flex flex-col justify-between gap-2.5">
                  {/* Blue Digital Display Box (matching top-right blue panel in image) */}
                  <div className="rounded-xl bg-gradient-to-b from-blue-600 to-blue-800 border-2 border-zinc-900 p-2.5 shadow-inner">
                    <div className="grid grid-cols-2 gap-2">
                      <div className="flex flex-col items-center">
                        <span className="font-display font-bold text-[11px] tracking-wider text-sky-100 mb-0.5">
                          CREDITS
                        </span>
                        <SevenSegment
                          value={credits}
                          digits={4}
                          color="cyan"
                          size="sm"
                          label="Credits"
                        />
                      </div>
                      <div className="flex flex-col items-center">
                        <span className="font-display font-bold text-[11px] tracking-wider text-amber-200 mb-0.5">
                          GEWONNEN
                        </span>
                        <SevenSegment
                          value={pendingWin}
                          digits={3}
                          color="amber"
                          size="sm"
                          label="Gewonnen"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Iconic Red Diagonal Wedge with 2 Circular Coin-Lamp Discs */}
                  <div className="relative rounded-xl bg-gradient-to-r from-red-600 via-red-600 to-red-700 border-2 border-zinc-900 p-3 shadow-md overflow-hidden">
                    <div className="flex items-center justify-between gap-2">
                      {/* Dual Coin Lamp Circles matching illustration */}
                      <div className="flex items-center gap-2 shrink-0">
                        {[0, 1].map((circleIdx) => (
                          <div
                            key={circleIdx}
                            className="w-12 h-12 rounded-full bg-zinc-950 border-2 border-zinc-200 flex items-center justify-center shadow-inner"
                          >
                            <div className="grid grid-cols-3 gap-0.5">
                              {Array.from({ length: 6 }).map((_, d) => (
                                <span
                                  key={d}
                                  className={`w-1.5 h-1.5 rounded-full ${
                                    pendingWin > 0
                                      ? 'bg-amber-300 shadow-[0_0_4px_#fde047]'
                                      : 'bg-amber-500/75'
                                  }`}
                                />
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="text-right">
                        <div className="font-display italic font-extrabold text-base text-white drop-shadow">
                          NAAR CLUB →
                        </div>
                        <p className="text-[11px] font-semibold text-red-100 leading-tight">
                          Zet winst op de Club-meter (max 200)
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Curved Sky-Blue Fan Graphic + Live Status Strip */}
                  <div className="rounded-xl bg-[#0b1320] border-2 border-zinc-900 p-2.5 flex items-center gap-3">
                    {/* Sky-Blue Semicircle Fan Accent matching image bottom-right */}
                    <svg
                      viewBox="0 0 84 48"
                      className="w-16 h-10 shrink-0"
                      aria-hidden="true"
                    >
                      <path
                        d="M 6 44 A 36 36 0 0 1 78 44 L 62 44 A 20 20 0 0 0 22 44 Z"
                        fill="#7dd3fc"
                        stroke="#0284c7"
                        strokeWidth="2"
                      />
                      <circle cx="24" cy="30" r="3" fill="#0c4a6e" />
                      <circle cx="34" cy="21" r="3" fill="#0c4a6e" />
                      <circle cx="42" cy="18" r="3" fill="#fbbf24" />
                      <circle cx="50" cy="21" r="3" fill="#0c4a6e" />
                      <circle cx="60" cy="30" r="3" fill="#0c4a6e" />
                    </svg>

                    <div className="min-w-0 flex-1">
                      <div className="text-xs sm:text-sm font-semibold text-zinc-100 leading-snug">
                        {statusMessage}
                      </div>
                      <div className="text-[11px] font-led text-sky-300 mt-0.5">
                        {isBoven ? 'Bovenspel · Inzet 4' : 'Onderspel · Inzet 1'}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 8-BUTTON SLANTED ARCADE CONTROL SHELF (exact 8-button row matching reference image) */}
      <div className="bg-[#181a20] border-y-2 border-zinc-950 px-3 sm:px-5 py-3.5 shadow-[inset_0_2px_6px_rgba(255,255,255,0.06)]">
        <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
          {/* 1, 2, 3: HOLD 1, 2, 3 */}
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
                className={`min-h-[46px] px-1.5 py-2 rounded border-2 font-display font-extrabold text-xs sm:text-sm tracking-wide transition-all whitespace-nowrap shrink-0 cursor-pointer disabled:cursor-not-allowed ${
                  held
                    ? 'bg-gradient-to-b from-red-500 to-red-700 border-amber-200 text-amber-100 shadow-[0_0_14px_rgba(239,68,68,0.9)]'
                    : active
                      ? 'bg-gradient-to-b from-red-700 to-red-900 border-red-400 text-amber-200 hover:brightness-115'
                      : 'bg-red-950/60 border-zinc-800 text-red-200/40'
                }`}
              >
                HOLD {idx + 1}
              </button>
            );
          })}

          {/* 4: START / BET (INZET) */}
          <button
            type="button"
            onClick={onToggleMode}
            disabled={!canToggleMode}
            title="Wissel tussen Onderspel (1) en Bovenspel (4) (toets I)"
            className={`min-h-[46px] px-1.5 py-2 rounded border-2 font-display font-extrabold text-xs sm:text-sm tracking-wide transition-all whitespace-nowrap shrink-0 cursor-pointer disabled:cursor-not-allowed ${
              isBoven
                ? 'bg-gradient-to-b from-yellow-300 to-amber-500 border-yellow-100 text-zinc-950 shadow-[0_0_14px_rgba(250,204,21,0.85)]'
                : canToggleMode
                  ? 'bg-gradient-to-b from-amber-400 to-amber-600 border-amber-200 text-zinc-950 hover:brightness-110'
                  : 'bg-amber-950/50 border-zinc-800 text-amber-200/40'
            }`}
          >
            INZET {isBoven ? '4' : '1'}
          </button>

          {/* 5: NAAR CLUB */}
          <button
            type="button"
            onClick={onMoveToClub}
            disabled={!canMoveToClub}
            title="Verplaats gewonnen punten naar Club-meter (toets N)"
            className={`min-h-[46px] px-1.5 py-2 rounded border-2 font-display font-extrabold text-xs sm:text-sm tracking-wide transition-all whitespace-nowrap shrink-0 cursor-pointer disabled:cursor-not-allowed ${
              canMoveToClub
                ? 'bg-gradient-to-b from-yellow-300 to-amber-500 border-yellow-100 text-zinc-950 animate-lamp-pulse hover:brightness-110'
                : 'bg-amber-950/45 border-zinc-800 text-amber-200/40'
            }`}
          >
            NAAR CLUB
          </button>

          {/* 6: COLLECT */}
          <button
            type="button"
            onClick={onCollect}
            disabled={!canCollect}
            title="In punten naar Credits (toets C)"
            className={`min-h-[46px] px-1.5 py-2 rounded border-2 font-display font-extrabold text-xs sm:text-sm tracking-wide transition-all whitespace-nowrap shrink-0 cursor-pointer disabled:cursor-not-allowed ${
              pendingWin > 0 && !isBusy
                ? 'bg-gradient-to-b from-red-500 to-red-700 border-amber-200 text-amber-100 shadow-[0_0_14px_rgba(239,68,68,0.85)] hover:brightness-110'
                : canCollect
                  ? 'bg-gradient-to-b from-red-700 to-red-900 border-red-400 text-amber-100 hover:brightness-115'
                  : 'bg-red-950/55 border-zinc-800 text-red-200/40'
            }`}
          >
            COLLECT
          </button>

          {/* 7: START */}
          <button
            type="button"
            onClick={onStart}
            disabled={!canSpin}
            title="Draai de rollen (Spatiebalk)"
            className={`min-h-[46px] px-1.5 py-2 rounded border-2 font-display font-extrabold text-xs sm:text-sm tracking-wider transition-all whitespace-nowrap shrink-0 cursor-pointer disabled:cursor-not-allowed ${
              canSpin
                ? 'bg-gradient-to-b from-amber-300 via-amber-400 to-orange-600 border-amber-100 text-zinc-950 shadow-[0_0_16px_rgba(251,191,36,0.9)] hover:brightness-110 active:translate-y-0.5'
                : 'bg-zinc-900 border-zinc-800 text-zinc-500'
            }`}
          >
            {isBusy ? 'DRAAIT' : 'START'}
          </button>

          {/* 8: STOP (fast-stop spinning reels or clear Hold) */}
          <button
            type="button"
            onClick={onStop}
            disabled={!canStop}
            title="Stop draaiende rollen direct of wis Hold"
            className={`min-h-[46px] px-1.5 py-2 rounded border-2 font-display font-extrabold text-xs sm:text-sm tracking-wide transition-all whitespace-nowrap shrink-0 cursor-pointer disabled:cursor-not-allowed ${
              canStop
                ? 'bg-gradient-to-b from-red-500 to-red-700 border-red-300 text-white shadow-[0_0_12px_rgba(239,68,68,0.8)] hover:brightness-110'
                : 'bg-red-950/55 border-zinc-800 text-red-200/40'
            }`}
          >
            STOP
          </button>
        </div>
      </div>

      {/* BOTTOM BELLY GLASS (Red Pinstripe + Perspective Grid) & RECESSED COIN TRAY */}
      <div className="p-3 sm:p-4 bg-[#111318] grid grid-cols-1 sm:grid-cols-[1.45fr_1fr] gap-3 items-stretch">
        {/* Left Belly Glass */}
        <div className="rounded-md p-1 bg-zinc-950 border-2 border-red-600 shadow-inner">
          <div className="h-16 sm:h-20 retro-perspective-grid flex items-center justify-center gap-2.5 rounded-sm">
            <span
              className="font-display italic font-extrabold text-3xl sm:text-4xl text-emerald-400"
              style={{
                textShadow:
                  '0 0 12px rgba(52, 211, 153, 0.85), 2px 2px 0 #022c22',
              }}
            >
              Club
            </span>
            <span
              className="font-display font-extrabold text-3xl sm:text-4xl tracking-wider text-red-500"
              style={{
                textShadow:
                  '0 0 14px rgba(239, 68, 68, 0.85), 0 3px 0 #450a0a',
              }}
            >
              2000
            </span>
          </div>
        </div>

        {/* Right Deep Recessed Coin Tray */}
        <div className="relative h-[74px] sm:h-auto rounded-md bg-gradient-to-b from-[#08090c] via-[#12141a] to-[#050608] border-2 border-zinc-800 shadow-[inset_0_12px_24px_rgba(0,0,0,0.95)] flex items-end justify-center pb-2 overflow-hidden">
          <div
            className="pointer-events-none absolute top-0 left-1/4 right-1/4 h-6 bg-orange-500/20 blur-md"
            aria-hidden="true"
          />
          <span className="font-display text-xs tracking-widest text-zinc-500">
            UITBETAALBAK
          </span>
        </div>
      </div>
    </div>
  );
}
