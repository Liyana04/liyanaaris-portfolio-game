/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Award } from 'lucide-react';
import { GhostCharacter } from './components/GhostCharacter';
import { HudOverlay } from './components/HudOverlay';
import { PixelWorldCanvas } from './components/PixelWorldCanvas';
import { SeasonAtmosphere, SeasonWeatherOverlay } from './components/SeasonAtmosphere';
import { ShopModal } from './components/ShopModal';
import { StartOverlay } from './components/StartOverlay';
import {
  ACHIEVEMENTS,
  GHOST_LINES,
  GROUND_Y,
  ORBS,
  PLATFORMS,
  SHOPS,
  WORLD_HEIGHT,
  WORLD_WIDTH,
} from './data/portfolioData';
import { useGameStorage } from './hooks/useGameStorage';
import type { Season, ShopId } from './types/game';
import {
  DOUBLE_JUMP_VELOCITY,
  JUMP_VELOCITY,
  advanceTrain,
  stepGhostPhysics,
} from './utils/physics';
import { setRainAmbience, sfx } from './utils/sound';

interface Toast {
  id: number;
  title: string;
  subtitle: string;
}

export default function App() {
  const [hasStarted, setHasStarted] = useState(false);
  const [activeShop, setActiveShop] = useState<ShopId | null>(null);
  const [hoveredShopId, setHoveredShopId] = useState<ShopId | null>(null);
  const [toast, setToast] = useState<Toast | null>(null);
  const [speech, setSpeech] = useState<string | null>(null);
  const [spinKey, setSpinKey] = useState(0);
  const speechTimerRef = useRef<number | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const lineIndexRef = useRef(0);
  const soundEnabledRef = useRef(true);

  const showToast = useCallback((title: string, subtitle: string) => {
    setToast({ id: Date.now(), title, subtitle });
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToast(null), 3200);
  }, []);

  const handleAchievement = useCallback(
    (achId: string) => {
      const ach = ACHIEVEMENTS.find((a) => a.id === achId);
      if (!ach) return;
      sfx.achievement(soundEnabledRef.current);
      showToast(`Achievement: ${ach.title}`, `+${ach.xpBonus} XP · ${ach.description}`);
    },
    [showToast]
  );

  const {
    save,
    totalXp,
    visitShop,
    collectOrb,
    recordGhostChat,
    recordSkyJump,
    setSeason,
    setTheme,
    toggleRain,
    toggleSound,
    updateNoteDraft,
    resetProgress,
  } = useGameStorage(handleAchievement);

  useEffect(() => {
    soundEnabledRef.current = save.soundEnabled;
  }, [save.soundEnabled]);

  useEffect(() => {
    setRainAmbience(hasStarted && save.rainEnabled && save.soundEnabled);
    return () => {
      setRainAmbience(false);
    };
  }, [hasStarted, save.rainEnabled, save.soundEnabled]);

  // Physics refs for silky 60fps loop without re-rendering heavy components unnecessarily
  const trainDomRef = useRef<HTMLDivElement | null>(null);
  const trainXRef = useRef(220);

  const playerRef = useRef({
    x: 640,
    y: GROUND_Y,
    vx: 0,
    vy: 0,
    facing: 'right' as 'left' | 'right',
    isGrounded: true,
    ridingTrain: false,
    jumpsLeft: 2,
    coyoteTimer: 0,
    targetX: null as number | null,
  });

  const keysRef = useRef({ left: false, right: false, touchDir: 0 as -1 | 0 | 1 });
  const collectedOrbsRef = useRef<Set<string>>(new Set(save.collectedOrbs));
  const activeShopRef = useRef<ShopId | null>(null);
  const hasStartedRef = useRef(false);

  useEffect(() => {
    collectedOrbsRef.current = new Set(save.collectedOrbs);
  }, [save.collectedOrbs]);

  useEffect(() => {
    activeShopRef.current = activeShop;
  }, [activeShop]);

  useEffect(() => {
    hasStartedRef.current = hasStarted;
  }, [hasStarted]);

  // Viewport sizing for responsive scaling & camera follow
  const [viewport, setViewport] = useState(() => ({
    w: typeof window !== 'undefined' ? window.innerWidth : 1440,
    h: typeof window !== 'undefined' ? window.innerHeight : 820,
  }));

  useEffect(() => {
    const onResize = () => setViewport({ w: window.innerWidth, h: window.innerHeight });
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const [renderState, setRenderState] = useState({
    x: 640,
    y: GROUND_Y,
    facing: 'right' as 'left' | 'right',
    isMoving: false,
    isGrounded: true,
    shadowY: GROUND_Y,
    nearShopId: null as ShopId | null,
  });

  const performJump = useCallback(() => {
    if (!hasStartedRef.current || activeShopRef.current) return;
    const p = playerRef.current;
    if (p.isGrounded || p.coyoteTimer > 0) {
      p.vy = JUMP_VELOCITY;
      p.isGrounded = false;
      p.ridingTrain = false;
      p.coyoteTimer = 0;
      p.jumpsLeft = 1;
      sfx.jump(soundEnabledRef.current, false);
    } else if (p.jumpsLeft > 0) {
      p.vy = DOUBLE_JUMP_VELOCITY;
      p.ridingTrain = false;
      p.jumpsLeft -= 1;
      sfx.jump(soundEnabledRef.current, true);
    }
  }, []);

  const handleOpenShop = useCallback(
    (id: ShopId) => {
      sfx.openShop(soundEnabledRef.current);
      setActiveShop(id);
      setHoveredShopId(null);
      const isNew = visitShop(id);
      if (isNew) {
        const shop = SHOPS.find((s) => s.id === id);
        if (shop) {
          showToast(`Discovered ${shop.name}`, `+${shop.xpReward} XP saved locally`);
        }
      }
    },
    [visitShop, showToast]
  );

  const handleCloseShop = useCallback(() => {
    sfx.closeModal(soundEnabledRef.current);
    setActiveShop(null);
  }, []);

  const handleHoverShop = useCallback((id: ShopId | null) => {
    setHoveredShopId((prev) => {
      if (prev !== id && id !== null) sfx.hover(soundEnabledRef.current);
      return id;
    });
  }, []);

  const handleGhostClick = useCallback(() => {
    const nextLine = GHOST_LINES[lineIndexRef.current % GHOST_LINES.length];
    lineIndexRef.current += 1;
    setSpinKey((k) => k + 1);
    setSpeech(nextLine);
    sfx.ghost(soundEnabledRef.current);
    recordGhostChat();
    if (speechTimerRef.current) window.clearTimeout(speechTimerRef.current);
    speechTimerRef.current = window.setTimeout(() => setSpeech(null), 3800);
  }, [recordGhostChat]);

  const handleSeasonChange = useCallback(
    (next: Season) => {
      setSeason(next);
      sfx.season(soundEnabledRef.current);
    },
    [setSeason]
  );

  const handleToggleRain = useCallback(() => {
    const next = !save.rainEnabled;
    toggleRain();
    sfx.rainToggle(soundEnabledRef.current, next);
  }, [save.rainEnabled, toggleRain]);

  // Keyboard controls
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)) return;

      if (e.code === 'ArrowLeft' || e.code === 'KeyA') {
        keysRef.current.left = true;
        playerRef.current.targetX = null;
      } else if (e.code === 'ArrowRight' || e.code === 'KeyD') {
        keysRef.current.right = true;
        playerRef.current.targetX = null;
      } else if (e.code === 'Space' || e.code === 'ArrowUp' || e.code === 'KeyW') {
        if (!e.repeat && hasStartedRef.current && !activeShopRef.current) {
          e.preventDefault();
          performJump();
        }
      } else if ((e.code === 'KeyE' || e.code === 'Enter') && hasStartedRef.current && !activeShopRef.current) {
        const near = renderState.nearShopId;
        if (near) {
          e.preventDefault();
          handleOpenShop(near);
        }
      }
    };

    const onKeyUp = (e: KeyboardEvent) => {
      if (e.code === 'ArrowLeft' || e.code === 'KeyA') keysRef.current.left = false;
      if (e.code === 'ArrowRight' || e.code === 'KeyD') keysRef.current.right = false;
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, [performJump, handleOpenShop, renderState.nearShopId]);

  // Main physics loop (smooth delta-time clamped RAF synchronized with the rideable train!)
  useEffect(() => {
    let rafId = 0;
    let lastTime = performance.now();
    const reduceMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    const step = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      // Advance moving train smoothly (stays parked if reduced-motion enabled)
      const trainStep = advanceTrain(
        trainXRef.current,
        dt,
        WORLD_WIDTH,
        Boolean(reduceMotion || activeShopRef.current)
      );
      trainXRef.current = trainStep.x;
      if (trainDomRef.current) {
        trainDomRef.current.style.transform = `translate3d(${trainXRef.current}px, 0, 0)`;
      }

      const p = playerRef.current;
      const canMove = hasStartedRef.current && !activeShopRef.current;

      let dir = 0;
      if (canMove) {
        if (keysRef.current.touchDir !== 0) {
          dir = keysRef.current.touchDir;
          p.targetX = null;
        } else if (keysRef.current.left && !keysRef.current.right) {
          dir = -1;
        } else if (keysRef.current.right && !keysRef.current.left) {
          dir = 1;
        } else if (p.targetX !== null) {
          const diff = p.targetX - p.x;
          if (Math.abs(diff) > 10) {
            dir = diff > 0 ? 1 : -1;
          } else {
            p.targetX = null;
          }
        }
      }

      const { landedOnSkyIsland, shadowY } = stepGhostPhysics(
        p,
        dir,
        dt,
        trainXRef.current,
        trainStep.delta,
        trainStep.wrapped,
        canMove,
        PLATFORMS,
        WORLD_WIDTH,
        GROUND_Y
      );

      if (landedOnSkyIsland) {
        recordSkyJump();
      }

      // Collectible orb pickup detection
      if (canMove) {
        for (const orb of ORBS) {
          if (collectedOrbsRef.current.has(orb.id)) continue;
          const dx = p.x - orb.x;
          const dy = p.y - 30 - orb.y;
          if (dx * dx + dy * dy <= 38 * 38) {
            collectedOrbsRef.current.add(orb.id);
            sfx.orb(soundEnabledRef.current);
            collectOrb(orb.id);
            showToast('Collected Star Orb', `+${orb.xp} XP`);
          }
        }
      }

      // Proximity check to trigger shop hover prompt naturally when walking close
      let nearShopId: ShopId | null = null;
      if (canMove) {
        for (const shop of SHOPS) {
          const shopCenterY = shop.y + shop.height * 0.65;
          const withinX = Math.abs(p.x - shop.x) <= shop.width * 0.56;
          const withinY = Math.abs(p.y - 26 - shopCenterY) <= shop.height * 0.62;
          if (withinX && withinY) {
            nearShopId = shop.id;
            break;
          }
        }
      }

      setRenderState({
        x: p.x,
        y: p.y,
        facing: p.facing,
        isMoving: Math.abs(p.vx) > 20,
        isGrounded: p.isGrounded,
        shadowY,
        nearShopId,
      });

      rafId = window.requestAnimationFrame(step);
    };

    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, [collectOrb, recordSkyJump, showToast]);

  // Responsive edge-to-edge cover scaling so laptops, desktops & phones never show side/top gaps
  const coverScale = Math.max(viewport.w / WORLD_WIDTH, viewport.h / WORLD_HEIGHT);
  const scale = Math.max(0.58, coverScale);
  const scaledWorldWidth = WORLD_WIDTH * scale;
  const scaledWorldHeight = WORLD_HEIGHT * scale;

  let cameraX = 0;
  if (scaledWorldWidth > viewport.w) {
    const desired = viewport.w / 2 - renderState.x * scale;
    const minX = viewport.w - scaledWorldWidth;
    cameraX = Math.max(minX, Math.min(0, desired));
  } else {
    cameraX = (viewport.w - scaledWorldWidth) / 2;
  }

  // Smooth vertical camera follow: stays grounded on the street, pans UP cleanly when jumping to sky islands!
  const minCamY = Math.min(0, viewport.h - scaledWorldHeight);
  const targetFocusY = renderState.y - 120;
  const desiredCamY = viewport.h * 0.56 - targetFocusY * scale;
  const cameraY = Math.max(minCamY, Math.min(0, desiredCamY));

  const handleWorldClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!hasStarted || activeShop) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const localX = (e.clientX - rect.left) / scale;
    const localY = (e.clientY - rect.top) / scale;
    playerRef.current.targetX = Math.max(46, Math.min(WORLD_WIDTH - 46, localX));
    // If user clicks well above the ghost, give a helpful hop!
    if (localY < playerRef.current.y - 80) {
      performJump();
    }
  };

  const nearShopName = renderState.nearShopId
    ? SHOPS.find((s) => s.id === renderState.nearShopId)?.name ?? null
    : null;

  const hasSavedProgress =
    save.visitedShops.length > 0 || save.collectedOrbs.length > 0;

  return (
    <main className="relative h-[100dvh] w-screen overflow-hidden select-none">
      {/* Live atmospheric sky, clouds, sun/moon & 4-season particle layer */}
      <SeasonAtmosphere season={save.season} theme={save.theme} rainEnabled={save.rainEnabled} />

      {/* Camera-scaled interactive pixel world (isolated above sky backdrop!) */}
      <div
        className="absolute left-0 top-0 z-10 origin-top-left"
        onClick={handleWorldClick}
        style={{
          width: `${WORLD_WIDTH}px`,
          height: `${WORLD_HEIGHT}px`,
          transform: `translate3d(${cameraX}px, ${cameraY}px, 0) scale(${scale})`,
        }}
      >
        {/* Unified handcrafted pixel-art cyberpunk city & floating sky islands */}
        <PixelWorldCanvas
          season={save.season}
          theme={save.theme}
          visitedShops={save.visitedShops}
          hoveredShopId={hoveredShopId}
          nearShopId={renderState.nearShopId}
          trainRef={trainDomRef}
          onHoverShop={handleHoverShop}
          onOpenShop={handleOpenShop}
        />

        {/* Collectible glowing faceted pixel star crystals */}
        {ORBS.map((orb) => {
          if (save.collectedOrbs.includes(orb.id)) return null;
          return (
            <div
              key={orb.id}
              className="animate-orb-float pointer-events-none absolute z-20"
              style={{
                left: `${orb.x - 14}px`,
                top: `${orb.y - 14}px`,
                animationDelay: `${(orb.x % 7) * 0.25}s`,
              }}
              aria-hidden="true"
            >
              <svg viewBox="0 0 18 18" className="pixel-art h-7 w-7 drop-shadow-[0_0_10px_rgba(253,224,71,0.85)]" shapeRendering="crispEdges">
                <rect x="8" y="1" width="2" height="16" fill="#ca8a04" />
                <rect x="1" y="8" width="16" height="2" fill="#ca8a04" />
                <rect x="8" y="2" width="2" height="14" fill="#fde047" />
                <rect x="2" y="8" width="14" height="2" fill="#fde047" />
                <rect x="5" y="5" width="8" height="8" fill="#fef08a" />
                <rect x="4" y="7" width="10" height="4" fill="#facc15" />
                <rect x="7" y="4" width="4" height="10" fill="#facc15" />
                <rect x="7" y="7" width="4" height="4" fill="#ffffff" />
                <rect x="6" y="6" width="2" height="2" fill="#ffffff" />
              </svg>
            </div>
          );
        })}

        {/* Playable interactive floating ghost character with seasonal scarf */}
        <GhostCharacter
          x={renderState.x}
          y={renderState.y}
          facing={renderState.facing}
          isMoving={renderState.isMoving}
          isGrounded={renderState.isGrounded}
          spinKey={spinKey}
          speech={speech}
          shadowY={renderState.shadowY}
          theme={save.theme}
          season={save.season}
          rainEnabled={save.rainEnabled}
          onClick={handleGhostClick}
        />
      </div>

      {/* Transparent falling weather particles & seasonal shimmer floating over the city */}
      <SeasonWeatherOverlay season={save.season} theme={save.theme} rainEnabled={save.rainEnabled} />

      {/* Game HUD (shown once player presses Start) */}
      {hasStarted && (
        <HudOverlay
          totalXp={totalXp}
          visitedShops={save.visitedShops}
          collectedOrbs={save.collectedOrbs}
          unlockedAchievements={save.unlockedAchievements}
          season={save.season}
          theme={save.theme}
          rainEnabled={save.rainEnabled}
          soundEnabled={save.soundEnabled}
          onSeasonChange={handleSeasonChange}
          onToggleTheme={() => setTheme(save.theme === 'dark' ? 'light' : 'dark')}
          onToggleRain={handleToggleRain}
          onToggleSound={toggleSound}
          onOpenShop={handleOpenShop}
          onResetProgress={resetProgress}
          onTouchMove={(dir) => {
            keysRef.current.touchDir = dir;
          }}
          onTouchJump={performJump}
          nearShopName={nearShopName}
          onOpenNearShop={() => {
            if (renderState.nearShopId) handleOpenShop(renderState.nearShopId);
          }}
        />
      )}

      {/* Achievement / XP Toast notification */}
      {toast && (
        <div
          key={toast.id}
          role="status"
          aria-live="polite"
          className="animate-prompt-pop pixel-popup-sm pointer-events-none fixed left-1/2 top-20 z-50 flex w-max max-w-[90vw] -translate-x-1/2 items-center gap-3 bg-[#fbfaf6]/96 px-4 py-2.5 text-slate-900 backdrop-blur-md dark:bg-[#111424]/96 dark:text-white"
        >
          <Award className="h-5 w-5 shrink-0 text-amber-500" />
          <div>
            <p className="text-xs font-bold leading-tight">{toast.title}</p>
            <p className="text-[11px] font-medium text-emerald-700 dark:text-emerald-300">{toast.subtitle}</p>
          </div>
        </div>
      )}

      {/* Shop Content Modal */}
      <ShopModal
        shopId={activeShop}
        visitedShops={save.visitedShops}
        draft={save.savedNoteDraft}
        onUpdateDraft={updateNoteDraft}
        onSelectShop={handleOpenShop}
        onClose={handleCloseShop}
      />

      {/* Immediate Game Entry Overlay shown right on page load */}
      {!hasStarted && (
        <StartOverlay
          hasProgress={hasSavedProgress}
          visitedCount={save.visitedShops.length}
          totalXp={totalXp}
          onStart={() => {
            setHasStarted(true);
            sfx.start(save.soundEnabled);
            setSpeech('Boo! Welcome — hover over a shop or jump up to the sky islands!');
            speechTimerRef.current = window.setTimeout(() => setSpeech(null), 4200);
          }}
        />
      )}
    </main>
  );
}
