import React, { useEffect, useRef } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import { SHOPS, WORLD_HEIGHT, WORLD_WIDTH } from '../data/portfolioData';
import type { Season, ShopId, ThemeMode } from '../types/game';
import { PX_H, PX_W, renderPixelWorld } from '../utils/pixelWorldRenderer';
import { BackgroundTrain } from './BackgroundTrain';
import { PlatformLayer } from './PlatformLayer';

interface PixelWorldCanvasProps {
  season: Season;
  theme: ThemeMode;
  visitedShops: ShopId[];
  hoveredShopId: ShopId | null;
  nearShopId: ShopId | null;
  trainRef: React.RefObject<HTMLDivElement | null>;
  onHoverShop: (id: ShopId | null) => void;
  onOpenShop: (id: ShopId) => void;
}

export const PixelWorldCanvas: React.FC<PixelWorldCanvasProps> = ({
  season,
  theme,
  visitedShops,
  hoveredShopId,
  nearShopId,
  trainRef,
  onHoverShop,
  onOpenShop,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    renderPixelWorld(canvas, season, theme);
  }, [season, theme]);

  return (
    <div
      className="relative"
      style={{ width: `${WORLD_WIDTH}px`, height: `${WORLD_HEIGHT}px` }}
    >
      {/* Layer 1: Unified handcrafted 450×260 pixel-art scene scaled 4× crisply */}
      <canvas
        ref={canvasRef}
        width={PX_W}
        height={PX_H}
        className="pixel-art relative z-0 block h-full w-full"
        aria-label={`Interactive pixel-art cyberpunk city and floating sky islands in ${season} ${theme} mode`}
      />

      {/* Layer 2: Rideable moving curved commuter train on the elevated viaduct */}
      <BackgroundTrain ref={trainRef} theme={theme} season={season} />

      {/* Layer 3: Unmistakable high-contrast jump platforms & walkable shop terrace floors */}
      <PlatformLayer season={season} theme={theme} />

      {/* Layer 4: Interactive Shop Hotspots aligned pixel-for-pixel over every storefront */}
      {SHOPS.map((shop) => {
        const isVisited = visitedShops.includes(shop.id);
        const isHovered = hoveredShopId === shop.id;
        const isNear = nearShopId === shop.id;
        const showPrompt = isHovered || isNear;

        return (
          <div
            key={shop.id}
            className="absolute z-20"
            style={{
              left: `${shop.x - shop.width / 2}px`,
              top: `${shop.y}px`,
              width: `${shop.width}px`,
              height: `${shop.height}px`,
            }}
          >
            {/* Hover / Proximity Open Prompt (sits cleanly in the tall open sky headroom!) */}
            {showPrompt && (
              <div className="animate-prompt-pop pointer-events-none absolute -top-6 left-1/2 z-40 w-max max-w-[235px] -translate-x-1/2 -translate-y-full rounded-xl border-2 border-slate-900 bg-[#fffdf7] px-3.5 py-2 text-center shadow-[4px_4px_0_rgba(15,23,42,0.4)] dark:border-white/80 dark:bg-[#10142e] dark:shadow-[4px_4px_0_rgba(0,0,0,0.65)]">
                <p className="font-display text-sm font-bold leading-tight text-slate-900 dark:text-white">
                  {shop.promptQuestion}
                </p>
                <p className="mt-1 flex items-center justify-center gap-1 text-[11px] font-medium text-emerald-700 dark:text-emerald-300">
                  <span>Click or press E</span>
                  <ArrowUpRight className="h-3 w-3" />
                </p>
                <span
                  className="absolute -bottom-[7px] left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 rounded-br-sm border-b-2 border-r-2 border-slate-900 bg-[#fffdf7] dark:border-white/80 dark:bg-[#10142e]"
                  aria-hidden="true"
                />
              </div>
            )}

            {/* Clickable Doorway + Pixel Plaque Sign */}
            <button
              type="button"
              onMouseEnter={() => onHoverShop(shop.id)}
              onMouseLeave={() => onHoverShop(null)}
              onFocus={() => onHoverShop(shop.id)}
              onBlur={() => onHoverShop(null)}
              onClick={(e) => {
                e.stopPropagation();
                onOpenShop(shop.id);
              }}
              aria-label={`${shop.name}: ${shop.subtitle}. Click to open.`}
              className={`group relative flex h-full w-full flex-col items-center justify-start rounded-xl transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                showPrompt ? 'ring-2 ring-white/90' : 'hover:ring-1 hover:ring-white/60'
              }`}
              style={{
                background: showPrompt
                  ? `linear-gradient(180deg, ${shop.accentHex}2a 0%, ${shop.accentHex}0a 100%)`
                  : 'transparent',
                boxShadow:
                  showPrompt && theme === 'dark'
                    ? `0 0 28px ${shop.accentHex}55`
                    : 'none',
              }}
            >
              <div
                className={`-mt-4 flex items-center gap-1.5 rounded-lg border-2 px-2.5 py-0.5 shadow-md transition-transform duration-150 group-hover:-translate-y-0.5 ${
                  theme === 'dark'
                    ? 'bg-[#0e122b] text-white'
                    : 'bg-[#fffdf7] text-slate-900'
                }`}
                style={{ borderColor: shop.accentHex }}
              >
                <span
                  className="font-mono text-[10px] font-bold"
                  style={{ color: theme === 'dark' ? shop.accentHex : '#475569' }}
                >
                  {shop.code}
                </span>
                <span className="font-display whitespace-nowrap text-[13px] font-bold tracking-wide">
                  {shop.name}
                </span>
                {isVisited && <Check className="h-3.5 w-3.5 text-emerald-500" />}
              </div>

              <span
                className={`mt-auto mb-2.5 rounded-md px-2 py-0.5 font-mono text-[10px] font-bold transition-opacity ${
                  theme === 'dark'
                    ? 'bg-slate-950/85 text-white'
                    : 'bg-slate-900/90 text-white'
                } ${showPrompt ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}
              >
                {isVisited ? 'Visited' : `+${shop.xpReward} XP`}
              </span>
            </button>
          </div>
        );
      })}
    </div>
  );
};
