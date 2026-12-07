import * as THREE from "../../vendor/three.module.js";

/** Paint crisp, transparent lettering flat on the ground, like the trail arrow. */
export function createGroundText(
  scene,
  {
    lines,
    x = 0,
    z = 0,
    width = 12,
    height = 4,
    angle = 0.62,
    color = "#f6f0e2",
    shadow = "rgba(18, 24, 20, 0.82)",
  },
) {
  const canvas = document.createElement("canvas");
  canvas.width = 2048;
  canvas.height = Math.round((canvas.width * height) / width);
  const context = canvas.getContext("2d");
  context.fillStyle = color;
  context.strokeStyle = shadow;
  context.lineJoin = "round";
  context.textAlign = "center";
  context.textBaseline = "middle";
  const lineHeight = canvas.height / lines.length;
  for (let index = 0; index < lines.length; index++) {
    const line = lines[index];
    let size = lineHeight * 0.88;
    context.font = `700 ${size}px "Bitcount Grid Double", sans-serif`;
    const measured = context.measureText?.(line)?.width ?? 0;
    if (measured > canvas.width * 0.92)
      size *= (canvas.width * 0.92) / measured;
    context.font = `700 ${size}px "Bitcount Grid Double", sans-serif`;
    const cy = lineHeight * (index + 0.5);
    context.save();
    context.shadowColor = shadow;
    context.shadowBlur = Math.max(4, size * 0.09);
    context.shadowOffsetY = Math.max(2, size * 0.045);
    context.lineWidth = Math.max(4, size * 0.085);
    context.strokeText(line, canvas.width / 2, cy);
    context.restore();
    context.fillText(line, canvas.width / 2, cy);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  const material = new THREE.MeshBasicMaterial({
    map: texture,
    transparent: true,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -2,
  });
  const group = new THREE.Group();
  group.name = "ground-text";
  group.position.set(x, 0.08, z);
  group.rotation.y = angle;
  const lettering = new THREE.Mesh(
    new THREE.PlaneGeometry(width, height),
    material,
  );
  lettering.rotation.x = -Math.PI / 2;
  group.add(lettering);
  scene.add(group);
  return group;
}

