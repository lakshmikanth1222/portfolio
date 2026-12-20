/* ═══════════════════════════════════════════════════════════════════════
   6-CHAPTER MORPHING 3D ENGINE
   One unified WebGL stage that smoothly morphs between 6 distinct
   sculptures as you scroll through each portfolio section:
     0. HERO           → Twisted Luminous Torus-Knot Core
     1. WORK           → 4-Layer Architectural Monolith Stack (hover-linked!)
     2. EXPERIENCE     → Ascending Chronological Double-Helix
     3. CERTIFICATIONS → Faceted Crystal Prism Lattice (issuer-accent linked!)
     4. SKILLS         → Geodesic Neural Constellation Globe (boost-linked!)
     5. CONTACT        → Concentric Signal Beacon Portal
   ═══════════════════════════════════════════════════════════════════════ */

import * as THREE from 'three';

const PARTICLE_COUNT = 3400;

function smoothstep(t) {
  const c = Math.max(0, Math.min(1, t));
  return c * c * (3 - 2 * c);
}

function makeGlowSprite() {
  const size = 64;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  g.addColorStop(0.0, 'rgba(255,255,255,1)');
  g.addColorStop(0.28, 'rgba(255,255,255,0.88)');
  g.addColorStop(0.62, 'rgba(255,255,255,0.18)');
  g.addColorStop(1.0, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(c);
  tex.needsUpdate = true;
  return tex;
}

/* ─── Generate 6 Distinct 3D Target Formations (Position + Color) ─── */
function buildFormations(count) {
  const formations = [];
  const colors = [];

  const cWhite = new THREE.Color('#f5f6fa');
  const cSilver = new THREE.Color('#9ea9bd');
  const cAccent = new THREE.Color('#ff5529');
  const cAmber = new THREE.Color('#ff9d5c');
  const cBlue = new THREE.Color('#5c8cff');
  const cCyan = new THREE.Color('#4db8ff');
  const cEmerald = new THREE.Color('#2ec866');

  // ── 0. HERO: Sculpted Torus-Knot (p=3, q=5) + Outer Orbital Halo ──
  const p0 = new Float32Array(count * 3);
  const col0 = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const i3 = i * 3;
    if (i > count * 0.84) {
      const a = Math.random() * Math.PI * 2;
      const r = 2.75 + Math.random() * 0.85;
      p0[i3] = Math.cos(a) * r;
      p0[i3 + 1] = (Math.random() - 0.5) * 0.14;
      p0[i3 + 2] = Math.sin(a) * r;
      const c = Math.random() > 0.65 ? cAccent : cSilver;
      col0[i3] = c.r; col0[i3 + 1] = c.g; col0[i3 + 2] = c.b;
    } else {
      const t = (i / (count * 0.84)) * Math.PI * 2;
      const p = 3, q = 5;
      const r = 1.52 + 0.56 * Math.cos(q * t);
      const spread = 0.13;
      p0[i3] = r * Math.cos(p * t) + (Math.random() - 0.5) * spread;
      p0[i3 + 1] = r * Math.sin(p * t) + (Math.random() - 0.5) * spread;
      p0[i3 + 2] = 0.72 * Math.sin(q * t) + (Math.random() - 0.5) * spread;
      const mixT = 0.5 + 0.5 * Math.sin(q * t);
      const c = cBlue.clone().lerp(cWhite, mixT).lerp(cAccent, Math.max(0, Math.sin(p * t + 0.6)) * 0.78);
      col0[i3] = c.r; col0[i3 + 1] = c.g; col0[i3 + 2] = c.b;
    }
  }
  formations.push(p0); colors.push(col0);

  // ── 1. WORK: 4 Stacked Isometric Floating Monolith Plates ──
  const p1 = new Float32Array(count * 3);
  const col1 = new Float32Array(count * 3);
  const perLayer = Math.floor(count / 4);
  for (let i = 0; i < count; i++) {
    const i3 = i * 3;
    const layer = Math.min(3, Math.floor(i / perLayer));
    const local = (i % perLayer) / perLayer;
    const yBase = 1.48 - layer * 0.98;
    let x, z;
    if (local < 0.45) {
      const edge = local / 0.45;
      const side = Math.floor(edge * 4);
      const s = (edge * 4) - side;
      const hw = 1.85, hd = 1.25;
      if (side === 0) { x = -hw + s * hw * 2; z = -hd; }
      else if (side === 1) { x = hw; z = -hd + s * hd * 2; }
      else if (side === 2) { x = hw - s * hw * 2; z = hd; }
      else { x = -hw; z = hd - s * hd * 2; }
    } else {
      x = (Math.floor(Math.random() * 14) / 13 - 0.5) * 3.4;
      z = (Math.floor(Math.random() * 10) / 9 - 0.5) * 2.2;
    }
    p1[i3] = x + (Math.random() - 0.5) * 0.04;
    p1[i3 + 1] = yBase + (Math.random() - 0.5) * 0.05;
    p1[i3 + 2] = z + (Math.random() - 0.5) * 0.04;
    const lc = [cAccent, cWhite, cBlue, cAmber][layer].clone().lerp(cSilver, Math.random() * 0.3);
    col1[i3] = lc.r; col1[i3 + 1] = lc.g; col1[i3 + 2] = lc.b;
  }
  formations.push(p1); colors.push(col1);

  // ── 2. EXPERIENCE: Ascending Double-Helix Timeline ──
  const p2 = new Float32Array(count * 3);
  const col2 = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const i3 = i * 3;
    const t = i / count;
    if (i % 6 === 0) {
      const rungT = Math.floor(t * 28) / 28;
      const ang = rungT * Math.PI * 4.5;
      const u = Math.random() * 2 - 1;
      p2[i3] = Math.cos(ang) * 1.45 * u;
      p2[i3 + 1] = (rungT - 0.5) * 4.8;
      p2[i3 + 2] = Math.sin(ang) * 1.45 * u;
      const c = cAmber.clone().lerp(cAccent, Math.abs(u) * 0.6);
      col2[i3] = c.r; col2[i3 + 1] = c.g; col2[i3 + 2] = c.b;
    } else {
      const strand = i % 2 === 0 ? 0 : Math.PI;
      const ang = t * Math.PI * 4.5 + strand;
      const r = 1.48 + (Math.random() - 0.5) * 0.12;
      p2[i3] = Math.cos(ang) * r;
      p2[i3 + 1] = (t - 0.5) * 4.8 + (Math.random() - 0.5) * 0.08;
      p2[i3 + 2] = Math.sin(ang) * r;
      const c = strand === 0 ? cAccent.clone().lerp(cWhite, t * 0.55) : cBlue.clone().lerp(cWhite, t * 0.65);
      col2[i3] = c.r; col2[i3 + 1] = c.g; col2[i3 + 2] = c.b;
    }
  }
  formations.push(p2); colors.push(col2);

  // ── 3. CERTIFICATIONS: Faceted Octahedral Crystal Prism Crown ──
  const p3 = new Float32Array(count * 3);
  const col3 = new Float32Array(count * 3);
  const octVerts = [
    new THREE.Vector3(0, 2.35, 0),
    new THREE.Vector3(0, -2.35, 0),
    new THREE.Vector3(1.85, 0, 0),
    new THREE.Vector3(-1.85, 0, 0),
    new THREE.Vector3(0, 0, 1.85),
    new THREE.Vector3(0, 0, -1.85)
  ];
  const octEdges = [
    [0, 2], [0, 3], [0, 4], [0, 5],
    [1, 2], [1, 3], [1, 4], [1, 5],
    [2, 4], [4, 3], [3, 5], [5, 2]
  ];
  const certPalette = [cEmerald, cBlue, cCyan, cAccent];
  for (let i = 0; i < count; i++) {
    const i3 = i * 3;
    if (i < count * 0.55) {
      // Razor-crisp diamond edges
      const edge = octEdges[i % octEdges.length];
      const u = Math.random();
      const a = octVerts[edge[0]];
      const b = octVerts[edge[1]];
      p3[i3] = a.x + (b.x - a.x) * u + (Math.random() - 0.5) * 0.06;
      p3[i3 + 1] = a.y + (b.y - a.y) * u + (Math.random() - 0.5) * 0.06;
      p3[i3 + 2] = a.z + (b.z - a.z) * u + (Math.random() - 0.5) * 0.06;
      const c = certPalette[i % certPalette.length].clone().lerp(cWhite, 0.35);
      col3[i3] = c.r; col3[i3 + 1] = c.g; col3[i3 + 2] = c.b;
    } else if (i < count * 0.8) {
      // Inner orbiting verified ring
      const ang = (i / (count * 0.25)) * Math.PI * 2;
      const r = 2.45 + (Math.random() - 0.5) * 0.14;
      p3[i3] = Math.cos(ang) * r;
      p3[i3 + 1] = Math.sin(ang * 2) * 0.28;
      p3[i3 + 2] = Math.sin(ang) * r;
      const c = cWhite.clone().lerp(cCyan, 0.45);
      col3[i3] = c.r; col3[i3 + 1] = c.g; col3[i3 + 2] = c.b;
    } else {
      // 4 satellite credential diamond clusters
      const qIdx = i % 4;
      const qAng = (qIdx / 4) * Math.PI * 2 + Math.PI / 4;
      const cx = Math.cos(qAng) * 2.15;
      const cz = Math.sin(qAng) * 2.15;
      const sr = 0.25 * Math.cbrt(Math.random());
      const sphi = Math.acos(2 * Math.random() - 1);
      const stheta = Math.random() * Math.PI * 2;
      p3[i3] = cx + Math.sin(sphi) * Math.cos(stheta) * sr;
      p3[i3 + 1] = Math.cos(sphi) * sr + (qIdx % 2 === 0 ? 0.4 : -0.4);
      p3[i3 + 2] = cz + Math.sin(sphi) * Math.sin(stheta) * sr;
      const c = certPalette[qIdx];
      col3[i3] = c.r; col3[i3 + 1] = c.g; col3[i3 + 2] = c.b;
    }
  }
  formations.push(p3); colors.push(col3);

  // ── 4. SKILLS: Geodesic Neural Constellation Globe ──
  const p4 = new Float32Array(count * 3);
  const col4 = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const i3 = i * 3;
    const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
    const theta = Math.PI * (1 + Math.sqrt(5)) * i;
    const isCore = i < count * 0.22;
    const isOuter = i > count * 0.85;
    const r = isCore ? 0.92 : isOuter ? 2.65 : 1.98;
    p4[i3] = Math.sin(phi) * Math.cos(theta) * r;
    p4[i3 + 1] = Math.cos(phi) * r;
    p4[i3 + 2] = Math.sin(phi) * Math.sin(theta) * r;
    const c = isCore ? cAccent : isOuter ? cBlue.clone().lerp(cSilver, 0.4) : cWhite.clone().lerp(cSilver, Math.random() * 0.5);
    col4[i3] = c.r; col4[i3 + 1] = c.g; col4[i3 + 2] = c.b;
  }
  formations.push(p4); colors.push(col4);

  // ── 5. CONTACT: Concentric Signal Beacon Portal ──
  const p5 = new Float32Array(count * 3);
  const col5 = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const i3 = i * 3;
    const ringIdx = i % 7;
    const r = 0.58 + ringIdx * 0.42;
    const a = (i / count) * Math.PI * 2 * 11 + ringIdx * 0.4;
    const zWave = Math.sin(a * 3 + ringIdx) * 0.14 - ringIdx * 0.18;
    p5[i3] = Math.cos(a) * r;
    p5[i3 + 1] = Math.sin(a) * r;
    p5[i3 + 2] = zWave;
    const c = ringIdx % 2 === 0
      ? cAccent.clone().lerp(cAmber, ringIdx / 7)
      : cWhite.clone().lerp(cBlue, ringIdx / 7);
    col5[i3] = c.r; col5[i3 + 1] = c.g; col5[i3 + 2] = c.b;
  }
  formations.push(p5); colors.push(col5);

  return { formations, colors };
}

/* ─── Stage Framing & Ambient Backlight Palette per Chapter ─── */
const STAGE = [
  { x: 2.35, y: 0.05, z: 0.0,  scale: 1.02, rx: 0.25, ry: 0.45,  camZ: 7.4, glowA: '#ff5529', glowB: '#5c8cff' }, // 0 Hero
  { x: 2.75, y: 0.05, z: -0.6, scale: 0.94, rx: 0.38, ry: -0.55, camZ: 7.6, glowA: '#ff5529', glowB: '#ff9d5c' }, // 1 Work
  { x: 2.9,  y: 0.0,  z: -0.4, scale: 0.92, rx: 0.12, ry: 0.2,   camZ: 7.8, glowA: '#5c8cff', glowB: '#ff5529' }, // 2 Experience
  { x: 2.8,  y: 0.05, z: -0.5, scale: 0.92, rx: 0.22, ry: 0.35,  camZ: 7.6, glowA: '#2ec866', glowB: '#4db8ff' }, // 3 Certifications
  { x: 2.65, y: 0.05, z: -0.5, scale: 0.94, rx: 0.2,  ry: 0.6,   camZ: 7.5, glowA: '#5c8cff', glowB: '#4db8ff' }, // 4 Skills
  { x: 2.25, y: 0.0,  z: -0.6, scale: 0.98, rx: 0.0,  ry: -0.25, camZ: 7.4, glowA: '#ff5529', glowB: '#0a66c2' }  // 5 Contact
];

export const CHAPTER_META = [
  { num: '01', id: 'home',           label: 'TORUS KNOT' },
  { num: '02', id: 'work',           label: 'MONOLITH STACK' },
  { num: '03', id: 'experience',     label: 'DOUBLE HELIX' },
  { num: '04', id: 'certifications', label: 'CRYSTAL PRISM' },
  { num: '05', id: 'skills',         label: 'NEURAL GLOBE' },
  { num: '06', id: 'contact',        label: 'SIGNAL PORTAL' }
];

export class MorphingPortfolioScene {
  constructor(canvas, onChapterChange) {
    this.canvas = canvas;
    this.onChapterChange = onChapterChange;
    this.clock = new THREE.Clock();

    this.pointer = new THREE.Vector2(0, 0);
    this.targetPointer = new THREE.Vector2(0, 0);

    this.scrollChapter = 0;
    this.smoothChapter = 0;
    this.lastReportedChapter = -1;

    this.hoveredProject = -1;
    this.hoveredExp = -1;
    this.certAccentOverride = null;
    this.skillBoost = 1.0;

    this.glowColorA = new THREE.Color('#ff5529');
    this.glowColorB = new THREE.Color('#5c8cff');
    this.targetGlowA = new THREE.Color('#ff5529');
    this.targetGlowB = new THREE.Color('#5c8cff');

    this.init();
    this.buildParticles();
    this.buildFocalAccents();
    this.bindEvents();
    this.animate();
  }

  init() {
    this.scene = new THREE.Scene();
    const w = window.innerWidth;
    const h = window.innerHeight;
    this.camera = new THREE.PerspectiveCamera(42, w / h, 0.1, 80);
    this.camera.position.set(0, 0, 7.4);

    this.renderer = new THREE.WebGLRenderer({
      canvas: this.canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance'
    });
    this.renderer.setSize(w, h);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setClearColor(0x050507, 1);

    this.scene.add(new THREE.AmbientLight(0xffffff, 0.45));
    const key = new THREE.DirectionalLight(0xffffff, 2.4);
    key.position.set(5, 6, 5);
    this.scene.add(key);
    const warm = new THREE.PointLight(0xff5529, 32, 22, 1.3);
    warm.position.set(-3, -2, 4);
    this.scene.add(warm);
    const cool = new THREE.PointLight(0x7094ff, 22, 22, 1.4);
    cool.position.set(4, 2, -4);
    this.scene.add(cool);

    this.stageGroup = new THREE.Group();
    this.scene.add(this.stageGroup);
  }

  buildParticles() {
    const { formations, colors } = buildFormations(PARTICLE_COUNT);
    this.formations = formations;
    this.formationColors = colors;

    const curPos = new Float32Array(formations[0]);
    const curCol = new Float32Array(colors[0]);

    this.geo = new THREE.BufferGeometry();
    this.geo.setAttribute('position', new THREE.BufferAttribute(curPos, 3));
    this.geo.setAttribute('color', new THREE.BufferAttribute(curCol, 3));

    this.pointsMat = new THREE.PointsMaterial({
      size: window.innerWidth < 768 ? 0.075 : 0.092,
      map: makeGlowSprite(),
      vertexColors: true,
      transparent: true,
      opacity: 0.92,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      sizeAttenuation: true
    });

    this.points = new THREE.Points(this.geo, this.pointsMat);
    this.stageGroup.add(this.points);

    this.backlightMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uColorA: { value: this.glowColorA },
        uColorB: { value: this.glowColorB }
      },
      vertexShader: `varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }`,
      fragmentShader: `
        uniform vec3 uColorA; uniform vec3 uColorB; varying vec2 vUv;
        void main(){
          float d = length(vUv - 0.5) * 2.0;
          float a = pow(max(0.0, 1.0 - d), 2.8) * 0.22;
          vec3 col = mix(uColorA, uColorB, smoothstep(0.15, 0.85, vUv.y));
          gl_FragColor = vec4(col, a);
        }
      `
    });
    this.backlight = new THREE.Mesh(new THREE.PlaneGeometry(9.6, 9.6), this.backlightMat);
    this.backlight.position.z = -2.3;
    this.stageGroup.add(this.backlight);
  }

  buildFocalAccents() {
    this.accents = [];

    // 0: Hero — Metallic Torus Knot core
    const knot = new THREE.Mesh(
      new THREE.TorusKnotGeometry(1.12, 0.12, 160, 20, 3, 5),
      new THREE.MeshStandardMaterial({
        color: 0xffffff, metalness: 0.92, roughness: 0.18,
        emissive: 0xff4518, emissiveIntensity: 0.18, transparent: true, opacity: 1
      })
    );
    this.stageGroup.add(knot);
    this.accents.push(knot);

    // 1: Work — 4 Glass Prism Plates
    const stack = new THREE.Group();
    this.plateMats = [];
    for (let i = 0; i < 4; i++) {
      const mat = new THREE.MeshStandardMaterial({
        color: i === 0 ? 0xff5529 : 0x1c202c,
        emissive: i === 0 ? 0xff4518 : 0x182238,
        emissiveIntensity: i === 0 ? 0.45 : 0.12,
        metalness: 0.82, roughness: 0.22, transparent: true, opacity: 0
      });
      const plate = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.08, 2.25), mat);
      plate.position.y = 1.48 - i * 0.98;
      const edge = new THREE.LineSegments(
        new THREE.EdgesGeometry(new THREE.BoxGeometry(3.44, 0.09, 2.29)),
        new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0 })
      );
      plate.add(edge);
      stack.add(plate);
      this.plateMats.push({ mat, edgeMat: edge.material, plate });
    }
    this.stageGroup.add(stack);
    this.accents.push(stack);

    // 2: Experience — Vertical Timeline Axis + 3 Interactive Milestone Octahedrons
    const helixCore = new THREE.Group();
    this.helixAxisMat = new THREE.MeshBasicMaterial({ color: 0xff5529, transparent: true, opacity: 0 });
    helixCore.add(new THREE.Mesh(
      new THREE.CylinderGeometry(0.018, 0.018, 4.9, 12),
      this.helixAxisMat
    ));
    // Ordered top→bottom (idx 0 = Edunet, 1 = IEEE CS, 2 = APSSDC)
    this.helixNodes = [];
    [1.45, 0.0, -1.45].forEach((y, idx) => {
      const mat = new THREE.MeshStandardMaterial({
        color: 0xffffff,
        emissive: idx === 0 ? 0xff5529 : 0x5c8cff,
        emissiveIntensity: idx === 0 ? 1.1 : 0.65,
        metalness: 0.65,
        roughness: 0.18,
        transparent: true,
        opacity: 0
      });
      const node = new THREE.Mesh(new THREE.OctahedronGeometry(0.2, 0), mat);
      node.position.y = y;
      const ringMat = new THREE.MeshBasicMaterial({
        color: 0xff5529,
        transparent: true,
        opacity: 0
      });
      const halo = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.018, 10, 48), ringMat);
      halo.rotation.x = Math.PI / 2;
      node.add(halo);
      helixCore.add(node);
      this.helixNodes.push({ node, mat, halo, ringMat });
    });
    this.stageGroup.add(helixCore);
    this.accents.push(helixCore);

    // 3: Certifications — Faceted Crystal Octahedron Core + Wireframe Shield
    const crystal = new THREE.Group();
    this.crystalInnerMat = new THREE.MeshStandardMaterial({
      color: 0xffffff, emissive: 0x2ec866, emissiveIntensity: 0.35,
      metalness: 0.85, roughness: 0.15, flatShading: true, transparent: true, opacity: 0
    });
    const innerGem = new THREE.Mesh(new THREE.OctahedronGeometry(1.12, 0), this.crystalInnerMat);
    const outerFrame = new THREE.Mesh(
      new THREE.OctahedronGeometry(1.88, 0),
      new THREE.MeshBasicMaterial({ color: 0xdff6ff, wireframe: true, transparent: true, opacity: 0 })
    );
    this.crystalFrameMat = outerFrame.material;
    crystal.add(innerGem, outerFrame);
    this.stageGroup.add(crystal);
    this.accents.push(crystal);

    // 4: Skills — Geodesic Neural Wireframe Globe
    const globe = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.94, 2),
      new THREE.MeshBasicMaterial({ color: 0x9ab0ff, wireframe: true, transparent: true, opacity: 0 })
    );
    this.stageGroup.add(globe);
    this.accents.push(globe);

    // 5: Contact — Concentric Signal Beacon Rings
    const portal = new THREE.Group();
    [0.85, 1.55, 2.3].forEach((r, idx) => {
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(r, idx === 0 ? 0.032 : 0.016, 16, 96),
        new THREE.MeshBasicMaterial({ color: idx === 0 ? 0xff5529 : 0xffffff, transparent: true, opacity: 0 })
      );
      ring.position.z = -idx * 0.22;
      portal.add(ring);
    });
    this.stageGroup.add(portal);
    this.accents.push(portal);
  }

  setScrollProgress(p) {
    this.scrollChapter = Math.max(0, Math.min(5, p * 5));
  }

  setHoveredProject(idx) {
    this.hoveredProject = idx;
  }

  setHoveredExperience(idx) {
    this.hoveredExp = idx;
  }

  setCertAccent(hex) {
    this.certAccentOverride = hex ? new THREE.Color(hex) : null;
  }

  setSkillBoost(v) {
    this.skillBoost = v;
  }

  bindEvents() {
    window.addEventListener('mousemove', (e) => {
      this.targetPointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      this.targetPointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
    });

    window.addEventListener('resize', () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      this.camera.aspect = w / h;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(w, h);
      this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      this.pointsMat.size = w < 768 ? 0.075 : 0.092;
    });

    this.canvas.addEventListener('webglcontextlost', (e) => {
      e.preventDefault();
      cancelAnimationFrame(this.raf);
    });
    this.canvas.addEventListener('webglcontextrestored', () => this.animate());
  }

  animate = () => {
    this.raf = requestAnimationFrame(this.animate);
    const t = this.clock.getElapsedTime();

    this.pointer.lerp(this.targetPointer, 0.05);
    this.smoothChapter += (this.scrollChapter - this.smoothChapter) * 0.06;

    const cIdx = Math.min(4, Math.floor(this.smoothChapter));
    const localT = smoothstep(this.smoothChapter - cIdx);
    const nearest = Math.round(this.smoothChapter);

    if (nearest !== this.lastReportedChapter) {
      this.lastReportedChapter = nearest;
      if (this.onChapterChange) this.onChapterChange(nearest);
    }

    // 1. Morph particle positions & colors
    const posArr = this.geo.attributes.position.array;
    const colArr = this.geo.attributes.color.array;
    const pA = this.formations[cIdx];
    const pB = this.formations[cIdx + 1];
    const cA = this.formationColors[cIdx];
    const cB = this.formationColors[cIdx + 1];

    for (let i = 0; i < PARTICLE_COUNT * 3; i++) {
      posArr[i] = pA[i] + (pB[i] - pA[i]) * localT;
      colArr[i] = cA[i] + (cB[i] - cA[i]) * localT;
    }
    this.geo.attributes.position.needsUpdate = true;
    this.geo.attributes.color.needsUpdate = true;

    // 2. Smooth stage pose & backlight color blend
    const sA = STAGE[cIdx];
    const sB = STAGE[cIdx + 1];
    const narrow = window.innerWidth < 980;
    const tiny = window.innerWidth < 480;

    const targetX = narrow ? 0.0 : sA.x + (sB.x - sA.x) * localT;
    const targetY = (narrow ? -0.15 : sA.y + (sB.y - sA.y) * localT) + Math.sin(t * 0.7) * 0.1;
    const targetZ = sA.z + (sB.z - sA.z) * localT;
    const scaleMult = tiny ? 0.52 : narrow ? 0.65 : 1.0;
    const targetScale = scaleMult * (sA.scale + (sB.scale - sA.scale) * localT) + Math.sin(t * 0.85) * 0.025;

    this.stageGroup.position.x += (targetX - this.stageGroup.position.x) * 0.08;
    this.stageGroup.position.y += (targetY - this.stageGroup.position.y) * 0.08;
    this.stageGroup.position.z += (targetZ - this.stageGroup.position.z) * 0.08;
    this.stageGroup.scale.setScalar(targetScale);

    const targetCamZ = sA.camZ + (sB.camZ - sA.camZ) * localT;
    this.camera.position.z += (targetCamZ - this.camera.position.z) * 0.06;
    this.camera.position.x += (this.pointer.x * 0.4 - this.camera.position.x) * 0.04;
    this.camera.position.y += (this.pointer.y * 0.24 - this.camera.position.y) * 0.04;
    this.camera.lookAt(0, 0, 0);

    const baseRx = sA.rx + (sB.rx - sA.rx) * localT;
    const baseRy = sA.ry + (sB.ry - sA.ry) * localT;
    this.stageGroup.rotation.x = baseRx + this.pointer.y * 0.16 + Math.sin(t * 0.35) * 0.05;
    this.stageGroup.rotation.y = baseRy + t * 0.22 * this.skillBoost + this.pointer.x * 0.3;

    // Backlight glow smoothly shifts to match active section (or hovered cert issuer!)
    this.targetGlowA.set(sA.glowA).lerp(new THREE.Color(sB.glowA), localT);
    this.targetGlowB.set(sA.glowB).lerp(new THREE.Color(sB.glowB), localT);
    if (this.certAccentOverride && nearest === 3) {
      this.targetGlowA.copy(this.certAccentOverride);
    }
    this.glowColorA.lerp(this.targetGlowA, 0.06);
    this.glowColorB.lerp(this.targetGlowB, 0.06);

    // 3. Crossfade focal centerpieces
    this.accents.forEach((obj, idx) => {
      const dist = Math.abs(this.smoothChapter - idx);
      const vis = Math.max(0, 1 - dist * 1.45);
      obj.visible = vis > 0.01;
      if (!obj.visible) return;

      const fade = narrow ? 0.52 : 1.0;

      if (idx === 0) {
        obj.material.opacity = vis * 0.72 * fade;
        obj.rotation.z = t * 0.15;
      } else if (idx === 1) {
        this.plateMats.forEach((pm, pIdx) => {
          const isHot = this.hoveredProject === pIdx || (this.hoveredProject === -1 && pIdx === 0);
          pm.mat.opacity = vis * (isHot ? 0.88 : 0.36) * fade;
          pm.edgeMat.opacity = vis * (isHot ? 0.85 : 0.25) * fade;
          pm.mat.color.setHex(isHot ? 0xff5529 : 0x1b202d);
          pm.mat.emissive.setHex(isHot ? 0xff4518 : 0x182238);
          pm.mat.emissiveIntensity = isHot ? 0.6 : 0.14;
          const lift = isHot ? 0.28 : 0.0;
          pm.plate.position.x += (lift - pm.plate.position.x) * 0.1;
        });
      } else if (idx === 2) {
        this.helixAxisMat.opacity = vis * 0.72 * fade;
        this.helixNodes.forEach((hn, nIdx) => {
          const isHot = this.hoveredExp === nIdx || (this.hoveredExp === -1 && nIdx === 0);
          hn.mat.opacity = vis * (isHot ? 1.0 : 0.55) * fade;
          hn.mat.emissive.setHex(isHot ? 0xff5529 : 0x5c8cff);
          hn.mat.emissiveIntensity = isHot ? 1.6 : 0.55;
          const targetS = isHot ? 1.48 : 0.88;
          hn.node.scale.x += (targetS - hn.node.scale.x) * 0.12;
          hn.node.scale.y = hn.node.scale.x;
          hn.node.scale.z = hn.node.scale.x;
          hn.node.rotation.y = t * (isHot ? 1.6 : 0.5) + nIdx;
          hn.ringMat.opacity = vis * (isHot ? 0.85 : 0.15) * fade;
          hn.ringMat.color.setHex(isHot ? 0xff5529 : 0x5c8cff);
          hn.halo.scale.setScalar(isHot ? 1 + Math.sin(t * 3.5) * 0.12 : 0.8);
        });
      } else if (idx === 3) {
        const targetGemCol = this.certAccentOverride || new THREE.Color('#2ec866');
        this.crystalInnerMat.emissive.lerp(targetGemCol, 0.08);
        this.crystalInnerMat.opacity = vis * 0.78 * fade;
        this.crystalFrameMat.opacity = vis * 0.42 * fade;
        obj.rotation.y = t * 0.32;
        obj.rotation.x = Math.sin(t * 0.4) * 0.2;
      } else if (idx === 4) {
        obj.material.opacity = vis * 0.28 * fade;
        obj.rotation.y = -t * 0.16;
        obj.rotation.x = t * 0.08;
      } else if (idx === 5) {
        obj.children.forEach((ring, rIdx) => {
          ring.material.opacity = vis * (0.72 - rIdx * 0.18) * fade;
          ring.scale.setScalar(1 + Math.sin(t * 2.2 - rIdx * 0.9) * 0.09);
        });
      }
    });

    this.pointsMat.opacity = tiny ? 0.28 : narrow ? 0.38 : 0.92;
    this.backlight.lookAt(this.camera.position);

    this.renderer.render(this.scene, this.camera);
  };
}
