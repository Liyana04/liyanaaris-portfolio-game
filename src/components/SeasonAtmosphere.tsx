import React, { useMemo } from 'react';
import type { Season, ThemeMode } from '../types/game';

interface SeasonAtmosphereProps {
  season: Season;
  theme: ThemeMode;
  rainEnabled?: boolean;
}

interface ParticleConfig {
  id: number;
  left: number;
  w: number;
  h: number;
  duration: number;
  delay: number;
  drift: number;
  rot: number;
  opacity: number;
  color: string;
}

interface RainDropConfig {
  id: number;
  left: number;
  h: number;
  duration: number;
  delay: number;
  opacity: number;
}

const BACKDROP_GRADIENTS: Record<Season, Record<ThemeMode, string>> = {
  spring: {
    dark: 'linear-gradient(180deg, #121433 0%, #231e4d 45%, #3f2e5e 75%, #101226 100%)',
    light: 'linear-gradient(180deg, #3b82d6 0%, #72b1f2 48%, #ffe1ec 82%, #3b4254 100%)',
  },
  summer: {
    dark: 'linear-gradient(180deg, #071226 0%, #10254a 45%, #1b3d69 78%, #101226 100%)',
    light: 'linear-gradient(180deg, #1d78d8 0%, #4aa7f5 48%, #8cd2fc 82%, #3b4254 100%)',
  },
  autumn: {
    dark: 'linear-gradient(180deg, #171024 0%, #2e1a36 45%, #522536 78%, #101226 100%)',
    light: 'linear-gradient(180deg, #4a6fa8 0%, #8a8ab8 48%, #ffe0a6 82%, #3b4254 100%)',
  },
  winter: {
    dark: 'linear-gradient(180deg, #080e1c 0%, #12203b 45%, #22385c 78%, #101226 100%)',
    light: 'linear-gradient(180deg, #4e78ad 0%, #88b0d9 48%, #f2f8ff 82%, #3b4254 100%)',
  },
};

/** Sky gradient backdrop isolated strictly behind the pixel city canvas (z-0) */
export const SeasonAtmosphere: React.FC<SeasonAtmosphereProps> = ({
  season,
  theme,
  rainEnabled = false,
}) => {
  const rainBackdrop =
    theme === 'dark'
      ? 'linear-gradient(180deg, #070b18 0%, #131c33 50%, #1d2c4a 82%, #0c1020 100%)'
      : 'linear-gradient(180deg, #4a5c78 0%, #6b7f9c 50%, #9ab0c7 82%, #3b4557 100%)';

  return (
    <div
      className="pointer-events-none absolute inset-0 z-0 isolate overflow-hidden transition-all duration-500"
      style={{ background: rainEnabled ? rainBackdrop : BACKDROP_GRADIENTS[season][theme] }}
      aria-hidden="true"
    />
  );
};

/** Transparent pixel weather particles, optional diagonal rain streaks & splashes floating over the city (z-20) */
export const SeasonWeatherOverlay: React.FC<SeasonAtmosphereProps> = ({
  season,
  theme,
  rainEnabled = false,
}) => {
  const isDark = theme === 'dark';

  const particles = useMemo<ParticleConfig[]>(() => {
    const count =
      season === 'winter' ? 54 : season === 'spring' ? 38 : season === 'autumn' ? 32 : 24;

    const paletteBySeason: Record<Season, string[]> = {
      spring: ['#ff99cc', '#ffcce3', '#ffe8f3', '#f472b6'],
      summer: isDark ? ['#fef08a', '#fde047', '#bef264'] : ['#fff9c4', '#fef08a', '#ffffff'],
      autumn: ['#de5b1f', '#f59e2e', '#c93822', '#ffd166'],
      winter: ['#ffffff', '#e0f2fe', '#bae6fd'],
    };

    const colors = paletteBySeason[season];

    return Array.from({ length: count }, (_, i) => {
      const r1 = (((i + 1) * 9301 + 49297) % 233280) / 233280;
      const r2 = (((i + 7) * 4321 + 12345) % 233280) / 233280;
      const r3 = (((i + 13) * 7919 + 31337) % 233280) / 233280;
      const w =
        season === 'autumn'
          ? 7 + Math.round(r2 * 5)
          : season === 'spring'
          ? 6 + Math.round(r2 * 4)
          : season === 'winter'
          ? 4 + Math.round(r2 * 4)
          : 4 + Math.round(r2 * 3);
      const h =
        season === 'autumn'
          ? Math.max(4, w - 3)
          : season === 'spring'
          ? Math.max(4, w - 2)
          : w;

      return {
        id: i,
        left: Math.round(r1 * 100),
        w,
        h,
        duration:
          season === 'winter'
            ? 6 + r3 * 6
            : season === 'autumn'
            ? 7 + r3 * 6
            : season === 'summer'
            ? 10 + r3 * 8
            : 8 + r3 * 6,
        delay: -(r2 * 14),
        drift: Math.round((r1 - 0.5) * (season === 'autumn' ? 220 : 140)),
        rot: Math.round(140 + r3 * 280),
        opacity: isDark ? 0.8 + r2 * 0.2 : 0.88 + r2 * 0.12,
        color: colors[i % colors.length],
      };
    });
  }, [season, isDark]);

  const rainDrops = useMemo<RainDropConfig[]>(() => {
    return Array.from({ length: 68 }, (_, i) => {
      const r1 = (((i + 3) * 9301 + 49297) % 233280) / 233280;
      const r2 = (((i + 11) * 4321 + 12345) % 233280) / 233280;
      const r3 = (((i + 19) * 7919 + 31337) % 233280) / 233280;
      return {
        id: i,
        left: Math.round(r1 * 106),
        h: 12 + Math.round(r2 * 14),
        duration: 0.58 + r3 * 0.38,
        delay: -(r2 * 2),
        opacity: isDark ? 0.48 + r3 * 0.34 : 0.52 + r3 * 0.3,
      };
    });
  }, [isDark]);

  const splashes = useMemo(
    () =>
      Array.from({ length: 18 }, (_, i) => {
        const r1 = (((i + 5) * 9301 + 49297) % 233280) / 233280;
        const r2 = (((i + 17) * 4321 + 12345) % 233280) / 233280;
        return {
          id: i,
          left: 4 + Math.round(r1 * 92),
          bottom: 10 + Math.round(r2 * 26),
          duration: 0.9 + r1 * 0.9,
          delay: -(r2 * 2),
        };
      }),
    []
  );

  return (
    <div
      className="pointer-events-none absolute inset-0 z-20 overflow-hidden"
      aria-hidden="true"
    >
      {/* Cool overcast tint when Rain Mode is active */}
      {rainEnabled && (
        <div
          className="absolute inset-0 transition-opacity duration-500"
          style={{
            background: isDark
              ? 'linear-gradient(180deg, rgba(14,26,56,0.38) 0%, rgba(16,32,62,0.22) 55%, rgba(9,16,34,0.32) 100%)'
              : 'linear-gradient(180deg, rgba(56,78,108,0.30) 0%, rgba(71,94,125,0.16) 60%, rgba(51,65,85,0.22) 100%)',
          }}
        />
      )}

      {/* Light mode diagonal sunlit sky shafts (hidden during rain) */}
      {!rainEnabled && !isDark && (season === 'summer' || season === 'spring' || season === 'autumn') && (
        <div
          className="absolute inset-0 opacity-30"
          style={{
            background:
              'linear-gradient(125deg, rgba(255,255,255,0) 20%, rgba(255,252,214,0.45) 38%, rgba(255,255,255,0) 52%, rgba(255,252,214,0.28) 68%, rgba(255,255,255,0) 80%)',
          }}
        />
      )}

      {/* Subtle seasonal atmospheric radial glow */}
      {!rainEnabled && (
        <div
          className="absolute inset-0 transition-colors duration-500"
          style={{
            background:
              season === 'winter'
                ? isDark
                  ? 'radial-gradient(circle at 50% 0%, rgba(186,230,253,0.14), transparent 60%)'
                  : 'radial-gradient(circle at 50% 0%, rgba(240,249,255,0.24), transparent 65%)'
                : season === 'autumn'
                ? 'radial-gradient(circle at 80% 10%, rgba(251,146,60,0.16), transparent 55%)'
                : season === 'spring'
                ? 'radial-gradient(circle at 20% 10%, rgba(249,168,212,0.14), transparent 55%)'
                : 'transparent',
          }}
        />
      )}

      {/* Rain Mode: crisp diagonal pixel rain streaks + ground splash ripples */}
      {rainEnabled ? (
        <>
          {rainDrops.map((drop) => (
            <span
              key={`rain-${drop.id}`}
              className="rain-drop"
              style={
                {
                  left: `${drop.left}%`,
                  width: '2px',
                  height: `${drop.h}px`,
                  background: isDark
                    ? 'linear-gradient(180deg, rgba(186,230,253,0) 0%, rgba(186,230,253,0.92) 100%)'
                    : 'linear-gradient(180deg, rgba(224,242,254,0) 0%, rgba(240,249,255,0.96) 100%)',
                  '--r-duration': `${drop.duration}s`,
                  '--r-delay': `${drop.delay}s`,
                  '--r-opacity': `${drop.opacity}`,
                } as React.CSSProperties
              }
            />
          ))}
          {splashes.map((sp) => (
            <span
              key={`splash-${sp.id}`}
              className="rain-splash rounded-full"
              style={
                {
                  left: `${sp.left}%`,
                  bottom: `${sp.bottom}px`,
                  width: '12px',
                  height: '2px',
                  backgroundColor: isDark ? '#bae6fd' : '#f0f9ff',
                  '--s-duration': `${sp.duration}s`,
                  '--s-delay': `${sp.delay}s`,
                } as React.CSSProperties
              }
            />
          ))}
        </>
      ) : (
        /* Normal seasonal pixel particles */
        particles.map((pt) => (
          <span
            key={`${season}-${theme}-${pt.id}`}
            className="season-particle"
            style={
              {
                left: `${pt.left}%`,
                width: `${pt.w}px`,
                height: `${pt.h}px`,
                backgroundColor: pt.color,
                boxShadow:
                  season === 'summer' && isDark
                    ? '0 0 10px rgba(253, 224, 71, 0.95)'
                    : season === 'winter'
                    ? '0 0 4px rgba(255, 255, 255, 0.85)'
                    : 'none',
                borderRadius: '0px',
                '--p-duration': `${pt.duration}s`,
                '--p-delay': `${pt.delay}s`,
                '--p-drift': `${pt.drift}px`,
                '--p-rot': `${pt.rot}deg`,
                '--p-opacity': `${pt.opacity}`,
              } as React.CSSProperties
            }
          />
        ))
      )}
    </div>
  );
};
