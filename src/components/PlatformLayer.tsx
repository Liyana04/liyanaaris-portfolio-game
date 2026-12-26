import React from 'react';
import { PLATFORMS, SEASON_PALETTES } from '../data/portfolioData';
import type { Season, ThemeMode } from '../types/game';

interface PlatformLayerProps {
  season: Season;
  theme: ThemeMode;
}

/**
 * Unmistakable foreground playable floor & jump-platform layer.
 * Clearly separates what the ghost can STAND / JUMP on from the background art.
 */
export const PlatformLayer: React.FC<PlatformLayerProps> = ({ season, theme }) => {
  const isDark = theme === 'dark';
  const pal = SEASON_PALETTES[season];

  return (
    <div className="pointer-events-none absolute inset-0 z-[12]" aria-hidden="true">
      {PLATFORMS.map((plat) => {
        if (plat.kind === 'street') {
          // Crisp walkable storefront pavement curb highlight across all 4 street shops
          return (
            <div
              key={plat.id}
              className="absolute left-0 right-0"
              style={{ top: `${plat.y - 4}px`, width: `${plat.width}px` }}
            >
              <div
                className="h-[5px] w-full"
                style={{
                  backgroundColor:
                    season === 'winter'
                      ? '#f0f9ff'
                      : isDark
                      ? '#a5b4fc'
                      : '#f8fafc',
                  boxShadow: isDark
                    ? '0 0 12px rgba(165, 180, 252, 0.35)'
                    : '0 2px 0 rgba(15, 23, 42, 0.25)',
                }}
              />
              <div
                className="h-[4px] w-full"
                style={{
                  backgroundColor: isDark ? '#1e2245' : '#475569',
                }}
              />
            </div>
          );
        }

        if (plat.kind === 'island' || plat.kind === 'bridge') {
          // Solid walkable stone & turf terrace deck right in front of upper shops!
          const topColor =
            season === 'winter'
              ? '#f0f9ff'
              : season === 'autumn'
              ? '#fde68a'
              : season === 'spring'
              ? '#bbf7d0'
              : '#bef264';

          return (
            <div
              key={plat.id}
              className="absolute"
              style={{
                left: `${plat.x}px`,
                top: `${plat.y - 2}px`,
                width: `${plat.width}px`,
              }}
            >
              {/* Crisp bright walkable terrace floor plank */}
              <div
                className="relative h-[8px] w-full border-x-2 border-t-2"
                style={{
                  backgroundColor: topColor,
                  borderColor: isDark ? '#0f172a' : '#1e293b',
                  boxShadow: isDark
                    ? '0 0 14px rgba(167, 243, 208, 0.38), 0 4px 0 rgba(15, 23, 42, 0.72)'
                    : '0 4px 0 rgba(15, 23, 42, 0.38)',
                }}
              >
                {/* Flagstone paving joints so it clearly reads as a walkable floor */}
                <div className="flex h-full w-full justify-evenly opacity-35">
                  {Array.from({ length: Math.max(4, Math.floor(plat.width / 48)) }).map((_, i) => (
                    <span key={i} className="h-full w-[2px] bg-slate-900" />
                  ))}
                </div>
              </div>
              {/* Solid stone lip beneath the terrace */}
              <div
                className="h-[6px] w-full border-x-2 border-b-2"
                style={{
                  backgroundColor: pal.grassEdge,
                  borderColor: isDark ? '#0f172a' : '#1e293b',
                }}
              />
            </div>
          );
        }

        // Bolted high-contrast steel jump-through catwalk decks!
        return (
          <div
            key={plat.id}
            className="absolute"
            style={{
              left: `${plat.x}px`,
              top: `${plat.y - 2}px`,
              width: `${plat.width}px`,
            }}
          >
            {/* Dark drop shadow beneath ledge separating it strongly from background */}
            <div
              className="absolute -bottom-[7px] left-[4px] right-[4px] h-[7px] rounded-b-sm bg-slate-950/40"
            />
            {/* High-contrast glowing landing rim */}
            <div
              className="relative flex h-[7px] w-full items-center justify-between border-x-2 border-t-2 px-1"
              style={{
                backgroundColor:
                  season === 'winter'
                    ? '#e0f2fe'
                    : isDark
                    ? '#6ee7b7'
                    : '#fde047',
                borderColor: '#0f172a',
                boxShadow: isDark
                  ? '0 0 12px rgba(110, 231, 183, 0.48)'
                  : '0 2px 0 rgba(15, 23, 42, 0.35)',
              }}
            />
            {/* Solid steel deck beam with pixel bolts */}
            <div
              className="relative flex h-[11px] w-full items-center justify-between border-2 border-t-0 px-2"
              style={{
                backgroundColor: isDark ? '#272f57' : '#475569',
                borderColor: '#0f172a',
              }}
            >
              <span className="h-[4px] w-[4px] bg-slate-300/80" />
              <span className="h-[2px] flex-1 mx-2 bg-slate-950/45" />
              <span className="h-[4px] w-[4px] bg-slate-300/80" />
            </div>
            {/* Optional tiny subtle "Step" arrow indicator on key jump-start ledges */}
            {plat.label && (
              <span
                className={`absolute -top-5 left-1/2 -translate-x-1/2 whitespace-nowrap px-1.5 py-0.5 font-mono text-[9px] font-bold tracking-wide ${
                  isDark
                    ? 'bg-slate-950/75 text-emerald-300'
                    : 'bg-slate-900/85 text-amber-200'
                }`}
              >
                ↑ {plat.label}
              </span>
            )}
          </div>
        );
      })}
    </div>
  );
};
