import React, { forwardRef } from 'react';
import type { Season, ThemeMode } from '../types/game';
import { VIADUCT_PY, PX_SCALE } from '../utils/pixelWorldRenderer';

export const TRAIN_WIDTH = 438; // 3 * 142 + 2 * 6 couplers
export const TRAIN_HEIGHT = 42;
export const TRAIN_TOP_Y = VIADUCT_PY * PX_SCALE - TRAIN_HEIGHT + 2; // 504

interface BackgroundTrainProps {
  theme: ThemeMode;
  season: Season;
  initialX?: number;
}

/**
 * Rideable multi-car commuter train with smooth curved nose/tail edges,
 * rounded windows, soft glowing roof deck (shows it's jumpable!), and headlight beam.
 * Position is updated directly via ref from the physics loop so riding never lags or drifts.
 */
export const BackgroundTrain = forwardRef<HTMLDivElement, BackgroundTrainProps>(
  ({ theme, season, initialX = 220 }, ref) => {
    const isDark = theme === 'dark';

    const bodyMain = isDark ? '#cfd8f0' : '#f1f5f9';
    const bodyShade = isDark ? '#92a1cc' : '#cbd5e1';
    const roof = isDark ? '#4a5580' : '#64748b';
    const stripe =
      season === 'spring'
        ? '#ec4899'
        : season === 'autumn'
        ? '#f97316'
        : '#10b981';
    const windowFill = isDark ? '#fde68a' : '#7dd3fc';
    const windowShade = isDark ? '#f59e0b' : '#38bdf8';
    const outline = isDark ? '#0f172a' : '#334155';

    const renderCar = (idx: number, isFront: boolean, isRear: boolean) => (
      <div
        key={idx}
        className="relative h-[42px] w-[142px] shrink-0"
        aria-hidden="true"
      >
        {/* Curved train shell */}
        <div
          className="relative h-[35px] w-full overflow-hidden border-2"
          style={{
            backgroundColor: bodyMain,
            borderColor: outline,
            borderTopLeftRadius: isRear ? '18px' : '7px',
            borderTopRightRadius: isFront ? '22px' : '7px',
            borderBottomLeftRadius: isRear ? '10px' : '5px',
            borderBottomRightRadius: isFront ? '10px' : '5px',
            boxShadow: isDark
              ? '0 -2px 10px rgba(110, 231, 183, 0.25)'
              : '0 2px 0 rgba(15, 23, 42, 0.25)',
          }}
        >
          {/* Curved roof band with subtle rideable top rim highlight */}
          <div
            className="h-[8px] w-full border-b"
            style={{
              backgroundColor: roof,
              borderColor: outline,
              boxShadow: 'inset 0 2px 0 rgba(255, 255, 255, 0.35)',
            }}
          />

          {/* Rounded passenger windows */}
          <div className="mt-[4px] flex items-center justify-between px-[10px]">
            {[0, 1, 2, 3, 4].map((wIdx) => {
              const isCab = (isFront && wIdx === 4) || (isRear && wIdx === 0);
              return (
                <div
                  key={wIdx}
                  className="h-[11px] overflow-hidden border"
                  style={{
                    width: isCab ? '18px' : '19px',
                    borderColor: outline,
                    backgroundColor: windowFill,
                    borderRadius: isCab
                      ? isFront
                        ? '3px 7px 3px 3px'
                        : '7px 3px 3px 3px'
                      : '3px',
                    boxShadow: isDark
                      ? `inset 0 -3px 0 ${windowShade}66, 0 0 6px ${windowFill}80`
                      : `inset 0 -3px 0 ${windowShade}55`,
                  }}
                />
              );
            })}
          </div>

          {/* Transit accent stripe */}
          <div
            className="mt-[3px] h-[3.5px] w-full"
            style={{ backgroundColor: stripe }}
          />
          {/* Lower curved body shadow */}
          <div
            className="h-[4px] w-full"
            style={{ backgroundColor: bodyShade }}
          />

          {/* Glowing front headlight & rear taillight */}
          {isFront && (
            <span
              className="absolute bottom-[7px] right-[2px] h-[6px] w-[6px] rounded-full bg-amber-100"
              style={{
                boxShadow: isDark ? '0 0 10px 2px rgba(254, 243, 199, 0.9)' : 'none',
              }}
            />
          )}
          {isRear && (
            <span
              className="absolute bottom-[7px] left-[2px] h-[5px] w-[5px] rounded-full bg-rose-500"
              style={{
                boxShadow: isDark ? '0 0 8px 1px rgba(244, 63, 94, 0.9)' : 'none',
              }}
            />
          )}
        </div>

        {/* Rounded AC roof pods sitting flush on top edge */}
        <div
          className="pointer-events-none absolute -top-[3px] left-[26px] h-[4px] w-[26px] rounded-t-md border border-b-0"
          style={{ backgroundColor: bodyShade, borderColor: outline }}
        />
        <div
          className="pointer-events-none absolute -top-[3px] right-[28px] h-[4px] w-[26px] rounded-t-md border border-b-0"
          style={{ backgroundColor: bodyShade, borderColor: outline }}
        />

        {/* Bogie wheels along track */}
        <div className="flex items-center justify-between px-[16px]">
          <div className="flex gap-[4px]">
            <span className="h-[7px] w-[10px] rounded-b-full border border-slate-950 bg-slate-800" />
            <span className="h-[7px] w-[10px] rounded-b-full border border-slate-950 bg-slate-800" />
          </div>
          <div className="flex gap-[4px]">
            <span className="h-[7px] w-[10px] rounded-b-full border border-slate-950 bg-slate-800" />
            <span className="h-[7px] w-[10px] rounded-b-full border border-slate-950 bg-slate-800" />
          </div>
        </div>
      </div>
    );

    return (
      <div
        className="pointer-events-none absolute left-0 right-0 z-[13] overflow-hidden"
        style={{ top: `${TRAIN_TOP_Y - 4}px`, height: `${TRAIN_HEIGHT + 16}px` }}
        aria-hidden="true"
      >
        <div
          ref={ref}
          className="flex items-end gap-[6px] pt-[4px] will-change-transform"
          style={{ transform: `translate3d(${initialX}px, 0, 0)` }}
        >
          {renderCar(0, false, true)}
          <div className="mb-[13px] h-[12px] w-[6px] -mx-[6px] rounded-sm bg-slate-800/90" />
          {renderCar(1, false, false)}
          <div className="mb-[13px] h-[12px] w-[6px] -mx-[6px] rounded-sm bg-slate-800/90" />
          {renderCar(2, true, false)}
          {isDark && (
            <div
              className="mb-[7px] -ml-[4px] h-[22px] w-[118px] shrink-0"
              style={{
                background:
                  'linear-gradient(90deg, rgba(254, 243, 199, 0.5) 0%, rgba(254, 243, 199, 0.14) 55%, rgba(254, 243, 199, 0) 100%)',
                clipPath: 'polygon(0 38%, 100% 0%, 100% 100%, 0 62%)',
              }}
            />
          )}
        </div>
      </div>
    );
  }
);

BackgroundTrain.displayName = 'BackgroundTrain';
