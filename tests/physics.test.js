import test from 'node:test';
import assert from 'node:assert/strict';
import { CONFIG, laneZoneAt, laneFrictionAt, OIL_END_Z, DRY_START_Z } from '../src/config.js';
import { skidTime, breakpointDistance, rollingVelocity, angularAcceleration } from '../src/physics/BowlingPhysicsModel.js';

test('study example reaches rolling near 7.8 m', () => {
  assert.ok(Math.abs(skidTime(5, 0.08, 9.8) - 1.82) < 0.01);
  assert.ok(Math.abs(breakpointDistance(5, 0.08, 9.8) - 7.81) < 0.01);
});

test('rim speed matches translation at the end of sliding', () => {
  const radius = 0.108;
  for (const speed of [0, 3, 7]) {
    const spin = angularAcceleration(0.08, radius) * skidTime(speed, 0.08);
    assert.ok(Math.abs(spin * radius - rollingVelocity(speed)) < 1e-10);
  }
});

test('doubling friction halves the skid distance', () => {
  assert.equal(breakpointDistance(5, 0.08), 2 * breakpointDistance(5, 0.16));
});

test('lane labels and friction agree at both boundaries and the midpoint', () => {
  const mid = (OIL_END_Z + DRY_START_Z) / 2;
  const { oil, dry } = CONFIG.friction;
  assert.deepEqual([OIL_END_Z, mid, DRY_START_Z].map(laneZoneAt), ['oil', 'transition', 'dry']);
  assert.equal(laneFrictionAt(OIL_END_Z), oil);
  assert.equal(laneFrictionAt(DRY_START_Z), dry);
  assert.ok(Math.abs(laneFrictionAt(mid) - (oil + dry) / 2) < 1e-10);
});
