import { MathUtils } from "./vendor/three.module.js";
import { PLAY_CAMERA } from "./camera-intro.js";
import { createTouchControls } from "./touch-controls.js";

/** Keyboard, pointer, and multi-touch controls, kept separate from simulation. */
export function createControls(canvas, onReset) {
  const keys = new Set();
  const state = {
    orbit: 0,
    ...PLAY_CAMERA,
    jumpQueued: false,
  };
  const pointers = new Map();
  const touch = createTouchControls(() => {
    if (!globalThis.document?.body?.classList?.contains("section-view")) {
      state.jumpQueued = true;
    }
  });

  addEventListener("keydown", (event) => {
    if (globalThis.document?.body?.classList?.contains("section-view")) return;
    const key = event.key.toLowerCase();
    if ([" ", "arrowup", "arrowdown", "arrowleft", "arrowright"].includes(key))
      event.preventDefault();
    keys.add(key);
    if (key === " " && !event.repeat) state.jumpQueued = true;
    if (key === "r" && !event.repeat) onReset();
  });
  addEventListener("keyup", (event) => keys.delete(event.key.toLowerCase()));
  addEventListener("blur", () => {
    keys.clear();
    pointers.clear();
    touch.clear();
    state.jumpQueued = false;
  });

  canvas.style.cursor = "grab";
  canvas.addEventListener("pointerdown", (event) => {
    if (event.pointerType === "touch") touch.enable();
    pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
    canvas.setPointerCapture?.(event.pointerId);
    canvas.style.cursor = "grabbing";
  });
  canvas.addEventListener("pointermove", (event) => {
    const previous = pointers.get(event.pointerId);
    if (!previous) return;
    if (pointers.size === 1) {
      state.orbit -= (event.clientX - previous.x) * 0.006;
      state.elevation = MathUtils.clamp(
        state.elevation + (event.clientY - previous.y) * 0.004,
        0.32,
        1.25,
      );
      pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
      return;
    }
    const entries = [...pointers.entries()].slice(0, 2);
    const other = entries.find(([id]) => id !== event.pointerId)?.[1];
    if (other) {
      const prevDistance = Math.hypot(previous.x - other.x, previous.y - other.y);
      const nextDistance = Math.hypot(event.clientX - other.x, event.clientY - other.y);
      state.distance = MathUtils.clamp(
        state.distance - (nextDistance - prevDistance) * 0.08,
        13,
        52,
      );
    }
    pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
  });
  for (const name of ["pointerup", "pointercancel", "lostpointercapture"]) {
    canvas.addEventListener(name, (event) => {
      pointers.delete(event?.pointerId);
      if (pointers.size === 0) canvas.style.cursor = "grab";
    });
  }
  canvas.addEventListener(
    "wheel",
    (event) => {
      event.preventDefault();
      state.distance = MathUtils.clamp(
        state.distance + event.deltaY * 0.025,
        13,
        52,
      );
    },
    { passive: false },
  );

  return {
    state,
    movement() {
      const keyX =
        Number(keys.has("d") || keys.has("arrowright")) -
        Number(keys.has("a") || keys.has("arrowleft"));
      const keyY =
        Number(keys.has("w") || keys.has("arrowup")) -
        Number(keys.has("s") || keys.has("arrowdown"));
      const touchMove = touch.movement();
      return {
        horizontal: keyX !== 0 ? keyX : touchMove.horizontal,
        vertical: keyY !== 0 ? keyY : touchMove.vertical,
        sprint: keys.has("shift") || touchMove.sprint,
      };
    },
    clearMovement() {
      keys.clear();
      touch.clear();
      state.jumpQueued = false;
    },
    reset() {
      keys.clear();
      touch.clear();
      Object.assign(state, {
        orbit: 0,
        ...PLAY_CAMERA,
        jumpQueued: false,
      });
    },
  };
}
