/** Luminous violet-gold rune embers that veil the world, reveal the preloaded page, and dissolve. */
export function createRuneDust() {
  const canvas = document.createElement("canvas");
  canvas.id = "rune-dust";
  canvas.setAttribute("aria-hidden", "true");
  canvas.hidden = true;
  document.body.append(canvas);
  const context = canvas.getContext("2d");
  let frame;
  let generation = 0;

  function cancel() {
    generation++;
    cancelAnimationFrame(frame);
    canvas.hidden = true;
  }

  function makeGlow(rgb, peak = 0.72) {
    const sprite = document.createElement("canvas");
    sprite.width = sprite.height = 64;
    const c = sprite.getContext("2d");
    const gradient = c.createRadialGradient(32, 32, 0, 32, 32, 32);
    gradient.addColorStop(0, `rgba(${rgb},${peak})`);
    gradient.addColorStop(0.28, `rgba(${rgb},${peak * 0.38})`);
    gradient.addColorStop(1, `rgba(${rgb},0)`);
    c.fillStyle = gradient;
    c.fillRect(0, 0, 64, 64);
    return sprite;
  }

  let mistDark, mistViolet, emberViolet, emberGold;

  return {
    cancel,
    play(origin, onCovered, onDone = () => {}) {
      cancel();
      const run = generation;
      const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
      const duration = reduced ? 280 : 1150;
      const started = performance.now();
      let covered = false;
      mistDark ??= makeGlow("17,17,22", 0.78);
      mistViolet ??= makeGlow("58,32,88", 0.55);
      emberViolet ??= makeGlow("212,156,255", 0.92);
      emberGold ??= makeGlow("255,212,146", 0.88);

      const particles = Array.from({ length: 190 }, (_, i) => ({
        phase: i * 2.399963,
        radius: Math.sqrt(((i * 73) % 191) / 191),
        depth: 0.4 + ((i * 37) % 101) / 101,
        size: 0.8 + ((i * 17) % 13) / 6,
        delay: (i % 9) * 0.012,
        kind: i % 6 === 0 ? "mist" : i % 5 === 0 ? "gold" : "violet",
      }));

      canvas.hidden = false;

      function draw(now) {
        if (run !== generation) return;
        const p = Math.min(1, (now - started) / duration);
        const w = innerWidth;
        const h = innerHeight;
        const dpr = Math.min(globalThis.devicePixelRatio || 1, 2);
        if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
          canvas.width = Math.round(w * dpr);
          canvas.height = Math.round(h * dpr);
        }
        context.setTransform(dpr, 0, 0, dpr, 0, 0);
        context.clearRect(0, 0, w, h);
        context.globalCompositeOperation = "source-over";
        context.globalAlpha = 1;

        if (reduced) {
          if (p >= 0.5 && !covered) {
            covered = true;
            onCovered?.();
          }
          const alpha = p < 0.5 ? p * 2 : (1 - p) * 2;
          context.fillStyle = `rgba(17, 17, 17, ${alpha})`;
          context.fillRect(0, 0, w, h);
        } else {
          // Phase 1 (0 -> 0.56): veil expands from the rune to cover the 3D world in #111111.
          // Phase 2 (0.56 -> 1): veil fades away to reveal the already-loaded #section-page underneath.
          if (p < 0.56) {
            const coverP = p / 0.56;
            const maxR = Math.hypot(Math.max(origin.x, w - origin.x), Math.max(origin.y, h - origin.y)) * 1.15;
            const veilProgress = Math.pow(coverP, 1.25);
            const innerR = maxR * Math.max(0, veilProgress * 1.22 - 0.22);
            const outerR = Math.max(12, maxR * veilProgress);
            const veil = context.createRadialGradient(origin.x, origin.y, innerR, origin.x, origin.y, outerR);
            veil.addColorStop(0, "rgba(17, 17, 17, 1)");
            veil.addColorStop(0.55, `rgba(24, 18, 34, ${0.88 * Math.min(1, coverP * 2)})`);
            veil.addColorStop(1, "rgba(17, 17, 17, 0)");
            context.fillStyle = veil;
            context.fillRect(0, 0, w, h);
            if (coverP > 0.72) {
              context.fillStyle = `rgba(17, 17, 17, ${(coverP - 0.72) / 0.28})`;
              context.fillRect(0, 0, w, h);
            }
          } else {
            if (!covered) {
              covered = true;
              onCovered?.();
            }
            const revealP = (p - 0.56) / 0.44;
            const eased = revealP * revealP * (3 - 2 * revealP);
            context.fillStyle = `rgba(17, 17, 17, ${Math.max(0, 1 - eased)})`;
            context.fillRect(0, 0, w, h);
          }

          if (p < 0.65) {
            const ringP = p / 0.65;
            const ringR = 14 + Math.pow(ringP, 0.72) * Math.min(w, h) * 0.48;
            const ringAlpha = (1 - ringP) * 0.75;
            context.save();
            context.globalCompositeOperation = "lighter";
            context.strokeStyle = `rgba(218, 172, 255, ${ringAlpha})`;
            context.lineWidth = 3 * (1 - ringP * 0.6);
            context.beginPath();
            context.ellipse(origin.x, origin.y, ringR, ringR * 0.62, 0, 0, Math.PI * 2);
            context.stroke();
            context.restore();
          }

          const spread = Math.hypot(w, h) * Math.pow(p, 1.1) * 0.72;
          const cx = origin.x + (w / 2 - origin.x) * Math.pow(p, 0.85);
          const cy = origin.y + (h * 0.44 - origin.y) * Math.pow(p, 0.85);
          const globalFade = p < 0.64 ? 1 : Math.max(0, 1 - (p - 0.64) / 0.36);

          for (const particle of particles) {
            const age = Math.max(0, p - particle.delay);
            if (age === 0) continue;
            const angle = particle.phase + age * (4.2 - particle.depth * 1.3);
            const radius = spread * particle.radius * particle.depth;
            const swirl = Math.sin(age * 9 + particle.phase) * age * 28;
            const x = cx + Math.cos(angle) * radius + swirl;
            const y = cy + Math.sin(angle) * radius * 0.56 - Math.sin(age * Math.PI) * h * 0.2 * particle.depth;
            const fade = Math.min(1, age * 8) * globalFade * (0.72 + Math.sin(age * 14 + particle.phase) * 0.28);
            if (fade <= 0.01) continue;

            if (particle.kind === "mist") {
              const size = (28 + age * 140) * particle.depth;
              context.globalCompositeOperation = "source-over";
              context.globalAlpha = fade * 0.36;
              context.drawImage(particle.phase % 2 > 1 ? mistViolet : mistDark, x - size, y - size * 0.65, size * 2, size * 1.3);
            } else {
              const size = particle.size * particle.depth;
              const isGold = particle.kind === "gold";
              context.globalCompositeOperation = "lighter";
              context.globalAlpha = fade * 0.78;
              context.drawImage(isGold ? emberGold : emberViolet, x - size * 4.5, y - size * 4.5, size * 9, size * 9);

              context.strokeStyle = isGold ? `rgba(255, 228, 178, ${fade * 0.6})` : `rgba(226, 186, 255, ${fade * 0.65})`;
              context.lineWidth = Math.max(0.7, size * 0.55);
              context.lineCap = "round";
              context.beginPath();
              context.moveTo(x, y);
              context.quadraticCurveTo(
                x - Math.sin(angle) * size * 2.4,
                y + Math.cos(angle) * size * 1.2,
                x - Math.sin(angle) * size * (3 + age * 4),
                y + Math.cos(angle) * size * 3.2,
              );
              context.stroke();
            }
          }
        }

        context.globalAlpha = 1;
        context.globalCompositeOperation = "source-over";
        if (p < 1) {
          frame = requestAnimationFrame(draw);
        } else {
          if (!covered) {
            covered = true;
            onCovered?.();
          }
          canvas.hidden = true;
          onDone();
        }
      }

      frame = requestAnimationFrame(draw);
    },
  };
}
