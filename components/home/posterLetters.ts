/**
 * Diksha's name on the Home poster as thick 3D cut-outs, built with three.js.
 *
 * One unit is one CSS pixel, and every letter is placed by measuring the flat one it replaces, so the layout
 * stays in the CSS. Only the letters and their shadows are drawn; the rest of the poster is the ordinary page.
 * PosterStage loads this after the page is up. Without it, the flat name stays.
 */
import {
  AmbientLight, Color, DirectionalLight, ExtrudeGeometry, Group, Mesh, MeshLambertMaterial, Path, PCFShadowMap, PerspectiveCamera,
  PlaneGeometry, Raycaster, Scene, ShadowMaterial, Shape, Vector2, Vector3, WebGLRenderer,
} from "three";
import outlines from "@/content/poster-letters.json";

type Parts = {
  canvas: HTMLCanvasElement;
  stage: HTMLElement;
  name: HTMLElement;
  /** False once the scroll scene has covered the name. */
  visible: () => boolean;
  onLost: () => void;
};

const PI = Math.PI;

function letter(char: string) {
  const glyph = outlines.glyphs[char as keyof typeof outlines.glyphs];
  if (!glyph) return null;
  const dx = -glyph.w / 2;
  const dy = -(outlines.ascent - outlines.descent) / 2;
  const paths: Path[] = [];
  for (const [op, ...raw] of glyph.d as [string, ...number[]][]) {
    const v = raw.map((n, i) => n + (i % 2 ? dy : dx));
    if (op === "M") paths.push(new Path().moveTo(v[0], v[1]) as Path);
    const path = paths[paths.length - 1];
    if (op === "L") path.lineTo(v[0], v[1]);
    if (op === "Q") path.quadraticCurveTo(v[0], v[1], v[2], v[3]);
    if (op === "C") path.bezierCurveTo(v[0], v[1], v[2], v[3], v[4], v[5]);
  }
  // The biggest outline is the letter; any others are the holes in it.
  const size = (p: Path) => {
    const pts = p.getPoints(4);
    const xs = pts.map((q) => q.x), ys = pts.map((q) => q.y);
    return (Math.max(...xs) - Math.min(...xs)) * (Math.max(...ys) - Math.min(...ys));
  };
  paths.sort((a, b) => size(b) - size(a));
  const shape = new Shape();
  shape.curves = paths[0].curves;
  shape.holes = paths.slice(1);
  return new ExtrudeGeometry(shape, { depth: 1, bevelEnabled: false, curveSegments: 5 }).translate(0, 0, -0.5);
}

export function createPosterLetters({ canvas, stage, name, visible, onLost }: Parts) {
  const css = getComputedStyle(document.documentElement);
  const ink = (n: string) => new MeshLambertMaterial({ color: new Color(css.getPropertyValue(`--${n}`).trim()) });

  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFShadowMap;
  const scene = new Scene();
  const camera = new PerspectiveCamera();
  // Leaning this group's matrix shows the sides of the letters while the paper stays locked to the page.
  const root = new Group();
  root.matrixAutoUpdate = false;
  scene.add(root);

  // Balanced so a letter facing the reader is exactly its palette colour.
  const sunFrom = new Vector3(-0.3, 0.42, 1);
  scene.add(new AmbientLight(0xffffff, PI * 0.6));
  const sun = new DirectionalLight(0xffffff, PI * 0.4 * sunFrom.length());
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 1024);
  sun.shadow.radius = 5;
  sun.shadow.bias = -0.0006;
  scene.add(sun, sun.target);

  const paper = new Mesh(new PlaneGeometry(1, 1), new ShadowMaterial({ color: 0x5a0a1e, opacity: 0.3 }));
  paper.receiveShadow = true;
  root.add(paper);

  const faces = [ink("cherry"), ink("cobalt")]; // the front, then the sides
  const word = [...name.querySelectorAll<HTMLElement>(".cut i")].flatMap((el) => {
    const geometry = letter((el.textContent ?? "").toUpperCase());
    if (!geometry) return [];
    const mesh = new Mesh(geometry, faces);
    mesh.castShadow = true;
    root.add(mesh);
    return [{ el, mesh, x: 0, y: 0, size: 1, tilt: 0, lean: new Vector2(), leanV: new Vector2(), lift: 0, liftV: 0, flip: 0, flipTo: 0 }];
  });

  let W = 1, H = 1, D = 1;
  const resize = () => {
    const origin = stage.getBoundingClientRect();
    for (const l of word) {
      const b = l.el.getBoundingClientRect();
      l.x = b.left + b.width / 2 - origin.left;
      l.y = b.top + b.height / 2 - origin.top;
      l.size = parseFloat(getComputedStyle(l.el).fontSize);
      l.tilt = (-parseFloat(l.el.style.getPropertyValue("--r")) * PI) / 180;
    }
    const size = word[0]?.size ?? 100;
    W = stage.clientWidth;
    H = Math.ceil((word[0]?.y ?? 0) + size * 1.15);
    D = W * 1.1;
    canvas.style.height = `${H}px`;
    camera.fov = (2 * Math.atan(H / 2 / D) * 180) / PI;
    camera.aspect = W / H;
    camera.near = D * 0.3;
    camera.far = D * 1.5;
    camera.position.z = D;
    camera.updateProjectionMatrix();
    paper.scale.set(W * 1.5, H * 1.5, 1);
    sun.position.copy(sunFrom).multiplyScalar(W);
    Object.assign(sun.shadow.camera, { left: -W * 0.56, right: W * 0.56, top: H * 0.8, bottom: -H * 0.8, near: W * 0.3, far: W * 2 });
    sun.shadow.camera.updateProjectionMatrix();
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    renderer.setSize(W, H, false);
  };

  const pointer = { x: 0, y: 0, on: false };
  const look = new Vector2();
  let wake = 0, time = 0, raf = 0, last = 0;

  const draw = (dt: number) => {
    time += dt;
    wake += (1 - wake) * (1 - Math.exp(-dt * 2.4)); // the flat name swells into a thick one
    // With no mouse about, the letters sway a little by themselves.
    const wantX = pointer.on ? pointer.x / W - 0.5 : Math.sin(time * 0.5) * 0.28;
    const wantY = pointer.on ? Math.min(1, pointer.y / window.innerHeight) - 0.5 : Math.cos(time * 0.37) * 0.2;
    look.x += (wantX - look.x) * (1 - Math.exp(-dt * 5));
    look.y += (wantY - look.y) * (1 - Math.exp(-dt * 5));
    root.matrix.identity();
    root.matrix.elements[8] = (-0.12 - look.x * 0.5) * wake;
    root.matrix.elements[9] = (0.1 + look.y * 0.5) * wake;
    root.matrix.elements[10] = Math.max(0.04, wake);
    root.matrixWorldNeedsUpdate = true;

    for (const l of word) {
      const dx = pointer.x - l.x, dy = pointer.y - l.y;
      const near = pointer.on ? Math.max(0, 1 - Math.hypot(dx, dy) / (l.size * 0.95)) : 0;
      const pull = (v: number, to: number, speed: number) => speed + ((to - v) * 130 - speed * 11) * dt;
      l.leanV.x = pull(l.lean.x, (dy / l.size) * near * 1.5, l.leanV.x);
      l.leanV.y = pull(l.lean.y, (dx / l.size) * near * 1.5, l.leanV.y);
      l.liftV = pull(l.lift, near * l.size * 0.18, l.liftV);
      l.lean.addScaledVector(l.leanV, dt);
      l.lift += l.liftV * dt;
      l.flip += (l.flipTo - l.flip) * (1 - Math.exp(-dt * 4.5));
      const rest = l.size * (0.15 + Math.sin(time * 1.3 + l.x * 0.006) * 0.015);
      const k = (D - rest * wake) / D; // nearer things look bigger, so shrink to land on the same pixels
      l.mesh.position.set((l.x - W / 2) * k, (H / 2 - l.y) * k, rest + l.lift + Math.abs(Math.sin(l.flip)) * l.size * 0.25);
      l.mesh.rotation.set(l.lean.x, l.lean.y + l.flip, l.tilt);
      l.mesh.scale.set(l.size * k, l.size * k, l.size * 0.12);
    }
    renderer.render(scene, camera);
  };

  const tick = (now: number) => {
    const dt = last ? (now - last) / 1000 : 0.016;
    last = now;
    draw(Math.min(dt, 0.033));
    raf = visible() && !document.hidden ? requestAnimationFrame(tick) : 0;
  };
  const start = () => {
    if (raf || !visible()) return;
    last = 0;
    raf = requestAnimationFrame(tick);
  };
  const stop = () => {
    cancelAnimationFrame(raf);
    raf = 0;
  };

  const local = (e: MouseEvent) => {
    const b = stage.getBoundingClientRect();
    return [e.clientX - b.left, e.clientY - b.top] as const;
  };
  const onMove = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    [pointer.x, pointer.y] = local(e);
    pointer.on = true;
  };
  const onLeave = () => (pointer.on = false);
  const caster = new Raycaster();
  const onClick = (e: MouseEvent) => {
    if (!raf || (e.target as Element).closest("a, button")) return;
    const [x, y] = local(e);
    caster.setFromCamera(new Vector2((x / W) * 2 - 1, 1 - (y / H) * 2), camera);
    const hit = caster.intersectObjects(word.map((l) => l.mesh), false)[0];
    const l = word.find((w) => w.mesh === hit?.object);
    if (l) l.flipTo += PI * 2;
  };
  const onContextLost = (e: Event) => {
    e.preventDefault();
    onLost();
  };
  window.addEventListener("pointermove", onMove, { passive: true });
  document.documentElement.addEventListener("pointerleave", onLeave);
  stage.addEventListener("click", onClick);
  document.addEventListener("visibilitychange", start);
  canvas.addEventListener("webglcontextlost", onContextLost);

  return {
    resize,
    start,
    stop,
    dispose() {
      stop();
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      stage.removeEventListener("click", onClick);
      document.removeEventListener("visibilitychange", start);
      canvas.removeEventListener("webglcontextlost", onContextLost);
      [paper, ...word.map((l) => l.mesh)].forEach((m) => m.geometry.dispose());
      [paper.material, ...faces].forEach((m) => m.dispose());
      sun.shadow.map?.dispose();
      renderer.dispose();
    },
  };
}

export type PosterLetters = ReturnType<typeof createPosterLetters>;
