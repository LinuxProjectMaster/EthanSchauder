import test from "node:test";
import assert from "node:assert/strict";
import * as THREE from "../dist/vendor/three.module.js";
import { advanceMovement } from "../dist/movement.js";
import { createControls } from "../dist/controls.js";

const neutral = { horizontal: 0, vertical: 0, sprint: false };
const close = (a, b) => assert.ok(Math.abs(a - b) < 1e-9, `${a} != ${b}`);

test("all four directions follow the screen at any camera orbit and starting heading", () => {
  for (const orbit of [0, 0.62, Math.PI / 2, Math.PI + 0.62, -1.2]) {
    const camera = new THREE.PerspectiveCamera(39, 1, 0.1, 220);
    camera.position.set(Math.sin(orbit) * 17, 14, Math.cos(orbit) * 17);
    camera.lookAt(0, 0, 0);
    camera.updateMatrixWorld();
    const origin = new THREE.Vector3().project(camera);
    for (const heading of [0, 1.5, Math.PI]) {
      for (const [horizontal, vertical] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const state = { heading, speed: 0 };
        const delta = advanceMovement(state, { ...neutral, horizontal, vertical }, 0.04, orbit);
        const projected = new THREE.Vector3(delta.x, 0, delta.z).project(camera);
        if (horizontal) {
          assert.ok((projected.x - origin.x) * horizontal > 0);
          close(projected.y, origin.y);
        } else {
          assert.ok((projected.y - origin.y) * vertical > 0);
          close(projected.x, origin.x);
        }
        close(Math.atan2(delta.x, delta.z), state.heading);
      }
    }
  }
});

test("diagonal input keeps the same travel speed and sprint is faster", () => {
  const move = (input) => {
    const state = { heading: 0, speed: 0 };
    const delta = advanceMovement(state, { ...neutral, ...input }, 0.04);
    return Math.hypot(delta.x, delta.z);
  };
  close(move({ vertical: 1 }), move({ vertical: 1, horizontal: 1 }));
  assert.ok(move({ vertical: 1, sprint: true }) > move({ vertical: 1 }));
});

test("reversing direction moves immediately without a turning phase", () => {
  const state = { heading: 0, speed: 6 };
  advanceMovement(state, { ...neutral, vertical: 1 }, 0.04);
  const delta = advanceMovement(state, { ...neutral, vertical: -1 }, 0.04);
  assert.ok(delta.z > 0);
  const heading = state.heading;
  for (let i = 0; i < 60; i++) advanceMovement(state, neutral, 0.04);
  assert.equal(state.speed, 0);
  assert.equal(state.heading, heading);
});

test("WASD and arrow keys hold directions, cancel opposites, and clear on blur or reset", (t) => {
  const events = new Map();
  const original = globalThis.addEventListener;
  globalThis.addEventListener = (name, fn) => events.set(name, fn);
  t.after(() => {
    if (original) globalThis.addEventListener = original;
    else delete globalThis.addEventListener;
  });
  const controls = createControls({ style: {}, addEventListener() {} }, () => {});
  const keydown = (key) => events.get("keydown")({ key, repeat: false, preventDefault() {} });
  const keyup = (key) => events.get("keyup")({ key });
  for (const [keys, horizontal, vertical] of [
    [["w", "ArrowUp"], 0, 1], [["s", "ArrowDown"], 0, -1],
    [["a", "ArrowLeft"], -1, 0], [["d", "ArrowRight"], 1, 0],
  ]) {
    for (const key of keys) {
      keydown(key);
      assert.deepEqual(controls.movement(), { horizontal, vertical, sprint: false });
      assert.deepEqual(controls.movement(), { horizontal, vertical, sprint: false });
      keyup(key);
      assert.deepEqual(controls.movement(), neutral);
    }
  }
  for (const key of ["w", "s", "a", "d"]) keydown(key);
  assert.deepEqual(controls.movement(), neutral);
  for (const clear of [() => events.get("blur")(), () => controls.clearMovement(), () => controls.reset()]) {
    keydown("w");
    keydown("Shift");
    assert.equal(controls.movement().sprint, true);
    clear();
    assert.deepEqual(controls.movement(), neutral);
  }
});
