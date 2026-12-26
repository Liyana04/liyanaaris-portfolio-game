import type { PlatformDef } from '../types/game';

export const GRAVITY = 1520;
export const MOVE_SPEED = 310;
export const JUMP_VELOCITY = -635;
export const DOUBLE_JUMP_VELOCITY = -575;

export const TRAIN_WIDTH = 438; // 3 * 142 + 2 * 6 couplers
export const TRAIN_HEIGHT = 42;
export const TRAIN_SPEED = 104;
/** Derived from VIADUCT_PY (136) * PX_SCALE (4) - TRAIN_HEIGHT (42) + 2 */
export const TRAIN_TOP_Y = 504;

export function getTrainBounds(worldWidth: number) {
  return {
    startX: -TRAIN_WIDTH - 80,
    endX: worldWidth + 140,
  };
}

export interface TrainStepResult {
  x: number;
  delta: number;
  wrapped: boolean;
}

export function advanceTrain(
  currentX: number,
  dt: number,
  worldWidth: number,
  paused: boolean
): TrainStepResult {
  if (paused) {
    return { x: currentX, delta: 0, wrapped: false };
  }
  const { startX, endX } = getTrainBounds(worldWidth);
  const nextX = currentX + TRAIN_SPEED * dt;
  if (nextX > endX) {
    return { x: startX, delta: 0, wrapped: true };
  }
  return { x: nextX, delta: nextX - currentX, wrapped: false };
}

export function isTrainHoldingGhost(trainX: number, worldWidth: number): boolean {
  const trainLeft = trainX;
  const trainRight = trainX + TRAIN_WIDTH;
  const visibleOnWorld = trainRight > 12 && trainLeft < worldWidth - 12;
  const insideScreen = trainRight >= 64 && trainLeft <= worldWidth - 64;
  return visibleOnWorld && insideScreen;
}

export interface GhostPhysicsState {
  x: number;
  y: number;
  vx: number;
  vy: number;
  facing: 'left' | 'right';
  isGrounded: boolean;
  ridingTrain: boolean;
  jumpsLeft: number;
  coyoteTimer: number;
}

export interface GhostPhysicsResult {
  landedOnSkyIsland: boolean;
  shadowY: number;
}

export function stepGhostPhysics(
  p: GhostPhysicsState,
  dir: number,
  dt: number,
  trainX: number,
  trainDelta: number,
  trainWrapped: boolean,
  canMove: boolean,
  platforms: PlatformDef[],
  worldWidth: number,
  groundY: number
): GhostPhysicsResult {
  if (trainWrapped) {
    p.ridingTrain = false;
  }

  // Carry the ghost along with the moving train while standing on its roof
  if (canMove && p.ridingTrain && trainDelta !== 0) {
    p.x += trainDelta;
  }

  if (dir !== 0) {
    p.vx = dir * MOVE_SPEED;
    p.facing = dir > 0 ? 'right' : 'left';
  } else {
    p.vx *= Math.pow(0.001, dt);
    if (Math.abs(p.vx) < 4) p.vx = 0;
  }

  const prevY = p.y;
  p.x = Math.max(46, Math.min(worldWidth - 46, p.x + p.vx * dt));
  p.vy += GRAVITY * dt;
  p.y += p.vy * dt;

  const trainLeft = trainX;
  const trainRight = trainX + TRAIN_WIDTH;
  const trainVisibleOnWorld = trainRight > 12 && trainLeft < worldWidth - 12;
  const trainHoldable = isTrainHoldingGhost(trainX, worldWidth);

  // Release ghost so she falls naturally if the train moves off-screen or out from under her
  if (p.ridingTrain) {
    const stillOnTrainX = p.x >= trainLeft + 4 && p.x <= trainRight - 4;
    const ghostInsideEdge = p.x >= 50 && p.x <= worldWidth - 50;
    if (!stillOnTrainX || !trainHoldable || !ghostInsideEdge) {
      p.ridingTrain = false;
    }
  }

  let landed = false;
  let landedOnTrain = false;
  let landedOnSkyIsland = false;

  if (
    p.vy >= 0 &&
    trainHoldable &&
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
    for (const plat of platforms) {
      const withinX = p.x >= plat.x - 16 && p.x <= plat.x + plat.width + 16;
      if (!withinX) continue;
      if (p.vy >= 0 && prevY <= plat.y + 10 && p.y >= plat.y) {
        p.y = plat.y;
        p.vy = 0;
        landed = true;
        if (plat.id === 'island-left' || plat.id === 'island-right') {
          landedOnSkyIsland = true;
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

  // Contact shadow tracks the nearest surface underneath (including the moving train roof)
  let shadowY = groundY;
  for (const plat of platforms) {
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

  return { landedOnSkyIsland, shadowY };
}
