/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Award } from 'lucide-react';
import { TRAIN_TOP_Y, TRAIN_WIDTH } from './components/BackgroundTrain';
import { GhostCharacter } from './components/GhostCharacter';
import { HudOverlay } from './components/HudOverlay';
import { PixelWorldCanvas } from './components/PixelWorldCanvas';
import { SeasonAtmosphere } from './components/SeasonAtmosphere';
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
import { sfx } from './utils/sound';

const GRAVITY = 1520;
const MOVE_SPEED = 310;
const JUMP_VELOCITY = -635;
const DOUBLE_JUMP_VELOCITY = -575;
const TRAIN_SPEED = 104;
const TRAIN_START_X = -TRAIN_WIDTH - 80;
const TRAIN_END_X = WORLD_WIDTH + 140;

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
    toggleSound,
    updateNoteDraft,
    resetProgress,
  } = useGameStorage(handleAchievement);

  useEffect(() => {
    soundEnabledRef.current = save.soundEnabled;
  }, [save.soundEnabled]);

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
      const prevTrainX = trainXRef.current;
      let trainDelta = 0;
      if (!reduceMotion && !activeShopRef.current) {
        trainXRef.current += TRAIN_SPEED * dt;
        if (trainXRef.current > TRAIN_END_X) {
          trainXRef.current = TRAIN_START_X;
          // Train wrapped off-screen — ensure ghost drops cleanly instead of teleporting
          playerRef.current.ridingTrain = false;
        }
        trainDelta = trainXRef.current - prevTrainX;
      }
      if (trainDomRef.current) {
        trainDomRef.current.style.transform = `translate3d(${trainXRef.current}px, 0, 0)`;
      }

      const trainLeft = trainXRef.current;
      const trainRight = trainXRef.current + TRAIN_WIDTH;
      // Only the on-screen visible portion of the train can hold the ghost
      const trainVisibleOnWorld = trainRight > 12 && trainLeft < WORLD_WIDTH - 12;

      const p = playerRef.current;
      const canMove = hasStartedRef.current && !activeShopRef.current;

      // Carry the ghost along with the moving train while standing on its roof
      if (canMove && p.ridingTrain && trainDelta !== 0) {
        p.x += trainDelta;
      }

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

      if (dir !== 0) {
        p.vx = dir * MOVE_SPEED;
        p.facing = dir > 0 ? 'right' : 'left';
      } else {
        p.vx *= Math.pow(0.001, dt);
        if (Math.abs(p.vx) < 4) p.vx = 0;
      }

      const prevY = p.y;
      p.x = Math.max(46, Math.min(WORLD_WIDTH - 46, p.x + p.vx * dt));
      p.vy += GRAVITY * dt;
      p.y += p.vy * dt;

      // Release ghost so she falls naturally if the train moves off-screen or out from under her
      if (p.ridingTrain) {
        const stillOnTrainX = p.x >= trainLeft + 4 && p.x <= trainRight - 4;
        const trainStillInsideScreen =
          trainRight >= 64 && trainLeft <= WORLD_WIDTH - 64 && p.x >= 50 && p.x <= WORLD_WIDTH - 50;
        if (!stillOnTrainX || !trainStillInsideScreen || !trainVisibleOnWorld) {
          p.ridingTrain = false;
        }
      }

      // Platform collision: solid floor + steel ledges + sky islands + MOVING TRAIN ROOF!
      let landed = false;
      let landedOnTrain = false;

      if (
        p.vy >= 0 &&
        trainVisibleOnWorld &&
        trainRight >= 64 &&
        trainLeft <= WORLD_WIDTH - 64 &&
        p.x >= trainLeft + 6 &&
        p.x <= trainRight - 6 &&
        prevY <= TRAIN_TOP_Y + 14 &&
        p.y >= TRAIN_TOP_Y
      ) {
        p.y = TRAIN_TOP_Y;
        p.vy = 0;
        landed = true;
        landedOnTrain = true;
      }

      if (!landed) {
        for (const plat of PLATFORMS) {
          const withinX = p.x >= plat.x - 16 && p.x <= plat.x + plat.width + 16;
          if (!withinX) continue;
          if (p.vy >= 0 && prevY <= plat.y + 10 && p.y >= plat.y) {
            p.y = plat.y;
            p.vy = 0;
            landed = true;
            if (plat.id === 'island-left' || plat.id === 'island-right') {
              recordSkyJump();
            }
            break;
          }
        }
      }

      p.ridingTrain = landedOnTrain;

      if (landed) {
        p.isGrounded = true;
        p.jumpsLeft = 2;
        p.coyoteTimer = 0.12;
      } else {
        p.isGrounded = false;
        p.coyoteTimer = Math.max(0, p.coyoteTimer - dt);
      }

      // Compute nearest surface underneath for ghost contact shadow (includes train roof!)
      let shadowY = GROUND_Y;
      for (const plat of PLATFORMS) {
        if (p.x >= plat.x - 12 && p.x <= plat.x + plat.width + 12 && plat.y >= p.y - 2) {
          if (plat.y < shadowY) shadowY = plat.y;
        }
      }
      if (
        trainVisibleOnWorld &&
        p.x >= trainLeft + 4 &&
        p.x <= trainRight - 4 &&
        TRAIN_TOP_Y >= p.y - 2 &&
        TRAIN_TOP_Y < shadowY
      ) {
        shadowY = TRAIN_TOP_Y;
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

  // Responsive scaling + smooth horizontal & vertical camera tracking
  const scale = Math.min(1.05, Math.max(0.6, viewport.h / 880));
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
    <main className="relative h-screen w-screen overflow-hidden select-none">
      {/* Live atmospheric sky, clouds, sun/moon & 4-season particle layer */}
      <SeasonAtmosphere season={save.season} theme={save.theme} />

      {/* Camera-scaled interactive pixel world */}
      <div
        className="absolute left-0 top-0 origin-top-left"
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
          onClick={handleGhostClick}
        />
      </div>

      {/* Game HUD (shown once player presses Start) */}
      {hasStarted && (
        <HudOverlay
          totalXp={totalXp}
          visitedShops={save.visitedShops}
          collectedOrbs={save.collectedOrbs}
          unlockedAchievements={save.unlockedAchievements}
          season={save.season}
          theme={save.theme}
          soundEnabled={save.soundEnabled}
          onSeasonChange={handleSeasonChange}
          onToggleTheme={() => setTheme(save.theme === 'dark' ? 'light' : 'dark')}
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
          className="animate-prompt-pop pointer-events-none fixed left-1/2 top-20 z-50 flex w-max max-w-[90vw] -translate-x-1/2 items-center gap-3 rounded-xl border border-emerald-400/40 bg-[#121636]/95 px-4 py-2.5 text-white shadow-2xl backdrop-blur-md"
        >
          <Award className="h-5 w-5 shrink-0 text-amber-400" />
          <div>
            <p className="text-xs font-bold leading-tight">{toast.title}</p>
            <p className="text-[11px] text-emerald-300">{toast.subtitle}</p>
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
