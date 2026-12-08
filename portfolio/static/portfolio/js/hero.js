(function () {
  const canvas = document.getElementById('bg');
  if (!canvas || !window.THREE) return;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
  camera.position.set(0, 0, 7);

  scene.add(new THREE.AmbientLight(0xffffff, 0.35));
  const violet = new THREE.PointLight(0x8b6cff, 3, 30);
  violet.position.set(4, 3, 5);
  scene.add(violet);
  const teal = new THREE.PointLight(0x2ee6c5, 2.5, 30);
  teal.position.set(-5, -3, 4);
  scene.add(teal);

  // Core: a torus knot with a wireframe shell for a layered, modern look.
  const coreGeo = new THREE.TorusKnotGeometry(1.25, 0.38, 220, 32);
  const core = new THREE.Mesh(coreGeo, new THREE.MeshStandardMaterial({ color: 0x8b6cff, metalness: 0.75, roughness: 0.18 }));
  const shell = new THREE.Mesh(coreGeo, new THREE.MeshBasicMaterial({ color: 0x2ee6c5, wireframe: true, transparent: true, opacity: 0.12 }));
  shell.scale.setScalar(1.12);
  const rig = new THREE.Group();
  rig.add(core, shell);
  scene.add(rig);

  // Orbiting rings of particles.
  const ringCount = 3;
  const rings = [];
  for (let r = 0; r < ringCount; r++) {
    const n = 180;
    const pos = new Float32Array(n * 3);
    const radius = 2.6 + r * 0.7;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2;
      pos[i * 3] = Math.cos(a) * radius;
      pos[i * 3 + 1] = Math.sin(a) * radius * 0.35;
      pos[i * 3 + 2] = Math.sin(a * 2) * 0.3;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const p = new THREE.Points(g, new THREE.PointsMaterial({ color: r === 1 ? 0x2ee6c5 : 0x8b6cff, size: 0.05, transparent: true, opacity: 0.8 }));
    p.rotation.x = 0.6 + r * 0.35;
    p.rotation.z = r * 0.5;
    rings.push(p);
    scene.add(p);
  }

  // Ambient starfield.
  const starCount = 900;
  const starPos = new Float32Array(starCount * 3);
  for (let i = 0; i < starPos.length; i++) starPos[i] = (Math.random() - 0.5) * 30;
  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
  const stars = new THREE.Points(starGeo, new THREE.PointsMaterial({ color: 0xffffff, size: 0.02, transparent: true, opacity: 0.5 }));
  scene.add(stars);

  let scroll = 0, mx = 0, my = 0, tx = 0, ty = 0;
  window.addEventListener('scroll', function () {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    scroll = max > 0 ? window.scrollY / max : 0;
  }, { passive: true });
  window.addEventListener('pointermove', function (e) {
    tx = (e.clientX / window.innerWidth - 0.5) * 2;
    ty = (e.clientY / window.innerHeight - 0.5) * 2;
  }, { passive: true });

  function resize() {
    const w = window.innerWidth, h = window.innerHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  window.addEventListener('resize', resize);
  resize();

  const clock = new THREE.Clock();
  function frame() {
    const t = clock.getElapsedTime();
    mx += (tx - mx) * 0.05;
    my += (ty - my) * 0.05;
    const spin = reduce ? 0 : t * 0.18;

    rig.rotation.x = spin * 0.6 + scroll * Math.PI * 1.6 + my * 0.25;
    rig.rotation.y = spin + scroll * Math.PI + mx * 0.35;
    rig.position.x = Math.sin(scroll * Math.PI) * 1.8 + mx * 0.3;
    rig.position.y = -my * 0.2;
    camera.position.z = 7 - scroll * 2;
    camera.position.x = mx * 0.4;
    camera.lookAt(0, 0, 0);

    rings.forEach((p, i) => { p.rotation.y = t * (0.1 + i * 0.05) * (reduce ? 0 : 1); });
    stars.rotation.y = t * 0.012;
    violet.intensity = 3 + Math.sin(t * 1.4) * 0.6;

    renderer.render(scene, camera);
    requestAnimationFrame(frame);
  }
  frame();
})();
