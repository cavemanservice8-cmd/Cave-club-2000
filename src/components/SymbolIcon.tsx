import type { SymbolId } from '../game/types';

interface SymbolIconProps {
  symbol: SymbolId;
  className?: string;
}

export function SymbolIcon({ symbol, className = 'w-12 h-12' }: SymbolIconProps) {
  switch (symbol) {
    case 'cherry':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-label="Kersen">
          {/* Stems */}
          <path
            d="M22 36 C24 22, 32 14, 38 10 M43 38 C40 24, 38 16, 38 10"
            fill="none"
            stroke="#15803d"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          {/* Leaf */}
          <path
            d="M38 10 C45 8, 52 12, 50 18 C44 19, 39 15, 38 10 Z"
            fill="#22c55e"
            stroke="#14532d"
            strokeWidth="2"
          />
          {/* Left Cherry */}
          <circle cx="21" cy="43" r="12" fill="#dc2626" stroke="#7f1d1d" strokeWidth="2.4" />
          <ellipse cx="17" cy="38" rx="3.5" ry="2.2" transform="rotate(-25 17 38)" fill="#fca5a5" opacity="0.85" />
          {/* Right Cherry */}
          <circle cx="43" cy="45" r="12" fill="#ef4444" stroke="#7f1d1d" strokeWidth="2.4" />
          <ellipse cx="39" cy="40" rx="3.5" ry="2.2" transform="rotate(-25 39 40)" fill="#fecaca" opacity="0.85" />
        </svg>
      );

    case 'lemon':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-label="Citroen">
          <path
            d="M12 36 C12 22, 24 14, 36 14 C48 14, 54 22, 54 32 C54 44, 42 52, 28 52 C18 52, 12 45, 12 36 Z"
            fill="#facc15"
            stroke="#a16207"
            strokeWidth="2.5"
          />
          <circle cx="11" cy="36" r="3" fill="#eab308" stroke="#a16207" strokeWidth="1.8" />
          <circle cx="54" cy="30" r="3" fill="#eab308" stroke="#a16207" strokeWidth="1.8" />
          <path
            d="M36 14 C40 6, 51 6, 51 14 C46 17, 40 16, 36 14 Z"
            fill="#22c55e"
            stroke="#14532d"
            strokeWidth="2"
          />
          <ellipse cx="28" cy="24" rx="8" ry="3.2" transform="rotate(-18 28 24)" fill="#fef9c3" opacity="0.85" />
        </svg>
      );

    case 'orange':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-label="Sinaasappel">
          <circle cx="32" cy="35" r="20" fill="#f97316" stroke="#9a3412" strokeWidth="2.6" />
          {/* Leaf */}
          <path
            d="M32 15 C37 7, 48 8, 48 15 C42 18, 36 18, 32 15 Z"
            fill="#22c55e"
            stroke="#14532d"
            strokeWidth="2"
          />
          <path d="M32 15 L32 10" stroke="#78350f" strokeWidth="3" strokeLinecap="round" />
          {/* Highlight & dimples */}
          <ellipse cx="23" cy="26" rx="5.5" ry="3" transform="rotate(-32 23 26)" fill="#fed7aa" opacity="0.8" />
          <circle cx="39" cy="31" r="1.3" fill="#c2410c" opacity="0.65" />
          <circle cx="43" cy="38" r="1.3" fill="#c2410c" opacity="0.65" />
          <circle cx="36" cy="43" r="1.3" fill="#c2410c" opacity="0.65" />
        </svg>
      );

    case 'plum':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-label="Pruim">
          <path d="M32 15 L35 7" stroke="#713f12" strokeWidth="3" strokeLinecap="round" />
          <path
            d="M34 11 C42 7, 49 10, 47 16 C41 17, 36 15, 34 11 Z"
            fill="#22c55e"
            stroke="#14532d"
            strokeWidth="1.8"
          />
          <ellipse cx="32" cy="36" rx="18" ry="20" fill="#7e22ce" stroke="#3b0764" strokeWidth="2.6" />
          <path
            d="M32 17 C36 27, 36 45, 32 55"
            fill="none"
            stroke="#581c87"
            strokeWidth="2.2"
          />
          <ellipse cx="22" cy="27" rx="4.5" ry="7.5" transform="rotate(-15 22 27)" fill="#d8b4fe" opacity="0.55" />
        </svg>
      );

    case 'grape':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-label="Druiven">
          <path d="M32 14 L32 7" stroke="#713f12" strokeWidth="3" strokeLinecap="round" />
          <path
            d="M32 12 C38 7, 47 9, 46 15 C40 17, 35 16, 32 12 Z"
            fill="#22c55e"
            stroke="#14532d"
            strokeWidth="1.8"
          />
          {/* Grape cluster */}
          <g fill="#4f46e5" stroke="#1e1b4b" strokeWidth="2">
            <circle cx="22" cy="24" r="7" />
            <circle cx="32" cy="24" r="7" />
            <circle cx="42" cy="24" r="7" />
            <circle cx="26" cy="34" r="7" />
            <circle cx="38" cy="34" r="7" />
            <circle cx="32" cy="44" r="7" />
          </g>
          {/* Specular highlights */}
          <g fill="#a5b4fc" opacity="0.75">
            <circle cx="20" cy="21" r="2" />
            <circle cx="30" cy="21" r="2" />
            <circle cx="40" cy="21" r="2" />
            <circle cx="24" cy="31" r="2" />
            <circle cx="36" cy="31" r="2" />
            <circle cx="30" cy="41" r="2" />
          </g>
        </svg>
      );

    case 'melon':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-label="Meloen">
          <path
            d="M10 34 C10 49, 21 55, 32 55 C43 55, 54 49, 54 34 Z"
            fill="#16a34a"
            stroke="#052e16"
            strokeWidth="2.5"
          />
          <path
            d="M13 34 C14 45, 22 50, 32 50 C42 50, 50 45, 51 34 Z"
            fill="#bbf7d0"
          />
          <path
            d="M15 34 C16 43, 23 47, 32 47 C41 47, 48 43, 49 34 Z"
            fill="#ef4444"
          />
          {/* Top melon wedge back */}
          <path
            d="M10 34 L54 34 L48 24 L16 24 Z"
            fill="#f87171"
            stroke="#991b1b"
            strokeWidth="1.8"
          />
          {/* Seeds */}
          <g fill="#18181b">
            <ellipse cx="24" cy="39" rx="1.4" ry="2.2" />
            <ellipse cx="32" cy="41" rx="1.4" ry="2.2" />
            <ellipse cx="40" cy="39" rx="1.4" ry="2.2" />
            <ellipse cx="28" cy="29" rx="1.3" ry="1.9" />
            <ellipse cx="36" cy="29" rx="1.3" ry="1.9" />
          </g>
        </svg>
      );

    case 'bell':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-label="Bel">
          <circle cx="32" cy="11" r="4" fill="#fbbf24" stroke="#78350f" strokeWidth="2" />
          <path
            d="M18 39 C18 22, 22 14, 32 14 C42 14, 46 22, 46 39 L52 47 L12 47 Z"
            fill="url(#bellGold)"
            stroke="#78350f"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <ellipse cx="32" cy="50" rx="5.5" ry="4.5" fill="#b45309" stroke="#78350f" strokeWidth="2" />
          <path d="M23 23 C22 29, 21 35, 19 41" fill="none" stroke="#fef3c7" strokeWidth="2.8" strokeLinecap="round" opacity="0.85" />
          <defs>
            <linearGradient id="bellGold" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fef08a" />
              <stop offset="50%" stopColor="#f59e0b" />
              <stop offset="100%" stopColor="#b45309" />
            </linearGradient>
          </defs>
        </svg>
      );

    case 'star':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-label="Ster">
          <polygon
            points="32,7 39,23 57,24 43,36 47,54 32,44 17,54 21,36 7,24 25,23"
            fill="url(#starGrad)"
            stroke="#7f1d1d"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <polygon
            points="32,14 36.5,25 48,26 39,34 42,46 32,39 22,46 25,34 16,26 27.5,25"
            fill="#fde047"
            opacity="0.7"
          />
          <defs>
            <linearGradient id="starGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ef4444" />
              <stop offset="100%" stopColor="#b91c1c" />
            </linearGradient>
          </defs>
        </svg>
      );

    case 'club':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-label="Club 2000">
          <rect
            x="4"
            y="8"
            width="56"
            height="48"
            rx="8"
            fill="#052e16"
            stroke="#10b981"
            strokeWidth="2.5"
          />
          <path
            d="M6 34 L58 34"
            stroke="#10b981"
            strokeWidth="1"
            opacity="0.35"
          />
          <path
            d="M6 42 L58 42"
            stroke="#10b981"
            strokeWidth="1"
            opacity="0.35"
          />
          <text
            x="32"
            y="28"
            textAnchor="middle"
            fill="#34d399"
            fontSize="16"
            fontWeight="900"
            fontStyle="italic"
            fontFamily="Barlow Condensed, sans-serif"
            letterSpacing="0.5"
          >
            CLUB
          </text>
          <rect x="10" y="33" width="44" height="17" rx="3" fill="#dc2626" stroke="#fbbf24" strokeWidth="1.5" />
          <text
            x="32"
            y="46.5"
            textAnchor="middle"
            fill="#fef08a"
            fontSize="14"
            fontWeight="900"
            fontFamily="Barlow Condensed, sans-serif"
            letterSpacing="1"
          >
            2000
          </text>
        </svg>
      );
  }
}
