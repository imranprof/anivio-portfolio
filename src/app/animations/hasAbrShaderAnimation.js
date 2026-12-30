import * as THREE from "three";

const vertexShader = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const fragmentShader = `
  varying vec2 vUv;
  uniform sampler2D u_texture;
  uniform vec2 u_mouse;
  uniform vec2 u_prevMouse;
  uniform float u_aberrationIntensity;

  void main() {
    vec2 gridUV = floor(vUv * vec2(20.0, 20.0)) / vec2(20.0, 20.0);
    vec2 centerOfPixel = gridUV + vec2(1.0/20.0, 1.0/20.0);

    vec2 mouseDirection = u_mouse - u_prevMouse;
    vec2 pixelToMouseDirection = centerOfPixel - u_mouse;
    float pixelDistanceToMouse = length(pixelToMouseDirection);
    float strength = smoothstep(0.3, 0.0, pixelDistanceToMouse);
    vec2 uvOffset = strength * -mouseDirection * 0.2;
    vec2 uv = vUv - uvOffset;

    vec4 colorR = texture2D(u_texture, uv + vec2(strength * u_aberrationIntensity * 0.01, 0.0));
    vec4 colorG = texture2D(u_texture, uv);
    vec4 colorB = texture2D(u_texture, uv - vec2(strength * u_aberrationIntensity * 0.01, 0.0));

    gl_FragColor = vec4(colorR.r, colorG.g, colorB.b, 1.0);
  }
`;

const EASE = 0.02;
const SETTLED = 0.0005;

// ONE WebGL context shared by every card
let shared = null;

function getShared() {
  if (shared) return shared;

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(80, 1, 0.01, 10);
  camera.position.z = 1;

  const material = new THREE.ShaderMaterial({
    uniforms: {
      u_mouse: { value: new THREE.Vector2() },
      u_prevMouse: { value: new THREE.Vector2() },
      u_aberrationIntensity: { value: 0 },
      u_texture: { value: null },
    },
    vertexShader,
    fragmentShader,
  });

  scene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material));
  shared = { renderer, scene, camera, material, width: 0, height: 0 };
  return shared;
}

/**
 * @param {HTMLElement | null} card
 * @returns {(() => void) | undefined} cleanup
 */
export const hasAbrShaderAnimation = (card) => {
  const container = card?.querySelector(".image-shader-container");
  const image = container?.querySelector(".shadder-image");
  if (!container || !image) return;

  const mouse = { x: 0.5, y: 0.5 };
  let target = { x: 0.5, y: 0.5 };
  let prev = { x: 0.5, y: 0.5 };
  let intensity = 0;
  let frame = 0;
  let texture = null;
  let canvas = null;
  let ctx = null;

  const draw = () => {
    const width = container.clientWidth;
    const height = container.clientHeight;
    if (!texture || !width || !height) return;

    const s = getShared();
    if (s.width !== width || s.height !== height) {
      s.renderer.setSize(width, height, false);
      s.width = width;
      s.height = height;
    }
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }

    s.camera.aspect = width / height;
    s.camera.updateProjectionMatrix();

    const u = s.material.uniforms;
    u.u_texture.value = texture;
    u.u_mouse.value.set(mouse.x, 1 - mouse.y);
    u.u_prevMouse.value.set(prev.x, 1 - prev.y);
    u.u_aberrationIntensity.value = Math.max(0, intensity - 0.05);

    s.renderer.render(s.scene, s.camera);
    ctx.drawImage(s.renderer.domElement, 0, 0);
  };

  // Runs only while something is moving, then stops
  const tick = () => {
    mouse.x += (target.x - mouse.x) * EASE;
    mouse.y += (target.y - mouse.y) * EASE;
    draw();

    const moving =
      Math.abs(target.x - mouse.x) > SETTLED ||
      Math.abs(target.y - mouse.y) > SETTLED;
    frame = moving ? requestAnimationFrame(tick) : 0;
  };

  const start = () => {
    if (!frame && texture) frame = requestAnimationFrame(tick);
  };

  const getPoint = (event) => {
    const rect = container.getBoundingClientRect();
    return {
      x: (event.clientX - rect.left) / rect.width,
      y: (event.clientY - rect.top) / rect.height,
    };
  };

  const onMove = (event) => {
    prev = { ...target };
    target = getPoint(event);
    intensity = 1;
    start();
  };

  const onEnter = (event) => {
    target = getPoint(event);
    Object.assign(mouse, target);
    start();
  };

  const onLeave = () => {
    target = { ...prev };
    start();
  };

  let loading = false;
  let disposed = false;

  // Load a plain copy of the same URL (served from the browser cache).
  // The on-page <img> reports a scaled size because of srcset, which breaks WebGL.
  const init = () => {
    if (loading || disposed) return;
    loading = true;

    new THREE.TextureLoader().load(image.currentSrc || image.src, (loaded) => {
      if (disposed) {
        loaded.dispose();
        return;
      }

      canvas = document.createElement("canvas");
      canvas.style.cssText =
        "position:absolute;inset:0;width:100%;height:100%;display:block";
      ctx = canvas.getContext("2d");
      texture = loaded;

      container.appendChild(canvas);
      draw();
      image.style.display = "none";
    });
  };

  // Set up a card only when it gets close to the screen
  const visibility = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting) return;
      visibility.disconnect();
      if (image.complete && image.naturalWidth) init();
      else image.addEventListener("load", init, { once: true });
    },
    { rootMargin: "200px" },
  );
  visibility.observe(container);

  const resize = new ResizeObserver(draw);
  resize.observe(container);

  container.addEventListener("mousemove", onMove);
  container.addEventListener("mouseenter", onEnter);
  container.addEventListener("mouseleave", onLeave);

  return () => {
    disposed = true;
    cancelAnimationFrame(frame);
    visibility.disconnect();
    resize.disconnect();
    image.removeEventListener("load", init);
    container.removeEventListener("mousemove", onMove);
    container.removeEventListener("mouseenter", onEnter);
    container.removeEventListener("mouseleave", onLeave);
    texture?.dispose();
    canvas?.remove();
    image.style.display = "";
  };
};
