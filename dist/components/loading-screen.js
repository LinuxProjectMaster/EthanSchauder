const illustration = `
      <div class="loader-glow"></div>
      <div class="loader-scene">
        <svg class="orbit" viewBox="0 0 440 360" fill="none" aria-hidden="true">
          <defs>
            <radialGradient id="sunset-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stop-color="#ffe7b3" stop-opacity="0.95" />
              <stop offset="38%" stop-color="#ffaa5c" stop-opacity="0.48" />
              <stop offset="100%" stop-color="#ff8a47" stop-opacity="0" />
            </radialGradient>
            <linearGradient id="sun-disc" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#ffe09e" />
              <stop offset="100%" stop-color="#ff8f4d" />
            </linearGradient>
            <linearGradient id="otter-fur" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#b58359" />
              <stop offset="100%" stop-color="#8b5e3c" />
            </linearGradient>
            <radialGradient id="firefly-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stop-color="#fff8cc" stop-opacity="1" />
              <stop offset="45%" stop-color="#ffd16b" stop-opacity="0.7" />
              <stop offset="100%" stop-color="#ffb040" stop-opacity="0" />
            </radialGradient>
            <radialGradient id="rune-aura" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stop-color="#dfadff" stop-opacity="0.95" />
              <stop offset="55%" stop-color="#b46eff" stop-opacity="0.35" />
              <stop offset="100%" stop-color="#b46eff" stop-opacity="0" />
            </radialGradient>
          </defs>

          <!-- Starfield & twilight sparkles -->
          <g class="loader-stars">
            <path class="star s1" d="M76 70l2.2 5.8L84 78l-5.8 2.2L76 86l-2.2-5.8L68 78l5.8-2.2Z" fill="#f5eeff" />
            <path class="star s3" d="M362 56l2 5.2 5.2 2-5.2 2-2 5.2-2-5.2-5.2-2 5.2-2Z" fill="#ffe9c4" />
            <circle class="star s2" cx="144" cy="48" r="1.7" fill="#ffe7be" />
            <circle class="star s4" cx="388" cy="126" r="1.5" fill="#e5d9ff" />
            <circle class="star s5" cx="102" cy="116" r="1.4" fill="#d8e0ff" />
            <circle class="star s2" cx="222" cy="36" r="1.5" fill="#fff2d8" />
            <circle class="star s4" cx="54" cy="144" r="1.3" fill="#e9dfff" />
          </g>

          <!-- Radiant evening sun & rotating corona rays -->
          <circle class="sun-halo" cx="298" cy="96" r="64" fill="url(#sunset-glow)" />
          <g class="sun-rays" stroke="#ffd28a" stroke-opacity="0.35" stroke-width="1.8" stroke-linecap="round">
            <path d="M298 62v-8M298 130v8M264 96h-8M332 96h8M274 72l-6-6M322 120l6 6M322 72l6-6M274 120l-6 6" />
          </g>
          <circle class="loader-sun" cx="298" cy="96" r="23" fill="url(#sun-disc)" />

          <!-- Orbital rings -->
          <ellipse class="orbit-back" cx="220" cy="212" rx="172" ry="72" />
          <ellipse class="orbit-inner" cx="220" cy="212" rx="138" ry="52" />

          <!-- Floating diorama island -->
          <g class="land">
            <!-- Sculpted cliff underside -->
            <path d="M94 222 160 256 218 286 278 255 344 220 278 252 158 252Z" fill="#23293c" />
            <path d="M94 222 158 252 218 286 154 274 114 246Z" fill="#303850" />
            <path d="M344 220 278 252 218 286 274 272 324 244Z" fill="#1a1f2e" />

            <!-- Mossy plateau & sunlit rim -->
            <path d="M94 222 148 192 208 202 274 184 344 220 278 253 158 253Z" fill="#647a4d" />
            <path d="M148 192 208 202 274 184 300 198 208 212 142 202Z" fill="#7c965d" opacity="0.65" />

            <!-- Winding golden trail -->
            <path d="M132 226 Q180 207 222 216 T308 219 L282 237 Q236 226 192 232 T138 236Z" fill="#d8c18e" />

            <!-- Shimmering pond -->
            <ellipse cx="145" cy="233" rx="22" ry="9" fill="#469698" />
            <ellipse cx="143" cy="231.5" rx="13" ry="4" fill="#78c4c2" opacity="0.55" />

            <!-- Twin pine trees -->
            <g class="loader-tree">
              <path d="M126 208v-32" stroke="#7d6442" stroke-width="4.5" stroke-linecap="round" />
              <path d="m126 138-20 46h40Z" fill="#799a64" />
              <path d="m126 153-16 38h32Z" fill="#5c7d52" />
            </g>
            <g class="loader-tree tree-small">
              <path d="M108 216v-20" stroke="#7d6442" stroke-width="3.5" stroke-linecap="round" />
              <path d="m108 168-13 31h26Z" fill="#6d8d59" />
            </g>

            <!-- Glowing rune monolith -->
            <g class="loader-rock">
              <circle class="rune-ring" cx="303" cy="222" r="14" stroke="#c884ff" stroke-width="1.5" />
              <path d="m288 228 9-15 16 3 7 13-18 6Z" fill="#8b8e9f" />
              <path d="m297 213 5 22-14-7Z" fill="#626678" />
              <circle cx="303" cy="222" r="8" fill="url(#rune-aura)" />
              <path class="rune-glint" d="M303 217v10m-3-3 3-3 3 3" stroke="#f0d6ff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
            </g>

            <!-- Contact shadow under otter -->
            <ellipse class="runner-shadow" cx="220" cy="206" rx="34" ry="5.5" fill="#232f20" fill-opacity="0.34" />
          </g>

          <!-- Dust puffs kicked up behind paws -->
          <g class="dust-puffs" fill="#f2dfc0">
            <circle class="puff p1" cx="188" cy="200" r="4" />
            <circle class="puff p2" cx="178" cy="197" r="3" />
          </g>

          <!-- Expressive running otter with explorer scarf -->
          <g class="runner-wrap">
            <!-- Tail -->
            <g class="runner-tail">
              <path d="M196 177c-16 2-31 11-39 16 14 0 28-4 41-6Z" fill="#8f6340" />
            </g>

            <!-- Back legs -->
            <g class="leg leg-back-1" style="transform-origin: 205px 183px">
              <path d="M205 183c-2 8 3 14 7 16l6-1" stroke="#855a39" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" />
            </g>
            <g class="leg leg-back-2" style="transform-origin: 234px 184px">
              <path d="M234 184c-2 8-4 13-3 16l7 1" stroke="#8e6240" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round" />
            </g>

            <!-- Torso & chest -->
            <path d="M190 179c0-10 14-16 32-16 16 0 26 7 26 16 0 10-12 15-28 15-17 0-30-5-30-15Z" fill="url(#otter-fur)" />
            <ellipse cx="234" cy="179" rx="11.5" ry="13" fill="#ebd0a7" />

            <!-- Fluttering golden scarf -->
            <g class="loader-scarf">
              <path d="M227 167c-13-4-27-8-38-3 8 6 21 9 36 8Z" fill="#f3b25a" />
              <path d="M226 169c-10 2-20 7-28 13 9-1 20-5 29-8Z" fill="#e0943d" />
            </g>

            <!-- Head -->
            <g class="runner-head">
              <circle cx="232" cy="150" r="4.5" fill="#8b5e3c" />
              <circle cx="232" cy="150" r="2.2" fill="#d9b289" />
              <circle cx="241" cy="162" r="15" fill="url(#otter-fur)" />
              <ellipse cx="252" cy="167" rx="11" ry="7.2" fill="#f1dab6" />
              <ellipse cx="246" cy="166" rx="3" ry="1.8" fill="#e59c8d" opacity="0.45" />
              <circle cx="247.5" cy="159.5" r="2.6" fill="#1e2923" />
              <circle cx="248.4" cy="158.6" r="0.9" fill="#ffffff" />
              <ellipse cx="261.2" cy="165.5" rx="3.2" ry="2.5" fill="#202b24" />
              <path d="M255 169l15 2.5m-15-0.5 13 6" stroke="#f7e8cc" stroke-width="1.2" stroke-linecap="round" />
            </g>

            <!-- Front legs -->
            <g class="leg leg-front-1" style="transform-origin: 199px 183px">
              <path d="M199 183c-3 8-4 14-3 17l8 1.5" stroke="#9e6f49" stroke-width="7.5" stroke-linecap="round" stroke-linejoin="round" />
            </g>
            <g class="leg leg-front-2" style="transform-origin: 229px 184px">
              <path d="M229 184c2 8 4 14 5 16.5l7.5-1" stroke="#ad7c53" stroke-width="7.5" stroke-linecap="round" stroke-linejoin="round" />
            </g>
          </g>

          <!-- Wind streaks -->
          <g class="speed-lines" stroke="#ffeac7" stroke-opacity="0.5" stroke-width="2" stroke-linecap="round">
            <path d="M174 162h-22" />
            <path d="M168 176h-32" />
            <path d="M178 190h-18" />
          </g>

          <!-- Drifting fireflies -->
          <g class="loader-fireflies">
            <circle class="ff f1" cx="164" cy="150" r="5.5" fill="url(#firefly-glow)" />
            <circle class="ff f2" cx="270" cy="144" r="5" fill="url(#firefly-glow)" />
            <circle class="ff f3" cx="322" cy="194" r="4.5" fill="url(#firefly-glow)" />
            <circle class="ff f4" cx="122" cy="192" r="4" fill="url(#firefly-glow)" />
          </g>

          <!-- True elliptical orbiting sun-comet & moon-mote -->
          <g transform="translate(220 212) scale(1 0.4186)">
            <g class="orbiter-ring">
              <path d="M172 0A172 172 0 0 0 132 -110" stroke="#ffcf86" stroke-width="3.2" stroke-opacity="0.45" stroke-linecap="round" />
              <g transform="translate(172 0) scale(1 2.3889)">
                <circle r="12" fill="#ffb86c" fill-opacity="0.32" />
                <circle r="5" fill="#ffebc2" />
              </g>
              <path d="M-172 0A172 172 0 0 0 -144 94" stroke="#c3a8ff" stroke-width="2.4" stroke-opacity="0.35" stroke-linecap="round" />
              <g transform="translate(-172 0) scale(1 2.3889)">
                <circle r="9" fill="#b49bff" fill-opacity="0.26" />
                <circle r="3.6" fill="#ebe2ff" />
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
