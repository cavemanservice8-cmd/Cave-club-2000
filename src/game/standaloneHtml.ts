export function generateStandaloneHtml(): string {
  return `<!DOCTYPE html>
<html lang="nl">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>Club 2000 Fruitautomaat</title>
<style>
  :root {
    --bg: #07080c;
    --cabinet: #0c0d11;
    --panel: #121620;
    --border: #3f3f46;
    --amber: #fbbf24;
    --emerald: #34d399;
    --red: #ef4444;
    --sky: #38bdf8;
  }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    background: radial-gradient(circle at top, #151923 0%, #07080c 68%);
    color: #f4f4f5;
    font-family: system-ui, -apple-system, Segoe UI, Roboto, sans-serif;
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 16px 12px 36px;
  }
  .topbar {
    width: 100%;
    max-width: 960px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 12px;
    margin-bottom: 12px;
    flex-wrap: wrap;
  }
  .topbar-title { font-weight: 800; font-size: 18px; letter-spacing: 0.04em; color: #e4e4e7; }
  .topbar-actions { display: flex; gap: 8px; }
  .util-btn {
    background: #18181b;
    color: #e4e4e7;
    border: 1px solid #3f3f46;
    border-radius: 8px;
    padding: 8px 14px;
    font-size: 13px;
    font-weight: 600;
    cursor: pointer;
  }
  .util-btn:hover { background: #27272a; }
  .cabinet {
    width: 100%;
    max-width: 960px;
    background: var(--cabinet);
    border: 3px solid #52525b;
    border-radius: 18px;
    overflow: hidden;
    box-shadow: 0 28px 70px rgba(0,0,0,0.85);
  }
  .grid-bg {
    background:
      radial-gradient(ellipse at 50% 0%, rgba(16,185,129,0.2), transparent 70%),
      repeating-linear-gradient(to bottom, rgba(16,185,129,0.3) 0 1px, transparent 1px 9px),
      repeating-linear-gradient(90deg, rgba(16,185,129,0.22) 0 1px, transparent 1px 22px),
      #030605;
  }
  .marquee {
    padding: 12px 20px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-bottom: 4px solid #27272a;
  }
  .logo { display: flex; align-items: baseline; gap: 8px; }
  .logo-club {
    font-size: 38px; font-weight: 900; font-style: italic; color: #34d399;
    text-shadow: 0 0 12px rgba(52,211,153,0.75), 2px 3px 0 #022c22;
  }
  .logo-2000 {
    font-size: 46px; font-weight: 900; color: #f97316; letter-spacing: 2px;
    text-shadow: 0 0 14px rgba(249,115,22,0.8), 0 3px 0 #7c2d12;
  }
  .mode-badge {
    padding: 6px 12px;
    border-radius: 6px;
    font-size: 13px;
    font-weight: 800;
    border: 1px solid #3f3f46;
    background: #18181b;
    color: #a1a1aa;
  }
  .mode-badge.boven {
    background: #fbbf24;
    color: #09090b;
    border-color: #fef08a;
    box-shadow: 0 0 16px rgba(251,191,36,0.85);
  }
  .upper {
    padding: 16px;
    background: linear-gradient(180deg, #131722 0%, #0a0c10 100%);
    display: grid;
    grid-template-columns: 1fr 270px 1fr;
    gap: 14px;
    align-items: center;
  }
  @media (max-width: 820px) {
    .upper { grid-template-columns: 1fr; }
  }
  .paybox {
    background: rgba(13, 16, 23, 0.9);
    border: 1px solid #27272a;
    border-radius: 10px;
    padding: 10px;
  }
  .paybox-title {
    font-size: 12px; font-weight: 800; color: #fbbf24; letter-spacing: 0.05em;
    border-bottom: 1px solid #27272a; padding-bottom: 6px; margin-bottom: 8px;
    display: flex; justify-content: space-between;
  }
  .payrow {
    display: flex; justify-content: space-between; align-items: center;
    padding: 3px 6px; border-radius: 5px; margin-bottom: 4px; background: rgba(24,24,27,0.75);
    font-size: 12px;
  }
  .payrow-syms { display: flex; gap: 4px; align-items: center; }
  .payrow-val {
    font-family: ui-monospace, monospace; font-weight: 800;
    background: #451a03; color: #fde68a; border: 1px solid #92400e;
    padding: 2px 8px; border-radius: 4px; min-width: 44px; text-align: center;
  }
  .wheel-col { display: flex; flex-direction: column; align-items: center; }
  .club-meter-box {
    margin-top: -10px;
    display: flex; flex-direction: column; align-items: center;
  }
  .club-label { color: #f87171; font-weight: 800; font-style: italic; font-size: 14px; margin-bottom: 4px; }
  .led {
    font-family: ui-monospace, monospace;
    font-weight: 800;
    font-variant-numeric: tabular-nums;
    background: #090304;
    border: 2px solid #450a0a;
    border-radius: 6px;
    padding: 4px 14px;
    letter-spacing: 4px;
    box-shadow: inset 0 2px 8px rgba(0,0,0,0.95);
  }
  .led-red { color: #ff2b2b; font-size: 32px; text-shadow: 0 0 10px rgba(255,43,43,0.85); }
  .led-cyan { color: #38bdf8; font-size: 26px; background: #031018; border-color: #0c4a6e; text-shadow: 0 0 8px rgba(56,189,248,0.8); }
  .led-amber { color: #fbbf24; font-size: 26px; background: #140d03; border-color: #78350f; text-shadow: 0 0 8px rgba(251,191,36,0.8); }
  .subnote { font-size: 11px; color: #a1a1aa; margin-top: 5px; }
  .chrome-bar { height: 10px; background: linear-gradient(180deg, #a1a1aa, #3f3f46, #18181b); }
  .lower {
    padding: 16px;
    background: linear-gradient(180deg, #14171f 0%, #0b0d12 100%);
    display: grid;
    grid-template-columns: 1.35fr 1fr;
    gap: 14px;
  }
  @media (max-width: 820px) {
    .lower { grid-template-columns: 1fr; }
  }
  .reel-frame {
    position: relative;
    background: #0e1015;
    border: 2px solid #3f3f46;
    border-radius: 12px;
    padding: 10px;
  }
  .reel-frame.boven { border-color: rgba(251,191,36,0.7); background: #17130a; }
  .winline-bar {
    position: absolute; left: 4px; right: 4px; top: 50%; transform: translateY(-50%);
    height: 66px; border-top: 2px solid rgba(239,68,68,0.85); border-bottom: 2px solid rgba(239,68,68,0.85);
    background: rgba(239,68,68,0.07); pointer-events: none; z-index: 5;
  }
  .reels { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; position: relative; z-index: 2; }
  .reel {
    height: 198px;
    border-radius: 8px;
    border: 2px solid #18181b;
    background: linear-gradient(90deg, #e5dec9, #fffdf5 18%, #fffef9 50%, #fffdf5 82%, #dcd3ba);
    overflow: hidden;
    position: relative;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }
  .reel.held { border-color: #ef4444; box-shadow: 0 0 14px rgba(239,68,68,0.65); }
  .cell {
    height: 66px;
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
  }
  .cell.lit { background: rgba(251,191,36,0.35); outline: 2px solid #f59e0b; outline-offset: -3px; }
  .hold-tag {
    position: absolute; top: 5px; left: 50%; transform: translateX(-50%);
    background: #dc2626; color: #fff; font-size: 11px; font-weight: 800;
    padding: 2px 8px; border-radius: 4px; border: 1px solid #fecaca; z-index: 8;
  }
  @keyframes spinLoop {
    0% { transform: translateY(0); }
    100% { transform: translateY(-50%); }
  }
  .spinning-strip { animation: spinLoop 0.16s linear infinite; }
  .right-desk {
    background: #0e1118; border: 1px solid #27272a; border-radius: 12px; padding: 12px;
    display: flex; flex-direction: column; justify-content: space-between; gap: 12px;
  }
  .meters-row { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
  .meter-card {
    background: #090a0f; border: 1px solid #27272a; border-radius: 8px; padding: 8px;
    display: flex; flex-direction: column; align-items: center; gap: 4px;
  }
  .meter-label { font-size: 11px; font-weight: 800; letter-spacing: 0.06em; color: #7dd3fc; }
  .red-wedge {
    background: linear-gradient(135deg, #991b1b, #450a0a);
    border: 1px solid #7f1d1d; border-radius: 8px; padding: 12px;
    font-size: 12px; color: #fee2e2; line-height: 1.4;
  }
  .status-bar {
    background: #090a0f; border: 1px solid #27272a; border-radius: 8px;
    padding: 10px 12px; font-size: 13px; font-weight: 600; min-height: 44px;
    display: flex; justify-content: space-between; align-items: center;
  }
  .onder-pay {
    margin-top: 10px;
    display: grid; grid-template-columns: repeat(5, 1fr); gap: 5px;
  }
  .onder-item {
    background: #141720; border: 1px solid #27272a; border-radius: 5px;
    padding: 4px 6px; display: flex; justify-content: space-between; align-items: center;
    font-size: 11px;
  }
  .controls {
    background: #090a0d; border-top: 2px solid #27272a; padding: 14px 16px;
    display: grid; grid-template-columns: repeat(7, 1fr); gap: 8px;
  }
  @media (max-width: 720px) {
    .controls { grid-template-columns: repeat(3, 1fr); }
    .btn-start { grid-column: span 3; }
  }
  .arc-btn {
    min-height: 48px; border-radius: 6px; border: 2px solid #3f3f46;
    background: #18181b; color: #71717a; font-weight: 800; font-size: 13px;
    cursor: pointer; transition: filter 0.15s, transform 0.1s;
  }
  .arc-btn:disabled { opacity: 0.5; cursor: not-allowed; }
  .arc-btn.on-amber { background: linear-gradient(#fbbf24, #d97706); border-color: #fef08a; color: #09090b; box-shadow: 0 0 14px rgba(251,191,36,0.7); }
  .arc-btn.on-red { background: linear-gradient(#ef4444, #b91c1c); border-color: #fecaca; color: #fff; box-shadow: 0 0 12px rgba(239,68,68,0.75); }
  .arc-btn.on-red-soft { background: linear-gradient(#7f1d1d, #450a0a); border-color: #ef4444; color: #fee2e2; }
  .arc-btn.on-green { background: linear-gradient(#34d399, #059669); border-color: #a7f3d0; color: #052e16; box-shadow: 0 0 14px rgba(52,211,153,0.75); }
  .arc-btn.on-blue { background: linear-gradient(#38bdf8, #0284c7); border-color: #bae6fd; color: #082f49; box-shadow: 0 0 14px rgba(56,189,248,0.7); }
  .arc-btn.on-blue-soft { background: linear-gradient(#0c4a6e, #082f49); border-color: #38bdf8; color: #e0f2fe; }
  .belly {
    display: grid; grid-template-columns: 1.4fr 1fr; height: 64px; border-top: 2px solid #27272a;
  }
  .coin-tray {
    background: #050507; display: flex; align-items: center; justify-content: center;
    color: #52525b; font-size: 12px; font-weight: 700; letter-spacing: 0.14em;
    border-left: 2px solid #27272a;
  }
</style>
</head>
<body>
  <div class="topbar">
    <div class="topbar-title">Club 2000 Fruitautomaat · Gratis Spelen</div>
    <div class="topbar-actions">
      <button id="muteBtn" class="util-btn">Geluid: Aan</button>
      <button id="resetBtn" class="util-btn">Opnieuw (100 Credits)</button>
    </div>
  </div>

  <div class="cabinet">
    <div class="marquee grid-bg">
      <div class="logo">
        <span class="logo-club">Club</span>
        <span class="logo-2000">2000</span>
      </div>
      <div id="modeBadge" class="mode-badge">ONDERSPEL · INZET 1</div>
    </div>

    <div class="upper">
      <div class="paybox">
        <div class="paybox-title"><span>BOVENSPEL CRISS-CROSS</span><span>3× OP ROLLEN</span></div>
        <div id="bovenLeftTable"></div>
      </div>

      <div class="wheel-col">
        <svg id="wheelSvg" viewBox="0 0 280 226" width="265" height="214"></svg>
        <div class="club-meter-box">
          <div class="club-label">Club Meter</div>
          <div id="clubLed" class="led led-red">000</div>
          <div class="subnote">Maximaal 200 Punten</div>
        </div>
      </div>

      <div class="paybox">
        <div class="paybox-title"><span>MYSTERY &amp; STER</span><span>WIEL PRIJZEN</span></div>
        <div id="bovenRightTable"></div>
      </div>
    </div>

    <div class="chrome-bar"></div>

    <div class="lower">
      <div>
        <div id="reelFrame" class="reel-frame">
          <div id="winlineBar" class="winline-bar"></div>
          <div id="reelsContainer" class="reels"></div>
        </div>
        <div id="onderPayTable" class="onder-pay"></div>
      </div>

      <div class="right-desk">
        <div class="meters-row">
          <div class="meter-card">
            <div class="meter-label">CREDITS</div>
            <div id="creditsLed" class="led led-cyan">0100</div>
          </div>
          <div class="meter-card">
            <div class="meter-label" style="color:#fcd34d;">GEWONNEN</div>
            <div id="winLed" class="led led-amber">000</div>
          </div>
        </div>

        <div class="red-wedge">
          <div style="font-weight:800;color:#fde68a;font-size:14px;margin-bottom:4px;">NAAR CLUB-METER</div>
          Win in het Onderspel en verplaats punten naar de Club-meter (max 200). Speel daarna Bovenspel met inzet 4 voor Criss-Cross winsten en het Mystery Prijzenwiel!
        </div>

        <div class="status-bar">
          <span id="statusText">Welkom! Druk op START om te spelen.</span>
          <span id="betText" style="color:#a1a1aa;font-family:monospace;">Inzet: 1</span>
        </div>
      </div>
    </div>

    <div class="controls">
      <button id="btnInzet" class="arc-btn">INZET 1</button>
      <button id="btnHold0" class="arc-btn">HOLD 1</button>
      <button id="btnHold1" class="arc-btn">HOLD 2</button>
      <button id="btnHold2" class="arc-btn">HOLD 3</button>
      <button id="btnToClub" class="arc-btn">NAAR CLUB</button>
      <button id="btnCollect" class="arc-btn">COLLECT</button>
      <button id="btnStart" class="arc-btn btn-start on-amber">START</button>
    </div>

    <div class="belly">
      <div class="grid-bg" style="display:flex;align-items:center;justify-content:center;gap:8px;">
        <span class="logo-club" style="font-size:26px;">Club</span>
        <span class="logo-2000" style="font-size:30px;">2000</span>
      </div>
      <div class="coin-tray">UITBETAALBAK</div>
    </div>
  </div>

<script>
(() => {
  const STRIPS = [
    ['cherry','lemon','orange','club','plum','cherry','grape','lemon','melon','orange','cherry','bell','plum','lemon','club','orange','grape','cherry','star','melon','plum','orange','lemon','bell'],
    ['lemon','cherry','plum','orange','club','grape','cherry','melon','lemon','bell','orange','cherry','plum','star','lemon','club','orange','cherry','grape','melon','lemon','plum','bell','orange'],
    ['orange','lemon','cherry','plum','club','lemon','melon','cherry','grape','orange','bell','lemon','cherry','plum','star','club','orange','grape','lemon','melon','cherry','bell','plum','orange']
  ];
  const ONDER_PAY = { club: 100, star: 40, bell: 20, melon: 20, grape: 16, plum: 12, orange: 8, lemon: 4, cherry: 4 };
  const BOVEN_PAY = { star: 100, bell: 100, melon: 80, grape: 40, plum: 40, orange: 20, lemon: 20, cherry: 10 };
  const NAMES = { cherry:'Kersen', lemon:'Citroen', orange:'Sinaasappel', plum:'Pruim', grape:'Druiven', melon:'Meloen', bell:'Bel', star:'Ster', club:'Club 2000' };
  const WHEEL_VALS = [10,10,20,20,40,100,100,40,20,20,10,10];

  function symSvg(sym, size) {
    const s = size || 48;
    const svgs = {
      cherry: '<svg width="'+s+'" height="'+s+'" viewBox="0 0 64 64"><path d="M22 36 C24 22,32 14,38 10 M43 38 C40 24,38 16,38 10" fill="none" stroke="#15803d" stroke-width="3.5" stroke-linecap="round"/><path d="M38 10 C45 8,52 12,50 18 C44 19,39 15,38 10 Z" fill="#22c55e" stroke="#14532d" stroke-width="2"/><circle cx="21" cy="43" r="12" fill="#dc2626" stroke="#7f1d1d" stroke-width="2.4"/><circle cx="43" cy="45" r="12" fill="#ef4444" stroke="#7f1d1d" stroke-width="2.4"/></svg>',
      lemon: '<svg width="'+s+'" height="'+s+'" viewBox="0 0 64 64"><path d="M12 36 C12 22,24 14,36 14 C48 14,54 22,54 32 C54 44,42 52,28 52 C18 52,12 45,12 36 Z" fill="#facc15" stroke="#a16207" stroke-width="2.5"/><path d="M36 14 C40 6,51 6,51 14 C46 17,40 16,36 14 Z" fill="#22c55e" stroke="#14532d" stroke-width="2"/></svg>',
      orange: '<svg width="'+s+'" height="'+s+'" viewBox="0 0 64 64"><circle cx="32" cy="35" r="20" fill="#f97316" stroke="#9a3412" stroke-width="2.6"/><path d="M32 15 C37 7,48 8,48 15 C42 18,36 18,32 15 Z" fill="#22c55e" stroke="#14532d" stroke-width="2"/></svg>',
      plum: '<svg width="'+s+'" height="'+s+'" viewBox="0 0 64 64"><path d="M34 11 C42 7,49 10,47 16 C41 17,36 15,34 11 Z" fill="#22c55e" stroke="#14532d" stroke-width="1.8"/><ellipse cx="32" cy="36" rx="18" ry="20" fill="#7e22ce" stroke="#3b0764" stroke-width="2.6"/></svg>',
      grape: '<svg width="'+s+'" height="'+s+'" viewBox="0 0 64 64"><path d="M32 12 C38 7,47 9,46 15 C40 17,35 16,32 12 Z" fill="#22c55e" stroke="#14532d" stroke-width="1.8"/><g fill="#4f46e5" stroke="#1e1b4b" stroke-width="2"><circle cx="22" cy="24" r="7"/><circle cx="32" cy="24" r="7"/><circle cx="42" cy="24" r="7"/><circle cx="26" cy="34" r="7"/><circle cx="38" cy="34" r="7"/><circle cx="32" cy="44" r="7"/></g></svg>',
      melon: '<svg width="'+s+'" height="'+s+'" viewBox="0 0 64 64"><path d="M10 34 C10 49,21 55,32 55 C43 55,54 49,54 34 Z" fill="#16a34a" stroke="#052e16" stroke-width="2.5"/><path d="M15 34 C16 43,23 47,32 47 C41 47,48 43,49 34 Z" fill="#ef4444"/><path d="M10 34 L54 34 L48 24 L16 24 Z" fill="#f87171" stroke="#991b1b" stroke-width="1.8"/></svg>',
      bell: '<svg width="'+s+'" height="'+s+'" viewBox="0 0 64 64"><circle cx="32" cy="11" r="4" fill="#fbbf24" stroke="#78350f" stroke-width="2"/><path d="M18 39 C18 22,22 14,32 14 C42 14,46 22,46 39 L52 47 L12 47 Z" fill="#f59e0b" stroke="#78350f" stroke-width="2.5"/><ellipse cx="32" cy="50" rx="5" ry="4" fill="#b45309"/></svg>',
      star: '<svg width="'+s+'" height="'+s+'" viewBox="0 0 64 64"><polygon points="32,7 39,23 57,24 43,36 47,54 32,44 17,54 21,36 7,24 25,23" fill="#ef4444" stroke="#7f1d1d" stroke-width="2.5"/><polygon points="32,14 36.5,25 48,26 39,34 42,46 32,39 22,46 25,34 16,26 27.5,25" fill="#fde047" opacity="0.75"/></svg>',
      club: '<svg width="'+s+'" height="'+s+'" viewBox="0 0 64 64"><rect x="4" y="8" width="56" height="48" rx="8" fill="#052e16" stroke="#10b981" stroke-width="2.5"/><text x="32" y="28" text-anchor="middle" fill="#34d399" font-size="15" font-weight="900" font-style="italic">CLUB</text><rect x="10" y="33" width="44" height="17" rx="3" fill="#dc2626" stroke="#fbbf24" stroke-width="1.5"/><text x="32" y="46" text-anchor="middle" fill="#fef08a" font-size="13" font-weight="900">2000</text></svg>'
    };
    return svgs[sym] || '';
  }

  let audioCtx = null, muted = false;
  function beep(freq, dur, type='square', vol=0.06, delay=0, endFreq) {
    if (muted) return;
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const t = audioCtx.currentTime + delay;
    const o = audioCtx.createOscillator(), g = audioCtx.createGain();
    o.type = type; o.frequency.setValueAtTime(freq, t);
    if (endFreq) o.frequency.exponentialRampToValueAtTime(endFreq, t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(vol, t + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(audioCtx.destination);
    o.start(t); o.stop(t + dur + 0.02);
  }

  const state = {
    credits: 100,
    clubMeter: 0,
    pendingWin: 0,
    mode: 'onderspel',
    busy: false,
    stops: [0, 1, 2],
    spinning: [false, false, false],
    held: [false, false, false],
    canHold: false,
    highlights: [],
    activeWheelSeg: null,
    wheelDot: 0,
    status: 'Welkom! Druk op START om te spelen.'
  };

  function getWindow(r) {
    const st = STRIPS[r], n = st.length, idx = state.stops[r];
    return [st[(idx - 1 + n) % n], st[idx], st[(idx + 1) % n]];
  }

  function renderTables() {
    const leftKeys = ['bell','melon','grape','plum','orange','lemon','cherry'];
    document.getElementById('bovenLeftTable').innerHTML = leftKeys.map(k =>
      '<div class="payrow"><div class="payrow-syms">' + symSvg(k,22) + symSvg(k,22) + symSvg(k,22) + '</div><div class="payrow-val">' + BOVEN_PAY[k] + '</div></div>'
    ).join('');
    document.getElementById('bovenRightTable').innerHTML =
      '<div class="payrow"><div class="payrow-syms">' + symSvg('star',22) + symSvg('star',22) + symSvg('star',22) + '</div><div class="payrow-val">100</div></div>' +
      '<div class="payrow"><div class="payrow-syms">' + symSvg('club',22) + symSvg('club',22) + symSvg('club',22) + '</div><div class="payrow-val" style="background:#064e3b;color:#6ee7b7;border-color:#10b981;">20-100</div></div>' +
      '<div class="payrow"><div class="payrow-syms">' + symSvg('club',22) + symSvg('club',22) + '</div><div class="payrow-val" style="background:#451a03;color:#fcd34d;">10-100</div></div>' +
      '<p style="font-size:11px;color:#a1a1aa;margin-top:8px;line-height:1.35;">In Bovenspel tellen vruchten Criss-Cross op alle 27 lijnen. 2 of 3 Club-symbolen starten het prijzenwiel.</p>';

    const onderItems = [['club',3,100],['star',3,40],['bell',3,20],['melon',3,20],['grape',3,16],['plum',3,12],['orange',3,8],['lemon',3,4],['cherry',3,4],['cherry',2,4]];
    document.getElementById('onderPayTable').innerHTML = onderItems.map(([s,c,p]) =>
      '<div class="onder-item"><span style="display:flex;align-items:center;gap:3px;">' + symSvg(s,16) + c + '×</span><strong style="color:#fcd34d;">' + p + '</strong></div>'
    ).join('');
  }

  function renderWheel() {
    const cx = 140, cy = 138, rIn = 82, rOut = 120;
    const startDeg = -204, step = 228 / 12;
    const polar = (r, d) => ({ x: cx + r * Math.cos(d * Math.PI / 180), y: cy + r * Math.sin(d * Math.PI / 180) });
    let svg = '';
    WHEEL_VALS.forEach((val, idx) => {
      const a1 = startDeg + idx * step + 1.2, a2 = startDeg + (idx + 1) * step - 1.2;
      const p1 = polar(rOut, a1), p2 = polar(rOut, a2), p3 = polar(rIn, a2), p4 = polar(rIn, a1);
      const mid = polar((rIn + rOut) / 2, (a1 + a2) / 2);
      const active = state.activeWheelSeg === idx;
      const fill = active ? '#fef08a' : val === 100 ? '#dc2626' : val === 40 ? '#ea580c' : val === 20 ? '#d97706' : '#b45309';
      svg += '<path d="M'+p1.x+' '+p1.y+' A'+rOut+' '+rOut+' 0 0 1 '+p2.x+' '+p2.y+' L'+p3.x+' '+p3.y+' A'+rIn+' '+rIn+' 0 0 0 '+p4.x+' '+p4.y+' Z" fill="'+fill+'" stroke="'+(active?'#fff':'#fde68a')+'" stroke-width="'+(active?2.4:1)+'" opacity="'+(active?1:0.78)+'"/>';
      svg += '<text x="'+mid.x+'" y="'+(mid.y+4)+'" text-anchor="middle" font-size="12.5" font-weight="800" fill="'+(active?'#09090b':'#fffbeb')+'">'+val+'</text>';
    });
    svg += '<circle cx="'+cx+'" cy="'+cy+'" r="76" fill="#05131f" stroke="#a1a1aa" stroke-width="4"/>';
    for (let i = 0; i < 8; i++) {
      const d = polar(52, i * 45 - 90);
      const lit = state.wheelDot % 8 === i || state.mode === 'bovenspel';
      svg += '<line x1="'+cx+'" y1="'+cy+'" x2="'+d.x+'" y2="'+d.y+'" stroke="#d97706" stroke-width="1.2" opacity="0.5"/>';
      svg += '<circle cx="'+d.x+'" cy="'+d.y+'" r="6" fill="'+(lit?'#2dd4bf':'#115e59')+'" stroke="#ccfbf1"/>';
    }
    svg += '<circle cx="'+cx+'" cy="'+cy+'" r="8" fill="#2dd4bf" stroke="#fff" stroke-width="1.5"/>';
    document.getElementById('wheelSvg').innerHTML = svg;
  }

  function render() {
    document.getElementById('clubLed').textContent = String(state.clubMeter).padStart(3, '0');
    document.getElementById('creditsLed').textContent = String(state.credits).padStart(4, '0');
    document.getElementById('winLed').textContent = String(state.pendingWin).padStart(3, '0');
    document.getElementById('statusText').textContent = state.status;
    document.getElementById('betText').textContent = 'Inzet: ' + (state.mode === 'bovenspel' ? 4 : 1);

    const badge = document.getElementById('modeBadge');
    badge.textContent = state.mode === 'bovenspel' ? 'BOVENSPEL · INZET 4' : 'ONDERSPEL · INZET 1';
    badge.className = 'mode-badge' + (state.mode === 'bovenspel' ? ' boven' : '');

    document.getElementById('reelFrame').className = 'reel-frame' + (state.mode === 'bovenspel' ? ' boven' : '');
    document.getElementById('winlineBar').style.display = state.mode === 'onderspel' ? 'block' : 'none';

    let reelsHtml = '';
    for (let r = 0; r < 3; r++) {
      const held = state.mode === 'onderspel' && state.held[r];
      reelsHtml += '<div class="reel' + (held ? ' held' : '') + '">';
      if (state.spinning[r]) {
        const loop = STRIPS[r].slice(0, 8).concat(STRIPS[r].slice(0, 8));
        reelsHtml += '<div class="spinning-strip">' + loop.map(s => '<div class="cell">' + symSvg(s, 48) + '</div>').join('') + '</div>';
      } else {
        const win = getWindow(r);
        for (let row = 0; row < 3; row++) {
          const lit = state.highlights.some(h => h.r === r && h.row === row);
          reelsHtml += '<div class="cell' + (lit ? ' lit' : '') + '">' + symSvg(win[row], 48) + '</div>';
        }
      }
      if (held) reelsHtml += '<div class="hold-tag">HOLD</div>';
      reelsHtml += '</div>';
    }
    document.getElementById('reelsContainer').innerHTML = reelsHtml;

    const btnInzet = document.getElementById('btnInzet');
    btnInzet.textContent = 'INZET ' + (state.mode === 'bovenspel' ? '4' : '1');
    btnInzet.disabled = state.busy || state.pendingWin > 0 || (state.mode === 'onderspel' && state.clubMeter < 4);
    btnInzet.className = 'arc-btn' + (state.mode === 'bovenspel' ? ' on-amber' : '');

    for (let i = 0; i < 3; i++) {
      const hb = document.getElementById('btnHold' + i);
      hb.disabled = state.busy || state.mode !== 'onderspel' || !state.canHold;
      hb.className = 'arc-btn' + (state.held[i] ? ' on-red' : (!hb.disabled ? ' on-red-soft' : ''));
    }

    const bClub = document.getElementById('btnToClub');
    bClub.disabled = state.busy || state.pendingWin <= 0 || state.clubMeter >= 200;
    bClub.className = 'arc-btn' + (!bClub.disabled ? ' on-green' : '');

    const bCol = document.getElementById('btnCollect');
    bCol.disabled = state.busy || (state.pendingWin <= 0 && state.clubMeter <= 0);
    bCol.className = 'arc-btn' + (state.pendingWin > 0 && !state.busy ? ' on-blue' : (!bCol.disabled ? ' on-blue-soft' : ''));

    const bStart = document.getElementById('btnStart');
    const canSpin = !state.busy && (state.pendingWin > 0 || (state.mode === 'bovenspel' ? state.clubMeter >= 4 : state.credits >= 1));
    bStart.disabled = !canSpin;
    bStart.textContent = state.busy ? 'DRAAIT...' : 'START';
    bStart.className = 'arc-btn btn-start' + (canSpin ? ' on-amber' : '');

    renderWheel();
  }

  function addClubPoints(pts) {
    const space = 200 - state.clubMeter;
    const toClub = Math.min(space, pts);
    const overflow = pts - toClub;
    state.clubMeter += toClub;
    state.credits += overflow;
    return overflow;
  }

  function runMysteryWheel(clubs) {
    const weights = clubs === 3 ? {10:10,20:25,40:35,100:30} : {10:42,20:32,40:18,100:8};
    const r = Math.random() * 100;
    let targetVal = 10;
    if (r < weights[10]) targetVal = 10;
    else if (r < weights[10] + weights[20]) targetVal = 20;
    else if (r < weights[10] + weights[20] + weights[40]) targetVal = 40;
    else targetVal = 100;
    const matches = WHEEL_VALS.map((v, i) => v === targetVal ? i : -1).filter(i => i !== -1);
    const targetSeg = matches[Math.floor(Math.random() * matches.length)];

    let step = 0;
    const totalSteps = 22 + targetSeg;
    function tick() {
      state.activeWheelSeg = step % 12;
      state.wheelDot++;
      beep(420 + (step / totalSteps) * 500, 0.05, 'square', 0.06);
      render();
      if (step < totalSteps) {
        step++;
        setTimeout(tick, 55 + Math.pow(step / totalSteps, 2) * 180);
      } else {
        const prize = WHEEL_VALS[targetSeg];
        const ov = addClubPoints(prize);
        beep(880, 0.16, 'square', 0.07);
        beep(1174, 0.22, 'square', 0.07, 0.1);
        state.status = 'Mystery Wiel: +' + prize + ' punten!' + (ov > 0 ? ' (' + ov + ' naar Credits)' : '');
        state.busy = false;
        if (state.clubMeter < 4) state.mode = 'onderspel';
        render();
      }
    }
    tick();
  }

  function finishSpin() {
    if (state.mode === 'onderspel') {
      const mid = [getWindow(0)[1], getWindow(1)[1], getWindow(2)[1]];
      let win = 0, hl = [];
      if (mid[0] === mid[1] && mid[1] === mid[2]) {
        win = ONDER_PAY[mid[0]];
        hl = [{r:0,row:1},{r:1,row:1},{r:2,row:1}];
        state.status = '3× ' + NAMES[mid[0]] + ' (+' + win + ') · Kies NAAR CLUB of COLLECT';
      } else {
        const ch = mid.map((s,i)=>s==='cherry'?i:-1).filter(i=>i!==-1);
        if (ch.length === 2) {
          win = 4;
          hl = ch.map(r=>({r,row:1}));
          state.status = '2× Kersen (+4) · Kies NAAR CLUB of COLLECT';
        }
      }
      state.highlights = hl;
      if (win > 0) {
        state.pendingWin = win;
        state.canHold = false;
        beep(659, 0.12, 'square', 0.06); beep(987, 0.16, 'square', 0.06, 0.09);
      } else {
        state.canHold = !state.held.some(Boolean);
        state.held = [false,false,false];
        state.status = state.canHold ? 'Geen prijs · Gebruik HOLD of START' : 'Geen prijs · Druk op START';
      }
      state.busy = false;
      render();
    } else {
      const g = [getWindow(0), getWindow(1), getWindow(2)];
      let win = 0, hl = [], clubs = [];
      Object.keys(BOVEN_PAY).forEach(sym => {
        const r0 = [0,1,2].filter(i=>g[0][i]===sym), r1 = [0,1,2].filter(i=>g[1][i]===sym), r2 = [0,1,2].filter(i=>g[2][i]===sym);
        if (r0.length && r1.length && r2.length) {
          win += BOVEN_PAY[sym] * r0.length * r1.length * r2.length;
          r0.forEach(row=>hl.push({r:0,row})); r1.forEach(row=>hl.push({r:1,row})); r2.forEach(row=>hl.push({r:2,row}));
        }
      });
      for (let r=0;r<3;r++) for (let row=0;row<3;row++) if (g[r][row]==='club') clubs.push({r,row});
      if (clubs.length >= 2) hl.push(...clubs);
      state.highlights = hl;
      if (win > 0) {
        const ov = addClubPoints(win);
        beep(784, 0.14, 'square', 0.07); beep(1046, 0.18, 'square', 0.07, 0.09);
        state.status = 'Criss-Cross winst: +' + win + '!' + (ov > 0 ? ' (' + ov + ' naar Credits)' : '');
      }
      if (clubs.length >= 2) {
        state.status = clubs.length + '× Club 2000 · Mystery Wiel draait!';
        render();
        runMysteryWheel(clubs.length >= 3 ? 3 : 2);
        return;
      }
      if (win === 0) state.status = 'Geen Criss-Cross · Druk op START';
      state.busy = false;
      if (state.clubMeter < 4) state.mode = 'onderspel';
      render();
    }
  }

  function startSpin() {
    if (state.busy) return;
    if (state.pendingWin > 0) {
      state.credits += state.pendingWin;
      state.pendingWin = 0;
    }
    if (state.mode === 'bovenspel') {
      if (state.clubMeter < 4) { state.mode = 'onderspel'; render(); return; }
      state.clubMeter -= 4;
    } else {
      if (state.credits < 1) { beep(180,0.14,'sawtooth',0.06); state.status='Credits op! Klik op Opnieuw (100 Credits).'; render(); return; }
      state.credits -= 1;
    }
    state.busy = true;
    state.highlights = [];
    state.activeWheelSeg = null;
    state.spinning = [!(state.mode==='onderspel' && state.held[0]), !(state.mode==='onderspel' && state.held[1]), !(state.mode==='onderspel' && state.held[2])];
    state.status = state.mode === 'bovenspel' ? 'Bovenspel draait (Inzet 4)...' : 'Rollen draaien...';
    beep(280, 0.09, 'sawtooth', 0.06, 0, 520);
    render();

    const delays = [480, 800, 1120];
    let doneCount = 0;
    [0,1,2].forEach(r => {
      if (!state.spinning[r]) { doneCount++; if (doneCount===3) finishSpin(); return; }
      setTimeout(() => {
        state.stops[r] = Math.floor(Math.random() * STRIPS[r].length);
        state.spinning[r] = false;
        beep(150 - r * 18, 0.08, 'triangle', 0.12, 0, 60);
        doneCount++;
        render();
        if (doneCount === 3) finishSpin();
      }, delays[r]);
    });
  }

  document.getElementById('btnStart').onclick = startSpin;
  document.getElementById('btnInzet').onclick = () => {
    if (state.busy || state.pendingWin > 0) return;
    if (state.mode === 'onderspel' && state.clubMeter < 4) { beep(190,0.12,'sawtooth',0.06); state.status='Minimaal 4 punten op Club-meter nodig voor Bovenspel.'; render(); return; }
    state.mode = state.mode === 'onderspel' ? 'bovenspel' : 'onderspel';
    state.held = [false,false,false]; state.canHold = false; state.highlights = [];
    beep(720,0.05,'square',0.05);
    state.status = state.mode === 'bovenspel' ? 'Bovenspel actief (Inzet 4 vanuit Club-meter).' : 'Onderspel actief (Inzet 1 Credit).';
    render();
  };
  [0,1,2].forEach(i => {
    document.getElementById('btnHold'+i).onclick = () => {
      if (state.busy || state.mode !== 'onderspel' || !state.canHold) return;
      const next = !state.held[i];
      if (next && state.held.filter(Boolean).length >= 2) { state.status = 'Maximaal 2 rollen tegelijk vasthouden.'; render(); return; }
      state.held[i] = next;
      beep(next ? 820 : 420, 0.06, 'triangle', 0.08);
      render();
    };
  });
  document.getElementById('btnToClub').onclick = () => {
    if (state.busy || state.pendingWin <= 0) return;
    const ov = addClubPoints(state.pendingWin);
    state.pendingWin = 0;
    beep(880, 0.06, 'square', 0.06); beep(1046, 0.08, 'square', 0.06, 0.06);
    state.status = 'Punten verplaatst naar Club-meter!' + (ov > 0 ? ' (' + ov + ' naar Credits)' : '');
    render();
  };
  document.getElementById('btnCollect').onclick = () => {
    if (state.busy) return;
    if (state.pendingWin > 0) {
      state.credits += state.pendingWin; state.pendingWin = 0;
      beep(784, 0.07, 'square', 0.06);
      state.status = 'Gewonnen punten geïnd naar Credits.';
    } else if (state.clubMeter > 0) {
      state.credits += state.clubMeter; state.clubMeter = 0; state.mode = 'onderspel';
      beep(784, 0.07, 'square', 0.06);
      state.status = 'Club-meter uitbetaald naar Credits.';
    }
    render();
  };
  document.getElementById('muteBtn').onclick = () => {
    muted = !muted;
    document.getElementById('muteBtn').textContent = 'Geluid: ' + (muted ? 'Uit' : 'Aan');
  };
  document.getElementById('resetBtn').onclick = () => {
    if (state.busy) return;
    state.credits = 100; state.clubMeter = 0; state.pendingWin = 0;
    state.mode = 'onderspel'; state.held = [false,false,false]; state.canHold = false; state.highlights = [];
    state.activeWheelSeg = null;
    state.status = 'Nieuw spel gestart met 100 gratis credits!';
    render();
  };

  renderTables();
  render();
})();
</script>
</body>
</html>`;
}
