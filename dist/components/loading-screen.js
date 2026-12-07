const illustration = `
      <div class="loader-glow"></div>
      <div class="loader-scene">
        <svg class="orbit" viewBox="0 0 440 360" fill="none" aria-hidden="true">
          <defs>
            <radialGradient id="sunset-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stop-color="#ffd99a" stop-opacity="0.95" />
              <stop offset="45%" stop-color="#ff9e58" stop-opacity="0.35" />
              <stop offset="100%" stop-color="#ff9e58" stop-opacity="0" />
            </radialGradient>
            <radialGradient id="firefly-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stop-color="#fff4bf" stop-opacity="1" />
              <stop offset="50%" stop-color="#ffd06b" stop-opacity="0.6" />
              <stop offset="100%" stop-color="#ffb648" stop-opacity="0" />
            </radialGradient>
          </defs>
          <g class="loader-stars">
            <circle class="star s1" cx="76" cy="76" r="1.8" fill="#efe9ff" />
            <circle class="star s2" cx="148" cy="54" r="1.4" fill="#ffe6bf" />
            <circle class="star s3" cx="358" cy="64" r="1.9" fill="#efe9ff" />
            <circle class="star s4" cx="384" cy="126" r="1.3" fill="#ffe6bf" />
            <circle class="star s5" cx="106" cy="118" r="1.2" fill="#d8dcff" />
          </g>
          <ellipse class="orbit-back" cx="220" cy="212" rx="168" ry="72" />
          <ellipse class="orbit-inner" cx="220" cy="212" rx="135" ry="52" />
          <g class="land">
            <path
              d="M97 222 150 194 208 205 273 185 341 220 277 253 159 253Z"
              fill="#6a7d52"
            />
            <path
              d="m97 222 62 31 118 0 64-33-17 24-46 37-118-2-48-33Z"
              fill="#2e3547"
            />
            <path
              d="m138 225 57-15 41 10 50-13 23 11-74 19-44-10-35 13Z"
              fill="#cbb486"
            />
            <g class="loader-tree">
              <path d="M135 209v-37" stroke="#8e7651" stroke-width="5" stroke-linecap="round" />
              <path d="m135 135-22 51h44Z" fill="#779663" />
              <path d="m135 151-18 43h36Z" fill="#5d7c54" />
            </g>
            <g class="loader-rock">
              <path d="m290 229 9-13 16 3 7 12-18 6Z" fill="#9295a2" />
              <path d="m299 216 5 21-14-8Z" fill="#6b6e7d" />
              <circle class="rune-glint" cx="305" cy="224" r="3" fill="#d39aff" />
            </g>
            <ellipse class="runner-shadow" cx="220" cy="202" rx="34" ry="6" fill="#2b3828" fill-opacity="0.32" />
          </g>
          <circle class="sun-halo" cx="294" cy="100" r="46" fill="url(#sunset-glow)" />
          <circle class="loader-sun" cx="294" cy="100" r="22" fill="#ffb164" />
          <g class="runner-wrap">
            <g class="runner-tail">
              <path d="m196 178-39 14 42-2" fill="#986b47" />
            </g>
            <ellipse cx="216" cy="180" rx="27" ry="13" fill="#a87952" />
            <ellipse cx="235" cy="176" rx="12" ry="15" fill="#e0c29a" />
            <g class="runner-head">
              <circle cx="241" cy="163" r="15" fill="#a87952" />
              <circle cx="232" cy="151" r="4" fill="#986b47" />
              <ellipse cx="252" cy="168" rx="11" ry="7" fill="#e0c29a" />
              <circle cx="248" cy="160" r="2.4" fill="#283b2e" />
              <circle cx="261" cy="166" r="3" fill="#283b2e" />
              <path
                d="m255 170 15 3m-15-1 13 7"
                stroke="#f1dfbd"
                stroke-width="1.2"
                stroke-linecap="round"
              />
            </g>
            <g class="leg leg-back-1" style="transform-origin: 205px 183px">
              <path
                d="m205 183 6 16 7-1"
                stroke="#8e623f"
                stroke-width="7"
                stroke-linecap="round"
              />
            </g>
            <g class="leg leg-front-1" style="transform-origin: 199px 183px">
              <path
                d="m199 183-4 17 8 2"
                stroke="#986b47"
                stroke-width="8"
                stroke-linecap="round"
              />
            </g>
            <g class="leg leg-back-2" style="transform-origin: 235px 184px">
              <path
                d="m235 184-4 17 8 1"
                stroke="#9a6d49"
                stroke-width="7"
                stroke-linecap="round"
              />
            </g>
            <g class="leg leg-front-2" style="transform-origin: 229px 184px">
              <path
                d="m229 184 5 17 8-1"
                stroke="#a87952"
                stroke-width="8"
                stroke-linecap="round"
              />
            </g>
          </g>
          <g
            class="speed-lines"
            stroke="#f7e6c4"
            stroke-opacity=".42"
            stroke-width="2"
            stroke-linecap="round"
          >
            <path d="M174 166h-19" />
            <path d="M170 180h-29" />
            <path d="M178 194h-16" />
          </g>
          <g class="loader-fireflies">
            <circle class="ff f1" cx="170" cy="148" r="5" fill="url(#firefly-glow)" />
            <circle class="ff f2" cx="268" cy="142" r="4.5" fill="url(#firefly-glow)" />
            <circle class="ff f3" cx="318" cy="196" r="4" fill="url(#firefly-glow)" />
          </g>
          <g transform="translate(220 212) scale(1 0.42857)">
            <g class="orbiter-ring">
              <g transform="translate(168 0) scale(1 2.33333)">
                <circle r="11" fill="#ffb86c" fill-opacity="0.28" />
                <circle r="4.8" fill="#ffe2a8" />
              </g>
              <g transform="translate(-168 0) scale(1 2.33333)">
                <circle r="8" fill="#b49bff" fill-opacity="0.22" />
                <circle r="3.2" fill="#e5d9ff" />
              </g>
            </g>
          </g>
        </svg>
        <div class="load-track"><div></div></div>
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
