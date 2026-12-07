import * as THREE from "../vendor/three.module.js";

const SUN_OFFSET = new THREE.Vector3(-56, 15.5, -24);
const FIREFLY_COUNT = 72;
const FIREFLY_SPAN = 48;

function createSkyDome(sunDirection) {
  const material = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    fog: false,
    uniforms: {
      uSunDir: { value: sunDirection.clone().normalize() },
      uTime: { value: 0 },
    },
    vertexShader: `
      varying vec3 vDir;
      void main() {
        vDir = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform vec3 uSunDir;
      uniform float uTime;
      varying vec3 vDir;

      float hash(vec3 p) {
        p = fract(p * 0.3183099 + 0.1);
        p *= 17.0;
        return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
      }

      void main() {
        vec3 d = normalize(vDir);
        float h = clamp(d.y, -0.1, 1.0);

        vec3 horizon = vec3(0.95, 0.62, 0.39);
        vec3 mid = vec3(0.56, 0.34, 0.45);
        vec3 twilight = vec3(0.16, 0.19, 0.34);
        vec3 zenith = vec3(0.08, 0.10, 0.22);

        vec3 sky = mix(horizon, mid, smoothstep(0.0, 0.24, h));
        sky = mix(sky, twilight, smoothstep(0.18, 0.56, h));
        sky = mix(sky, zenith, smoothstep(0.52, 0.96, h));

        float sunAmount = max(dot(d, uSunDir), 0.0);
        sky += vec3(1.0, 0.60, 0.28) * pow(sunAmount, 6.0) * 0.48;
        sky += vec3(1.0, 0.85, 0.58) * pow(sunAmount, 42.0) * 0.72;
        sky += vec3(1.0, 0.96, 0.86) * smoothstep(0.9975, 0.9994, sunAmount) * 1.1;

        vec3 starCell = floor(d * 170.0);
        float starSeed = hash(starCell);
        if (starSeed > 0.992 && h > 0.22) {
          float twinkle = 0.55 + 0.45 * sin(uTime * 2.2 + starSeed * 80.0);
          float visibility = smoothstep(0.22, 0.65, h);
          sky += vec3(0.95, 0.92, 1.0) * twinkle * visibility * 0.75;
        }

        gl_FragColor = vec4(sky, 1.0);
      }
    `,
  });
  const dome = new THREE.Mesh(new THREE.SphereGeometry(185, 32, 20), material);
  dome.name = "evening-sky";
  dome.frustumCulled = false;
  return { dome, material };
}

function createFireflies() {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 64;
  const ctx = canvas.getContext("2d");
  const glow = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  glow.addColorStop(0, "rgba(255, 244, 190, 1)");
  glow.addColorStop(0.3, "rgba(255, 210, 110, 0.75)");
  glow.addColorStop(1, "rgba(255, 180, 70, 0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 64, 64);
  const texture = new THREE.CanvasTexture(canvas);

  const offsets = [];
  const positions = new Float32Array(FIREFLY_COUNT * 3);
  let seed = 1337;
  const next = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  for (let i = 0; i < FIREFLY_COUNT; i++) {
    offsets.push({
      x: (next() - 0.5) * FIREFLY_SPAN,
      y: 0.65 + next() * 3.1,
      z: (next() - 0.5) * FIREFLY_SPAN,
      phase: next() * Math.PI * 2,
      speed: 0.6 + next() * 0.9,
    });
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  const material = new THREE.PointsMaterial({
    map: texture,
    size: 0.42,
    transparent: true,
    opacity: 0.85,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const points = new THREE.Points(geometry, material);
  points.name = "evening-fireflies";
  points.frustumCulled = false;
  return { points, offsets, positions, geometry };
}

/** Shared renderer, golden-hour evening sky, lengthening shadows, and atmosphere. */
export function createWorldView(canvas) {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color("#c47f69");
  scene.fog = new THREE.Fog("#c47f69", 46, 142);

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;

  const camera = new THREE.PerspectiveCamera(39, innerWidth / innerHeight, 0.1, 220);

  // Cool twilight sky fill balanced against warm shadowed ground bounce.
  scene.add(new THREE.HemisphereLight("#7a85c8", "#3d3330", 1.3));

  // Low-angle golden-hour sun casting long, crisp tree and prop shadows.
  const sun = new THREE.DirectionalLight("#ff9e58", 4.1);
  sun.position.copy(SUN_OFFSET);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, {
    left: -48,
    right: 48,
    top: 48,
    bottom: -48,
    near: 5,
    far: 145,
  });
  sun.shadow.bias = -0.0005;
  sun.shadow.normalBias = 0.03;
  scene.add(sun);
  scene.add(sun.target);

  // Subtle opposite twilight bounce so shadowed silhouettes stay legible.
  const rim = new THREE.DirectionalLight("#8aa4f0", 0.55);
  rim.position.set(30, 18, 28);
  scene.add(rim);

  const sky = createSkyDome(SUN_OFFSET);
  scene.add(sky.dome);

  const fireflies = createFireflies();
  scene.add(fireflies.points);

  function resize() {
    const aspect = innerWidth / Math.max(innerHeight, 1);
    camera.aspect = aspect;
    if (aspect < 1) {
      const baseTan = Math.tan(THREE.MathUtils.degToRad(39 / 2));
      camera.fov = Math.min(66, THREE.MathUtils.radToDeg(2 * Math.atan(baseTan / Math.max(aspect, 0.48))));
    } else {
      camera.fov = 39;
    }
    camera.updateProjectionMatrix();
    renderer.setSize(innerWidth, innerHeight);
  }
  addEventListener("resize", resize);
  resize();

  function update(focus = { x: 0, z: 0 }, elapsed = 0, reducedMotion = false) {
    sun.position.set(focus.x + SUN_OFFSET.x, SUN_OFFSET.y, focus.z + SUN_OFFSET.z);
    sun.target.position.set(focus.x, 0, focus.z);
    sun.target.updateMatrixWorld();

    sky.dome.position.copy(camera.position);
    sky.material.uniforms.uTime.value = reducedMotion ? 0 : elapsed;

    const half = FIREFLY_SPAN / 2;
    const t = reducedMotion ? 0 : elapsed;
    const { offsets, positions, geometry } = fireflies;
    for (let i = 0; i < offsets.length; i++) {
      const f = offsets[i];
      const dx = ((((f.x + Math.sin(t * 0.4 * f.speed + f.phase) * 1.4 - focus.x) % FIREFLY_SPAN) + FIREFLY_SPAN + half) % FIREFLY_SPAN) - half;
      const dz = ((((f.z + Math.cos(t * 0.35 * f.speed + f.phase) * 1.4 - focus.z) % FIREFLY_SPAN) + FIREFLY_SPAN + half) % FIREFLY_SPAN) - half;
      positions[i * 3] = focus.x + dx;
      positions[i * 3 + 1] = f.y + Math.sin(t * f.speed + f.phase) * 0.38;
      positions[i * 3 + 2] = focus.z + dz;
    }
    geometry.attributes.position.needsUpdate = true;
  }

  update();
  return { scene, renderer, camera, update };
}
