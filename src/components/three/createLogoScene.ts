import * as THREE from "three";
import type { ColorMode } from "@/lib/preferences";

/** Values the page animates (intro, scroll). The scene reads them every frame. */
export interface LogoMotion {
  x: number;
  y: number;
  z: number;
  scale: number;
  rotateX: number;
  rotateY: number;
}

export interface LogoScene {
  setMode(mode: ColorMode): void;
  /** Pause rendering when the hero is off screen. */
  setActive(active: boolean): void;
  dispose(): void;
}

interface Options {
  canvas: HTMLCanvasElement;
  motion: LogoMotion;
  /** 1 = logo sits on the right (LTR page), -1 = on the left (RTL page). */
  side: 1 | -1;
  mode: ColorMode;
  still: boolean;
}

const MOBILE_BREAKPOINT = 900;
/** On phones the logo floats above the headline, smaller. */
const MOBILE_LAYOUT = { y: 2.2, scale: 0.42 };
const DUST_COUNT = 900;

const palette = {
  dark: { ringA: 0x7fe7ff, ringB: 0xffffff, ringBOpacity: 0.18, dust: 0xbfc8ff, dustOpacity: 0.65 },
  light: { ringA: 0x0a86a6, ringB: 0x3b2fb0, ringBOpacity: 0.28, dust: 0x6d5efc, dustOpacity: 0.45 },
} as const;

function hexagonPoints(radius: number): THREE.Vector2[] {
  return Array.from({ length: 6 }, (_, i) => {
    const angle = (Math.PI / 3) * i - Math.PI / 2;
    return new THREE.Vector2(Math.cos(angle) * radius, Math.sin(angle) * radius);
  });
}

function hexagon(radius: number): THREE.Shape {
  return new THREE.Shape(hexagonPoints(radius));
}

/** The brand mark's outline: a hexagon with a hexagonal hole. */
function hexagonFrame(radius: number, thickness: number): THREE.Shape {
  const frame = hexagon(radius);
  frame.holes.push(new THREE.Path(hexagonPoints(radius - thickness / Math.cos(Math.PI / 6)).reverse()));
  return frame;
}

/** A studio of coloured light panels, used only as a reflection map for the chrome. */
function studioEnvironment(renderer: THREE.WebGLRenderer): THREE.Texture {
  const studio = new THREE.Scene();
  const panels: [number, number, number, [number, number, number]][] = [
    [0xffffff, 12, 1.6, [0, 6, 3]],
    [0x6d5efc, 7, 9, [-7, 0, 1]],
    [0x7fe7ff, 4, 7, [7, 1, 2]],
    [0xffffff, 3, 3, [3, -1, 8]],
    [0x1b1260, 16, 16, [0, -7, 0]],
    [0x8b7dff, 5, 2, [-2, 3, 7]],
  ];
  for (const [color, width, height, position] of panels) {
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(width, height), new THREE.MeshBasicMaterial({ color, side: THREE.DoubleSide }));
    mesh.position.set(...position);
    mesh.lookAt(0, 0, 0);
    studio.add(mesh);
  }
  const generator = new THREE.PMREMGenerator(renderer);
  const texture = generator.fromScene(studio, 0.03).texture;
  generator.dispose();
  return texture;
}

/** Largest idle turn either side (radians), small enough that the front always faces the visitor. */
const IDLE_SWAY = 0.45;

/** Proportions taken from the brand logo (outline hexagon with a check inside). */
const MARK = { radius: 1.75, frame: 0.3, stroke: 0.21 } as const;
const CHECK_POINTS: [number, number][] = [
  [-0.75, 0],
  [-0.25, -0.51],
  [0.76, 0.68],
];

function buildLogo(chrome: THREE.Material, checkMaterial: THREE.Material): THREE.Group {
  const logo = new THREE.Group();
  const body = new THREE.ExtrudeGeometry(hexagonFrame(MARK.radius, MARK.frame), {
    depth: 0.4,
    bevelEnabled: true,
    bevelThickness: 0.1,
    bevelSize: 0.06,
    bevelSegments: 8,
  });
  body.center();
  logo.add(new THREE.Mesh(body, chrome));
  // each stroke of the check is a capsule, so its ends are round like the logo's
  for (let i = 0; i < CHECK_POINTS.length - 1; i++) {
    const [ax, ay] = CHECK_POINTS[i];
    const [bx, by] = CHECK_POINTS[i + 1];
    const stroke = new THREE.Mesh(new THREE.CapsuleGeometry(MARK.stroke, Math.hypot(bx - ax, by - ay), 8, 20), checkMaterial);
    stroke.position.set((ax + bx) / 2, (ay + by) / 2, 0.08);
    stroke.rotation.z = Math.atan2(by - ay, bx - ax) - Math.PI / 2;
    logo.add(stroke);
  }
  return logo;
}

interface Orb {
  mesh: THREE.Mesh;
  angle: number;
  radius: number;
  speed: number;
  height: number;
}

function buildOrbs(group: THREE.Group, chrome: THREE.Material, accent: THREE.Material): Orb[] {
  return Array.from({ length: 6 }, (_, i) => {
    const geometry = i % 2 ? new THREE.SphereGeometry(0.16 + i * 0.02, 32, 16) : new THREE.OctahedronGeometry(0.22);
    const mesh = new THREE.Mesh(geometry, i % 3 === 2 ? accent : chrome);
    group.add(mesh);
    return { mesh, angle: (i / 6) * Math.PI * 2, radius: 3 + (i % 3) * 0.5, speed: 0.25 + i * 0.05, height: ((i % 2) - 0.5) * 1.6 };
  });
}

function buildDust(): THREE.Points<THREE.BufferGeometry, THREE.PointsMaterial> {
  const positions = new Float32Array(DUST_COUNT * 3);
  for (let i = 0; i < positions.length; i += 3) {
    positions[i] = (Math.random() - 0.5) * 34;
    positions[i + 1] = (Math.random() - 0.5) * 22;
    positions[i + 2] = (Math.random() - 0.5) * 16 - 4;
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  return new THREE.Points(geometry, new THREE.PointsMaterial({ size: 0.035, transparent: true }));
}

/** The glossy brand hexagon with rings, orbiting shapes and dust. Framework-free. */
export function createLogoScene({ canvas, motion, side, mode, still }: Options): LogoScene {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;

  const scene = new THREE.Scene();
  scene.environment = studioEnvironment(renderer);
  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
  camera.position.set(0, 0, 10);
  const glow = new THREE.PointLight(0x7fe7ff, 2, 20, 0);
  glow.position.set(4, -3, 5);
  scene.add(glow);

  const group = new THREE.Group();
  scene.add(group);
  const accentMaterial = new THREE.MeshPhysicalMaterial({ color: 0x6d5efc, emissive: 0x3a2bd6, emissiveIntensity: 0.7, metalness: 0.4, roughness: 0.2, clearcoat: 1 });
  const chrome = new THREE.MeshPhysicalMaterial({ color: 0xf2f2ff, metalness: 1, roughness: 0.14, clearcoat: 1, clearcoatRoughness: 0.08 });
  // the check glows a little so it reads clearly against the chrome frame, like the white check on the logo
  const checkGlow = new THREE.MeshPhysicalMaterial({ color: 0xffffff, emissive: 0x8b7dff, emissiveIntensity: 0.45, metalness: 0.5, roughness: 0.18, clearcoat: 1 });
  const logo = buildLogo(chrome, checkGlow);
  group.add(logo);

  const ring = (radius: number) =>
    new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.ShapeGeometry(hexagon(radius))), new THREE.LineBasicMaterial({ transparent: true, opacity: 0.7 }));
  const ringA = ring(2.7);
  const ringB = ring(3.5);
  group.add(ringA, ringB);

  const orbs = buildOrbs(group, new THREE.MeshPhysicalMaterial({ color: 0xffffff, metalness: 1, roughness: 0.1, clearcoat: 1 }), accentMaterial);
  const dust = buildDust();
  scene.add(dust);

  const setMode = (next: ColorMode) => {
    const colors = palette[next];
    ringA.material.color.set(colors.ringA);
    ringB.material.color.set(colors.ringB);
    ringB.material.opacity = colors.ringBOpacity;
    dust.material.color.set(colors.dust);
    dust.material.opacity = colors.dustOpacity;
    if (still) render();
  };

  let width = 1;
  let height = 1;
  const resize = () => {
    width = window.innerWidth;
    height = window.innerHeight;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    if (still) render();
  };

  const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
  const onPointer = (event: PointerEvent) => {
    pointer.targetX = event.clientX / window.innerWidth - 0.5;
    pointer.targetY = event.clientY / window.innerHeight - 0.5;
  };

  const timer = new THREE.Timer();
  function render() {
    timer.update();
    const t = still ? 0 : timer.getElapsed();
    pointer.x += (pointer.targetX - pointer.x) * 0.05;
    pointer.y += (pointer.targetY - pointer.y) * 0.05;

    const wide = width > MOBILE_BREAKPOINT;
    const baseX = wide ? side * (width / height) * 1.85 : 0;
    const baseScale = wide ? 1 : MOBILE_LAYOUT.scale;
    group.position.set(baseX + motion.x, (wide ? 0 : MOBILE_LAYOUT.y) + motion.y, motion.z);
    group.scale.setScalar(baseScale * motion.scale);

    // sway, never a full turn: seen from behind, the check would read backwards
    logo.rotation.y = motion.rotateY + Math.sin(t * 0.45) * IDLE_SWAY + pointer.x * 0.6;
    logo.rotation.x = motion.rotateX + Math.sin(t * 0.7) * 0.1 + pointer.y * 0.5;
    logo.position.y = Math.sin(t * 1.1) * 0.12;
    ringA.rotation.set(1 + pointer.y * 0.3, pointer.x * 0.3, -t * 0.3);
    ringB.rotation.set(0.6, 0.4 + pointer.x * 0.4, t * 0.15);
    for (const orb of orbs) {
      const angle = orb.angle + t * orb.speed;
      orb.mesh.position.set(Math.cos(angle) * orb.radius, orb.height + Math.sin(t + orb.angle) * 0.35, Math.sin(angle) * orb.radius * 0.6);
      orb.mesh.rotation.x = orb.mesh.rotation.y = t * orb.speed * 2;
    }
    dust.rotation.y = t * 0.015 + pointer.x * 0.08;
    dust.rotation.x = pointer.y * 0.05;
    renderer.render(scene, camera);
  }

  let active = true;
  let frameId = 0;
  const loop = () => {
    frameId = requestAnimationFrame(loop);
    if (active) render();
  };

  setMode(mode);
  resize();
  window.addEventListener("resize", resize);
  window.addEventListener("pointermove", onPointer, { passive: true });
  if (still) render();
  else loop();

  return {
    setMode,
    setActive(next) {
      active = next;
      canvas.style.visibility = next ? "visible" : "hidden";
    },
    dispose() {
      cancelAnimationFrame(frameId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointer);
      scene.traverse((object) => {
        if (object instanceof THREE.Mesh || object instanceof THREE.LineSegments || object instanceof THREE.Points) {
          object.geometry.dispose();
          const materials = Array.isArray(object.material) ? object.material : [object.material];
          materials.forEach((material: THREE.Material) => material.dispose());
        }
      });
      scene.environment?.dispose();
      renderer.dispose();
    },
  };
}
