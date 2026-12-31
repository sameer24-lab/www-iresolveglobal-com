import {
  ACESFilmicToneMapping, AmbientLight, BackSide, BufferGeometry, Color, DoubleSide, ExtrudeGeometry, Float32BufferAttribute, Group, HemisphereLight, Matrix4,
  Mesh, MeshBasicMaterial, MeshPhysicalMaterial, PerspectiveCamera, Plane, PlaneGeometry, PMREMGenerator,
  Scene, Shape, SphereGeometry, Vector2, Vector3, WebGLRenderer,
} from "three";
import { createLight } from "./light-layer";

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const mix = (a, b, t) => a + (b - a) * t;
const ease = (t) => t * t * (3 - 2 * t);
/** Reads a value between key points: [[progress, value], ...]. */
const track = (keys, p) => {
  if (p <= keys[0][0]) return keys[0][1];
  for (let i = 1; i < keys.length; i++) {
    if (p <= keys[i][0]) return mix(keys[i - 1][1], keys[i][1], ease((p - keys[i - 1][0]) / (keys[i][0] - keys[i - 1][0])));
  }
  return keys[keys.length - 1][1];
};

/** A dark photo studio made in code: a few large soft lamps. The metal shows only what it reflects. */
const studio = (renderer) => {
  const room = new Scene();
  room.add(new Mesh(new SphereGeometry(20, 32, 16), new MeshBasicMaterial({ color: "#070708", side: BackSide })));
  // Each lamp fades at the ends and to one side, so its reflection has no hard corners.
  const lamp = (x, y, z, w, h, near, far, tint = "#ffffff") => {
    const shape = new PlaneGeometry(w, h, 24, 24);
    const colours = [];
    const c = new Color(tint);
    for (let i = 0; i < shape.attributes.position.count; i++) {
      const t = shape.attributes.position.getX(i) / w + 0.5;
      const v = Math.cos((shape.attributes.position.getY(i) / h) * Math.PI) ** 0.7;
      const power = (far + (near - far) * t * t) * (Number.isFinite(v) ? v : 0);
      colours.push(c.r * power, c.g * power, c.b * power);
    }
    shape.setAttribute("color", new Float32BufferAttribute(colours, 3));
    const m = new Mesh(shape, new MeshBasicMaterial({ vertexColors: true, side: DoubleSide }));
    m.position.set(x, y, z);
    m.lookAt(0, 0, 0);
    room.add(m);
  };
  lamp(-10, 4.5, 3, 7, 11, 0.05, 7, "#f2f5ff");
  lamp(10, 3.5, 0.5, 2.2, 13, 9, 0.6, "#eef2ff");
  lamp(-1, 12, -3, 13, 6, 2.6, 0.5);
  lamp(3, 3, -12, 14, 2.4, 3, 0.4, "#e8edff");
  const pmrem = new PMREMGenerator(renderer);
  const map = pmrem.fromScene(room, 0.012, 0.1, 60, { size: 512 }).texture;
  pmrem.dispose();
  return map;
};

const rad = (d) => (d * Math.PI) / 180;
/** A direction from the middle of the globe. Longitude 0 faces the camera. */
const direction = (lon, lat) => new Vector3(Math.cos(rad(lat)) * Math.sin(rad(lon)), Math.sin(rad(lat)), Math.cos(rad(lat)) * Math.cos(rad(lon)));

/** Point, direction of travel, outward and sideways direction of a path at t. */
const frameAt = (path, t) => {
  const point = path(t);
  const along = path(Math.min(1, t + 0.002)).sub(path(Math.max(0, t - 0.002))).normalize();
  const side = new Vector3().crossVectors(along, point).normalize();
  return { point, along, side, out: new Vector3().crossVectors(side, along).normalize() };
};

/** A bent strip with round edges that follows a path around the globe. */
const ribbon = (path, widthAt, thick, material, steps = 260) => {
  const outline = [];
  for (let i = 0; i <= 10; i++) outline.push([i / 5 - 1, 1, 0]);
  for (let i = 1; i < 8; i++) outline.push([1, Math.cos((i / 8) * Math.PI), Math.sin((i / 8) * Math.PI)]);
  for (let i = 10; i >= 0; i--) outline.push([i / 5 - 1, -1, 0]);
  for (let i = 1; i < 8; i++) outline.push([-1, -Math.cos((i / 8) * Math.PI), -Math.sin((i / 8) * Math.PI)]);
  const n = outline.length;
  const points = [];
  const faces = [];
  for (let i = 0; i <= steps; i++) {
    const { point, side } = frameAt(path, i / steps);
    const far = point.length();
    const up = point.clone().normalize();
    const w = widthAt(i / steps) / 2;
    const h = Math.min(thick / 2, w);
    for (const [x, y, bulge] of outline) {
      const angle = (x * Math.max(0, w - h) + bulge * h) / far;
      const r = far + y * h;
      points.push(...up.clone().multiplyScalar(Math.cos(angle) * r).addScaledVector(side, Math.sin(angle) * r).toArray());
    }
    if (i === steps) break;
    for (let k = 0; k < n; k++) {
      const a = i * n + k;
      const b = i * n + ((k + 1) % n);
      faces.push(a, b, a + n, b, b + n, a + n);
    }
  }
  const shape = new BufferGeometry();
  shape.setAttribute("position", new Float32BufferAttribute(points, 3));
  shape.setIndex(faces);
  shape.computeVertexNormals();
  const mesh = new Mesh(shape, material);
  /** Shows the strip only up to t. */
  mesh.userData.cut = (t) => shape.setDrawRange(0, Math.round(t * steps) * n * 6);
  return mesh;
};

/** Glass: clear in the middle, denser at the edges, and solid where a lamp is reflected. */
const glass = (options, middle, edge, shine) => {
  const m = new MeshPhysicalMaterial({ metalness: 0, transparent: true, clearcoat: 1, clearcoatRoughness: 0.05, ...options });
  m.onBeforeCompile = (shader) => {
    shader.fragmentShader = shader.fragmentShader.replace("#include <opaque_fragment>", `
      float rim = pow(1.0 - abs(dot(normalize(vViewPosition), normal)), 2.2);
      float lit = max(outgoingLight.r, max(outgoingLight.g, outgoingLight.b));
      diffuseColor.a = clamp(mix(${middle.toFixed(3)}, ${edge.toFixed(3)}, rim) + lit * ${shine.toFixed(3)}, 0.0, 1.0);
      #include <opaque_fragment>`);
  };
  m.customProgramCacheKey = () => `glass ${middle} ${edge} ${shine}`;
  return m;
};

export function createGlobe(canvas, { light = true } = {}) {
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.autoClear = false;
  renderer.localClippingEnabled = true;

  const scene = new Scene();
  scene.environment = studio(renderer);
  const camera = new PerspectiveCamera(26, 1, 0.1, 60);

  // Glass is drawn from back to front: the far half of the bands and arrow, the ball, then the near half.
  const near = new Plane();
  const away = new Plane();
  const ball = glass({ color: "#0a1c4a", roughness: 0.3, depthWrite: false }, 0.16, 0.8, 0.9);
  const blueNear = glass({ color: "#0638e6", roughness: 0.12, clippingPlanes: [near] }, 0.52, 1, 0.45);
  const blueFar = glass({ color: "#0a44ff", roughness: 0.3, clippingPlanes: [away] }, 0.38, 0.7, 0.1);
  const whiteNear = glass({ color: "#ffffff", roughness: 0.3, clippingPlanes: [near] }, 0.7, 1, 0.12);
  const whiteFar = glass({ color: "#ffffff", roughness: 0.4, clippingPlanes: [away] }, 0.2, 0.45, 0.05);
  const whiteTip = glass({ color: "#ffffff", roughness: 0.3 }, 0.78, 1, 0.12);
  const starlight = new MeshBasicMaterial({ color: "#4aa8ff", toneMapped: false });

  // Soft light without a shiny spot, so the white arrow stays white.
  const key = new HemisphereLight("#ffffff", "#10204a", 2.9);
  key.position.set(-2, 4, 6);
  scene.add(key, new AmbientLight("#8fb4ff", 0.35));

  const world = new Group();
  const globe = new Group();
  world.add(globe);
  scene.add(world);

  // The globe: a glass ball with blue glass bands swept around it, as in the logo.
  const sphere = new Mesh(new SphereGeometry(0.965, 128, 96), ball);
  sphere.renderOrder = 1;
  globe.add(sphere);
  /** Adds the far half and the near half of a strip. */
  const halves = (group, strip, farHalf, order) => {
    const back = new Mesh(strip.geometry, farHalf);
    strip.renderOrder = order;
    group.add(back, strip);
  };
  const bands = new Group();
  bands.rotation.z = rad(24);
  for (const [lat, start, length, wide] of [[62, -150, 300, 0.3], [34, -200, 250, 0.26], [6, 20, 260, 0.3], [-24, -120, 290, 0.34], [-52, -170, 320, 0.36]]) {
    halves(bands, ribbon((t) => direction(start + length * t, lat + Math.sin(t * Math.PI) * 7), (t) => wide * Math.sin(t * Math.PI) ** 0.8, 0.05, blueNear), blueFar, 2);
  }
  globe.add(bands);

  // The arrow winds around the globe, crosses the front and leaves it at the top right.
  const lonAt = (t) => mix(-235, 52, t);
  const path = (t) => {
    return direction(lonAt(t), -30 + 70 * t ** 3.7).multiplyScalar(1.075 + 0.24 * clamp((t - 0.7) / 0.3) ** 2);
  };
  const shaft = ribbon(path, (t) => 0.02 + 0.25 * t ** 1.3, 0.07, whiteNear, 420);
  halves(globe, shaft, whiteFar, 3);
  const outline = new Shape([new Vector2(-0.31, -0.06), new Vector2(0, 0.5), new Vector2(0.31, -0.06), new Vector2(0, 0.03)]);
  const tip = new Mesh(new ExtrudeGeometry(outline, { depth: 0.05, bevelEnabled: true, bevelThickness: 0.018, bevelSize: 0.018, bevelSegments: 5 }).translate(0, 0, -0.025), whiteTip);
  tip.renderOrder = 4;
  tip.matrixAutoUpdate = false;
  globe.add(tip);
  const place = new Matrix4();
  const grow = (g) => {
    shaft.userData.cut(g);
    const { point, along, side, out } = frameAt(path, g);
    const size = mix(0.3, 1, g);
    tip.matrix.makeBasis(side, along, out).setPosition(point).multiply(place.makeScale(size, size, size));
  };

  // Three small stars above the arrow.
  const stars = new Group();
  for (const [x, y, size] of [[0.36, 1.2, 0.055], [0.55, 1.34, 0.08], [1.2, 0.95, 0.055]]) {
    const star = new Shape();
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 2;
      if (i === 0) star.moveTo(Math.cos(a) * size, Math.sin(a) * size);
      star.quadraticCurveTo(0, 0, Math.cos(a + Math.PI / 2) * size, Math.sin(a + Math.PI / 2) * size);
    }
    const m = new Mesh(new ExtrudeGeometry(star, { depth: 0.004, bevelEnabled: false }), starlight);
    m.position.set(x, y, 0.55);
    stars.add(m);
  }
  world.add(stars);

  const threads = light ? createLight(window.innerWidth <= 640 ? 60 : 110) : null;

  const floor = -1.03;

  // Slow computer: draw fewer points, so the movement stays smooth.
  let sharp = window.innerWidth < 700 ? 2 : 1.75;
  let pace = 16;
  let counted = 0;
  const keepSmooth = (ms) => {
    pace = mix(pace, Math.min(ms, 100), 0.05);
    if (++counted < 90 || pace < 21 || sharp <= 1) return;
    sharp = Math.max(1, sharp - 0.35);
    counted = 0;
    width = 0;
  };

  let width = 0;
  let height = 0;
  const resize = () => {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (!w || !h || (w === width && h === height)) return;
    width = w;
    height = h;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, sharp));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  };

  // The free space between the headline and the words below it, in pixels from the top.
  let space = null;
  let born = 0;
  let target = 0;
  let progress = 0;
  const aim = new Vector2();
  const look = new Vector2();
  let frame = 0;
  let last = performance.now();

  const pose = (now) => {
    const p = progress;
    // Same rule as the phone layout in home.css.
    const phone = width <= 640 || width / height <= 0.85;
    // How much of the arrow is there: whole at the start, then it grows with each step of the story.
    const g = track([[0, 1], [0.12, 1], [0.2, 0.1], [0.32, 0.24], [0.355, 0.24], [0.46, 0.42], [0.495, 0.42], [0.6, 0.58], [0.635, 0.58], [0.74, 0.76], [0.765, 0.76], [0.92, 1]], p);
    grow(g);
    // The globe turns with the arrow, so its tip stays in view.
    const follow = track([[0, 0], [0.12, 0], [0.2, 1], [0.78, 1], [0.92, 0]], p);
    globe.rotation.y = rad((8 - lonAt(g)) * follow) + look.x * 0.16 + Math.sin(now / 2600) * 0.04;
    globe.rotation.x = look.y * 0.05;
    stars.scale.setScalar(Math.max(0.001, clamp((g - 0.9) * 10)));
    stars.visible = g > 0.9;

    const side = phone ? 0 : 1.1;
    const distance = track([[0, phone ? 12.6 : 7.7], [0.14, phone ? 12.6 : 7.7], [0.24, phone ? 11.4 : 7], [0.86, phone ? 11.4 : 7], [0.95, phone ? 12.6 : 7.7]], p);
    const far = phone ? distance : distance * Math.max(1, (1.5 * height) / width);
    const rise = track([[0, 0.55], [0.24, 0.9], [0.86, 0.9], [0.95, 0.55]], p);
    const focus = phone ? 0 : 0.12;
    // The lamps follow the cursor, so the light glides over the metal.
    scene.environmentRotation.y = look.x * 0.5 + p * 1.2;

    // Shift the picture instead of the globe, so its shape is never stretched at the edge.
    const lift = phone ? height * track([[0, 0.02], [0.14, 0.02], [0.24, 0.17], [1, 0.17]], p) : 0;
    const seen = 2 * far * Math.tan((camera.fov * Math.PI) / 360);
    camera.setViewOffset(width, height, (-side / seen) * height, lift, width, height);
    camera.position.set(look.x * 0.18, focus + rise * (far / 6.5), far);
    camera.lookAt(0, focus, 0);

    if (threads) {
      threads.uniforms.time.value = now / 1000;
      threads.uniforms.phone.value = phone ? 1 : 0;
      // While the story is told, the light moves below the words and becomes calmer.
      const middleOf = space ? (0.5 - (space[0] + space[1]) / 2 / height) * seen + focus + 0.42 : 0.3;
      const tall = space ? clamp((((space[1] - space[0]) / height) * seen) * 0.72, 0.3, 1.1) : 0.98;
      threads.uniforms.drop.value = track([[0, middleOf], [0.12, middleOf], [0.24, -1.15], [1, -1.15]], p);
      threads.uniforms.room.value = track([[0, tall], [0.12, tall], [0.24, 0.98]], p);
      // No room beside the words: the light then comes from the right only.
      threads.uniforms.left.value = phone ? 1 : clamp((width - 1040) / 100);
      // The light comes on softly after the page has loaded.
      born ||= now;
      threads.uniforms.power.value = ease(clamp((now - born) / 1600)) * track([[0, 0.8], [0.12, 0.8], [0.24, 0.6], [0.86, 0.6], [0.95, 0.75]], p);
    }
  };

  // Splits the globe through its middle, facing the camera.
  const middle = new Vector3();
  const facing = new Vector3();
  const split = () => {
    middle.set(0, world.position.y, 0);
    facing.copy(camera.position).sub(middle).normalize();
    near.setFromNormalAndCoplanarPoint(facing, middle);
    away.copy(near).negate();
  };

  const loop = (now) => {
    frame = requestAnimationFrame(loop);
    if (document.hidden) return;
    const box = canvas.getBoundingClientRect();
    if (box.bottom < 0 || box.top > window.innerHeight) return;
    keepSmooth(now - last);
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    resize();
    progress = mix(progress, target, 1 - Math.exp(-dt * 9));
    look.lerp(aim, 1 - Math.exp(-dt * 5));
    pose(now);
    renderer.clear();
    if (threads) renderer.render(threads.scene, camera);
    scene.environmentIntensity = 0.1;
    key.intensity = 0.12;
    world.scale.y = -1;
    world.position.y = 2 * floor;
    split();
    renderer.render(scene, camera);
    renderer.clearDepth();
    scene.environmentIntensity = 1;
    key.intensity = 2.9;
    world.scale.y = 1;
    world.position.y = 0;
    split();
    renderer.render(scene, camera);
  };
  // The graphics card first prepares the materials. "shown" is done when it has really finished a picture.
  let stopped = false;
  const shown = renderer.compileAsync(scene, camera).then(() => new Promise((done) => {
    if (stopped) return;
    last = performance.now();
    loop(last);
    const gl = renderer.getContext();
    const mark = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
    gl.flush();
    const check = () => {
      if (stopped) return;
      if (gl.getSyncParameter(mark, gl.SYNC_STATUS) !== gl.SIGNALED) return void setTimeout(check, 30);
      gl.deleteSync(mark);
      requestAnimationFrame(() => requestAnimationFrame(done));
    };
    setTimeout(check, 30);
  }));

  return {
    shown,
    setProgress(p) { target = clamp(p); },
    setSpace(top, bottom) { space = [top, bottom]; },
    setPointer(x, y) { aim.set(x, y); },
    dispose() {
      stopped = true;
      cancelAnimationFrame(frame);
      scene.traverse((o) => { o.geometry?.dispose(); o.material?.dispose?.(); });
      threads?.dispose();
      scene.environment?.dispose();
      renderer.dispose();
    },
  };
}
