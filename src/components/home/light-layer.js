import { Color, CustomBlending, Float32BufferAttribute, InstancedBufferAttribute, InstancedBufferGeometry, Mesh, OneFactor, Scene, ShaderMaterial } from "three";

const STEPS = 110;

const vertexShader = `
  attribute float along;
  attribute float edge;
  attribute vec4 seed;
  uniform float time;
  uniform float drop;
  uniform float room;
  uniform float phone;
  varying float vAlong;
  varying float vEdge;
  varying vec4 vSeed;

  // The threads come in from the left and from the top right, and meet at the left side of the globe.
  vec3 thread(float t) {
    float x = mix(-5.4, 3.6, t);
    float meet = x + 1.02;
    float open = smoothstep(0.0, mix(3.4, 2.2, phone), abs(meet));
    float spread = (seed.x - 0.5) * mix(0.07, meet < 0.0 ? room : 2.0, open);
    float left = drop * smoothstep(0.0, -2.3, meet) + 0.16 * room * sin(meet * 1.1) * smoothstep(0.0, -1.2, meet);
    float right = 2.3 * pow(max(meet, 0.0) / 4.6, 1.7) + 0.3 * sin(meet * 1.5) * smoothstep(0.0, 1.0, meet);
    float sway = sin(x * (1.2 + seed.y) + time * 0.35 + seed.y * 6.283) * 0.07 * open;
    float y = -0.42 + (meet < 0.0 ? left : right) + spread + sway;
    return vec3(x * mix(1.0, 0.8, phone), y, -1.1 + seed.z * 0.25);
  }

  void main() {
    vAlong = along;
    vEdge = edge;
    vSeed = seed;
    vec4 here = projectionMatrix * modelViewMatrix * vec4(thread(along), 1.0);
    vec4 next = projectionMatrix * modelViewMatrix * vec4(thread(along + 0.004), 1.0);
    float aspect = projectionMatrix[1][1] / projectionMatrix[0][0];
    vec2 way = next.xy / next.w - here.xy / here.w;
    way.x *= aspect;
    vec2 across = normalize(vec2(-way.y, way.x));
    across.x /= aspect;
    // A few threads are wide and soft, the others are fine.
    float wide = seed.w > 0.86 ? 0.05 : mix(0.0022, 0.0055, seed.z);
    here.xy += across * edge * wide * here.w;
    gl_Position = here;
  }
`;

const fragmentShader = `
  uniform float time;
  uniform float power;
  uniform float left;
  uniform vec3 deep;
  uniform vec3 pale;
  varying float vAlong;
  varying float vEdge;
  varying vec4 vSeed;

  void main() {
    float x = mix(-5.4, 3.6, vAlong);
    float meet = x + 1.02;
    float soft = pow(1.0 - abs(vEdge), 1.6);
    float wide = step(0.86, vSeed.w);
    // Small lights travel along each thread towards the meeting point.
    float way = meet < 0.0 ? vAlong : -vAlong;
    float run = fract(way * 1.6 - time * mix(0.05, 0.12, vSeed.y) + vSeed.x * 7.0);
    float pulse = pow(run, 14.0) * (1.0 - wide);
    float close = exp(-abs(meet) * 1.5);
    float fade = smoothstep(-5.2, -2.6, x) * (1.0 - smoothstep(2.4, 3.6, x));
    float light = (mix(0.16, 0.5, vSeed.z) + pulse * 1.5 + close * 0.12) * mix(1.0, 0.1, wide) * mix(0.3, 1.0, smoothstep(0.0, 2.4, abs(meet)));
    vec3 colour = mix(deep, pale, clamp(pulse + close * 0.3 + vSeed.y * 0.25, 0.0, 1.0));
    gl_FragColor = vec4(colour * light * soft * fade * power * (meet < 0.0 ? mix(left, 1.0, smoothstep(-0.15, 0.0, meet)) : 1.0), 0.0);
    #include <colorspace_fragment>
    // The page is behind the picture: light needs some cover of its own, or the browser drops it.
    gl_FragColor.a = max(gl_FragColor.r, max(gl_FragColor.g, gl_FragColor.b));
  }
`;

/** A layer of flowing threads of light. It is drawn first, so everything else lies on top of it. */
export function createLight(count) {
  const shape = new InstancedBufferGeometry();
  const along = [];
  const edge = [];
  const faces = [];
  for (let i = 0; i <= STEPS; i++) {
    along.push(i / STEPS, i / STEPS);
    edge.push(-1, 1);
    if (i < STEPS) faces.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2);
  }
  shape.setAttribute("position", new Float32BufferAttribute(new Float32Array(along.length * 3), 3));
  shape.setAttribute("along", new Float32BufferAttribute(along, 1));
  shape.setAttribute("edge", new Float32BufferAttribute(edge, 1));
  // The same "random" numbers every time, so the still picture matches the moving one.
  const seeds = new Float32Array(count * 4).map((_, i) => (((Math.sin(i * 127.1 + 311.7) * 43758.5453) % 1) + 1) % 1);
  shape.setAttribute("seed", new InstancedBufferAttribute(seeds, 4));
  shape.setIndex(faces);
  shape.instanceCount = count;

  const uniforms = {
    time: { value: 0 }, drop: { value: 0 }, room: { value: 0.98 }, left: { value: 1 }, power: { value: 1 }, phone: { value: 0 },
    deep: { value: new Color("#0f4dff") }, pale: { value: new Color("#cfe2ff") },
  };
  const material = new ShaderMaterial({
    uniforms, vertexShader, fragmentShader, transparent: true, depthTest: false, depthWrite: false, side: 2,
    blending: CustomBlending, blendSrc: OneFactor, blendDst: OneFactor, blendSrcAlpha: OneFactor, blendDstAlpha: OneFactor,
  });
  const mesh = new Mesh(shape, material);
  mesh.frustumCulled = false;
  const scene = new Scene();
  scene.add(mesh);
  return { scene, uniforms, dispose() { shape.dispose(); material.dispose(); } };
}
