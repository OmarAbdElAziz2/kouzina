/* Hero scene: a real 3D plate with the dish photograph mapped onto it, lit and
   turning slowly. Built with three.js (vendored, lazy-loaded). Geometry is a
   lathe profile plus one circle - about 3k triangles, no shadow maps, no
   post-processing - so a mid-range phone holds 60fps. */
import * as THREE from "../vendor/three.module.min.js";

const TEXTURE = "assets/img/photos/plate-dish-512.jpg";

function plateProfile() {
  /* radius, height - a shallow bowl with a lip */
  const p = [];
  p.push(new THREE.Vector2(0.0, 0.0));
  p.push(new THREE.Vector2(0.55, 0.005));
  p.push(new THREE.Vector2(0.82, 0.02));
  p.push(new THREE.Vector2(0.93, 0.055));
  p.push(new THREE.Vector2(0.985, 0.115));
  p.push(new THREE.Vector2(1.0, 0.155));
  p.push(new THREE.Vector2(0.99, 0.168));
  p.push(new THREE.Vector2(0.955, 0.145));
  p.push(new THREE.Vector2(0.9, 0.075));
  p.push(new THREE.Vector2(0.82, 0.055));
  p.push(new THREE.Vector2(0.0, 0.052));
  return p;
}

function contactShadow() {
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const g = c.getContext("2d");
  const rad = g.createRadialGradient(64, 64, 4, 64, 64, 62);
  rad.addColorStop(0, "rgba(74,52,47,0.34)");
  rad.addColorStop(0.55, "rgba(74,52,47,0.12)");
  rad.addColorStop(1, "rgba(74,52,47,0)");
  g.fillStyle = rad;
  g.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createScene(host, opts) {
  const lowPower = opts && opts.lowPower;
  const renderer = new THREE.WebGLRenderer({
    alpha: true,
    antialias: !lowPower,
    powerPreference: "high-performance",
    stencil: false,
    depth: true
  });
  const cap = lowPower ? 1.4 : 1.75;
  const dpr = () => Math.min(window.devicePixelRatio || 1, cap);
  renderer.setPixelRatio(dpr());
  renderer.setClearAlpha(0);
  if ("outputColorSpace" in renderer) renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.domElement.setAttribute("aria-hidden", "true");
  renderer.domElement.style.cssText = "position:absolute;inset:0;width:100%;height:100%;display:block;opacity:0;transition:opacity .55s ease";

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, 4 / 3, 0.1, 40);
  camera.position.set(0, 2.5, 3.42);
  camera.lookAt(0, -0.02, 0);

  scene.add(new THREE.HemisphereLight(0xffffff, 0xf0d9d2, 1.05));
  const key = new THREE.DirectionalLight(0xffffff, 2.1);
  key.position.set(2.4, 3.4, 2.2);
  scene.add(key);
  const rim = new THREE.PointLight(0xffe3d6, 1.1, 12);
  rim.position.set(-2.2, 1.1, 1.8);
  scene.add(rim);

  const group = new THREE.Group();
  group.rotation.x = 0.34;
  scene.add(group);

  const plate = new THREE.Mesh(
    new THREE.LatheGeometry(plateProfile(), 72),
    new THREE.MeshPhongMaterial({ color: 0xfdf8f4, shininess: 55, specular: 0x8a6f66, side: THREE.DoubleSide })
  );
  group.add(plate);

  const shadow = new THREE.Mesh(
    new THREE.PlaneGeometry(2.4, 2.4),
    new THREE.MeshBasicMaterial({ map: contactShadow(), transparent: true, depthWrite: false })
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = -0.34;
  scene.add(shadow);

  let dish = null;
  const loader = new THREE.TextureLoader();
  const texture = loader.load(TEXTURE, () => {
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = Math.min(4, renderer.capabilities.getMaxAnisotropy());
    dish = new THREE.Mesh(
      new THREE.CircleGeometry(0.93, 48),
      new THREE.MeshPhongMaterial({ map: texture, shininess: 12, specular: 0x2b2118 })
    );
    dish.rotation.x = -Math.PI / 2;
    dish.position.y = 0.058;
    group.add(dish);
  });

  /* --- sizing --- */
  function resize() {
    const r = host.getBoundingClientRect();
    const w = Math.max(1, Math.round(r.width));
    const h = Math.max(1, Math.round(r.height));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  resize();

  /* --- motion --- */
  let frames = 0, last = 0, running = false, disposed = false, warm = 0, checks = 0;
  const win = [];
  const stats = { frames: 0, avgMs: 0 };
  window.__kouzina3d = stats;
  let targetX = 0, targetZ = 0, curX = 0, curZ = 0;

  function tick(t) {
    if (!last) last = t;
    const dt = Math.min(0.05, (t - last) / 1000);
    last = t;
    frames++;
    /* The first frames carry shader compile and texture upload; measure after
       a short warm-up so a slow start does not condemn a device that is fine. */
    if (warm < 20) {
      warm++;
    } else {
      win.push(dt * 1000);
      if (win.length > 30) win.shift();
      checks++;
      if (checks % 30 === 0 && win.length === 30) {
        var avg = win.reduce(function (a, b) { return a + b; }, 0) / win.length;
        stats.frames = frames;
        stats.avgMs = +avg.toFixed(2);
        stats.triangles = renderer.info.render.triangles;
        stats.calls = renderer.info.render.calls;
        stats.dpr = renderer.getPixelRatio();
        if (avg > 22 && renderer.getPixelRatio() > 1) {
          /* First step down: render fewer pixels, keep the scene. */
          renderer.setPixelRatio(1);
          resize();
        } else if (avg > 26) {
          /* Still over budget: the photograph beats a stutter. */
          opts && opts.onTooHeavy && opts.onTooHeavy(stats.avgMs);
        }
      }
    }
    group.rotation.y += dt * 0.34;
    curX += (targetX - curX) * 0.06;
    curZ += (targetZ - curZ) * 0.06;
    group.rotation.x = 0.34 + curX;
    group.rotation.z = curZ;
    renderer.render(scene, camera);
  }

  host.appendChild(renderer.domElement);

  return {
    stats,
    start() {
      if (running || disposed) return;
      running = true;
      last = 0;
      renderer.setAnimationLoop(tick);
    },
    stop() {
      if (!running) return;
      running = false;
      renderer.setAnimationLoop(null);
    },
    reveal() {
      renderer.domElement.style.opacity = "1";
    },
    pointer(nx, ny) {
      targetZ = nx * 0.22;
      targetX = ny * 0.14;
    },
    resize,
    dispose() {
      disposed = true;
      renderer.setAnimationLoop(null);
      scene.traverse((o) => {
        if (o.geometry) o.geometry.dispose();
        if (o.material) {
          if (o.material.map) o.material.map.dispose();
          o.material.dispose();
        }
      });
      renderer.dispose();
      if (renderer.domElement.parentNode) renderer.domElement.parentNode.removeChild(renderer.domElement);
    }
  };
}
