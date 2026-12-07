const illustration = `
      <div class="loader-scene">
        <svg class="portal-emblem" viewBox="0 0 280 280" fill="none" aria-hidden="true">
          <defs>
            <radialGradient id="portal-core" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stop-color="#ffd28a" stop-opacity="0.28" />
              <stop offset="55%" stop-color="#b46eff" stop-opacity="0.16" />
              <stop offset="100%" stop-color="#11131b" stop-opacity="0" />
            </radialGradient>
            <linearGradient id="otter-sil" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stop-color="#f7c87e" />
              <stop offset="100%" stop-color="#ffe7b8" />
            </linearGradient>
            <clipPath id="pond-clip">
              <circle cx="140" cy="140" r="64" />
            </clipPath>
          </defs>

          <circle cx="140" cy="140" r="132" fill="url(#portal-core)" />

          <!-- Expanding pond / signal ripples -->
          <circle class="portal-ripple r1" cx="140" cy="140" r="64" stroke="#85d4d0" stroke-width="1.2" />
          <circle class="portal-ripple r2" cx="140" cy="140" r="64" stroke="#c888ff" stroke-width="1.2" />
          <circle class="portal-ripple r3" cx="140" cy="140" r="64" stroke="#ffba70" stroke-width="1.2" />

          <!-- Outer celestial astrolabe ring -->
          <g class="dial-outer">
            <circle cx="140" cy="140" r="112" stroke="#ffffff" stroke-opacity="0.12" stroke-width="1" stroke-dasharray="2 10" />
            <path d="M140 24v8M140 248v8M24 140h8M248 140h8" stroke="#ffe1a8" stroke-opacity="0.55" stroke-width="1.6" stroke-linecap="round" />
            <circle cx="140" cy="28" r="3" fill="#ffba70" />
            <circle cx="140" cy="252" r="2.5" fill="#c888ff" />
          </g>

          <!-- Counter-rotating golden transit arcs -->
          <g class="dial-mid">
            <path d="M140 50a90 90 0 0 1 78 45" stroke="#ffba70" stroke-width="2" stroke-linecap="round" />
            <path d="M140 230a90 90 0 0 1-78-45" stroke="#c888ff" stroke-width="2" stroke-linecap="round" />
            <circle cx="218" cy="95" r="3.2" fill="#ffe7b8" />
            <circle cx="62" cy="185" r="2.8" fill="#e2c2ff" />
          </g>

          <!-- Inner glowing portal border -->
          <circle class="dial-inner" cx="140" cy="140" r="66" stroke="#85d4d0" stroke-opacity="0.55" stroke-width="1.6" />

          <!-- Swimming otter inside the portal disc -->
          <g clip-path="url(#pond-clip)">
            <circle cx="140" cy="140" r="64" fill="#182730" fill-opacity="0.92" />

            <!-- Shimmering water bands -->
            <g class="water-bands" stroke="#73c7c4" stroke-opacity="0.32" stroke-width="1.6" stroke-linecap="round">
              <path d="M62 126q18-5 36 0t36 0 36 0 36 0 36 0" />
              <path d="M52 154q18 5 36 0t36 0 36 0 36 0 36 0" />
            </g>

            <!-- Sleek swimming otter gliding through water -->
            <g class="runner-wrap">
              <path
                class="swim-tail"
                d="M114 141c-16 0-26 6-34 3 9-6 20-8 34-6Z"
                fill="url(#otter-sil)"
              />
              <path
                d="M112 138c8-7 25-9 39-5 10 3 17 1 21 5 3 3 1 8-5 9-7 1-14-1-20 1-12 4-26 3-35-3-2-2-2-5 0-7Z"
                fill="url(#otter-sil)"
              />
              <circle cx="163" cy="139" r="1.7" fill="#162229" />
              <circle cx="155" cy="133.5" r="2.4" fill="#ffe7b8" />
              <!-- Trailing water wake -->
              <path class="wake" d="M88 136q-10-4-18-1M92 146q-10 4-18 1" stroke="#b5f0eb" stroke-opacity="0.55" stroke-width="1.5" stroke-linecap="round" />
            </g>
          </g>
        </svg>

        <div class="loader-meta">
          <div class="loader-title">ETHAN SCHAUDER</div>
          <div class="load-track"><div></div></div>
        </div>
      </div>
    `;

/** One reusable opening/travel screen. The caller owns timing and scene switches. */
export function createLoadingScreen(parent = document.body) {
  const element = document.createElement("div");
  element.id = "loading";
  element.setAttribute("role", "status");
  element.hidden = true;
  parent.append(element);
  return {
    get visible() { return !element.hidden; },
    show(label = "Loading the world") {
      if (element.hidden) element.innerHTML = illustration;
      element.setAttribute("aria-label", label);
      element.hidden = false;
      element.style.opacity = "1";
    },
    setOpacity(opacity) { element.style.opacity = String(Math.max(0, Math.min(1, opacity))); },
    hide() { element.hidden = true; element.style.opacity = "0"; },
  };
}
