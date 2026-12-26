import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Check,
  CloudRain,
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
  rainEnabled: boolean;
  soundEnabled: boolean;
  onSeasonChange: (season: Season) => void;
  onToggleTheme: () => void;
  onToggleRain: () => void;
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
  rainEnabled,
  soundEnabled,
  onSeasonChange,
  onToggleTheme,
  onToggleRain,
  onToggleSound,
  onOpenShop,
  onResetProgress,
  onTouchMove,
  onTouchJump,
  nearShopName,
  onOpenNearShop,
}) => {
  const [panel, setPanel] = useState<'none' | 'shops' | 'trophies'>('none');
  const menuRef = useRef<HTMLDivElement>(null);
  const levelInfo = getLevelInfo(totalXp);
  const remainingShops = SHOPS.length - visitedShops.length;

  useEffect(() => {
    if (panel === 'none') return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPanel('none');
    };
    const onPointerDown = (e: PointerEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setPanel('none');
      }
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('pointerdown', onPointerDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('pointerdown', onPointerDown);
    };
  }, [panel]);

  const cycleSeason = () => {
    const next = SEASONS[(SEASONS.indexOf(season) + 1) % SEASONS.length];
    onSeasonChange(next);
  };

  const dropdownPanel = panel !== 'none' && (
    <aside
      role="dialog"
      aria-label={panel === 'shops' ? 'City Map and Shops' : 'Achievements and Stats'}
      className="animate-modal-in pixel-popup-sm absolute right-0 top-[calc(100%+8px)] z-50 w-[min(320px,calc(100vw-20px))] bg-[#fbfaf6]/98 p-4 text-slate-900 backdrop-blur-md dark:bg-[#111424]/98 dark:text-white"
    >
      <div className="flex items-center justify-between border-b border-slate-900/12 pb-2.5 dark:border-[#3b4475]/60">
        <div>
          <h2 className="font-display text-base font-bold leading-tight">
            {panel === 'shops' ? 'City Map & Shops' : 'Achievements & Stats'}
          </h2>
          {panel === 'shops' && (
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              {remainingShops === 0
                ? 'All 6 shops discovered!'
                : `${remainingShops} left to explore`}
            </p>
          )}
        </div>
        <button
          type="button"
          onClick={() => setPanel('none')}
          aria-label="Close panel"
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-600 transition-colors hover:bg-slate-900/8 hover:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white"
        >
          <X className="h-4 w-4" strokeWidth={2.25} />
        </button>
      </div>

      {panel === 'shops' ? (
        <div className="mt-2.5 space-y-1">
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
                className="flex min-h-[46px] w-full items-center justify-between rounded-xl px-3 py-2 text-left transition-colors hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 dark:hover:bg-white/10"
              >
                <div className="min-w-0 pr-2">
                  <div className="flex items-center gap-2">
                    <span
                      className="h-2.5 w-2.5 shrink-0 rounded-full"
                      style={{ backgroundColor: shop.accentHex }}
                      aria-hidden="true"
                    />
                    <span className="truncate text-sm font-semibold">{shop.name}</span>
                  </div>
                  <p className="mt-0.5 truncate pl-[18px] text-xs text-slate-500 dark:text-slate-400">
                    {shop.level === 'sky' ? 'Upper Sky Island' : 'Street Level'} · {shop.subtitle}
                  </p>
                </div>
                {visited ? (
                  <Check className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                ) : (
                  <span className="shrink-0 font-mono text-[11px] font-medium text-slate-500 tabular-nums dark:text-slate-400">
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
          <div className="modal-scroll max-h-60 space-y-2 overflow-y-auto pr-1">
            {ACHIEVEMENTS.map((ach) => {
              const unlocked = unlockedAchievements.includes(ach.id);
              return (
                <div
                  key={ach.id}
                  className={`rounded-xl border px-3 py-2 ${
                    unlocked
                      ? 'border-emerald-500/40 bg-emerald-50/70 dark:bg-emerald-500/10'
                      : 'border-slate-200 bg-slate-50/60 opacity-70 dark:border-slate-800 dark:bg-slate-900/40'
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
            className="flex min-h-[38px] w-full items-center justify-center gap-1.5 rounded-lg border border-slate-200 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset saved progress</span>
          </button>
        </div>
      )}
    </aside>
  );

  return (
    <>
      {/* Responsive Top HUD: tidy 2-row layout on phones (zero clipping down to 320px), unified single row on desktop */}
      <header className="pointer-events-none fixed inset-x-0 top-0 z-40 p-2 sm:p-3 md:p-4">
        <div
          ref={menuRef}
          className="relative flex w-full flex-col gap-1.5 md:flex-row md:items-start md:justify-between md:gap-3"
        >
          {/* Row 1 (Mobile) / Left (Desktop): Brand + XP Progress + mobile primary actions */}
          <div className="flex w-full items-center justify-between gap-2 md:w-auto">
            <div className="pointer-events-auto flex min-w-0 items-center gap-2.5 rounded-xl border border-slate-900/12 bg-white/90 px-3 py-2 text-slate-900 shadow-lg backdrop-blur-md dark:border-white/15 dark:bg-[#111424]/88 dark:text-white">
              <div className="min-w-0">
                <div className="flex items-center gap-1.5 sm:gap-2">
                  <span className="font-display truncate text-[13px] font-bold leading-none sm:text-base">
                    Liyana’s City
                  </span>
                  <span className="shrink-0 font-mono text-[10px] font-semibold text-emerald-700 tabular-nums sm:text-[11px] dark:text-emerald-300">
                    Lv.{levelInfo.level}
                  </span>
                </div>
                <div className="mt-1.5 flex items-center gap-2">
                  <div
                    className="h-1.5 w-16 overflow-hidden rounded-full bg-slate-200 sm:w-28 dark:bg-slate-700/80"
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
                  <span className="hidden font-mono text-[10px] text-slate-600 tabular-nums sm:inline dark:text-slate-300">
                    {visitedShops.length}/{SHOPS.length} shops · {totalXp} XP
                  </span>
                </div>
              </div>
            </div>

            {/* Mobile-only right controls for Row 1: Trophies + primary Shops CTA (always visible!) */}
            <div className="pointer-events-auto flex shrink-0 items-center gap-1 rounded-xl border border-slate-900/12 bg-white/90 p-1 text-slate-800 shadow-lg backdrop-blur-md md:hidden dark:border-white/15 dark:bg-[#111424]/88 dark:text-slate-100">
              <button
                type="button"
                onClick={() => setPanel(panel === 'trophies' ? 'none' : 'trophies')}
                aria-label="Open achievements"
                aria-expanded={panel === 'trophies'}
                className={`flex h-9 items-center gap-1 rounded-lg px-2 text-xs font-medium transition-colors ${
                  panel === 'trophies' ? 'bg-slate-200/80 dark:bg-white/15' : 'hover:bg-slate-100 dark:hover:bg-white/10'
                }`}
              >
                <Trophy className="h-3.5 w-3.5 text-amber-500" />
                <span className="font-mono text-[11px] tabular-nums">
                  {unlockedAchievements.length}/{ACHIEVEMENTS.length}
                </span>
              </button>
              <button
                type="button"
                onClick={() => setPanel(panel === 'shops' ? 'none' : 'shops')}
                aria-label="Open shop directory"
                aria-expanded={panel === 'shops'}
                className="flex h-9 items-center gap-1.5 rounded-lg bg-slate-900 px-2.5 text-xs font-semibold text-white transition-colors hover:bg-slate-800 dark:bg-emerald-400 dark:text-slate-950 dark:hover:bg-emerald-300"
              >
                <Compass className="h-3.5 w-3.5" />
                <span className="text-[11px]">Shops</span>
              </button>
            </div>
          </div>

          {/* Row 2 (Mobile only): Compact Season + Theme + Sound utility bar */}
          <div className="pointer-events-auto flex w-fit items-center gap-1 rounded-xl border border-slate-900/12 bg-white/90 p-1 text-slate-800 shadow-md backdrop-blur-md md:hidden dark:border-white/15 dark:bg-[#111424]/88 dark:text-slate-100">
            <button
              type="button"
              onClick={cycleSeason}
              aria-label={`Change season (currently ${SEASON_PALETTES[season].label})`}
              className="flex h-8 items-center gap-1.5 rounded-lg px-2.5 text-xs font-medium hover:bg-slate-100 dark:hover:bg-white/10"
            >
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: SEASON_PALETTES[season].accentDot }}
                aria-hidden="true"
              />
              <span>{SEASON_PALETTES[season].label}</span>
            </button>
            <span className="h-4 w-px bg-slate-900/12 dark:bg-white/15" aria-hidden="true" />
            <button
              type="button"
              onClick={onToggleRain}
              aria-label={rainEnabled ? 'Turn off rain mode' : 'Turn on rain mode'}
              aria-pressed={rainEnabled}
              title={rainEnabled ? 'Turn off rain mode' : 'Turn on rain mode'}
              className={`flex h-8 w-8 items-center justify-center rounded-lg transition-colors ${
                rainEnabled
                  ? 'bg-sky-500/20 text-sky-600 dark:bg-sky-400/25 dark:text-sky-300'
                  : 'hover:bg-slate-100 dark:hover:bg-white/10'
              }`}
            >
              <CloudRain className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              className="flex h-8 w-8 items-center justify-center rounded-lg hover:bg-slate-100 dark:hover:bg-white/10"
            >
              {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
            <button
              type="button"
              onClick={onToggleSound}
              aria-label={soundEnabled ? 'Mute sounds' : 'Unmute sounds'}
              className="flex h-8 w-8 items-center justify-center rounded-lg hover:bg-slate-100 dark:hover:bg-white/10"
            >
              {soundEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
            </button>
          </div>

          {/* Desktop Right: Single unified control dock */}
          <div className="pointer-events-auto hidden shrink-0 items-center gap-1 rounded-xl border border-slate-900/12 bg-white/90 p-1 text-slate-800 shadow-lg backdrop-blur-md md:flex dark:border-white/15 dark:bg-[#111424]/88 dark:text-slate-100">
            <div className="flex items-center gap-0.5" role="group" aria-label="Season selector">
              {SEASONS.map((s) => {
                const pal = SEASON_PALETTES[s];
                const active = season === s;
                return (
                  <button
                    key={s}
                    type="button"
                    onClick={() => onSeasonChange(s)}
                    aria-pressed={active}
                    className={`flex min-h-[36px] items-center gap-1.5 rounded-lg px-2.5 text-xs font-medium whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 ${
                      active
                        ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-950'
                        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white'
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

            <span className="mx-0.5 h-5 w-px bg-slate-900/12 dark:bg-white/15" aria-hidden="true" />

            <button
              type="button"
              onClick={onToggleRain}
              aria-label={rainEnabled ? 'Turn off rain mode' : 'Turn on rain mode'}
              aria-pressed={rainEnabled}
              title={rainEnabled ? 'Turn off rain mode' : 'Turn on rain mode'}
              className={`flex h-10 w-10 items-center justify-center rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 ${
                rainEnabled
                  ? 'bg-sky-500/20 text-sky-600 dark:bg-sky-400/25 dark:text-sky-300'
                  : 'hover:bg-slate-100 dark:hover:bg-white/10'
              }`}
            >
              <CloudRain className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              className="flex h-10 w-10 items-center justify-center rounded-lg transition-colors hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 dark:hover:bg-white/10"
            >
              {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            <button
              type="button"
              onClick={onToggleSound}
              aria-label={soundEnabled ? 'Mute sounds' : 'Unmute sounds'}
              title={soundEnabled ? 'Mute sounds' : 'Unmute sounds'}
              className="flex h-10 w-10 items-center justify-center rounded-lg transition-colors hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 dark:hover:bg-white/10"
            >
              {soundEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
            </button>

            <button
              type="button"
              onClick={() => setPanel(panel === 'trophies' ? 'none' : 'trophies')}
              aria-label="Open achievements"
              aria-expanded={panel === 'trophies'}
              className={`flex h-10 items-center gap-1.5 rounded-lg px-2.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 ${
                panel === 'trophies'
                  ? 'bg-slate-200/80 dark:bg-white/15'
                  : 'hover:bg-slate-100 dark:hover:bg-white/10'
              }`}
            >
              <Trophy className="h-4 w-4 text-amber-500" />
              <span className="font-mono tabular-nums">
                {unlockedAchievements.length}/{ACHIEVEMENTS.length}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setPanel(panel === 'shops' ? 'none' : 'shops')}
              aria-label="Open shop directory"
              aria-expanded={panel === 'shops'}
              className="ml-0.5 flex h-10 items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 text-xs font-semibold text-white transition-colors hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 dark:bg-emerald-400 dark:text-slate-950 dark:hover:bg-emerald-300"
            >
              <Compass className="h-4 w-4" />
              <span>Shops</span>
            </button>
          </div>

          {/* Shared Dropdown Panel (properly positioned inside viewport on both mobile & desktop!) */}
          <div className="pointer-events-auto">{dropdownPanel}</div>
        </div>
      </header>

      {/* Bottom Helper & Comfortable Mobile Touch Controls */}
      <div className="pointer-events-none fixed inset-x-0 bottom-3 z-40 flex items-end justify-between px-3 sm:px-5">
        <p className="hidden rounded-xl border border-slate-900/10 bg-white/85 px-3.5 py-2 text-[11px] font-medium text-slate-700 backdrop-blur-sm md:block dark:border-white/12 dark:bg-[#111424]/80 dark:text-slate-300">
          ← → Move · Space Double Jump (ride the train!) · Click Ghost · Open Shops
        </p>

        <div className="pointer-events-auto flex items-center gap-2.5 md:hidden">
          <button
            type="button"
            aria-label="Move ghost left"
            onPointerDown={() => onTouchMove(-1)}
            onPointerUp={() => onTouchMove(0)}
            onPointerLeave={() => onTouchMove(0)}
            onPointerCancel={() => onTouchMove(0)}
            className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/25 bg-[#111424]/85 text-white shadow-lg backdrop-blur-md active:scale-95 active:bg-emerald-400 active:text-slate-950"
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
            className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/25 bg-[#111424]/85 text-white shadow-lg backdrop-blur-md active:scale-95 active:bg-emerald-400 active:text-slate-950"
          >
            <ArrowRight className="h-5 w-5" />
          </button>
        </div>

        <div className="pointer-events-auto flex items-center gap-2.5 md:hidden">
          {nearShopName && (
            <button
              type="button"
              onClick={onOpenNearShop}
              className="flex h-14 items-center justify-center rounded-2xl bg-emerald-400 px-4 font-display text-sm font-bold text-slate-950 shadow-lg active:scale-95"
            >
              Open
            </button>
          )}
          <button
            type="button"
            aria-label="Jump"
            onPointerDown={onTouchJump}
            className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/25 bg-[#111424]/85 text-white shadow-lg backdrop-blur-md active:scale-95 active:bg-emerald-400 active:text-slate-950"
          >
            <ArrowUp className="h-5 w-5" />
          </button>
        </div>
      </div>
    </>
  );
};
