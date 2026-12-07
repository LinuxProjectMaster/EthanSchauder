const WALK_SPEED = 6;
const RUN_SPEED = 9.5;
const ACCELERATION = 10;

/** Move in screen directions on the ground plane, independent of the otter's heading. */
export function advanceMovement(state, input, dt, cameraOrbit = 0) {
  const length = Math.hypot(input.horizontal, input.vertical);
  if (length > 0) {
    const right = input.horizontal / length;
    const up = input.vertical / length;
    const x = right * Math.cos(cameraOrbit) - up * Math.sin(cameraOrbit);
    const z = -right * Math.sin(cameraOrbit) - up * Math.cos(cameraOrbit);
    state.heading = Math.atan2(x, z);
  }
  const targetSpeed = length > 0 ? (input.sprint ? RUN_SPEED : WALK_SPEED) : 0;
  state.speed +=
    (targetSpeed - state.speed) * (1 - Math.exp(-ACCELERATION * dt));
  if (state.speed < 0.001) state.speed = 0;
  return {
    x: Math.sin(state.heading) * state.speed * dt,
    z: Math.cos(state.heading) * state.speed * dt,
  };
}
