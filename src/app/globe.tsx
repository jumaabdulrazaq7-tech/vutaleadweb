import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import * as THREE from "three";

const finePointer = () =>
  typeof window !== "undefined" && window.matchMedia("(hover: hover) and (pointer: fine)").matches;

/* ─── 3D corridor globe: Dubai ⇄ East Africa ⇄ China, pulses along the routes ─── */

const CITIES: Record<string, [number, number]> = {
  dubai: [25.2, 55.27],
  dar: [-6.79, 39.21],
  zanzibar: [-6.16, 39.19],
  nairobi: [-1.29, 36.82],
  mwanza: [-2.52, 32.9],
  guangzhou: [23.13, 113.26],
  mumbai: [19.07, 72.88],
};
const ROUTES: [string, string][] = [
  ["dubai", "dar"],
  ["dubai", "zanzibar"],
  ["dubai", "nairobi"],
  ["guangzhou", "dar"],
  ["mumbai", "dar"],
  ["dar", "mwanza"],
  ["guangzhou", "dubai"],
];

function ll(lat: number, lon: number, r: number) {
  const phi = ((90 - lat) * Math.PI) / 180;
  const th = ((lon + 180) * Math.PI) / 180;
  return new THREE.Vector3(-r * Math.sin(phi) * Math.cos(th), r * Math.cos(phi), r * Math.sin(phi) * Math.sin(th));
}

export default function CorridorGlobe({ className = "" }: { className?: string }) {
  const host = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" });
    } catch {
      setFailed(true);
      return;
    }
    const accent = new THREE.Color("#14c6de");
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    el.appendChild(renderer.domElement);
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
    camera.position.set(0, 0, 6.2);

    const world = new THREE.Group();
    world.rotation.set(0.22, -2.36, 0);
    const baseY = -2.36;
    let clock = 0;
    scene.add(world);

    // dotted sphere (fibonacci lattice)
    const N = 2600;
    const pos = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) {
      const y = 1 - (i / (N - 1)) * 2;
      const rr = Math.sqrt(1 - y * y);
      const t = i * 2.399963;
      pos.set([Math.cos(t) * rr * 1.6, y * 1.6, Math.sin(t) * rr * 1.6], i * 3);
    }
    const dotsGeo = new THREE.BufferGeometry();
    dotsGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    world.add(new THREE.Points(dotsGeo, new THREE.PointsMaterial({ color: 0x8a97a6, size: 0.022, transparent: true, opacity: 0.85 })));

    // inner shell to hide back dots a little
    world.add(new THREE.Mesh(new THREE.SphereGeometry(1.585, 48, 48), new THREE.MeshBasicMaterial({ color: 0x0a0c0f, transparent: true, opacity: 0.55 })));

    // atmosphere rim
    const rim = new THREE.Mesh(
      new THREE.SphereGeometry(1.72, 48, 48),
      new THREE.ShaderMaterial({
        transparent: true,
        side: THREE.BackSide,
        uniforms: { c: { value: accent } },
        vertexShader: "varying vec3 n; void main(){ n = normalize(normalMatrix*normal); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }",
        fragmentShader: "uniform vec3 c; varying vec3 n; void main(){ float i = pow(0.62 - dot(n, vec3(0,0,1.0)), 3.0); gl_FragColor = vec4(c, i*0.9); }",
      })
    );
    scene.add(rim);

    // cities
    const cityGeo = new THREE.SphereGeometry(0.038, 12, 12);
    const cityMat = new THREE.MeshBasicMaterial({ color: accent });
    Object.values(CITIES).forEach(([la, lo]) => {
      const m = new THREE.Mesh(cityGeo, cityMat);
      m.position.copy(ll(la, lo, 1.61));
      world.add(m);
    });

    // arcs + pulses
    const pulses: { curve: THREE.QuadraticBezierCurve3; mesh: THREE.Mesh; t: number; speed: number }[] = [];
    const arcs: { g: THREE.BufferGeometry; phase: number; head: THREE.Mesh; curve: THREE.QuadraticBezierCurve3 }[] = [];
    const headGeo = new THREE.SphereGeometry(0.026, 8, 8);
    const pulseGeo = new THREE.SphereGeometry(0.034, 10, 10);
    ROUTES.forEach(([a, b], i) => {
      const A = ll(...CITIES[a], 1.61);
      const B = ll(...CITIES[b], 1.61);
      const mid = A.clone().add(B).multiplyScalar(0.5);
      mid.normalize().multiplyScalar(1.61 + A.distanceTo(B) * 0.42);
      const curve = new THREE.QuadraticBezierCurve3(A, mid, B);
      const g = new THREE.BufferGeometry().setFromPoints(curve.getPoints(64));
      world.add(new THREE.Line(g, new THREE.LineBasicMaterial({ color: accent, transparent: true, opacity: 0.75 })));
      const head = new THREE.Mesh(headGeo, new THREE.MeshBasicMaterial({ color: accent }));
      world.add(head);
      arcs.push({ g, phase: i * 0.13, head, curve });
      const mesh = new THREE.Mesh(pulseGeo, new THREE.MeshBasicMaterial({ color: 0xe9fbff }));
      world.add(mesh);
      pulses.push({ curve, mesh, t: (i * 0.17) % 1, speed: 0.0028 + (i % 3) * 0.0009 });
    });

    // ripples at every city (rings lying flat on the surface)
    const ripples: { m: THREE.Mesh; phase: number }[] = [];
    const ringGeo = new THREE.RingGeometry(0.045, 0.053, 40);
    Object.values(CITIES).forEach(([la, lo], i) => {
      for (let k = 0; k < 2; k++) {
        const m = new THREE.Mesh(ringGeo, new THREE.MeshBasicMaterial({ color: accent, transparent: true, side: THREE.DoubleSide, depthWrite: false }));
        const p = ll(la, lo, 1.615);
        m.position.copy(p);
        m.lookAt(p.clone().multiplyScalar(2));
        world.add(m);
        ripples.push({ m, phase: i * 0.21 + k * 0.5 });
      }
    });

    // orbiting satellites on two tilted rings
    const sats: { pivot: THREE.Group; speed: number }[] = [];
    [[0.5, 0.3, 2.05, 0.006], [-0.35, -0.6, 2.25, -0.0042]].forEach(([rx, rz, r, sp]) => {
      const pivot = new THREE.Group();
      pivot.rotation.set(rx, 0, rz);
      const orbit = new THREE.Mesh(new THREE.TorusGeometry(r, 0.0035, 6, 160), new THREE.MeshBasicMaterial({ color: 0x3b4450, transparent: true, opacity: 0.7 }));
      orbit.rotation.x = Math.PI / 2;
      pivot.add(orbit);
      const spin = new THREE.Group();
      const sat = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.035, 0.035), new THREE.MeshBasicMaterial({ color: 0xe9fbff }));
      sat.position.set(r, 0, 0);
      const wing = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.012, 0.16), new THREE.MeshBasicMaterial({ color: accent }));
      wing.position.set(r, 0, 0);
      spin.add(sat, wing);
      pivot.add(spin);
      scene.add(pivot);
      sats.push({ pivot: spin, speed: sp });
    });

    // intro: grow in
    let intro = reduce ? 1 : 0;

    const size = () => {
      const w = el.clientWidth, h = el.clientHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    size();
    const ro = new ResizeObserver(size);
    ro.observe(el);

    // pointer → gentle 3D tilt
    let tx = 0, ty = 0, cx = 0, cy = 0;
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      tx = ((e.clientX - r.left) / r.width - 0.5) * 0.6;
      ty = ((e.clientY - r.top) / r.height - 0.5) * 0.4;
    };
    if (finePointer()) window.addEventListener("pointermove", onMove);

    // drag to spin, with inertia
    let dragging = false, lastX = 0, vel = 0, spinOffset = 0;
    const cv = renderer.domElement;
    cv.style.cursor = "grab";
    cv.style.touchAction = "pan-y";
    const down = (e: PointerEvent) => { dragging = true; lastX = e.clientX; cv.style.cursor = "grabbing"; cv.setPointerCapture(e.pointerId); };
    const drag = (e: PointerEvent) => { if (!dragging) return; const dx = e.clientX - lastX; lastX = e.clientX; vel = dx * 0.006; spinOffset += vel; };
    const up = () => { dragging = false; cv.style.cursor = "grab"; };
    cv.addEventListener("pointerdown", down);
    cv.addEventListener("pointermove", drag);
    cv.addEventListener("pointerup", up);
    cv.addEventListener("pointercancel", up);

    let visible = true;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(el);

    let raf = 0;
    const tick = () => {
      raf = requestAnimationFrame(tick);
      if (!visible) return;
      if (!reduce) {
        clock += 0.004;
        if (!dragging) { spinOffset += vel; vel *= 0.95; if (Math.abs(vel) < 0.002) spinOffset *= 0.985; }
        world.rotation.y = baseY + Math.sin(clock) * 0.35 + spinOffset;
        intro = Math.min(1, intro + 0.012);
        const e = 1 - Math.pow(1 - intro, 4);
        world.scale.setScalar(0.78 + 0.22 * e);
        rim.scale.setScalar(0.78 + 0.22 * e);
        // arcs draw themselves, hold, then redraw
        arcs.forEach((a) => {
          const t = ((clock * 0.55 + a.phase) % 1.4);
          const n = Math.max(2, Math.floor(Math.min(1, t / 0.6) * 65));
          a.g.setDrawRange(0, n);
          const drawing = t < 0.6;
          a.head.visible = drawing;
          if (drawing) a.head.position.copy(a.curve.getPoint(n / 65));
        });
        ripples.forEach((r) => {
          const t = (clock * 0.9 + r.phase) % 1;
          r.m.scale.setScalar(1 + t * 1.6);
          (r.m.material as THREE.MeshBasicMaterial).opacity = (1 - t) * 0.55;
        });
        sats.forEach((s) => (s.pivot.rotation.y += s.speed));
        pulses.forEach((p) => {
          p.t = (p.t + p.speed) % 1;
          p.mesh.position.copy(p.curve.getPoint(p.t));
        });
      } else pulses.forEach((p) => p.mesh.position.copy(p.curve.getPoint(0.5)));
      cx += (tx - cx) * 0.05;
      cy += (ty - cy) * 0.05;
      scene.rotation.y = cx;
      scene.rotation.x = cy;
      renderer.render(scene, camera);
    };
    tick();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      cv.removeEventListener("pointerdown", down);
      cv.removeEventListener("pointermove", drag);
      cv.removeEventListener("pointerup", up);
      cv.removeEventListener("pointercancel", up);
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [reduce]);

  return (
    <div ref={host} className={`globe ${className}`} aria-hidden="true">
      {failed && <div className="globe-fallback" />}
    </div>
  );
}

