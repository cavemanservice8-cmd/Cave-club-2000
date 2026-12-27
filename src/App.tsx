import { useCallback, useEffect, useRef, useState } from 'react';
import { BookOpen, Download, RotateCcw, Volume2, VolumeX, X } from 'lucide-react';
import { LowerCabinet } from './components/LowerCabinet';
import { UpperCabinet } from './components/UpperCabinet';
import {
  BOVENSPEL_BET,
  INITIAL_CREDITS,
  MAX_CLUB_METER,
  ONDERSPEL_BET,
  WHEEL_SEGMENTS,
} from './game/constants';
import {
  evaluateBovenspel,
  evaluateOnderspel,
  getReelWindow,
  getSuggestedHolds,
  pickRandomStopIndex,
  rollMysteryWheelSegment,
} from './game/engine';
import { soundEngine } from './game/sound';
import { generateStandaloneHtml } from './game/standaloneHtml';
import type {
  GameMode,
  MachinePhase,
  ReelStop,
  SymbolId,
  WinHighlight,
} from './game/types';

const STORAGE_KEY = 'club2000_save_v1';

interface SavedState {
  credits: number;
  clubMeter: number;
}

function loadSavedState(): SavedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { credits: INITIAL_CREDITS, clubMeter: 0 };
    const parsed = JSON.parse(raw) as Partial<SavedState>;
    const credits =
      typeof parsed.credits === 'number' && parsed.credits >= 0
        ? Math.floor(parsed.credits)
        : INITIAL_CREDITS;
    const clubMeter =
      typeof parsed.clubMeter === 'number' &&
      parsed.clubMeter >= 0 &&
      parsed.clubMeter <= MAX_CLUB_METER
        ? Math.floor(parsed.clubMeter)
        : 0;
    return { credits, clubMeter };
  } catch {
    return { credits: INITIAL_CREDITS, clubMeter: 0 };
  }
}

export default function App() {
  const initial = loadSavedState();

  const [credits, setCredits] = useState<number>(initial.credits);
  const [clubMeter, setClubMeter] = useState<number>(initial.clubMeter);
  const [pendingWin, setPendingWin] = useState<number>(0);
  const [mode, setMode] = useState<GameMode>('onderspel');
  const [phase, setPhase] = useState<MachinePhase>('idle');

  const [stopIndices, setStopIndices] = useState<[number, number, number]>([
    0, 1, 2,
  ]);
  const [spinningReels, setSpinningReels] = useState<[boolean, boolean, boolean]>([
    false,
    false,
    false,
  ]);
  const [heldReels, setHeldReels] = useState<[boolean, boolean, boolean]>([
    false,
    false,
    false,
  ]);
  const [canHold, setCanHold] = useState<boolean>(false);
  const [highlights, setHighlights] = useState<WinHighlight[]>([]);
  const [highlightedSymbol, setHighlightedSymbol] = useState<SymbolId | null>(null);

  const [activeWheelSegment, setActiveWheelSegment] = useState<number | null>(null);
  const [wheelWonValue, setWheelWonValue] = useState<number | null>(null);
  const [wheelDotStep, setWheelDotStep] = useState<number>(0);

  const [statusMessage, setStatusMessage] = useState<string>(
    'Welkom! Druk op START om het Onderspel te spelen.'
  );
  const [muted, setMuted] = useState<boolean>(false);
  const [showRules, setShowRules] = useState<boolean>(false);

  const timersRef = useRef<number[]>([]);
  const clubMeterRef = useRef(clubMeter);
  clubMeterRef.current = clubMeter;
  const pendingSpinRef = useRef<{
    targetIndices: [number, number, number];
    activeMode: GameMode;
    usedHold: boolean;
  } | null>(null);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  useEffect(() => {
    return () => clearTimers();
  }, [clearTimers]);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ credits, clubMeter })
      );
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }, [credits, clubMeter]);

  const schedule = useCallback((fn: () => void, ms: number) => {
    const id = window.setTimeout(fn, ms);
    timersRef.current.push(id);
    return id;
  }, []);

  const reels: [ReelStop, ReelStop, ReelStop] = [
    getReelWindow(0, stopIndices[0]),
    getReelWindow(1, stopIndices[1]),
    getReelWindow(2, stopIndices[2]),
  ];

  const applyClubPoints = useCallback(
    (points: number): { addedToClub: number; overflowToCredits: number; nextClub: number } => {
      const currentClub = clubMeterRef.current;
      const space = Math.max(0, MAX_CLUB_METER - currentClub);
      const addedToClub = Math.min(space, points);
      const overflowToCredits = points - addedToClub;
      const nextClub = currentClub + addedToClub;

      setClubMeter(nextClub);
      clubMeterRef.current = nextClub;
      if (overflowToCredits > 0) {
        setCredits((c) => c + overflowToCredits);
      }
      return { addedToClub, overflowToCredits, nextClub };
    },
    []
  );

  const startMysteryWheel = useCallback(
    (clubCount: 2 | 3, baseWinDescription: string) => {
      setPhase('wheel_spinning');
      setWheelWonValue(null);
      setHighlightedSymbol('club');

      const targetSeg = rollMysteryWheelSegment(clubCount);
      const targetValue = WHEEL_SEGMENTS[targetSeg].value;
      const totalSteps = 24 + targetSeg; // 2 full rounds + landing segment

      let step = 0;

      const stepWheel = () => {
        const segIndex = step % WHEEL_SEGMENTS.length;
        setActiveWheelSegment(segIndex);
        setWheelDotStep((d) => d + 1);
        soundEngine.playWheelTick(step / totalSteps);

        if (step < totalSteps) {
          step++;
          const progress = step / totalSteps;
          const delay = Math.round(52 + Math.pow(progress, 2.3) * 185);
          schedule(stepWheel, delay);
        } else {
          // Landed on target segment!
          setWheelWonValue(targetValue);
          soundEngine.playWheelJackpot();

          const { overflowToCredits, nextClub } = applyClubPoints(targetValue);
          const overflowNote =
            overflowToCredits > 0
              ? ` · Club-meter vol (200), +${overflowToCredits} naar Credits!`
              : '';
          const prefix = baseWinDescription ? `${baseWinDescription} + ` : '';
          setStatusMessage(
            `${prefix}Mystery Wiel: +${targetValue} Club-punten!${overflowNote}`
          );

          setPhase('idle');
          if (nextClub < BOVENSPEL_BET) {
            setMode('onderspel');
          }
        }
      };

      stepWheel();
    },
    [applyClubPoints, schedule]
  );

  const finishSpin = useCallback(
    (
      finalIndices: [number, number, number],
      activeMode: GameMode,
      usedHold: boolean
    ) => {
      const finalStops: [ReelStop, ReelStop, ReelStop] = [
        getReelWindow(0, finalIndices[0]),
        getReelWindow(1, finalIndices[1]),
        getReelWindow(2, finalIndices[2]),
      ];

      if (activeMode === 'onderspel') {
        const outcome = evaluateOnderspel(finalStops);
        setHighlights(outcome.highlights);

        if (outcome.totalWin > 0) {
          setPendingWin(outcome.totalWin);
          setCanHold(false);
          setHeldReels([false, false, false]);
          setPhase('awaiting_transfer');
          setStatusMessage(
            `${outcome.description} · Kies NAAR CLUB of COLLECT.`
          );
          if (outcome.totalWin >= 20) soundEngine.playBigWin();
          else soundEngine.playSmallWin();
        } else {
          const allowHold = !usedHold;
          setCanHold(allowHold);
          if (allowHold) {
            const suggested = getSuggestedHolds(finalStops);
            setHeldReels(suggested);
            const anySuggested = suggested.some(Boolean);
            setStatusMessage(
              anySuggested
                ? 'Kansrijke combinatie! Pas HOLD aan of druk op START.'
                : 'Geen prijs · Zet rollen vast met HOLD of druk op START.'
            );
          } else {
            setHeldReels([false, false, false]);
            setStatusMessage('Geen prijs · Druk op START voor een nieuwe draai.');
          }
          setPhase('idle');
        }
      } else {
        // Bovenspel evaluation
        const outcome = evaluateBovenspel(finalStops);
        setHighlights(outcome.highlights);

        // Identify highest highlighted symbol for upper paytable flash
        if (outcome.highlights.length > 0) {
          const first = outcome.highlights[0];
          setHighlightedSymbol(
            finalStops[first.reelIndex][
              first.rowIndex === 0 ? 'top' : first.rowIndex === 1 ? 'mid' : 'bot'
            ]
          );
        } else {
          setHighlightedSymbol(null);
        }

        let baseDesc = '';
        if (outcome.totalWin > 0) {
          const { overflowToCredits } = applyClubPoints(outcome.totalWin);
          if (outcome.totalWin >= 40) soundEngine.playBigWin();
          else soundEngine.playSmallWin();

          baseDesc = outcome.description;
          if (overflowToCredits > 0 && outcome.mysteryTrigger === 0) {
            baseDesc += ` · Club-meter vol (200), +${overflowToCredits} naar Credits`;
          }
        }

        if (outcome.mysteryTrigger > 0) {
          setStatusMessage(
            `${outcome.mysteryTrigger}× Club 2000! Het prijzenwiel draait...`
          );
          schedule(() => {
            startMysteryWheel(
              outcome.mysteryTrigger as 2 | 3,
              outcome.totalWin > 0 ? baseDesc : ''
            );
          }, 420);
          return;
        }

        setStatusMessage(baseDesc || outcome.description);
        setPhase('idle');
        if (clubMeterRef.current < BOVENSPEL_BET) {
          setMode('onderspel');
          setStatusMessage((prev) =>
            outcome.totalWin > 0
              ? `${prev} · Terug naar Onderspel.`
              : 'Club-meter onder 4 punten · Terug naar Onderspel.'
          );
        }
      }
    },
    [applyClubPoints, schedule, startMysteryWheel]
  );

  const handleStart = useCallback(() => {
    if (phase === 'spinning' || phase === 'wheel_spinning') return;

    // If awaiting transfer and user hits START, auto-collect pendingWin to Credits and start spinning
    let workingCredits = credits;
    if (pendingWin > 0) {
      workingCredits += pendingWin;
      setCredits(workingCredits);
      setPendingWin(0);
    }

    if (mode === 'bovenspel') {
      if (clubMeter < BOVENSPEL_BET) {
        soundEngine.playError();
        setMode('onderspel');
        setStatusMessage(
          'Minimaal 4 punten op Club-meter nodig voor Bovenspel.'
        );
        return;
      }
      const nextClub = clubMeter - BOVENSPEL_BET;
      setClubMeter(nextClub);
      clubMeterRef.current = nextClub;
    } else {
      if (workingCredits < ONDERSPEL_BET) {
        soundEngine.playError();
        setStatusMessage(
          'Credits zijn op! Klik bovenaan op "Opnieuw (100)" voor gratis credits.'
        );
        return;
      }
      setCredits(workingCredits - ONDERSPEL_BET);
    }

    const activeHold: [boolean, boolean, boolean] =
      mode === 'onderspel' ? [...heldReels] : [false, false, false];
    const usedHold = activeHold.some(Boolean);

    const spinFlags: [boolean, boolean, boolean] = [
      !activeHold[0],
      !activeHold[1],
      !activeHold[2],
    ];

    // If somehow all 3 were held, unhold all
    if (!spinFlags[0] && !spinFlags[1] && !spinFlags[2]) {
      spinFlags[0] = spinFlags[1] = spinFlags[2] = true;
    }

    const targetIndices: [number, number, number] = [
      spinFlags[0] ? pickRandomStopIndex(0) : stopIndices[0],
      spinFlags[1] ? pickRandomStopIndex(1) : stopIndices[1],
      spinFlags[2] ? pickRandomStopIndex(2) : stopIndices[2],
    ];

    setPhase('spinning');
    setHighlights([]);
    setHighlightedSymbol(null);
    setActiveWheelSegment(null);
    setWheelWonValue(null);
    setCanHold(false);
    setSpinningReels(spinFlags);
    pendingSpinRef.current = {
      targetIndices,
      activeMode: mode,
      usedHold,
    };
    setStatusMessage(
      mode === 'bovenspel'
        ? 'Bovenspel draait (4 punten inzet)...'
        : 'Rollen draaien...'
    );
    soundEngine.playSpinStart();

    const stopDelays = [480, 820, 1160];
    let stoppedCount = 0;

    ([0, 1, 2] as const).forEach((reelIdx) => {
      if (!spinFlags[reelIdx]) {
        stoppedCount++;
        if (stoppedCount === 3) {
          pendingSpinRef.current = null;
          finishSpin(targetIndices, mode, usedHold);
        }
        return;
      }

      schedule(() => {
        setStopIndices((prev) => {
          const next: [number, number, number] = [...prev] as [
            number,
            number,
            number,
          ];
          next[reelIdx] = targetIndices[reelIdx];
          return next;
        });
        setSpinningReels((prev) => {
          const next: [boolean, boolean, boolean] = [...prev] as [
            boolean,
            boolean,
            boolean,
          ];
          next[reelIdx] = false;
          return next;
        });
        soundEngine.playReelStop(reelIdx);
        stoppedCount++;
        if (stoppedCount === 3) {
          pendingSpinRef.current = null;
          finishSpin(targetIndices, mode, usedHold);
        }
      }, stopDelays[reelIdx]);
    });
  }, [
    clubMeter,
    credits,
    finishSpin,
    heldReels,
    mode,
    pendingWin,
    phase,
    schedule,
    stopIndices,
  ]);

  const handleStop = useCallback(() => {
    if (phase === 'spinning' && pendingSpinRef.current) {
      clearTimers();
      const { targetIndices, activeMode, usedHold } = pendingSpinRef.current;
      pendingSpinRef.current = null;
      setStopIndices(targetIndices);
      setSpinningReels([false, false, false]);
      soundEngine.playReelStop(2);
      finishSpin(targetIndices, activeMode, usedHold);
      return;
    }

    if (phase === 'idle' && mode === 'onderspel' && heldReels.some(Boolean)) {
      setHeldReels([false, false, false]);
      soundEngine.playHold(false);
      setStatusMessage('Hold gewist · Druk op START om alle rollen te draaien.');
    }
  }, [clearTimers, finishSpin, heldReels, mode, phase]);

  const handleToggleMode = useCallback(() => {
    if (phase === 'spinning' || phase === 'wheel_spinning' || pendingWin > 0) {
      return;
    }
    if (mode === 'onderspel') {
      if (clubMeter < BOVENSPEL_BET) {
        soundEngine.playError();
        setStatusMessage(
          'Minimaal 4 punten op de Club-meter nodig voor Bovenspel.'
        );
        return;
      }
      soundEngine.playButton();
      setMode('bovenspel');
      setHeldReels([false, false, false]);
      setCanHold(false);
      setHighlights([]);
      setStatusMessage(
        'Bovenspel geactiveerd · Inzet 4 Club-punten, Criss-Cross & Mystery Wiel!'
      );
    } else {
      soundEngine.playButton();
      setMode('onderspel');
      setHighlights([]);
      setHighlightedSymbol(null);
      setStatusMessage('Onderspel geactiveerd · Inzet 1 Credit op winlijn.');
    }
  }, [clubMeter, mode, pendingWin, phase]);

  const handleToggleHold = useCallback(
    (reelIndex: 0 | 1 | 2) => {
      if (
        phase === 'spinning' ||
        phase === 'wheel_spinning' ||
        mode !== 'onderspel' ||
        !canHold
      ) {
        return;
      }
      setHeldReels((prev) => {
        const nextVal = !prev[reelIndex];
        const heldCount = prev.filter(Boolean).length;
        if (nextVal && heldCount >= 2) {
          soundEngine.playError();
          setStatusMessage('Maximaal 2 rollen tegelijk vasthouden met Hold.');
          return prev;
        }
        const next: [boolean, boolean, boolean] = [...prev] as [
          boolean,
          boolean,
          boolean,
        ];
        next[reelIndex] = nextVal;
        soundEngine.playHold(nextVal);
        return next;
      });
    },
    [canHold, mode, phase]
  );

  const handleMoveToClub = useCallback(() => {
    if (
      phase === 'spinning' ||
      phase === 'wheel_spinning' ||
      pendingWin <= 0 ||
      clubMeter >= MAX_CLUB_METER
    ) {
      return;
    }

    const { addedToClub, overflowToCredits, nextClub } =
      applyClubPoints(pendingWin);
    setPendingWin(0);
    setPhase('idle');

    for (let i = 0; i < Math.min(4, Math.ceil(addedToClub / 4)); i++) {
      schedule(() => soundEngine.playTransferTick(i), i * 55);
    }

    if (overflowToCredits > 0) {
      setStatusMessage(
        `+${addedToClub} naar Club-meter (max 200 bereikt) · +${overflowToCredits} naar Credits.`
      );
    } else if (nextClub >= BOVENSPEL_BET) {
      setStatusMessage(
        `+${addedToClub} verplaatst naar Club-meter (${nextClub}) · Druk op INZET voor Bovenspel!`
      );
    } else {
      setStatusMessage(
        `+${addedToClub} verplaatst naar Club-meter (${nextClub}).`
      );
    }
  }, [applyClubPoints, clubMeter, pendingWin, phase, schedule]);

  const handleCollect = useCallback(() => {
    if (phase === 'spinning' || phase === 'wheel_spinning') return;

    if (pendingWin > 0) {
      setCredits((c) => c + pendingWin);
      soundEngine.playTransferTick(0);
      schedule(() => soundEngine.playTransferTick(2), 60);
      setStatusMessage(`+${pendingWin} gewonnen punten geïnd naar Credits.`);
      setPendingWin(0);
      setPhase('idle');
    } else if (clubMeter > 0) {
      const amount = clubMeter;
      setCredits((c) => c + amount);
      setClubMeter(0);
      clubMeterRef.current = 0;
      setMode('onderspel');
      soundEngine.playTransferTick(0);
      schedule(() => soundEngine.playTransferTick(3), 60);
      setStatusMessage(`${amount} punten uit Club-meter uitbetaald naar Credits.`);
    }
  }, [clubMeter, pendingWin, phase, schedule]);

  const handleResetCredits = useCallback(() => {
    if (phase === 'spinning' || phase === 'wheel_spinning') return;
    clearTimers();
    setCredits(INITIAL_CREDITS);
    setClubMeter(0);
    clubMeterRef.current = 0;
    setPendingWin(0);
    setMode('onderspel');
    setHeldReels([false, false, false]);
    setCanHold(false);
    setHighlights([]);
    setHighlightedSymbol(null);
    setActiveWheelSegment(null);
    setWheelWonValue(null);
    setStatusMessage('Nieuw spel gestart met 100 gratis credits!');
    soundEngine.playButton();
  }, [clearTimers, phase]);

  const handleToggleMute = useCallback(() => {
    const next = !muted;
    setMuted(next);
    soundEngine.setMuted(next);
    if (!next) soundEngine.playButton();
  }, [muted]);

  const handleDownloadStandaloneHtml = useCallback(() => {
    const html = generateStandaloneHtml();
    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'club-2000-fruitautomaat.html';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }, []);

  // Keyboard shortcuts
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (showRules) {
        if (e.key === 'Escape') setShowRules(false);
        return;
      }
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        return;
      }

      if (e.code === 'Space') {
        e.preventDefault();
        handleStart();
      } else if (e.key === '1') {
        handleToggleHold(0);
      } else if (e.key === '2') {
        handleToggleHold(1);
      } else if (e.key === '3') {
        handleToggleHold(2);
      } else if (e.key.toLowerCase() === 'n') {
        handleMoveToClub();
      } else if (e.key.toLowerCase() === 'c') {
        handleCollect();
      } else if (e.key.toLowerCase() === 'i') {
        handleToggleMode();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    handleCollect,
    handleMoveToClub,
    handleStart,
    handleToggleHold,
    handleToggleMode,
    showRules,
  ]);

  return (
    <div className="min-h-screen bg-[radial-gradient(ellipse_at_top,_#161b26_0%,_#08090c_65%)] text-zinc-100 flex flex-col items-center px-3 sm:px-6 py-4 sm:py-6">
      {/* Compact Top Utility Header */}
      <header className="w-full max-w-[980px] flex items-center justify-between gap-4 mb-4">
        <div className="flex items-baseline gap-2.5 min-w-0">
          <h1 className="font-display font-extrabold text-xl sm:text-2xl tracking-wide text-zinc-100 whitespace-nowrap shrink-0">
            Club 2000 Fruitautomaat
          </h1>
        </div>

        <div className="flex items-center gap-2 shrink-0 flex-wrap justify-end">
          <button
            type="button"
            onClick={handleToggleMute}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-zinc-900 border border-zinc-700/80 text-xs sm:text-sm font-medium text-zinc-200 hover:bg-zinc-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[40px]"
          >
            {muted ? <VolumeX className="w-4 h-4 text-zinc-400" /> : <Volume2 className="w-4 h-4 text-emerald-400" />}
            <span>{muted ? 'Geluid uit' : 'Geluid aan'}</span>
          </button>

          <button
            type="button"
            onClick={() => setShowRules(true)}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-zinc-900 border border-zinc-700/80 text-xs sm:text-sm font-medium text-zinc-200 hover:bg-zinc-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[40px]"
          >
            <BookOpen className="w-4 h-4 text-amber-400" />
            <span>Spelregels</span>
          </button>

          <button
            type="button"
            onClick={handleDownloadStandaloneHtml}
            title="Download als één los HTML/CSS/JS-bestand"
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-zinc-900 border border-zinc-700/80 text-xs sm:text-sm font-medium text-zinc-200 hover:bg-zinc-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[40px]"
          >
            <Download className="w-4 h-4 text-sky-400" />
            <span>Download HTML</span>
          </button>

          <button
            type="button"
            onClick={handleResetCredits}
            disabled={phase === 'spinning' || phase === 'wheel_spinning'}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-amber-500 text-zinc-950 text-xs sm:text-sm font-bold hover:bg-amber-400 transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50 min-h-[40px]"
          >
            <RotateCcw className="w-4 h-4" />
            <span>100 Credits</span>
          </button>
        </div>
      </header>

      {/* Full Cabinet */}
      <main className="w-full max-w-[940px] rounded-2xl shadow-[0_32px_90px_rgba(0,0,0,0.95)]">
        <UpperCabinet
          mode={mode}
          clubMeter={clubMeter}
          activeWheelSegment={activeWheelSegment}
          wheelWonValue={wheelWonValue}
          isWheelSpinning={phase === 'wheel_spinning'}
          wheelDotStep={wheelDotStep}
          highlightedSymbol={highlightedSymbol}
        />

        <LowerCabinet
          mode={mode}
          phase={phase}
          credits={credits}
          pendingWin={pendingWin}
          clubMeter={clubMeter}
          reels={reels}
          spinningReels={spinningReels}
          heldReels={heldReels}
          canHold={canHold}
          highlights={highlights}
          statusMessage={statusMessage}
          onToggleMode={handleToggleMode}
          onToggleHold={handleToggleHold}
          onMoveToClub={handleMoveToClub}
          onCollect={handleCollect}
          onStart={handleStart}
          onStop={handleStop}
        />
      </main>

      {/* Subtle Keyboard Shortcut Line */}
      <footer className="w-full max-w-[980px] mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-500 px-1">
        <span>Gratis speelautomaat zonder echt geld · Voortgang lokaal opgeslagen</span>
        <span>Sneltoetsen: Spatie (Start) · 1/2/3 (Hold) · N (Naar Club) · C (Collect) · I (Inzet)</span>
      </footer>

      {/* Spelregels Modal */}
      {showRules && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="rules-title"
          onClick={() => setShowRules(false)}
        >
          <div
            className="w-full max-w-lg rounded-xl bg-zinc-900 border border-zinc-700 p-5 sm:p-6 shadow-2xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
              <h2
                id="rules-title"
                className="font-display font-bold text-xl text-amber-300"
              >
                Spelregels Club 2000
              </h2>
              <button
                type="button"
                onClick={() => setShowRules(false)}
                aria-label="Sluiten"
                className="p-1.5 rounded-lg text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-sm text-zinc-300 leading-relaxed">
              <div>
                <h3 className="font-semibold text-zinc-100">1. Onderspel (Inzet 1 Credit)</h3>
                <p>
                  Je speelt op de middelste winlijn. Zet maximaal 2 rollen vast met de{' '}
                  <strong className="text-red-400">HOLD</strong>-knoppen na een niet-winnende draai.
                  Gewonnen punten kun je met <strong className="text-emerald-400">NAAR CLUB</strong> naar de rode Club-meter verplaatsen of met{' '}
                  <strong className="text-sky-400">COLLECT</strong> innen als Credits.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-zinc-100">2. Bovenspel (Inzet 4 Club-punten)</h3>
                <p>
                  Zodra je minimaal 4 punten op de Club-meter hebt (maximaal 200 punten), druk je op{' '}
                  <strong className="text-amber-300">INZET</strong> om naar het Bovenspel te schakelen.
                  Alle 9 symbolen op de rollen tellen nu <strong className="text-zinc-100">Criss-Cross</strong> (27 winlijnen).
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-zinc-100">3. Club 2000 Mystery Wiel</h3>
                <p>
                  Draai je in het Bovenspel 2 of 3 <strong className="text-emerald-300">Club 2000</strong>-symbolen op de rollen,
                  dan start het ronde prijzenwiel bovenaan en win je een mystery-prijs van{' '}
                  <strong className="text-amber-300">10, 20, 40 of 100</strong> punten (met 3 Club-symbolen extra hoge kans op 40 of 100).
                </p>
              </div>
            </div>

            <div className="pt-2 flex justify-end">
              <button
                type="button"
                onClick={() => setShowRules(false)}
                className="px-4 py-2 rounded-lg bg-amber-500 text-zinc-950 font-bold text-sm hover:bg-amber-400 cursor-pointer"
              >
                Terug naar automaat
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
