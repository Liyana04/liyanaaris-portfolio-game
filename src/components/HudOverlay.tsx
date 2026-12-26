import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Check,
  Compass,
  Moon,
  RotateCcw,
  Sun,
  Trophy,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import {
  ACHIEVEMENTS,
  ORBS,
  SEASON_PALETTES,
  SHOPS,
  getLevelInfo,
} from '../data/portfolioData';
import type { Season, ShopId, ThemeMode } from '../types/game';

interface HudOverlayProps {
  totalXp: number;
  visitedShops: ShopId[];
  collectedOrbs: string[];
  unlockedAchievements: string[];
  season: Season;
  theme: ThemeMode;
  soundEnabled: boolean;
  onSeasonChange: (season: Season) => void;
  onToggleTheme: () => void;
  onToggleSound: () => void;
  onOpenShop: (id: ShopId) => void;
  onResetProgress: () => void;
  onTouchMove: (dir: -1 | 0 | 1) => void;
  onTouchJump: () => void;
  nearShopName: string | null;
  onOpenNearShop: () => void;
}

const SEASONS: Season[] = ['spring', 'summer', 'autumn', 'winter'];

export const HudOverlay: React.FC<HudOverlayProps> = ({
  totalXp,
  visitedShops,
  collectedOrbs,
  unlockedAchievements,
  season,
  theme,
  soundEnabled,
  onSeasonChange,
  onToggleTheme,
  onToggleSound,
  onOpenShop,
  onResetProgress,
  onTouchMove,
  onTouchJump,
  nearShopName,
  onOpenNearShop,
}) => {
  const [panel, setPanel] = useState<'none' | 'shops' | 'trophies'>('none');
  const levelInfo = getLevelInfo(totalXp);

  return (
    <>
      {/* Compact single-row top HUD (well under 15% mobile height) */}
      <header className="pointer-events-none fixed inset-x-0 top-0 z-40 flex items-start justify-between gap-2 p-2.5 sm:p-4">
        {/* Left: Title + compact XP / progress */}
        <div className="pointer-events-auto flex items-center gap-3 rounded-xl border border-slate-900/12 bg-white/88 px-3 py-2 text-slate-900 shadow-lg backdrop-blur-md dark:border-white/15 dark:bg-[#121636]/86 dark:text-white">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="font-display whitespace-nowrap text-sm font-bold leading-none sm:text-base">
                Liyana’s City
              </span>
              <span className="font-mono text-[11px] font-semibold text-emerald-700 tabular-nums dark:text-emerald-300">
                Lv.{levelInfo.level}
              </span>
            </div>
            <div className="mt-1.5 flex items-center gap-2">
              <div
                className="h-1.5 w-20 overflow-hidden rounded-full bg-slate-200 sm:w-28 dark:bg-slate-700/80"
                role="progressbar"
                aria-valuenow={levelInfo.progress}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label="Portfolio exploration XP progress"
              >
                <div
                  className="h-full rounded-full bg-emerald-500 transition-all duration-300"
                  style={{ width: `${levelInfo.progress}%` }}
                />
              </div>
              <span className="hidden font-mono text-[10px] text-slate-500 tabular-nums sm:inline dark:text-slate-300">
                {totalXp} XP · {visitedShops.length}/{SHOPS.length} shops
              </span>
            </div>
          </div>
        </div>

        {/* Right: Season, Theme, Shops Menu, Trophies, Sound */}
        <div className="pointer-events-auto flex flex-wrap items-center justify-end gap-1.5">
          {/* 4 Seasons compact selector */}
          <div
            className="hidden items-center gap-0.5 rounded-xl border border-slate-900/12 bg-white/88 p-1 shadow-lg backdrop-blur-md md:flex dark:border-white/15 dark:bg-[#121636]/86"
            role="group"
            aria-label="Season selector"
          >
            {SEASONS.map((s) => {
              const pal = SEASON_PALETTES[s];
              const active = season === s;
              return (
                <button
                  key={s}
                  type="button"
                  onClick={() => onSeasonChange(s)}
                  className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                    active
                      ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-950'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white'
                  }`}
                >
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: pal.accentDot }}
                    aria-hidden="true"
                  />
                  <span>{pal.label}</span>
                </button>
              );
            })}
          </div>

          {/* Mobile single cycle season button */}
          <button
            type="button"
            onClick={() => {
              const next = SEASONS[(SEASONS.indexOf(season) + 1) % SEASONS.length];
              onSeasonChange(next);
            }}
            aria-label={`Change season (currently ${SEASON_PALETTES[season].label})`}
            className="flex h-10 items-center gap-1.5 rounded-xl border border-slate-900/12 bg-white/88 px-2.5 text-xs font-medium text-slate-800 shadow-lg backdrop-blur-md md:hidden dark:border-white/15 dark:bg-[#121636]/86 dark:text-white"
          >
            <span
              className="h-2.5 w-2.5 rounded-full"
              style={{ backgroundColor: SEASON_PALETTES[season].accentDot }}
              aria-hidden="true"
            />
            <span>{SEASON_PALETTES[season].label}</span>
          </button>

          {/* Light / Dark Mode */}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-900/12 bg-white/88 text-slate-800 shadow-lg backdrop-blur-md transition-colors hover:bg-slate-100 dark:border-white/15 dark:bg-[#121636]/86 dark:text-slate-100 dark:hover:bg-white/10"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          {/* Sound Toggle */}
          <button
            type="button"
            onClick={onToggleSound}
            aria-label={soundEnabled ? 'Mute sounds' : 'Unmute sounds'}
            title={soundEnabled ? 'Mute sounds' : 'Unmute sounds'}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-900/12 bg-white/88 text-slate-800 shadow-lg backdrop-blur-md transition-colors hover:bg-slate-100 dark:border-white/15 dark:bg-[#121636]/86 dark:text-slate-100 dark:hover:bg-white/10"
          >
            {soundEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
          </button>

          {/* Trophies */}
          <button
            type="button"
            onClick={() => setPanel(panel === 'trophies' ? 'none' : 'trophies')}
            aria-label="Open achievements"
            className="flex h-10 items-center gap-1.5 rounded-xl border border-slate-900/12 bg-white/88 px-2.5 text-xs font-medium text-slate-800 shadow-lg backdrop-blur-md transition-colors hover:bg-slate-100 dark:border-white/15 dark:bg-[#121636]/86 dark:text-slate-100 dark:hover:bg-white/10"
          >
            <Trophy className="h-4 w-4 text-amber-500" />
            <span className="font-mono tabular-nums">
              {unlockedAchievements.length}/{ACHIEVEMENTS.length}
            </span>
          </button>

          {/* Quick Shop Directory */}
          <button
            type="button"
            onClick={() => setPanel(panel === 'shops' ? 'none' : 'shops')}
            aria-label="Open shop directory"
            className="flex h-10 items-center gap-1.5 rounded-xl border border-slate-900/12 bg-slate-900 px-3 text-xs font-semibold text-white shadow-lg transition-colors hover:bg-slate-800 dark:border-emerald-400/30 dark:bg-emerald-400 dark:text-slate-950 dark:hover:bg-emerald-300"
          >
            <Compass className="h-4 w-4" />
            <span className="hidden sm:inline">Shops</span>
          </button>
        </div>
      </header>

      {/* Dropdown Panel: Quick Shop Directory or Achievements */}
      {panel !== 'none' && (
        <aside className="animate-prompt-pop pixel-popup-sm fixed right-3 top-16 z-40 w-[min(320px,calc(100vw-24px))] bg-[#fbfaf6]/96 p-4 text-slate-900 backdrop-blur-md sm:right-4 sm:top-[72px] dark:bg-[#111424]/96 dark:text-white">
          <div className="flex items-center justify-between border-b border-slate-900/12 pb-2.5 dark:border-[#3b4475]/60">
            <h2 className="font-display text-base font-bold">
              {panel === 'shops' ? 'City Map & Shops' : 'Achievements & Stats'}
            </h2>
            <button
              type="button"
              onClick={() => setPanel('none')}
              aria-label="Close panel"
              className="inline-flex h-7 w-7 items-center justify-center text-slate-600 transition-colors hover:bg-slate-900/8 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white"
            >
              <X className="h-4 w-4" strokeWidth={2.25} />
            </button>
          </div>

          {panel === 'shops' ? (
            <div className="mt-3 space-y-1.5">
              {SHOPS.map((shop) => {
                const visited = visitedShops.includes(shop.id);
                return (
                  <button
                    key={shop.id}
                    type="button"
                    onClick={() => {
                      setPanel('none');
                      onOpenShop(shop.id);
                    }}
                    className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-left transition-colors hover:bg-slate-100 dark:hover:bg-white/10"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span
                          className="h-2 w-2 rounded-full"
                          style={{ backgroundColor: shop.accentHex }}
                          aria-hidden="true"
                        />
                        <span className="text-sm font-semibold">{shop.name}</span>
                      </div>
                      <p className="mt-0.5 pl-4 text-xs text-slate-500 dark:text-slate-400">
                        {shop.level === 'sky' ? 'Upper Sky Island' : 'Street Level'} · {shop.subtitle}
                      </p>
                    </div>
                    {visited ? (
                      <Check className="h-4 w-4 shrink-0 text-emerald-500" />
                    ) : (
                      <span className="font-mono text-[10px] text-slate-400 tabular-nums">
                        +{shop.xpReward}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="mt-3 space-y-3">
              <p className="font-mono text-xs text-slate-500 tabular-nums dark:text-slate-400">
                Orbs {collectedOrbs.length}/{ORBS.length} · Shops {visitedShops.length}/{SHOPS.length} · {totalXp} XP
              </p>
              <div className="max-h-60 space-y-2 overflow-y-auto modal-scroll pr-1">
                {ACHIEVEMENTS.map((ach) => {
                  const unlocked = unlockedAchievements.includes(ach.id);
                  return (
                    <div
                      key={ach.id}
                      className={`rounded-xl border px-3 py-2 ${
                        unlocked
                          ? 'border-emerald-500/40 bg-emerald-50/70 dark:bg-emerald-500/10'
                          : 'border-slate-200 bg-slate-50/60 opacity-65 dark:border-slate-800 dark:bg-slate-900/40'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold">{ach.title}</span>
                        <span className="font-mono text-[10px] text-emerald-700 tabular-nums dark:text-emerald-300">
                          {unlocked ? 'Unlocked' : `+${ach.xpBonus} XP`}
                        </span>
                      </div>
                      <p className="mt-0.5 text-[11px] text-slate-600 dark:text-slate-400">
                        {ach.description}
                      </p>
                    </div>
                  );
                })}
              </div>
              <button
                type="button"
                onClick={onResetProgress}
                className="flex w-full items-center justify-center gap-1.5 rounded-lg border border-slate-200 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset saved progress</span>
              </button>
            </div>
          )}
        </aside>
      )}

      {/* Subtle Bottom Helper + Mobile Touch Controls */}
      <div className="pointer-events-none fixed inset-x-0 bottom-3 z-40 flex items-end justify-between px-3 sm:px-5">
        {/* Desktop subtle control bar */}
        <p className="hidden rounded-lg border border-slate-900/10 bg-white/80 px-3 py-1.5 text-[11px] font-medium text-slate-700 backdrop-blur-sm md:block dark:border-white/10 dark:bg-[#121636]/75 dark:text-slate-300">
          ← → Move · Space Double Jump · Click Ghost to Chat · Hover/Click Shops
        </p>

        {/* Mobile Left / Right D-pad */}
        <div className="pointer-events-auto flex items-center gap-2 md:hidden">
          <button
            type="button"
            aria-label="Move ghost left"
            onPointerDown={() => onTouchMove(-1)}
            onPointerUp={() => onTouchMove(0)}
            onPointerLeave={() => onTouchMove(0)}
            onPointerCancel={() => onTouchMove(0)}
            className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/25 bg-[#121636]/82 text-white shadow-lg backdrop-blur-md active:scale-95 active:bg-emerald-500 active:text-slate-950"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            aria-label="Move ghost right"
            onPointerDown={() => onTouchMove(1)}
            onPointerUp={() => onTouchMove(0)}
            onPointerLeave={() => onTouchMove(0)}
            onPointerCancel={() => onTouchMove(0)}
            className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/25 bg-[#121636]/82 text-white shadow-lg backdrop-blur-md active:scale-95 active:bg-emerald-500 active:text-slate-950"
          >
            <ArrowRight className="h-5 w-5" />
          </button>
        </div>

        {/* Mobile Jump & Enter Shop */}
        <div className="pointer-events-auto flex items-center gap-2 md:hidden">
          {nearShopName && (
            <button
              type="button"
              onClick={onOpenNearShop}
              className="flex h-12 items-center justify-center rounded-xl bg-emerald-400 px-3.5 font-display text-xs font-bold text-slate-950 shadow-lg active:scale-95"
            >
              Open
            </button>
          )}
          <button
            type="button"
            aria-label="Jump"
            onPointerDown={onTouchJump}
            className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/25 bg-[#121636]/82 text-white shadow-lg backdrop-blur-md active:scale-95 active:bg-emerald-500 active:text-slate-950"
          >
            <ArrowUp className="h-5 w-5" />
          </button>
        </div>
      </div>
    </>
  );
};
