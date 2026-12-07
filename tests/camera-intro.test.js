import test from "node:test";
import assert from "node:assert/strict";
import { getIntroCameraPose, PLAY_CAMERA } from "../dist/camera-intro.js";

test("opening starts directly at the normal playable zoom without a zoom-out", () => {
  for (const seconds of [0, 0.5, 1, 2.2, 10]) {
    assert.deepEqual(getIntroCameraPose(seconds), {
      ...PLAY_CAMERA,
      done: true,
    });
  }
});
