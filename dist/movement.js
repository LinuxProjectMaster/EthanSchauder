const WALK_SPEED = 6;
const RUN_SPEED = 9.5;
const ACCELERATION = 10;
const TURN_RATE = 12;

function normalizeAngle(angle) {
  return Math.atan2(Math.sin(angle), Math.cos(angle));
}

/** Reset movement velocity immediately while preserving or updating heading. */
export function stopMovement(state, heading = state.heading) {
  state.heading = normalizeAngle(heading);
  state.speed = 0;
  state.vx = 0;
  state.vz = 0;
}

/** Move in screen directions on the ground plane while smoothly turning to face travel. */
export function advanceMovement(state, input, dt, cameraOrbit = 0) {
  if (state.vx === undefined || state.vz === undefined) {
    const speed = state.speed ?? 0;
    state.vx = Math.sin(state.heading) * speed;
    state.vz = Math.cos(state.heading) * speed;
  }
  const length = Math.hypot(input.horizontal, input.vertical);
  let targetVx = 0;
  let targetVz = 0;
  if (length > 0) {
    const right = input.horizontal / length;
    const up = input.vertical / length;
    const x = right * Math.cos(cameraOrbit) - up * Math.sin(cameraOrbit);
    const z = -right * Math.sin(cameraOrbit) - up * Math.cos(cameraOrbit);
    const targetSpeed = (input.sprint ? RUN_SPEED : WALK_SPEED) * Math.min(1, length);
    targetVx = x * targetSpeed;
    targetVz = z * targetSpeed;

    const targetHeading = Math.atan2(x, z);
    const angleDelta = normalizeAngle(targetHeading - state.heading);
    if (Math.abs(angleDelta) < 0.001) {
      state.heading = targetHeading;
    } else {
      state.heading = normalizeAngle(
        state.heading + angleDelta * (1 - Math.exp(-TURN_RATE * dt)),
      );
    }
  }
  const blend = 1 - Math.exp(-ACCELERATION * dt);
  state.vx += (targetVx - state.vx) * blend;
  state.vz += (targetVz - state.vz) * blend;
  state.speed = Math.hypot(state.vx, state.vz);
  if (state.speed < 0.001) {
    state.vx = 0;
    state.vz = 0;
    state.speed = 0;
  }
  return {
    x: state.vx * dt,
    z: state.vz * dt,
  };
}
