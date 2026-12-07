const MAX_RADIUS = 38;
const DEADZONE = 0.14;
const SPRINT_THRESHOLD = 0.84;

/** Virtual thumbstick and jump button for touch devices, inert when no DOM exists. */
export function createTouchControls(onJump) {
  let vector = { horizontal: 0, vertical: 0, sprint: false };
  if (!globalThis.document?.body) {
    return {
      enable() {},
      clear() { vector = { horizontal: 0, vertical: 0, sprint: false }; },
      movement: () => vector,
    };
  }

  const root = document.createElement("div");
  root.id = "touch-controls";
  root.setAttribute("aria-label", "Touch movement controls");
  root.innerHTML = `
    <div id="touch-joystick" role="application" aria-label="Move stick">
      <div id="touch-stick"></div>
    </div>
    <button id="touch-jump" type="button" aria-label="Jump">↑</button>
  `;
  document.body.append(root);

  const joystick = root.querySelector("#touch-joystick");
  const stick = root.querySelector("#touch-stick");
  const jump = root.querySelector("#touch-jump");

  let activeId = null;
  let origin = { x: 0, y: 0 };

  function enable() {
    document.body.classList.add("touch-active");
  }

  if (
    globalThis.matchMedia?.("(pointer: coarse)")?.matches ||
    (globalThis.navigator?.maxTouchPoints ?? 0) > 0
  ) {
    enable();
  }

  function clear() {
    activeId = null;
    vector = { horizontal: 0, vertical: 0, sprint: false };
    stick.style.transform = "";
    joystick.classList.remove("active");
    jump.classList.remove("active");
  }

  function updateFromPoint(clientX, clientY) {
    const dx = clientX - origin.x;
    const dy = clientY - origin.y;
    const dist = Math.hypot(dx, dy);
    const clamped = Math.min(dist, MAX_RADIUS);
    const angle = Math.atan2(dy, dx);
    stick.style.transform = `translate(${Math.cos(angle) * clamped}px, ${Math.sin(angle) * clamped}px)`;
    const norm = clamped / MAX_RADIUS;
    if (norm < DEADZONE) {
      vector = { horizontal: 0, vertical: 0, sprint: false };
      return;
    }
    const scaled = (norm - DEADZONE) / (1 - DEADZONE);
    vector = {
      horizontal: Math.cos(angle) * scaled,
      vertical: -Math.sin(angle) * scaled,
      sprint: norm >= SPRINT_THRESHOLD,
    };
  }

  joystick.addEventListener("pointerdown", (event) => {
    event.preventDefault();
    event.stopPropagation();
    enable();
    activeId = event.pointerId;
    const rect = joystick.getBoundingClientRect();
    origin = { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
    joystick.setPointerCapture?.(event.pointerId);
    joystick.classList.add("active");
    updateFromPoint(event.clientX, event.clientY);
  });

  joystick.addEventListener("pointermove", (event) => {
    if (event.pointerId !== activeId) return;
    event.preventDefault();
    updateFromPoint(event.clientX, event.clientY);
  });

  for (const name of ["pointerup", "pointercancel", "lostpointercapture"]) {
    joystick.addEventListener(name, (event) => {
      if (event.pointerId !== activeId) return;
      clear();
    });
  }

  jump.addEventListener("pointerdown", (event) => {
    event.preventDefault();
    event.stopPropagation();
    enable();
    jump.classList.add("active");
    onJump();
  });
  for (const name of ["pointerup", "pointercancel"]) {
    jump.addEventListener(name, () => jump.classList.remove("active"));
  }

  return {
    enable,
    clear,
    movement: () => vector,
  };
}
