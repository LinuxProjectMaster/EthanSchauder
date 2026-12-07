export const PLAY_CAMERA = { distance: 22, elevation: 0.68 };

/** Start directly at the playable framing with no close-up zoom-out. */
export function getIntroCameraPose() {
  return { ...PLAY_CAMERA, done: true };
}
