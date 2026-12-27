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

const LEFT_TOP_PILLS: Array<{ sym: Exclude<SymbolId, 'club'>; prize: number }> = [
  { sym: 'bell', prize: BOVENSPEL_PAYOUTS.bell },
  { sym: 'melon', prize: BOVENSPEL_PAYOUTS.melon },
  { sym: 'grape', prize: BOVENSPEL_PAYOUTS.grape },
  { sym: 'plum', prize: BOVENSPEL_PAYOUTS.plum },
  { sym: 'orange', prize: BOVENSPEL_PAYOUTS.orange },
];

const LEFT_BLUE_ROWS: Array<{ sym: Exclude<SymbolId, 'club'>; prize: number }> = [
  { sym: 'cherry', prize: BOVENSPEL_PAYOUTS.cherry },
  { sym: 'lemon', prize: BOVENSPEL_PAYOUTS.lemon },
  { sym: 'orange', prize: BOVENSPEL_PAYOUTS.orange },
  { sym: 'plum', prize: BOVENSPEL_PAYOUTS.plum },
];

const RIGHT_BLUE_ROWS: Array<{ sym: Exclude<SymbolId, 'club'>; prize: number }> = [
  { sym: 'bell', prize: BOVENSPEL_PAYOUTS.bell },
  { sym: 'melon', prize: BOVENSPEL_PAYOUTS.melon },
  { sym: 'grape', prize: BOVENSPEL_PAYOUTS.grape },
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

  // Wheel & Arch geometry
  const cx = 140;
  const cy = 144;
  const innerWheelR = 72;
  const archInnerR = 79;
  const archOuterR = 119;

  const totalSegs = WHEEL_SEGMENTS.length;
  const startDeg = -204;
  const endDeg = 24;
  const segStep = (endDeg - startDeg) / totalSegs;
  const gapDeg = 2.6;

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

  const outerRingDots = Array.from({ length: 8 }, (_, i) => polar(50, i * 45 - 90));
  const midRingDots = Array.from({ length: 4 }, (_, i) => polar(26, i * 90 - 45));

  return (
    <div className="relative bg-[#14161c] border-x-4 border-t-4 border-zinc-800 rounded-t-xl overflow-hidden">
      {/* TOP MARQUEE + COIN SLOT */}
      <div className="grid grid-cols-[1fr_140px] sm:grid-cols-[1fr_200px] border-b-4 border-zinc-900 bg-[#0d0f13]">
        {/* Perspective Neon Grid Banner */}
        <div className="relative h-20 sm:h-24 retro-perspective-grid px-4 sm:px-6 flex items-center justify-between overflow-hidden border-r-4 border-zinc-900">
          <div className="relative z-10 flex items-baseline gap-2.5">
            <span
              className="font-display italic font-extrabold text-4xl sm:text-5xl text-emerald-400"
              style={{
                textShadow:
                  '0 0 14px rgba(52, 211, 153, 0.85), 2px 3px 0 #022c22',
              }}
            >
              Club
            </span>
            <span
              className="font-display font-extrabold text-4xl sm:text-6xl tracking-wider text-orange-500"
              style={{
                textShadow:
                  '0 0 16px rgba(249, 115, 22, 0.85), 0 3px 0 #7c2d12',
              }}
            >
              2000
            </span>
          </div>

          <div
            className={`relative z-10 hidden sm:inline-flex px-3 py-1 rounded border font-display font-bold text-xs tracking-wider ${
              isBoven
                ? 'bg-amber-400 text-zinc-950 border-amber-100 shadow-[0_0_14px_rgba(251,191,36,0.9)]'
                : 'bg-zinc-950/85 text-zinc-300 border-zinc-700'
            }`}
          >
            {isBoven ? 'BOVENSPEL · INZET 4' : 'ONDERSPEL · INZET 1'}
          </div>
        </div>

        {/* Top-right Coin Slot & Mode Lamp Box (matching illustration) */}
        <div className="bg-[#12141a] flex items-center justify-center gap-3 px-3">
          <div className="flex flex-col gap-1.5 items-center">
            <span
              className={`w-4 h-4 rounded-sm border ${
                isBoven
                  ? 'bg-amber-400 border-amber-200 shadow-[0_0_8px_rgba(251,191,36,0.9)]'
                  : 'bg-red-600 border-red-300 shadow-[0_0_8px_rgba(239,68,68,0.85)]'
              }`}
            />
            <span className="w-4 h-3 rounded-sm bg-zinc-200 border border-zinc-500" />
          </div>
          <div className="w-10 h-14 rounded-md bg-gradient-to-b from-zinc-800 to-zinc-950 border-2 border-zinc-600 flex items-center justify-center shadow-inner">
            <div className="w-4 h-9 rounded-sm bg-gradient-to-b from-orange-400 to-orange-600 border border-orange-200 flex items-center justify-center">
              <div className="w-1 h-6 bg-zinc-950 rounded-full" />
            </div>
          </div>
        </div>
      </div>

      {/* UPPER GLASS CABINET WINDOW */}
      <div className="p-2.5 sm:p-4 bg-[#0d0f14]">
        {/* Outer Chrome & Pinstripe Frame */}
        <div className="rounded-2xl p-[4px] bg-gradient-to-b from-zinc-200 via-zinc-500 to-zinc-300 shadow-[0_10px_28px_rgba(0,0,0,0.85)]">
          <div className="rounded-[13px] p-2.5 sm:p-3.5 chrome-plate border-2 border-zinc-900 relative overflow-hidden">
            {/* Header title strip inside upper glass */}
            <div className="flex items-center justify-between mb-2 px-1">
              <span className="font-display font-extrabold text-xs sm:text-sm tracking-wider text-zinc-900 bg-white/60 px-2 py-0.5 rounded border border-zinc-500/60">
                BOVENSPEL · CRISS-CROSS
              </span>
              <span className="font-display font-extrabold text-xs sm:text-sm tracking-wider text-zinc-900 bg-white/60 px-2 py-0.5 rounded border border-zinc-500/60">
                CLUB 2000 PRIJZENWIEL
              </span>
            </div>

            {/* 3-Column Upper Glass Content */}
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_290px_1fr] gap-2.5 items-start">
              {/* LEFT SIDE: Dark-Navy Horizontal Symbol Rows + Cobalt-Blue Fruit Column */}
              <div className="flex flex-col gap-2">
                {/* Top 5 chrome-trimmed dark symbol capsules */}
                <div className="space-y-1">
                  {LEFT_TOP_PILLS.map(({ sym, prize }) => {
                    const lit = isBoven && highlightedSymbol === sym;
                    return (
                      <div
                        key={sym}
                        className={`flex items-center justify-between rounded-lg px-2 py-1 border-2 transition-all ${
                          lit
                            ? 'bg-amber-950 border-amber-300 shadow-[0_0_12px_rgba(251,191,36,0.8)]'
                            : 'bg-[#0b1320] border-zinc-300/80 shadow-sm'
                        }`}
                      >
                        <div className="flex items-center gap-1">
                          <SymbolIcon symbol={sym} className="w-6 h-6" />
                          <SymbolIcon symbol={sym} className="w-6 h-6" />
                          <SymbolIcon symbol={sym} className="w-6 h-6" />
                        </div>
                        <span className="font-led font-bold text-xs px-1.5 py-0.5 rounded bg-orange-600 text-amber-100 border border-amber-300">
                          {prize}
                        </span>
                      </div>
                    );
                  })}
                </div>

                {/* Bottom Cobalt-Blue Rounded Fruit Column + Adjacent Red-Orange Score Stack */}
                <div className="grid grid-cols-[1fr_52px] gap-1.5 items-stretch">
                  <div className="rounded-xl bg-gradient-to-b from-blue-600 to-blue-800 border-2 border-zinc-900 p-1.5 space-y-1 shadow-inner">
                    {LEFT_BLUE_ROWS.map(({ sym }) => {
                      const lit = isBoven && highlightedSymbol === sym;
                      return (
                        <div
                          key={sym}
                          className={`flex items-center justify-around rounded-md py-0.5 px-1 ${
                            lit ? 'bg-amber-300/40 ring-1 ring-amber-200' : 'bg-blue-950/35'
                          }`}
                        >
                          <SymbolIcon symbol={sym} className="w-5 h-5 sm:w-6 sm:h-6" />
                          <SymbolIcon symbol={sym} className="w-5 h-5 sm:w-6 sm:h-6" />
                          <SymbolIcon symbol={sym} className="w-5 h-5 sm:w-6 sm:h-6" />
                        </div>
                      );
                    })}
                  </div>

                  {/* Orange-Red Score Tiles Stack */}
                  <div className="flex flex-col justify-between gap-1">
                    {LEFT_BLUE_ROWS.map(({ sym, prize }) => {
                      const lit = isBoven && highlightedSymbol === sym;
                      return (
                        <div
                          key={sym}
                          className={`flex-1 flex items-center justify-center rounded-md border-2 font-led font-extrabold text-xs sm:text-sm ${
                            lit
                              ? 'bg-yellow-300 text-zinc-950 border-white shadow-[0_0_10px_rgba(253,224,71,0.9)]'
                              : 'bg-gradient-to-b from-orange-500 to-red-700 text-amber-100 border-zinc-900'
                          }`}
                        >
                          {prize}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* CENTER: Circular Dot-Matrix Wheel + Golden Curved Arch + Red Club Meter */}
              <div className="flex flex-col items-center justify-between">
                <div className="relative w-[276px] h-[218px] flex items-center justify-center">
                  <svg
                    viewBox="0 0 280 232"
                    className="w-full h-full drop-shadow-[0_4px_10px_rgba(0,0,0,0.45)]"
                    aria-label="Club 2000 Prijzenwiel"
                  >
                    <defs>
                      <radialGradient id="wheelDisc2" cx="50%" cy="45%" r="55%">
                        <stop offset="0%" stopColor="#13253b" />
                        <stop offset="75%" stopColor="#08111e" />
                        <stop offset="100%" stopColor="#03070e" />
                      </radialGradient>
                    </defs>

                    {/* Outer Orange-Red Arch Backing Ring */}
                    <path
                      d={makeArchPath(-206, 26, archInnerR - 4, archOuterR + 4)}
                      fill="#dc2626"
                      stroke="#18181b"
                      strokeWidth="2.5"
                    />

                    {/* 12 Golden-Yellow Curved Arch Prize Segments */}
                    {WHEEL_SEGMENTS.map((seg, idx) => {
                      const a1 = startDeg + idx * segStep + gapDeg / 2;
                      const a2 = startDeg + (idx + 1) * segStep - gapDeg / 2;
                      const midAngle = (a1 + a2) / 2;
                      const labelPos = polar((archInnerR + archOuterR) / 2, midAngle);
                      const isActive = activeWheelSegment === idx;

                      const fill = isActive
                        ? '#ffffff'
                        : isWheelSpinning
                          ? '#b45309'
                          : '#facc15';

                      return (
                        <g key={seg.id}>
                          <path
                            d={makeArchPath(a1, a2, archInnerR, archOuterR)}
                            fill={fill}
                            stroke="#18181b"
                            strokeWidth={isActive ? 2.6 : 1.8}
                            style={
                              isActive
                                ? {
                                    filter:
                                      'drop-shadow(0 0 10px rgba(254, 240, 138, 1))',
                                  }
                                : undefined
                            }
                          />
                          <text
                            x={labelPos.x}
                            y={labelPos.y + 4.5}
                            textAnchor="middle"
                            fill="#09090b"
                            fontSize={seg.value === 100 ? '12.5' : '13'}
                            fontWeight="900"
                            fontFamily="JetBrains Mono, monospace"
                          >
                            {seg.value}
                          </text>
                        </g>
                      );
                    })}

                    {/* Silver Metallic Wheel Bezel */}
                    <circle
                      cx={cx}
                      cy={cy}
                      r={innerWheelR + 4}
                      fill="none"
                      stroke="#e4e4e7"
                      strokeWidth="6"
                    />
                    <circle
                      cx={cx}
                      cy={cy}
                      r={innerWheelR + 6}
                      fill="none"
                      stroke="#18181b"
                      strokeWidth="1.5"
                    />

                    {/* Dark Disc */}
                    <circle cx={cx} cy={cy} r={innerWheelR} fill="url(#wheelDisc2)" />

                    {/* Crisp Silver Geometric Web Lines */}
                    <g stroke="#cbd5e1" strokeWidth="1.3" opacity="0.65">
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

                    {/* 13 Bright Cyan-Teal Orbs */}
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
                          fill={lit ? '#2dd4bf' : '#134e4a'}
                          stroke="#ccfbf1"
                          strokeWidth="1.3"
                          style={
                            lit
                              ? {
                                  filter:
                                    'drop-shadow(0 0 6px rgba(45, 212, 191, 0.95))',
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
                          fill={lit ? '#5eead4' : '#115e59'}
                          stroke="#99f6e4"
                          strokeWidth="1.1"
                        />
                      );
                    })}

                    {/* Center Glowing Orb */}
                    <circle
                      cx={cx}
                      cy={cy}
                      r="7.5"
                      fill={isWheelSpinning || wheelWonValue ? '#fef08a' : '#2dd4bf'}
                      stroke="#ffffff"
                      strokeWidth="1.5"
                      style={{
                        filter: 'drop-shadow(0 0 8px rgba(45, 212, 191, 0.95))',
                      }}
                    />
                  </svg>

                  {wheelWonValue !== null && !isWheelSpinning && (
                    <div className="absolute top-[52%] left-1/2 -translate-x-1/2 -translate-y-1/2 px-3 py-1 rounded bg-zinc-950/95 border-2 border-yellow-300 shadow-[0_0_20px_rgba(253,224,71,0.9)]">
                      <span className="font-led font-extrabold text-lg text-yellow-300 whitespace-nowrap">
                        +{wheelWonValue} CLUB
                      </span>
                    </div>
                  )}
                </div>

                {/* Red Digital Club-Meter Box */}
                <div className="-mt-4 flex flex-col items-center bg-gradient-to-b from-zinc-200 to-zinc-400 px-3 pt-1 pb-2 rounded-xl border-2 border-zinc-900 shadow-md">
                  <span className="font-display italic font-extrabold text-sm tracking-wide text-zinc-900 mb-0.5">
                    Club Meter
                  </span>
                  <div className="p-1 rounded-md bg-gradient-to-b from-red-600 to-red-800 border border-zinc-950">
                    <SevenSegment
                      value={clubMeter}
                      digits={3}
                      color="red"
                      size="lg"
                      label="Club Meter"
                    />
                  </div>
                  <span className="mt-1 text-[11px] font-bold text-zinc-900">
                    Inzet 4 · Max 200
                  </span>
                </div>
              </div>

              {/* RIGHT SIDE: Club Mystery / Star Rows + Cobalt-Blue Column + Red Ribbon */}
              <div className="flex flex-col gap-2">
                <div className="space-y-1">
                  {/* 3x Club 2000 Mystery */}
                  <div
                    className={`flex items-center justify-between rounded-lg px-2 py-1 border-2 transition-all ${
                      isBoven && highlightedSymbol === 'club'
                        ? 'bg-emerald-950 border-emerald-300 shadow-[0_0_12px_rgba(52,211,153,0.85)]'
                        : 'bg-[#0b1320] border-zinc-300/80'
                    }`}
                  >
                    <div className="flex items-center gap-1">
                      <SymbolIcon symbol="club" className="w-6 h-6" />
                      <SymbolIcon symbol="club" className="w-6 h-6" />
                      <SymbolIcon symbol="club" className="w-6 h-6" />
                    </div>
                    <span className="font-display font-extrabold text-xs px-2 py-0.5 rounded bg-emerald-600 text-white border border-emerald-200">
                      WIEL 20–100
                    </span>
                  </div>

                  {/* 2x Club 2000 Mystery */}
                  <div
                    className={`flex items-center justify-between rounded-lg px-2 py-1 border-2 transition-all ${
                      isBoven && highlightedSymbol === 'club'
                        ? 'bg-amber-950 border-amber-300'
                        : 'bg-[#0b1320] border-zinc-300/80'
                    }`}
                  >
                    <div className="flex items-center gap-1">
                      <SymbolIcon symbol="club" className="w-6 h-6" />
                      <SymbolIcon symbol="club" className="w-6 h-6" />
                      <span className="w-6 h-6 flex items-center justify-center rounded border border-dashed border-zinc-500 text-xs font-led text-zinc-400">
                        ?
                      </span>
                    </div>
                    <span className="font-display font-extrabold text-xs px-2 py-0.5 rounded bg-amber-500 text-zinc-950 border border-amber-200">
                      WIEL 10–100
                    </span>
                  </div>

                  {/* 3x Star */}
                  <div
                    className={`flex items-center justify-between rounded-lg px-2 py-1 border-2 transition-all ${
                      isBoven && highlightedSymbol === 'star'
                        ? 'bg-amber-950 border-amber-300 shadow-[0_0_12px_rgba(251,191,36,0.8)]'
                        : 'bg-[#0b1320] border-zinc-300/80'
                    }`}
                  >
                    <div className="flex items-center gap-1">
                      <SymbolIcon symbol="star" className="w-6 h-6" />
                      <SymbolIcon symbol="star" className="w-6 h-6" />
                      <SymbolIcon symbol="star" className="w-6 h-6" />
                    </div>
                    <span className="font-led font-bold text-xs px-1.5 py-0.5 rounded bg-red-600 text-amber-100 border border-amber-300">
                      {BOVENSPEL_PAYOUTS.star}
                    </span>
                  </div>
                </div>

                {/* Bottom Right Cobalt-Blue Column + Orange-Red Score Stack */}
                <div className="grid grid-cols-[52px_1fr] gap-1.5 items-stretch">
                  <div className="flex flex-col justify-between gap-1">
                    {RIGHT_BLUE_ROWS.map(({ sym, prize }) => {
                      const lit = isBoven && highlightedSymbol === sym;
                      return (
                        <div
                          key={sym}
                          className={`flex-1 flex items-center justify-center rounded-md border-2 font-led font-extrabold text-xs sm:text-sm ${
                            lit
                              ? 'bg-yellow-300 text-zinc-950 border-white shadow-[0_0_10px_rgba(253,224,71,0.9)]'
                              : 'bg-gradient-to-b from-orange-500 to-red-700 text-amber-100 border-zinc-900'
                          }`}
                        >
                          {prize}
                        </div>
                      );
                    })}
                  </div>

                  <div className="rounded-xl bg-gradient-to-b from-blue-600 to-blue-800 border-2 border-zinc-900 p-1.5 space-y-1 shadow-inner">
                    {RIGHT_BLUE_ROWS.map(({ sym }) => {
                      const lit = isBoven && highlightedSymbol === sym;
                      return (
                        <div
                          key={sym}
                          className={`flex items-center justify-around rounded-md py-0.5 px-1 ${
                            lit ? 'bg-amber-300/40 ring-1 ring-amber-200' : 'bg-blue-950/35'
                          }`}
                        >
                          <SymbolIcon symbol={sym} className="w-5 h-5 sm:w-6 sm:h-6" />
                          <SymbolIcon symbol={sym} className="w-5 h-5 sm:w-6 sm:h-6" />
                          <SymbolIcon symbol={sym} className="w-5 h-5 sm:w-6 sm:h-6" />
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Iconic Red Ribbon Callout matching illustration bottom-right */}
                <div className="rounded-lg bg-gradient-to-r from-red-700 via-red-600 to-red-800 border-2 border-zinc-900 px-3 py-1.5 text-center shadow-md">
                  <div className="font-display italic font-extrabold text-sm text-amber-200 leading-tight">
                    Maximaal 200 Punten
                  </div>
                  <div className="text-[11px] font-medium text-red-100">
                    27× Criss-Cross · Bovenste Wiel Actief
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
