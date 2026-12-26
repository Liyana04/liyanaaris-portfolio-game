import React from 'react';
import { Play } from 'lucide-react';
import { PROFILE, SHOPS } from '../data/portfolioData';

interface StartOverlayProps {
  hasProgress: boolean;
  visitedCount: number;
  totalXp: number;
  onStart: () => void;
}

export const StartOverlay: React.FC<StartOverlayProps> = ({
  hasProgress,
  visitedCount,
  totalXp,
  onStart,
}) => {
  return (
    <div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-slate-950/45 p-5 text-center backdrop-blur-[2px] transition-opacity duration-300"
      role="dialog"
      aria-modal="true"
      aria-labelledby="game-title"
    >
      <div className="animate-modal-in pixel-popup flex w-full max-w-lg flex-col items-center bg-[#fbfaf6]/96 px-7 py-9 text-slate-900 backdrop-blur-sm sm:px-10 dark:bg-[#111424]/94 dark:text-white">
        <p className="font-mono text-[11px] text-slate-500 dark:text-emerald-300">
          Interactive portfolio · {PROFILE.location}
        </p>
        <h1
          id="game-title"
          className="font-display mt-3 text-4xl font-bold tracking-tight sm:text-5xl"
          style={{ textWrap: 'balance' }}
        >
          Liyana’s Pixel City
        </h1>
        <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          Explore {PROFILE.name}’s UI/UX, software testing, development, and creative portfolio across a four-season pixel street and floating sky islands.
        </p>

        {hasProgress && (
          <p className="mt-4 font-mono text-xs text-emerald-700 tabular-nums dark:text-emerald-300">
            Saved · {visitedCount}/{SHOPS.length} shops · {totalXp} XP
          </p>
        )}

        <button
          type="button"
          onClick={onStart}
          className="mt-7 inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-xl border-2 border-slate-950 bg-emerald-400 px-8 py-2.5 font-display text-lg font-bold text-slate-950 shadow-[4px_4px_0_#0f172a] transition-transform duration-150 hover:-translate-y-0.5 hover:bg-emerald-300 active:translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 dark:border-white"
        >
          <Play className="h-4 w-4 fill-slate-950" />
          <span>{hasProgress ? 'Continue Playing' : 'Start Playing'}</span>
        </button>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-[11px] text-slate-500 dark:text-slate-400">
          <span>A / D or ← / → Move</span>
          <span aria-hidden="true">·</span>
          <span>Space Double Jump</span>
          <span aria-hidden="true">·</span>
          <span>Click or E Open Shop</span>
        </div>
      </div>
    </div>
  );
};
