import React from 'react';
import type { Season, ThemeMode } from '../types/game';

interface GhostCharacterProps {
  x: number;
  y: number;
  facing: 'left' | 'right';
  isMoving: boolean;
  isGrounded: boolean;
  spinKey: number;
  speech: string | null;
  shadowY: number;
  theme: ThemeMode;
  season?: Season;
  rainEnabled?: boolean;
  onClick: () => void;
}

const ACCESSORY_COLOR: Record<Season, [string, string]> = {
  spring: ['#f472b6', '#fbcfe8'],
  summer: ['#34d399', '#a7f3d0'],
  autumn: ['#f97316', '#fed7aa'],
  winter: ['#38bdf8', '#e0f2fe'],
};

const UMBRELLA_COLOR: Record<Season, { dark: string; main: string; light: string; rim: string }> = {
  spring: { dark: '#be185d', main: '#f472b6', light: '#fbcfe8', rim: '#831843' },
  summer: { dark: '#059669', main: '#34d399', light: '#a7f3d0', rim: '#064e3b' },
  autumn: { dark: '#c2410c', main: '#fb923c', light: '#fed7aa', rim: '#7c2d12' },
  winter: { dark: '#0284c7', main: '#38bdf8', light: '#e0f2fe', rim: '#0c4a6e' },
};

export const GhostCharacter: React.FC<GhostCharacterProps> = ({
  x,
  y,
  facing,
  isMoving,
  isGrounded,
  spinKey,
  speech,
  shadowY,
  theme,
  season = 'spring',
  rainEnabled = false,
  onClick,
}) => {
  const heightAboveGround = Math.max(0, shadowY - y);
  const shadowScale = Math.max(0.32, 1 - heightAboveGround / 300);
  const shadowOpacity = Math.max(0.14, 0.44 - heightAboveGround / 480);
  const [accDark, accLight] = ACCESSORY_COLOR[season];
  const umb = UMBRELLA_COLOR[season];

  return (
    <>
      {/* Grounded contact shadow directly beneath the ghost */}
      <div
        className="pointer-events-none absolute left-0 top-0 z-20 rounded-full bg-slate-950"
        style={{
          width: rainEnabled ? '58px' : '48px',
          height: '10px',
          opacity: shadowOpacity,
          transform: `translate3d(${x - (rainEnabled ? 29 : 24)}px, ${shadowY - 5}px, 0) scaleX(${shadowScale})`,
        }}
        aria-hidden="true"
      />

      <div
        className="absolute left-0 top-0 z-30 select-none"
        style={{
          width: '62px',
          height: '68px',
          transform: `translate3d(${x - 31}px, ${y - 68}px, 0)`,
        }}
      >
        {/* Curved pixel speech bubble (floats cleanly above umbrella during rain!) */}
        {speech && (
          <div
            role="status"
            aria-live="polite"
            className={`animate-prompt-pop pointer-events-none absolute left-1/2 z-40 w-56 -translate-x-1/2 -translate-y-full rounded-xl border-2 border-slate-900 bg-[#fffdf7] px-3.5 py-2 text-center text-xs font-medium leading-snug text-slate-900 shadow-[4px_4px_0_rgba(15,23,42,0.35)] dark:border-white/80 dark:bg-[#10142e] dark:text-slate-100 ${
              rainEnabled ? '-top-14' : '-top-3'
            }`}
          >
            {speech}
            <span
              className="absolute -bottom-[7px] left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 rounded-br-sm border-b-2 border-r-2 border-slate-900 bg-[#fffdf7] dark:border-white/80 dark:bg-[#10142e]"
              aria-hidden="true"
            />
          </div>
        )}

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onClick();
          }}
          title="Click to chat with the ghost!"
          aria-label="Interact with the floating ghost character"
          className="group relative flex h-full w-full items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          <div
            key={spinKey}
            className={`relative ${spinKey > 0 ? 'animate-ghost-spin' : ''}`}
          >
            <div className={isGrounded ? 'animate-ghost-bob' : ''}>
              {/* Seasonal Pixel-Art Umbrella held overhead when Rain Mode is active */}
              {rainEnabled && (
                <svg
                  viewBox="0 0 34 26"
                  className="pixel-art pointer-events-none absolute -top-[42px] left-1/2 z-20 h-[66px] w-[86px] -translate-x-1/2 transition-transform duration-150"
                  shapeRendering="crispEdges"
                  style={{
                    transform: `translateX(${facing === 'left' ? '-53%' : '-47%'}) scaleX(${
                      facing === 'left' ? -1 : 1
                    }) rotate(${isMoving ? 4 : 0}deg)`,
                  }}
                  aria-hidden="true"
                >
                  {/* Little rain bead tip / finial */}
                  <rect x="16" y="0" width="2" height="2" fill={umb.rim} />
                  <rect x="17" y="0" width="1" height="1" fill="#e0f2fe" />

                  {/* Outer dark outline dome */}
                  <path
                    d="M11 2h12v1h4v2h3v2h2v3h1v3H1v-3h1V7h2V5h3V3h4z"
                    fill={umb.rim}
                  />
                  {/* Main seasonal canopy */}
                  <path
                    d="M11 3h12v1h4v2h2v2h2v3H3V8h2V6h2V4h4z"
                    fill={umb.main}
                  />
                  {/* Right-side shaded panel */}
                  <rect x="21" y="4" width="6" height="7" fill={umb.dark} />
                  <rect x="27" y="6" width="3" height="5" fill={umb.dark} />
                  <rect x="19" y="10" width="12" height="1" fill={umb.dark} />
                  {/* Left-side specular glossy highlight */}
                  <path d="M10 4h6v2h-4v2H8V6h2z" fill={umb.light} />
                  <rect x="6" y="7" width="3" height="2" fill={umb.light} />
                  <rect x="12" y="4" width="2" height="1" fill="#ffffff" />
                  <rect x="10" y="5" width="2" height="1" fill="#ffffff" />
                  {/* Vertical canopy rib lines */}
                  <rect x="11" y="4" width="1" height="7" fill={umb.dark} opacity="0.55" />
                  <rect x="22" y="4" width="1" height="7" fill={umb.rim} opacity="0.45" />
                  {/* Cute scalloped bottom edge */}
                  <rect x="2" y="11" width="5" height="2" fill={umb.main} />
                  <rect x="8" y="11" width="5" height="2" fill={umb.main} />
                  <rect x="14" y="11" width="6" height="2" fill={umb.main} />
                  <rect x="21" y="11" width="5" height="2" fill={umb.dark} />
                  <rect x="27" y="11" width="5" height="2" fill={umb.dark} />
                  <rect x="1" y="12" width="32" height="1" fill={umb.rim} opacity="0.7" />
                  {/* Tiny sparkling water droplets rolling off edge */}
                  <rect x="3" y="14" width="1" height="2" fill="#bae6fd" />
                  <rect x="30" y="15" width="1" height="2" fill="#e0f2fe" />
                  {/* Wooden/metal umbrella shaft down to ghost's waving hand */}
                  <rect x="19" y="13" width="2" height="10" fill="#4d2c1e" />
                  <rect x="19" y="13" width="1" height="10" fill="#92400e" />
                  {/* Curved J-handle grip */}
                  <rect x="19" y="23" width="4" height="2" fill="#3b1d12" />
                  <rect x="21" y="21" width="2" height="3" fill="#4d2c1e" />
                </svg>
              )}

              {/* Ethereal night glow */}
              {theme === 'dark' && (
                <div
                  className="absolute inset-1 rounded-full bg-indigo-200/35 blur-md transition-opacity group-hover:opacity-100"
                  aria-hidden="true"
                />
              )}

              {/* Richly shaded 24×28 pixel-art ghost with seasonal sprout/bow */}
              <svg
                viewBox="0 0 24 28"
                className="pixel-art relative h-16 w-14 transition-transform duration-150"
                shapeRendering="crispEdges"
                style={{
                  transform: `scaleX(${facing === 'left' ? -1 : 1}) rotate(${
                    isMoving ? 5 : 0
                  }deg)`,
                }}
              >
                {/* Seasonal leaf/bow clip on crown */}
                <rect x="11" y="1" width="2" height="3" fill="#4d2c1e" />
                <rect x="13" y="1" width="4" height="2" fill={accDark} />
                <rect x="14" y="0" width="3" height="2" fill={accLight} />
                <rect x="8" y="2" width="3" height="2" fill={accDark} />
                <rect x="8" y="1" width="2" height="1" fill={accLight} />

                {/* Deep indigo pixel outline */}
                <path
                  d="M7 4h10v1h2v2h1v3h1v11h-1v3h-1v2h-2v-1h-2v2h-2v-2h-2v2H9v-2H7v1H5v-2H4v-3H3V10h1V7h1V5h2z"
                  fill={theme === 'dark' ? '#26234d' : '#334155'}
                />

                {/* Base lavender-white midtone */}
                <path
                  d="M7 5h10v1h2v2h1v13h-1v2h-1v1h-1v-1h-2v2h-2v-2h-2v2H9v-2H7v1H6v-1H5v-2H4V8h1V6h2z"
                  fill={theme === 'dark' ? '#dce3ff' : '#eef2ff'}
                />

                {/* Bright top-left porcelain highlight */}
                <path
                  d="M7 5h8v1h2v2h1v7h-1v2h-1v1h-4v-1H8v-2H6v-2H5V8h2V6z"
                  fill="#ffffff"
                />
                {/* Extra rim specular pixel */}
                <rect x="7" y="7" width="2" height="2" fill="#ffffff" />
                <rect x="6" y="9" width="1" height="3" fill="#ffffff" />

                {/* Soft cool shadow contour on lower belly & tail wisps */}
                <path
                  d="M5 17h2v2h2v1h4v-1h4v-2h2v4h-1v2h-1v-1h-2v2h-2v-2h-2v2H9v-2H7v1H6v-2H5z"
                  fill={theme === 'dark' ? '#b8c4f2' : '#cbd5e1'}
                />
                <rect x="17" y="9" width="2" height="9" fill={theme === 'dark' ? '#c7d2fe' : '#dbeafe'} />

                {/* Cute waving side nub hands (right arm tucked near umbrella shaft when raining!) */}
                <rect x="2" y="13" width="2" height="3" fill={theme === 'dark' ? '#26234d' : '#334155'} />
                <rect x="3" y="14" width="2" height="2" fill="#e0e7ff" />
                {rainEnabled ? (
                  <>
                    <rect x="19" y="11" width="3" height="3" fill={theme === 'dark' ? '#26234d' : '#334155'} />
                    <rect x="19" y="12" width="2" height="2" fill="#ffffff" />
                  </>
                ) : (
                  <>
                    <rect x="20" y="12" width="2" height="3" fill={theme === 'dark' ? '#26234d' : '#334155'} />
                    <rect x="19" y="13" width="2" height="2" fill="#ffffff" />
                  </>
                )}

                {/* Expressive sparkling pixel eyes */}
                <rect x="8" y="11" width="2" height="3" fill="#1e1b4b" />
                <rect x="14" y="11" width="2" height="3" fill="#1e1b4b" />
                <rect x="8" y="11" width="1" height="1" fill="#ffffff" />
                <rect x="14" y="11" width="1" height="1" fill="#ffffff" />
                <rect x="9" y="13" width="1" height="1" fill="#818cf8" />
                <rect x="15" y="13" width="1" height="1" fill="#818cf8" />

                {/* Rosy pixel cheeks */}
                <rect x="6" y="14" width="2" height="1" fill="#f9a8d4" />
                <rect x="16" y="14" width="2" height="1" fill="#f9a8d4" />

                {/* Tiny cute cat-like smile */}
                <rect x="11" y="14" width="2" height="1" fill="#312e81" />
                <rect x="10" y="13" width="1" height="1" fill="#312e81" opacity="0.35" />
                <rect x="13" y="13" width="1" height="1" fill="#312e81" opacity="0.35" />

                {/* Little scarf matching the season! */}
                <rect x="7" y="16" width="10" height="2" fill={accDark} />
                <rect x="8" y="16" width="6" height="1" fill={accLight} />
                <rect x="15" y="18" width="2" height="3" fill={accDark} />
                <rect x="15" y="19" width="1" height="2" fill={accLight} />
              </svg>
            </div>
          </div>
        </button>
      </div>
    </>
  );
};
