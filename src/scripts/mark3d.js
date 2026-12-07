// The house mark, built for real: seven runs of gold box-section, one per service.
// Geometry comes from src/data/mark.json (measured from the client's logo), so the
// finished sculpture is the logo, exactly, seen in light.
// Hygiene: loaded on idle, shaders pre-compiled, pixel ratio capped, rendered on demand,
// paused off screen, disposed on page leave.
import mark from '../data/mark.json';
import { gsap } from 'gsap';

const U = 100; // logo px per world unit
const CX = mark.width / 2, CY = mark.height / 2;

export async function initMark3D(section) {
  const canvas = section.querySelector('[data-mark3d-canvas]');
  const stage = section.querySelector('[data-mark3d-stage]');
  const replay = section.querySelector('[data-mark3d-replay]');
  const links = [...section.querySelectorAll('[data-run]')];
  const mode = section.dataset.mode || 'assemble';
  const mobile = window.matchMedia('(max-width: 760px)').matches;
  // no WebGL: leave the poster in place, quietly
  const probe = document.createElement('canvas');
  if (!(probe.getContext('webgl2') || probe.getContext('webgl'))) { section.classList.add('no-webgl'); return null; }
  const THREE = await import('three');

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  } catch (e) { section.classList.add('no-webgl'); return null; }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, mobile ? 1.25 : 1.5));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.toneMappingExposure = 1.0;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.setClearColor(0x000000, 0);

  const scene = new THREE.Scene();

  // ── a small studio to reflect in the metal: navy room, one warm lamp, one cool strip ──
  const env = new THREE.Scene();
  const room = new THREE.Mesh(new THREE.BoxGeometry(60, 40, 60), new THREE.MeshBasicMaterial({ color: new THREE.Color(0x0a1d30).multiplyScalar(1.6), side: THREE.BackSide }));
  env.add(room);
  const panel = (w, h, color, k, pos, look = [0, 0, 0]) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(k), side: THREE.DoubleSide }));
    m.position.set(...pos); m.lookAt(...look); env.add(m); return m;
  };
  panel(22, 12, 0xfff6e6, 10, [-10, 17, 12]);      // warm key lamp, above left
  panel(5, 26, 0xdbe9ff, 5, [24, 4, 6]);           // cool strip, right
  panel(46, 26, 0xfffaf0, 2.6, [2, 9, 29]);        // big soft front fill, so the faces read as the logo gold
  panel(30, 5, 0xffe2a8, 3.2, [0, -3, 24]);        // low warm bounce, front
  panel(10, 10, 0xffffff, 2.2, [-22, 2, -6]);      // soft rim, back left
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTex = pmrem.fromScene(env, 0.035).texture;
  scene.environment = envTex;
  env.traverse((o) => { if (o.isMesh) { o.geometry.dispose(); o.material.dispose(); } });
  pmrem.dispose();

  // ── lights ──
  const key = new THREE.DirectionalLight(0xfff0d6, 2.4);
  key.position.set(-9, 24, 20);
  key.castShadow = true;
  key.shadow.mapSize.set(mobile ? 1024 : 2048, mobile ? 1024 : 2048);
  Object.assign(key.shadow.camera, { left: -18, right: 18, top: 20, bottom: -6, near: 1, far: 70 });
  key.shadow.bias = -0.0006; key.shadow.normalBias = 0.03; key.shadow.radius = 7;
  scene.add(key, key.target);
  key.target.position.set(0, 6, 0);
  scene.add(new THREE.HemisphereLight(0xbfd4ea, 0x061320, 0.35));

  // ── the mark ──
  const group = new THREE.Group();
  const bevel = 0.05, depth = mark.stroke / U - bevel * 2;
  const baseMat = new THREE.MeshPhysicalMaterial({ color: 0xffc61a, metalness: 0.92, roughness: 0.3, envMapIntensity: 1.15, clearcoat: 0.35, clearcoatRoughness: 0.25 });
  const meshes = {};
  mark.runs.forEach((run, i) => {
    const shapes = run.rings.map((poly) => {
      const pts = (ring) => ring.map(([x, y]) => new THREE.Vector2((x - CX) / U, (CY - y) / U));
      const shape = new THREE.Shape(pts(poly[0]));
      poly.slice(1).forEach((hole) => shape.holes.push(new THREE.Path(pts(hole))));
      return shape;
    });
    const geo = new THREE.ExtrudeGeometry(shapes, { depth, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel, bevelOffset: -bevel, bevelSegments: 3, curveSegments: 1 });
    geo.translate(0, 0, -depth / 2);
    const mesh = new THREE.Mesh(geo, baseMat.clone());
    mesh.castShadow = true; mesh.receiveShadow = true;
    mesh.userData = { run: run.id, i };
    meshes[run.id] = mesh; group.add(mesh);
  });
  const floorY = -CY / U + (mark.height - 1628) / U; // bottom edge of the logo
  group.position.y = -floorY;
  scene.add(group);

  // floor: catches the shadow only, so the page colour shows through
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(120, 120), new THREE.ShadowMaterial({ opacity: 0.5, color: 0x01070d }));
  floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);
  // warm pool of light on the bench
  const poolCanvas = document.createElement('canvas'); poolCanvas.width = poolCanvas.height = 256;
  const pc = poolCanvas.getContext('2d'); const grad = pc.createRadialGradient(128, 128, 0, 128, 128, 128);
  grad.addColorStop(0, 'rgba(255,208,110,0.55)'); grad.addColorStop(0.45, 'rgba(242,182,0,0.14)'); grad.addColorStop(1, 'rgba(242,182,0,0)');
  pc.fillStyle = grad; pc.fillRect(0, 0, 256, 256);
  const poolTex = new THREE.CanvasTexture(poolCanvas); poolTex.colorSpace = THREE.SRGBColorSpace;
  const pool = new THREE.Mesh(new THREE.PlaneGeometry(36, 22), new THREE.MeshBasicMaterial({ map: poolTex, transparent: true, depthWrite: false, opacity: 0 }));
  pool.rotation.x = -Math.PI / 2; pool.position.set(0, 0.01, 1); scene.add(pool);

  // ── camera ──
  const camera = new THREE.PerspectiveCamera(24, 1, 0.5, 300);
  const look = new THREE.Vector3(0, 7.7, 0);
  const REST = { ry: mobile ? -0.22 : -0.36, rx: 0.0 };
  const fit = () => {
    const w = stage.clientWidth, h = stage.clientHeight; if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    const t = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    const halfH = 10.4, halfW = 11.9;
    const d = Math.max(halfH / t, halfW / (t * camera.aspect));
    camera.position.set(0, 9.6, d);
    camera.lookAt(look);
    camera.updateProjectionMatrix();
    dirty = true;
  };

  // ── render on demand ──
  let dirty = true, visible = false, disposed = false, hoverId = null, played = false, done = false;
  const tick = () => { if (disposed || !visible) return; if (dirty || gsap.isTweening(state)) { renderer.render(scene, camera); dirty = false; } };
  const state = { busy: 0 };
  const invalidate = () => { dirty = true; };
  gsap.ticker.add(tick);

  // ── choreography ──
  const order = mark.runs.map((r) => meshes[r.id]);
  const START = order.map((m, i) => {
    const s = i % 2 ? -1 : 1;
    return mode === 'explode'
      ? { x: 0, y: 0, z: (i - 3) * 2.7, rx: 0, ry: 0 }
      : { x: s * (1.2 + (i % 3) * 0.9), y: (i % 3 - 1) * 1.6, z: s * (13 + i * 1.6), rx: s * 0.5, ry: -s * 0.7 };
  });
  let tl = null;
  const setFinal = () => {
    order.forEach((m) => { m.position.set(0, 0, 0); m.rotation.set(0, 0, 0); m.material.opacity = 1; m.material.transparent = false; });
    group.rotation.set(REST.rx, REST.ry, 0); scene.environmentRotation.y = 0; pool.material.opacity = 1; floor.material.opacity = 0.5;
    invalidate();
  };
  const finish = () => {
    done = true; order.forEach((m) => { m.material.transparent = false; m.material.needsUpdate = true; });
    section.classList.add('is-done'); if (replay) replay.hidden = false; invalidate();
  };
  const play = () => {
    played = true; done = false; section.classList.remove('is-done'); if (replay) replay.hidden = true; setActive(null);
    if (tl) tl.kill();
    order.forEach((m, i) => {
      const s = START[i];
      m.position.set(s.x, s.y, s.z); m.rotation.set(s.rx, s.ry, 0);
      m.material.transparent = true; m.material.opacity = 0; m.material.needsUpdate = true;
    });
    pool.material.opacity = 0; floor.material.opacity = 0;
    tl = gsap.timeline({ onUpdate: invalidate, onComplete: finish });
    const mats = order.map((m) => m.material), pos = order.map((m) => m.position), rot = order.map((m) => m.rotation);
    if (mode === 'explode') {
      group.rotation.set(0.2, -1.15, 0); scene.environmentRotation.y = 1.4;
      tl.to(mats, { opacity: 1, duration: 0.5, stagger: 0.05, ease: 'power1.out' }, 0)
        .to(group.rotation, { y: REST.ry, x: REST.rx, duration: 3.1, ease: 'power3.inOut' }, 0)
        .to(pos, { z: 0, duration: 1.5, ease: 'power4.inOut', stagger: { each: 0.05, from: 'edges' } }, 1.15)
        .to(scene.environmentRotation, { y: 0, duration: 3.1, ease: 'power2.out' }, 0)
        .to(floor.material, { opacity: 0.5, duration: 1.2, ease: 'power1.out' }, 1.6)
        .to(pool.material, { opacity: 1, duration: 1.4, ease: 'power1.out' }, 1.7);
    } else {
      group.rotation.set(0.1, -0.98, 0); scene.environmentRotation.y = 1.5;
      tl.to(mats, { opacity: 1, duration: 0.55, stagger: 0.06, ease: 'power1.out' }, 0)
        .to(pos, { x: 0, y: 0, z: 0, duration: 1.85, ease: 'expo.out', stagger: 0.06 }, 0)
        .to(rot, { x: 0, y: 0, duration: 1.85, ease: 'expo.out', stagger: 0.06 }, 0)
        .to(group.rotation, { y: REST.ry, x: REST.rx, duration: 3.0, ease: 'power3.out' }, 0)
        .to(scene.environmentRotation, { y: 0, duration: 3.2, ease: 'power2.out' }, 0)
        .to(floor.material, { opacity: 0.5, duration: 1.3, ease: 'power1.out' }, 0.7)
        .to(pool.material, { opacity: 1, duration: 1.6, ease: 'power1.out' }, 0.8);
    }
    state.busy = 0; gsap.to(state, { busy: 1, duration: tl.duration() });
  };

  // ── highlight: list ↔ run ──
  const goldLin = new THREE.Color(0xffc61a);
  const setActive = (id) => {
    if (id === hoverId) return; hoverId = id;
    links.forEach((a) => a.classList.toggle('is-active', a.dataset.run === id));
    order.forEach((m) => {
      const on = m.userData.run === id, dim = id && !on;
      gsap.to(m.position, { z: on ? 0.7 : 0, duration: 0.5, ease: 'power3.out', overwrite: 'auto', onUpdate: invalidate });
      gsap.to(m.material, { envMapIntensity: dim ? 0.22 : on ? 1.55 : 1.15, roughness: dim ? 0.62 : 0.26, duration: 0.4, ease: 'power2.out', overwrite: 'auto', onUpdate: invalidate });
      gsap.to(m.material.color, { r: dim ? goldLin.r * 0.3 : goldLin.r, g: dim ? goldLin.g * 0.34 : goldLin.g, b: dim ? 0.04 : goldLin.b, duration: 0.4, overwrite: 'auto', onUpdate: invalidate });
    });
    state.busy = 0; gsap.to(state, { busy: 1, duration: 0.6, overwrite: true });
  };
  links.forEach((a) => {
    a.addEventListener('pointerenter', () => done && setActive(a.dataset.run));
    a.addEventListener('pointerleave', () => done && restore());
    a.addEventListener('focus', () => done && setActive(a.dataset.run));
    a.addEventListener('blur', () => done && restore());
  });
  const restore = () => {
    hoverId = null; links.forEach((a) => a.classList.remove('is-active'));
    order.forEach((m) => {
      gsap.to(m.position, { z: 0, duration: 0.5, ease: 'power3.out', overwrite: 'auto', onUpdate: invalidate });
      gsap.to(m.material, { envMapIntensity: 1.15, roughness: 0.3, duration: 0.4, overwrite: 'auto', onUpdate: invalidate });
      gsap.to(m.material.color, { r: goldLin.r, g: goldLin.g, b: goldLin.b, duration: 0.4, overwrite: 'auto', onUpdate: invalidate });
    });
    state.busy = 0; gsap.to(state, { busy: 1, duration: 0.6, overwrite: true });
  };

  // pointer: gentle parallax + pick a run
  const ray = new THREE.Raycaster(); const ndc = new THREE.Vector2();
  const rotTo = { x: gsap.quickTo(group.rotation, 'x', { duration: 0.9, ease: 'power3.out', onUpdate: invalidate }), y: gsap.quickTo(group.rotation, 'y', { duration: 0.9, ease: 'power3.out', onUpdate: invalidate }) };
  const onMove = (e) => {
    if (!done) return;
    const r = canvas.getBoundingClientRect();
    ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    rotTo.y(REST.ry + ndc.x * 0.14); rotTo.x(REST.rx - ndc.y * 0.05);
    state.busy = 0; gsap.to(state, { busy: 1, duration: 1, overwrite: true });
    ray.setFromCamera(ndc, camera);
    const hit = ray.intersectObjects(order, false)[0];
    const id = hit ? hit.object.userData.run : null;
    canvas.style.cursor = id ? 'pointer' : '';
    if (id) { if (id !== hoverId) setActive(id); } else if (hoverId) restore();
  };
  const onLeave = () => { if (!done) return; rotTo.y(REST.ry); rotTo.x(REST.rx); if (hoverId) restore(); state.busy = 0; gsap.to(state, { busy: 1, duration: 1, overwrite: true }); };
  const onClick = () => { if (!done || !hoverId) return; const a = links.find((l) => l.dataset.run === hoverId); if (a) a.click(); };
  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    canvas.addEventListener('pointermove', onMove, { passive: true });
    canvas.addEventListener('pointerleave', onLeave, { passive: true });
    canvas.addEventListener('click', onClick);
  }
  if (replay) replay.addEventListener('click', play);

  // ── size, compile, observe ──
  const ro = new ResizeObserver(fit); ro.observe(stage); fit();
  // nothing on the bench until the build starts
  order.forEach((m) => { m.material.transparent = true; m.material.opacity = 0; });
  group.rotation.set(REST.rx, REST.ry, 0); floor.material.opacity = 0;
  const compile = () => { try { renderer.compile(scene, camera); } catch {} };
  ('requestIdleCallback' in window ? window.requestIdleCallback : (f) => setTimeout(f, 60))(compile);
  section.classList.add('is-ready');

  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      visible = e.isIntersecting; if (visible) invalidate();
      if (tl) { if (!visible) tl.pause(); else if (!done && played) tl.resume(); }
      if (e.intersectionRatio >= 0.5 && !played) play();
    }
  }, { threshold: [0, 0.5] });
  io.observe(stage);

  const dispose = () => {
    if (disposed) return; disposed = true; gsap.ticker.remove(tick); io.disconnect(); ro.disconnect(); if (tl) tl.kill();
    order.forEach((m) => { m.geometry.dispose(); m.material.dispose(); });
    floor.geometry.dispose(); floor.material.dispose(); pool.geometry.dispose(); pool.material.dispose(); poolTex.dispose(); envTex.dispose(); baseMat.dispose();
    renderer.dispose();
  };
  window.addEventListener('pagehide', dispose, { once: true });
  return { play, dispose, setFinal };
}
