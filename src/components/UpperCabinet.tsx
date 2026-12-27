import { BOVENSPEL_PAYOUTS, WHEEL_SEGMENTS } from '../game/constants';
import type { GameMode, SymbolId } from '../game/types';
import { SevenSegment } from './SevenSegment';
import { SymbolIcon } from './SymbolIcon';

interface UpperCabinetProps {
  mode: GameMode;
  clubMeter: number;
  activeWheelSegment: number | null;
  wheelWonValue: number | null;
  isWheelSpinning: boolean;
  wheelDotStep: number;
  highlightedSymbol: SymbolId | null;
}

const LEFT_PAYTABLE: Array<{ sym: Exclude<SymbolId, 'club'>; prize: number }> = [
  { sym: 'bell', prize: BOVENSPEL_PAYOUTS.bell },
  { sym: 'melon', prize: BOVENSPEL_PAYOUTS.melon },
  { sym: 'grape', prize: BOVENSPEL_PAYOUTS.grape },
  { sym: 'plum', prize: BOVENSPEL_PAYOUTS.plum },
  { sym: 'orange', prize: BOVENSPEL_PAYOUTS.orange },
  { sym: 'lemon', prize: BOVENSPEL_PAYOUTS.lemon },
  { sym: 'cherry', prize: BOVENSPEL_PAYOUTS.cherry },
];

export function UpperCabinet({
  mode,
  clubMeter,
  activeWheelSegment,
  wheelWonValue,
  isWheelSpinning,
  wheelDotStep,
  highlightedSymbol,
}: UpperCabinetProps) {
  const isBoven = mode === 'bovenspel';

  // Geometry for SVG curved prize arch + inner 13-lamp teal dot matrix
  const cx = 140;
  const cy = 142;
  const innerWheelR = 76;
  const archInnerR = 83;
  const archOuterR = 122;

  // 12 arch segments spanning -168 deg to +18 deg? Wait: let's map cleanly from bottom-left (-195 deg) over top (-90 deg) to bottom-right (+15 deg)
  // Using standard math angles where 0 deg = right (3 o'clock), -90 deg = top (12 o'clock), -180 deg = left (9 o'clock)
  const totalSegs = WHEEL_SEGMENTS.length; // 12
  const startDeg = -204;
  const endDeg = 24;
  const spanDeg = endDeg - startDeg; // 228 deg
  const segStep = spanDeg / totalSegs; // 19 deg per segment
  const gapDeg = 2.4;

  function polar(radius: number, deg: number) {
    const rad = (deg * Math.PI) / 180;
    return {
      x: cx + radius * Math.cos(rad),
      y: cy + radius * Math.sin(rad),
    };
  }

  function makeArchPath(a1: number, a2: number, rIn: number, rOut: number) {
    const p1 = polar(rOut, a1);
    const p2 = polar(rOut, a2);
    const p3 = polar(rIn, a2);
    const p4 = polar(rIn, a1);
    return [
      `M ${p1.x.toFixed(2)} ${p1.y.toFixed(2)}`,
      `A ${rOut} ${rOut} 0 0 1 ${p2.x.toFixed(2)} ${p2.y.toFixed(2)}`,
      `L ${p3.x.toFixed(2)} ${p3.y.toFixed(2)}`,
      `A ${rIn} ${rIn} 0 0 0 ${p4.x.toFixed(2)} ${p4.y.toFixed(2)}`,
      'Z',
    ].join(' ');
  }

  // 13 inner wheel dots matching the Club 2000 geometric web
  const outerRingDots = Array.from({ length: 8 }, (_, i) => {
    const deg = i * 45 - 90;
    return polar(54, deg);
  });
  const midRingDots = Array.from({ length: 4 }, (_, i) => {
    const deg = i * 90 - 45;
    return polar(28, deg);
  });

  return (
    <div className="relative rounded-t-2xl bg-[#0c0d11] border-2 border-zinc-700/80 shadow-2xl overflow-hidden">
      {/* Top Marquee / Kopplaat */}
      <div className="relative h-20 sm:h-24 retro-perspective-grid border-b-4 border-zinc-800 flex items-center justify-between px-4 sm:px-7 overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none opacity-45"
          style={{
            background:
              'linear-gradient(180deg, rgba(255,255,255,0.12) 0%, transparent 45%, rgba(0,0,0,0.6) 100%)',
          }}
        />
        <div className="relative z-10 flex items-baseline gap-2.5">
          <span
            className="font-display italic font-extrabold text-3xl sm:text-5xl tracking-tight text-emerald-400"
            style={{
              textShadow:
                '0 0 12px rgba(52, 211, 153, 0.75), 2px 3px 0 #022c22',
            }}
          >
            Club
          </span>
          <span
            className="font-display font-extrabold text-4xl sm:text-6xl tracking-wider text-orange-500"
            style={{
              textShadow:
                '0 0 14px rgba(249, 115, 22, 0.8), 0 3px 0 #7c2d12, 3px 5px 0 #18181b',
            }}
          >
            2000
          </span>
        </div>

        {/* Bovenspel status lamp */}
        <div className="relative z-10 flex flex-col items-end gap-1">
          <div
            className={`px-3 py-1 rounded border text-xs sm:text-sm font-display font-bold tracking-wider transition-all ${
              isBoven
                ? 'bg-amber-400 text-zinc-950 border-amber-200 shadow-[0_0_16px_rgba(251,191,36,0.85)]'
                : 'bg-zinc-900/90 text-zinc-400 border-zinc-700'
            }`}
          >
            {isBoven ? 'BOVENSPEL · INZET 4' : 'ONDERSPEL · INZET 1'}
          </div>
          <span className="text-[11px] font-medium text-emerald-300/80 tracking-wide">
            Criss-Cross &amp; Mystery Wiel
          </span>
        </div>
      </div>

      {/* Upper Illuminated Glass Box */}
      <div className="relative p-3 sm:p-4 bg-gradient-to-b from-[#131722] via-[#0e121a] to-[#0a0c10]">
        {/* Subtle glass sheen */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(125deg, rgba(255,255,255,0.05) 0%, transparent 38%, rgba(255,255,255,0.025) 62%, transparent 100%)',
          }}
        />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-[1fr_290px_1fr] gap-3 items-center">
          {/* LEFT WING: Bovenspel Criss-Cross Fruit Paytable */}
          <div
            className={`rounded-lg border p-2.5 transition-all ${
              isBoven
                ? 'bg-[#121a28]/95 border-amber-500/40 shadow-[inset_0_0_20px_rgba(245,158,11,0.08)]'
                : 'bg-[#0d1017]/80 border-zinc-800 opacity-80'
            }`}
          >
            <div className="flex items-center justify-between border-b border-zinc-700/70 pb-1.5 mb-2">
              <span className="font-display font-bold text-sm tracking-wide text-amber-300">
                BOVENSPEL CRISS-CROSS
              </span>
              <span className="text-xs font-led text-zinc-400">3× OP ROLLEN</span>
            </div>
            <div className="space-y-1">
              {LEFT_PAYTABLE.map(({ sym, prize }) => {
                const isLit = isBoven && highlightedSymbol === sym;
                return (
                  <div
                    key={sym}
                    className={`flex items-center justify-between rounded px-2 py-0.5 transition-all ${
                      isLit
                        ? 'bg-amber-400/20 ring-1 ring-amber-400 shadow-[0_0_12px_rgba(251,191,36,0.35)]'
                        : 'bg-zinc-900/60'
                    }`}
                  >
                    <div className="flex items-center gap-1">
                      <SymbolIcon symbol={sym} className="w-5 h-5 sm:w-6 sm:h-6" />
                      <SymbolIcon symbol={sym} className="w-5 h-5 sm:w-6 sm:h-6" />
                      <SymbolIcon symbol={sym} className="w-5 h-5 sm:w-6 sm:h-6" />
                    </div>
                    <span
                      className={`font-led font-bold text-xs sm:text-sm px-2 py-0.5 rounded min-w-[3.2rem] text-center ${
                        isLit
                          ? 'bg-amber-400 text-zinc-950'
                          : 'bg-amber-950/70 text-amber-300 border border-amber-700/40'
                      }`}
                    >
                      {prize}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* CENTER: Mystery Wheel + Curved Lighted Arch + Red Digital Club-Meter */}
          <div className="flex flex-col items-center justify-center">
            <div className="relative w-[280px] h-[222px] flex items-center justify-center">
              <svg
                viewBox="0 0 280 232"
                className="w-full h-full drop-shadow-[0_6px_18px_rgba(0,0,0,0.85)]"
                aria-label="Club 2000 Prijzenwiel"
              >
                <defs>
                  <radialGradient id="wheelDiscBg" cx="50%" cy="45%" r="55%">
                    <stop offset="0%" stopColor="#0f293a" />
                    <stop offset="70%" stopColor="#06121d" />
                    <stop offset="100%" stopColor="#02070c" />
                  </radialGradient>
                  <linearGradient id="chromeRim" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#e4e4e7" />
                    <stop offset="35%" stopColor="#71717a" />
                    <stop offset="70%" stopColor="#d4d4d8" />
                    <stop offset="100%" stopColor="#3f3f46" />
                  </linearGradient>
                </defs>

                {/* Curved Prize Arch Segments (10, 20, 40, 100) */}
                {WHEEL_SEGMENTS.map((seg, idx) => {
                  const a1 = startDeg + idx * segStep + gapDeg / 2;
                  const a2 = startDeg + (idx + 1) * segStep - gapDeg / 2;
                  const midAngle = (a1 + a2) / 2;
                  const labelPos = polar((archInnerR + archOuterR) / 2, midAngle);

                  const isActive = activeWheelSegment === idx;
                  const isHigh = seg.value === 100;
                  const isMid = seg.value === 40;

                  const baseFill = isActive
                    ? '#fef08a'
                    : isHigh
                      ? '#dc2626'
                      : isMid
                        ? '#ea580c'
                        : seg.value === 20
                          ? '#d97706'
                          : '#b45309';

                  const opacity = isWheelSpinning
                    ? isActive
                      ? 1
                      : 0.35
                    : activeWheelSegment !== null
                      ? isActive
                        ? 1
                        : 0.42
                      : isBoven
                        ? 0.92
                        : 0.62;

                  return (
                    <g key={seg.id}>
                      <path
                        d={makeArchPath(a1, a2, archInnerR, archOuterR)}
                        fill={baseFill}
                        opacity={opacity}
                        stroke={isActive ? '#ffffff' : '#fde68a'}
                        strokeWidth={isActive ? 2.4 : 1.1}
                        style={
                          isActive
                            ? {
                                filter:
                                  'drop-shadow(0 0 10px rgba(254, 240, 138, 0.95))',
                              }
                            : undefined
                        }
                      />
                      <text
                        x={labelPos.x}
                        y={labelPos.y + 4}
                        textAnchor="middle"
                        fill={isActive ? '#18181b' : '#fffbeb'}
                        fontSize={seg.value === 100 ? '12.5' : '13'}
                        fontWeight="800"
                        fontFamily="JetBrains Mono, monospace"
                      >
                        {seg.value}
                      </text>
                    </g>
                  );
                })}

                {/* Outer Chrome Ring of Inner Wheel */}
                <circle
                  cx={cx}
                  cy={cy}
                  r={innerWheelR + 3}
                  fill="none"
                  stroke="url(#chromeRim)"
                  strokeWidth="5"
                />

                {/* Dark Disc */}
                <circle cx={cx} cy={cy} r={innerWheelR} fill="url(#wheelDiscBg)" />

                {/* Geometric Amber Grid Lines inside Wheel */}
                <g stroke="#d97706" strokeWidth="1.3" opacity="0.55">
                  {outerRingDots.map((dot, i) => {
                    const next = outerRingDots[(i + 1) % outerRingDots.length];
                    return (
                      <g key={i}>
                        <line x1={cx} y1={cy} x2={dot.x} y2={dot.y} />
                        <line x1={dot.x} y1={dot.y} x2={next.x} y2={next.y} />
                      </g>
                    );
                  })}
                  <polygon
                    points={midRingDots.map((d) => `${d.x},${d.y}`).join(' ')}
                    fill="none"
                  />
                </g>

                {/* 13 Glowing Cyan-Teal Dot Lamps */}
                {outerRingDots.map((dot, i) => {
                  const lit = isWheelSpinning
                    ? wheelDotStep % 8 === i
                    : isBoven || wheelWonValue !== null;
                  return (
                    <circle
                      key={`o-${i}`}
                      cx={dot.x}
                      cy={dot.y}
                      r={lit && isWheelSpinning ? 7.5 : 6}
                      fill={lit ? '#2dd4bf' : '#115e59'}
                      stroke="#ccfbf1"
                      strokeWidth="1.2"
                      style={
                        lit
                          ? {
                              filter:
                                'drop-shadow(0 0 6px rgba(45, 212, 191, 0.9))',
                            }
                          : undefined
                      }
                    />
                  );
                })}

                {midRingDots.map((dot, i) => {
                  const lit = isWheelSpinning
                    ? (wheelDotStep + 2) % 4 === i
                    : isBoven;
                  return (
                    <circle
                      key={`m-${i}`}
                      cx={dot.x}
                      cy={dot.y}
                      r="5.5"
                      fill={lit ? '#5eead4' : '#134e4a'}
                      stroke="#99f6e4"
                      strokeWidth="1"
                    />
                  );
                })}

                {/* Center Dot */}
                <circle
                  cx={cx}
                  cy={cy}
                  r="8"
                  fill={isWheelSpinning || wheelWonValue ? '#fef08a' : '#2dd4bf'}
                  stroke="#ffffff"
                  strokeWidth="1.5"
                  style={{
                    filter: 'drop-shadow(0 0 8px rgba(45, 212, 191, 0.95))',
                  }}
                />
              </svg>

              {/* Mystery Prize Callout Overlay on Wheel Center when won */}
              {wheelWonValue !== null && !isWheelSpinning && (
                <div className="absolute top-[52%] left-1/2 -translate-x-1/2 -translate-y-1/2 px-3 py-1 rounded bg-zinc-950/95 border-2 border-amber-400 shadow-[0_0_20px_rgba(251,191,36,0.8)]">
                  <span className="font-led font-bold text-lg text-amber-300 whitespace-nowrap">
                    +{wheelWonValue} CLUB
                  </span>
                </div>
              )}
            </div>

            {/* Red Digital Club-Meter directly below the wheel */}
            <div className="-mt-3 flex flex-col items-center">
              <span className="font-display italic font-bold text-sm tracking-wider text-red-400 mb-1">
                Club Meter
              </span>
              <SevenSegment
                value={clubMeter}
                digits={3}
                color="red"
                size="lg"
                label="Club Meter"
              />
              <div className="mt-1.5 flex items-center gap-2 text-[11px] font-medium text-zinc-400">
                <span>Maximaal 200 Punten</span>
                <span aria-hidden="true">·</span>
                <span className={clubMeter >= 4 ? 'text-amber-300' : 'text-zinc-500'}>
                  {clubMeter >= 4 ? 'Bovenspel gereed' : 'Min. 4 nodig'}
                </span>
              </div>
            </div>
          </div>

          {/* RIGHT WING: Star + Club 2000 Mystery Paytable */}
          <div
            className={`rounded-lg border p-2.5 transition-all ${
              isBoven
                ? 'bg-[#121a28]/95 border-emerald-500/40 shadow-[inset_0_0_20px_rgba(16,185,129,0.08)]'
                : 'bg-[#0d1017]/80 border-zinc-800 opacity-80'
            }`}
          >
            <div className="flex items-center justify-between border-b border-zinc-700/70 pb-1.5 mb-2">
              <span className="font-display font-bold text-sm tracking-wide text-emerald-300">
                MYSTERY &amp; STER
              </span>
              <span className="text-xs font-led text-zinc-400">WIEL PRIJZEN</span>
            </div>

            <div className="space-y-1.5">
              {/* 3x Star */}
              <div
                className={`flex items-center justify-between rounded px-2 py-1 ${
                  isBoven && highlightedSymbol === 'star'
                    ? 'bg-amber-400/20 ring-1 ring-amber-400'
                    : 'bg-zinc-900/60'
                }`}
              >
                <div className="flex items-center gap-1">
                  <SymbolIcon symbol="star" className="w-6 h-6" />
                  <SymbolIcon symbol="star" className="w-6 h-6" />
                  <SymbolIcon symbol="star" className="w-6 h-6" />
                </div>
                <span className="font-led font-bold text-xs sm:text-sm px-2 py-0.5 rounded min-w-[3.2rem] text-center bg-red-950/80 text-red-300 border border-red-700/40">
                  {BOVENSPEL_PAYOUTS.star}
                </span>
              </div>

              {/* 3x Club 2000 */}
              <div
                className={`flex items-center justify-between rounded px-2 py-1.5 ${
                  isBoven && highlightedSymbol === 'club'
                    ? 'bg-emerald-500/25 ring-1 ring-emerald-400 shadow-[0_0_12px_rgba(16,185,129,0.35)]'
                    : 'bg-zinc-900/60'
                }`}
              >
                <div className="flex items-center gap-1">
                  <SymbolIcon symbol="club" className="w-6 h-6" />
                  <SymbolIcon symbol="club" className="w-6 h-6" />
                  <SymbolIcon symbol="club" className="w-6 h-6" />
                </div>
                <span className="font-display font-bold text-xs tracking-wide px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-600/50">
                  WIEL 20–100
                </span>
              </div>

              {/* 2x Club 2000 */}
              <div
                className={`flex items-center justify-between rounded px-2 py-1.5 ${
                  isBoven && highlightedSymbol === 'club'
                    ? 'bg-emerald-500/20 ring-1 ring-emerald-400'
                    : 'bg-zinc-900/60'
                }`}
              >
                <div className="flex items-center gap-1">
                  <SymbolIcon symbol="club" className="w-6 h-6" />
                  <SymbolIcon symbol="club" className="w-6 h-6" />
                  <span className="w-6 h-6 flex items-center justify-center font-led text-xs text-zinc-500 border border-dashed border-zinc-700 rounded">
                    ?
                  </span>
                </div>
                <span className="font-display font-bold text-xs tracking-wide px-2 py-0.5 rounded bg-amber-950 text-amber-300 border border-amber-600/50">
                  WIEL 10–100
                </span>
              </div>

              {/* Brief visual Criss-Cross guide */}
              <div className="mt-2 pt-2 border-t border-zinc-800/90 text-xs text-zinc-300 space-y-1">
                <div className="flex items-center justify-between text-zinc-400">
                  <span>Winmanieren Bovenspel</span>
                  <span className="font-led text-amber-300 font-semibold">27× Criss-Cross</span>
                </div>
                <p className="text-[11px] leading-snug text-zinc-400">
                  Elk fruitsymbool dat op rol 1, 2 én 3 verschijnt telt op alle posities. Twee of drie Club-symbolen starten het prijzenwiel.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
