interface SevenSegmentProps {
  value: number;
  digits?: number;
  color?: 'red' | 'cyan' | 'amber';
  size?: 'sm' | 'md' | 'lg';
  label?: string;
}

const SEGMENT_MAP: Record<string, boolean[]> = {
  // a, b, c, d, e, f, g
  '0': [true, true, true, true, true, true, false],
  '1': [false, true, true, false, false, false, false],
  '2': [true, true, false, true, true, false, true],
  '3': [true, true, true, true, false, false, true],
  '4': [false, true, true, false, false, true, true],
  '5': [true, false, true, true, false, true, true],
  '6': [true, false, true, true, true, true, true],
  '7': [true, true, true, false, false, false, false],
  '8': [true, true, true, true, true, true, true],
  '9': [true, true, true, true, false, true, true],
  '-': [false, false, false, false, false, false, true],
  ' ': [false, false, false, false, false, false, false],
};

function SegmentDigit({
  char,
  onColor,
  offColor,
  glow,
  width,
  height,
}: {
  char: string;
  onColor: string;
  offColor: string;
  glow: string;
  width: number;
  height: number;
}) {
  const segs = SEGMENT_MAP[char] ?? SEGMENT_MAP[' '];

  const renderSeg = (active: boolean, d: string) => (
    <path
      d={d}
      fill={active ? onColor : offColor}
      style={active ? { filter: `drop-shadow(0 0 3px ${glow})` } : undefined}
    />
  );

  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 24 40"
      aria-hidden="true"
      className="shrink-0"
    >
      {/* a - top */}
      {renderSeg(segs[0], 'M5 2 L19 2 L16.5 5.5 L7.5 5.5 Z')}
      {/* b - top right */}
      {renderSeg(segs[1], 'M20 3 L22 5.5 L21 18 L18.5 19.5 L17 17 L18 5.5 Z')}
      {/* c - bottom right */}
      {renderSeg(segs[2], 'M18.5 20.5 L21 22 L20 34.5 L17.5 37 L16 34.5 L17 23 Z')}
      {/* d - bottom */}
      {renderSeg(segs[3], 'M6.5 34.5 L15.5 34.5 L17 38 L4 38 Z')}
      {/* e - bottom left */}
      {renderSeg(segs[4], 'M4 22 L6.5 20.5 L7.5 23 L6.5 34.5 L4 37 L2.5 34.5 Z')}
      {/* f - top left */}
      {renderSeg(segs[5], 'M5.5 3 L7.5 5.5 L6.5 17 L4.5 19.5 L2.5 18 L3.5 5.5 Z')}
      {/* g - middle */}
      {renderSeg(segs[6], 'M5.5 20 L7.8 18 L16.2 18 L18 20 L16 22 L7.5 22 Z')}
    </svg>
  );
}

export function SevenSegment({
  value,
  digits = 3,
  color = 'red',
  size = 'md',
  label,
}: SevenSegmentProps) {
  const clamped = Math.max(0, Math.floor(value));
  const rawStr = String(clamped);
  const displayStr =
    rawStr.length > digits
      ? rawStr.slice(-digits)
      : rawStr.padStart(digits, ' ');

  const palette = {
    red: {
      on: '#ff2b2b',
      off: '#3a0909',
      glow: 'rgba(255, 43, 43, 0.85)',
      bg: 'bg-[#120405]',
      border: 'border-red-950/90',
    },
    cyan: {
      on: '#38bdf8',
      off: '#0a2536',
      glow: 'rgba(56, 189, 248, 0.8)',
      bg: 'bg-[#031018]',
      border: 'border-sky-950/90',
    },
    amber: {
      on: '#fbbf24',
      off: '#2f1e05',
      glow: 'rgba(251, 191, 36, 0.8)',
      bg: 'bg-[#140d03]',
      border: 'border-amber-950/90',
    },
  }[color];

  const dims = {
    sm: { w: 14, h: 24, pad: 'px-2 py-1' },
    md: { w: 18, h: 30, pad: 'px-2.5 py-1.5' },
    lg: { w: 26, h: 42, pad: 'px-3.5 py-2' },
  }[size];

  return (
    <div
      className={`inline-flex items-center justify-center rounded border-2 ${palette.bg} ${palette.border} ${dims.pad} shadow-[inset_0_2px_8px_rgba(0,0,0,0.95)]`}
      role="status"
      aria-label={label ? `${label}: ${clamped}` : String(clamped)}
    >
      <div className="flex items-center gap-1">
        {displayStr.split('').map((ch, idx) => (
          <SegmentDigit
            key={idx}
            char={ch}
            onColor={palette.on}
            offColor={palette.off}
            glow={palette.glow}
            width={dims.w}
            height={dims.h}
          />
        ))}
      </div>
    </div>
  );
}
