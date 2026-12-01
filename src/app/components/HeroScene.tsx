"use client";
import { useEffect, useRef } from "react";
import type * as T from "three";

/* 3D hero: floating gift boxes, a gold ring and orbiting beads in the
   brand wine + gold. Pauses offscreen, capped pixel ratio, reduced-motion safe. */
export default function HeroScene() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = ref.current;
    if (!mount) return;
    let disposed = false;
    let cleanup = () => {};

    (async () => {
      const THREE = await import("three");
      if (disposed) return;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const w = () => mount.clientWidth || 500, h = () => mount.clientHeight || 500;
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(40, w() / h(), 0.1, 100);
      camera.position.set(0, 0.6, 9);
      const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
      renderer.setSize(w(), h());
      mount.appendChild(renderer.domElement);

      scene.add(new THREE.AmbientLight(0xffffff, 0.55));
      const key = new THREE.DirectionalLight(0xfff1d6, 2.2); key.position.set(4, 6, 6); scene.add(key);
      const fill = new THREE.PointLight(0xc9a96e, 14, 25); fill.position.set(-5, 1, 4); scene.add(fill);

      const wine = new THREE.MeshStandardMaterial({ color: 0x7a1b34, roughness: 0.35, metalness: 0.15 });
      const wine2 = new THREE.MeshStandardMaterial({ color: 0xa02a4a, roughness: 0.4, metalness: 0.1 });
      const cream = new THREE.MeshStandardMaterial({ color: 0xf3e6c8, roughness: 0.5 });
      const gold = new THREE.MeshStandardMaterial({ color: 0xc9a96e, roughness: 0.22, metalness: 0.9 });

      function gift(size: number, body: T.Material) {
        const g = new THREE.Group();
        const box = new THREE.Mesh(new THREE.BoxGeometry(size, size * 0.8, size), body);
        g.add(box);
        const lid = new THREE.Mesh(new THREE.BoxGeometry(size * 1.06, size * 0.18, size * 1.06), body);
        lid.position.y = size * 0.46; g.add(lid);
        const r1 = new THREE.Mesh(new THREE.BoxGeometry(size * 0.18, size * 0.82, size * 1.08), gold); g.add(r1);
        const r2 = new THREE.Mesh(new THREE.BoxGeometry(size * 1.08, size * 0.82, size * 0.18), gold); g.add(r2);
        const bow = new THREE.Mesh(new THREE.TorusKnotGeometry(size * 0.16, size * 0.05, 64, 8, 2, 3), gold);
        bow.position.y = size * 0.66; g.add(bow);
        return g;
      }

      const world = new THREE.Group(); scene.add(world);
      const g1 = gift(1.9, wine); g1.position.set(0, -0.9, 0); world.add(g1);
      const g2 = gift(1.25, cream); g2.position.set(-1.9, -1.3, 0.6); g2.rotation.y = 0.5; world.add(g2);
      const g3 = gift(1.05, wine2); g3.position.set(1.8, 0.9, -0.4); g3.rotation.y = -0.4; world.add(g3);
      const ring = new THREE.Mesh(new THREE.TorusGeometry(3.3, 0.04, 12, 160), gold);
      ring.rotation.x = Math.PI / 2.4; world.add(ring);

      const beads: T.Mesh[] = [];
      for (let i = 0; i < 18; i++) {
        const m = new THREE.Mesh(new THREE.SphereGeometry(0.07 + (i % 3) * 0.03, 16, 12), gold);
        m.userData = { a: (i / 18) * Math.PI * 2, r: 3.3, s: 0.35 };
        world.add(m); beads.push(m);
      }

      let tx = 0, ty = 0, px = 0, py = 0, t = 0, raf = 0, inView = true;
      const onMove = (e: PointerEvent) => {
        tx = (e.clientX / window.innerWidth - 0.5) * 2; ty = (e.clientY / window.innerHeight - 0.5) * 2;
      };
      window.addEventListener("pointermove", onMove, { passive: true });

      const frame = () => {
        raf = 0;
        if (!reduce) {
          t += 0.016;
          px += (tx - px) * 0.05; py += (ty - py) * 0.05;
          world.rotation.y = Math.sin(t * 0.35) * 0.5 + px * 0.5;
          world.rotation.x = py * 0.15;
          g1.position.y = -0.9 + Math.sin(t) * 0.12; g1.rotation.y += 0.004;
          g2.position.y = -1.3 + Math.sin(t * 1.3 + 1) * 0.15; g2.rotation.y -= 0.006;
          g3.position.y = 0.9 + Math.sin(t * 1.1 + 2) * 0.18; g3.rotation.y += 0.008; g3.rotation.x = Math.sin(t) * 0.1;
          ring.rotation.z += 0.004;
          beads.forEach((b) => {
            const d = b.userData as { a: number; r: number; s: number };
            const a = d.a + t * d.s;
            b.position.set(Math.cos(a) * d.r, Math.sin(a) * d.r * Math.cos(Math.PI / 2.4), Math.sin(a) * d.r * Math.sin(Math.PI / 2.4));
          });
        }
        renderer.render(scene, camera);
        if (inView && !document.hidden) raf = requestAnimationFrame(frame);
      };
      const play = () => { if (!raf && inView && !document.hidden) raf = requestAnimationFrame(frame); };
      const io = new IntersectionObserver(([e]) => { inView = e.isIntersecting; if (inView) play(); }, { threshold: 0 });
      io.observe(mount);
      const onVis = () => play();
      document.addEventListener("visibilitychange", onVis);
      const onResize = () => { camera.aspect = w() / h(); camera.updateProjectionMatrix(); renderer.setSize(w(), h()); };
      window.addEventListener("resize", onResize);
      play();

      cleanup = () => {
        cancelAnimationFrame(raf); io.disconnect();
        window.removeEventListener("pointermove", onMove); window.removeEventListener("resize", onResize);
        document.removeEventListener("visibilitychange", onVis);
        renderer.dispose(); renderer.domElement.remove();
      };
    })();

    return () => { disposed = true; cleanup(); };
  }, []);

  return <div ref={ref} className="hero-3d" aria-hidden="true" />;
}
