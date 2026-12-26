import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  ACHIEVEMENTS,
  BUILD_PROJECTS,
  CREATIVE_PROJECTS,
  EXPERIENCES,
  FAQS,
  GROUND_Y,
  ORBS,
  PLATFORMS,
  PROFILE,
  SHOPS,
  UIUX_PROJECTS,
  WORLD_HEIGHT,
  WORLD_WIDTH,
  getLevelInfo,
} from '../src/data/portfolioData.ts';
import {
  JUMP_VELOCITY,
  TRAIN_TOP_Y,
  TRAIN_WIDTH,
  advanceTrain,
  isTrainHoldingGhost,
  stepGhostPhysics,
  type GhostPhysicsState,
} from '../src/utils/physics.ts';

function makeGhost(overrides: Partial<GhostPhysicsState> = {}): GhostPhysicsState {
  return {
    x: 640,
    y: GROUND_Y,
    vx: 0,
    vy: 0,
    facing: 'right',
    isGrounded: true,
    ridingTrain: false,
    jumpsLeft: 2,
    coyoteTimer: 0.12,
    ...overrides,
  };
}

describe('Portfolio data integrity', () => {
  it('defines 6 unique shops with valid bounds and walkable floors beneath each', () => {
    assert.equal(SHOPS.length, 6);
    const ids = new Set(SHOPS.map((s) => s.id));
    const codes = new Set(SHOPS.map((s) => s.code));
    assert.equal(ids.size, 6);
    assert.equal(codes.size, 6);

    for (const shop of SHOPS) {
      assert.ok(shop.x > 0 && shop.x < WORLD_WIDTH, `Shop ${shop.id} X out of bounds`);
      assert.ok(shop.y > 0 && shop.y + shop.height <= WORLD_HEIGHT, `Shop ${shop.id} Y out of bounds`);
      assert.ok(shop.xpReward > 0, `Shop ${shop.id} must grant XP`);

      const shopFloorY = shop.y + shop.height;
      const supportingPlatform = PLATFORMS.find(
        (plat) =>
          shop.x >= plat.x &&
          shop.x <= plat.x + plat.width &&
          Math.abs(plat.y - shopFloorY) <= 40
      );
      assert.ok(
        supportingPlatform,
        `Shop "${shop.name}" (${shop.level}) needs a walkable platform near y=${shopFloorY}`
      );
    }
  });

  it('keeps all external links on HTTPS', () => {
    const allLinks = [
      ...PROFILE.links,
      ...UIUX_PROJECTS.flatMap((p) => p.links),
      ...BUILD_PROJECTS.flatMap((p) => p.links),
      ...CREATIVE_PROJECTS.flatMap((p) => p.links),
    ];
    assert.ok(allLinks.length > 0);
    for (const link of allLinks) {
      assert.match(link.url, /^https:\/\//, `Expected HTTPS link for "${link.label}", got ${link.url}`);
    }
  });

  it('has unique achievements, orbs, experiences, and FAQs', () => {
    assert.equal(new Set(ACHIEVEMENTS.map((a) => a.id)).size, ACHIEVEMENTS.length);
    assert.equal(new Set(ORBS.map((o) => o.id)).size, ORBS.length);
    assert.equal(new Set(EXPERIENCES.map((e) => e.id)).size, EXPERIENCES.length);
    assert.ok(FAQS.length >= 3);
  });

  it('computes monotonic level progression from XP', () => {
    const lv1 = getLevelInfo(0);
    const lv2 = getLevelInfo(100);
    const lvHigh = getLevelInfo(800);
    assert.equal(lv1.level, 1);
    assert.ok(lv2.level > lv1.level);
    assert.ok(lvHigh.level >= lv2.level);
    assert.ok(lv1.progress >= 0 && lv1.progress <= 100);
    assert.ok(lvHigh.progress >= 0 && lvHigh.progress <= 100);
  });
});

describe('Rideable train & ghost physics', () => {
  it('advances train smoothly and wraps cleanly back off-screen left', () => {
    const step = advanceTrain(200, 0.1, WORLD_WIDTH, false);
    assert.ok(step.x > 200);
    assert.ok(step.delta > 0);
    assert.equal(step.wrapped, false);

    const paused = advanceTrain(200, 0.1, WORLD_WIDTH, true);
    assert.equal(paused.x, 200);
    assert.equal(paused.delta, 0);

    const wrapped = advanceTrain(WORLD_WIDTH + 200, 0.1, WORLD_WIDTH, false);
    assert.equal(wrapped.wrapped, true);
    assert.ok(wrapped.x < 0);
  });

  it('lets ghost land on and ride along with the moving train roof', () => {
    const trainX = 400;
    const ghost = makeGhost({
      x: 560,
      y: TRAIN_TOP_Y - 6,
      vy: 120,
      isGrounded: false,
    });

    // Frame 1: ghost descends onto the train roof
    const landRes = stepGhostPhysics(ghost, 0, 0.05, trainX, 0, false, true, PLATFORMS, WORLD_WIDTH, GROUND_Y);
    assert.equal(ghost.y, TRAIN_TOP_Y);
    assert.equal(ghost.isGrounded, true);
    assert.equal(ghost.ridingTrain, true);
    assert.equal(landRes.shadowY, TRAIN_TOP_Y);

    // Frame 2: train moves right by 10px — ghost rides along with it
    const startX = ghost.x;
    const moved = advanceTrain(trainX, 0.05, WORLD_WIDTH, false);
    stepGhostPhysics(ghost, 0, 0.05, moved.x, moved.delta, moved.wrapped, true, PLATFORMS, WORLD_WIDTH, GROUND_Y);
    assert.equal(ghost.ridingTrain, true);
    assert.equal(ghost.y, TRAIN_TOP_Y);
    assert.ok(ghost.x > startX, 'Ghost should travel horizontally with the train');
  });

  it('lets ghost jump off the moving train cleanly', () => {
    const trainX = 400;
    const ghost = makeGhost({
      x: 560,
      y: TRAIN_TOP_Y,
      vy: JUMP_VELOCITY,
      isGrounded: false,
      ridingTrain: false,
      jumpsLeft: 1,
    });

    stepGhostPhysics(ghost, 0, 0.05, trainX, 5, false, true, PLATFORMS, WORLD_WIDTH, GROUND_Y);
    assert.equal(ghost.ridingTrain, false);
    assert.ok(ghost.y < TRAIN_TOP_Y, 'Ghost should rise above the train roof when jumping');
  });

  it('drops ghost to the ground when the train exits the screen', () => {
    const exitingTrainX = WORLD_WIDTH - 40; // trainLeft > WORLD_WIDTH - 64 -> off-screen
    assert.equal(isTrainHoldingGhost(exitingTrainX, WORLD_WIDTH), false);

    const ghost = makeGhost({
      x: WORLD_WIDTH - 52,
      y: TRAIN_TOP_Y,
      vy: 0,
      isGrounded: true,
      ridingTrain: true,
    });

    stepGhostPhysics(ghost, 0, 0.05, exitingTrainX, 5, false, true, PLATFORMS, WORLD_WIDTH, GROUND_Y);
    assert.equal(ghost.ridingTrain, false);
    assert.equal(ghost.isGrounded, false);
    assert.ok(ghost.y > TRAIN_TOP_Y, 'Ghost must fall once the train exits screen bounds');
  });

  it('releases ghost and resets shadow when train wraps around', () => {
    const wrappedTrainX = -TRAIN_WIDTH - 80;
    const ghost = makeGhost({
      x: 560,
      y: TRAIN_TOP_Y,
      vy: 0,
      isGrounded: true,
      ridingTrain: true,
    });

    stepGhostPhysics(ghost, 0, 0.05, wrappedTrainX, 0, true, true, PLATFORMS, WORLD_WIDTH, GROUND_Y);
    assert.equal(ghost.ridingTrain, false);
    assert.equal(ghost.isGrounded, false);
    assert.ok(ghost.y > TRAIN_TOP_Y);
  });

  it('drops ghost when walking off the rear edge of the train', () => {
    const trainX = 500;
    const ghost = makeGhost({
      x: trainX - 20, // behind the train
      y: TRAIN_TOP_Y,
      vy: 0,
      isGrounded: true,
      ridingTrain: true,
    });

    stepGhostPhysics(ghost, -1, 0.05, trainX, 0, false, true, PLATFORMS, WORLD_WIDTH, GROUND_Y);
    assert.equal(ghost.ridingTrain, false);
    assert.equal(ghost.isGrounded, false);
    assert.ok(ghost.y > TRAIN_TOP_Y);
  });
});
