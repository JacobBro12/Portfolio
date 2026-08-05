function initHeroScene() {
  const canvas = document.getElementById('hero-canvas');
  if (!canvas || typeof THREE === 'undefined') return;

  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(0x09090f, 14, 50);

  const camera = new THREE.PerspectiveCamera(55, canvas.clientWidth / canvas.clientHeight, 0.1, 200);
  camera.position.set(0, 5, 20);

  const renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  function resize() {
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
  }
  resize();
  window.addEventListener('resize', resize);

  const segments = 42;
  const planeGeo = new THREE.PlaneGeometry(90, 90, segments, segments);
  const posAttr = planeGeo.attributes.position;
  const basePositions = new Float32Array(posAttr.array);

  const gridMaterial = new THREE.MeshBasicMaterial({
    color: 0xffb454,
    wireframe: true,
    transparent: true,
    opacity: 0.22
  });

  const grid = new THREE.Mesh(planeGeo, gridMaterial);
  grid.rotation.x = -Math.PI / 2.3;
  grid.position.y = -6;
  grid.position.z = -10;
  scene.add(grid);

  const starCount = 140;
  const starGeo = new THREE.BufferGeometry();
  const starPositions = new Float32Array(starCount * 3);
  for (let i = 0; i < starCount; i++) {
    starPositions[i * 3] = (Math.random() - 0.5) * 70;
    starPositions[i * 3 + 1] = Math.random() * 26 + 2;
    starPositions[i * 3 + 2] = (Math.random() - 0.5) * 60 - 20;
  }
  starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
  const starMaterial = new THREE.PointsMaterial({
    color: 0x6ee7c0,
    size: 0.16,
    transparent: true,
    opacity: 0.55
  });
  const stars = new THREE.Points(starGeo, starMaterial);
  scene.add(stars);

  let targetMouseX = 0;
  let targetMouseY = 0;

  window.addEventListener('mousemove', (event) => {
    targetMouseX = (event.clientX / window.innerWidth - 0.5) * 2;
    targetMouseY = (event.clientY / window.innerHeight - 0.5) * 2;
  });

  const clock = new THREE.Clock();

  function animate() {
    requestAnimationFrame(animate);
    const elapsed = clock.getElapsedTime();

    for (let i = 0; i < posAttr.count; i++) {
      const x = basePositions[i * 3];
      const y = basePositions[i * 3 + 1];
      const wave = Math.sin(x * 0.15 + elapsed * 0.6) * 0.9 + Math.cos(y * 0.18 + elapsed * 0.4) * 0.7;
      posAttr.setZ(i, wave);
    }
    posAttr.needsUpdate = true;

    stars.rotation.y += 0.0005;

    camera.position.x += (targetMouseX * 2.4 - camera.position.x) * 0.02;
    camera.position.y += (5 - targetMouseY * 1.4 - camera.position.y) * 0.02;
    camera.lookAt(0, 0, -10);

    renderer.render(scene, camera);
  }

  animate();
}
