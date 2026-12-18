"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { useObservatoryTheme } from "@/components/ui/ThemeProvider";

export function HeroUniverseCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { accent, theme, reducedMotion } = useObservatoryTheme();
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      queueMicrotask(() => setWebglFailed(true));
      return;
    }

    const isMobile = window.innerWidth < 768;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.35 : 1.75));
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      46,
      container.clientWidth / container.clientHeight,
      0.1,
      100
    );
    camera.position.set(0, 0.1, isMobile ? 7.6 : 6.2);

    const palette =
      accent === "violet"
        ? { primary: 0x8b5cf6, secondary: 0x38bdf8, glow: 0x22d3ee }
        : accent === "cyan"
          ? { primary: 0x22d3ee, secondary: 0x3b82f6, glow: 0x6366f1 }
          : { primary: 0x3b82f6, secondary: 0x22d3ee, glow: 0x8b5cf6 };

    const coreGroup = new THREE.Group();
    if (!isMobile) {
      coreGroup.position.x = 1.45;
    }
    scene.add(coreGroup);

    // 1. Central computational icosahedron wireframe
    const icoGeom = new THREE.IcosahedronGeometry(1.18, 1);
    const icoMat = new THREE.MeshBasicMaterial({
      color: palette.secondary,
      wireframe: true,
      transparent: true,
      opacity: theme === "cryo" ? 0.45 : 0.34,
    });
    const icosahedron = new THREE.Mesh(icoGeom, icoMat);
    coreGroup.add(icosahedron);

    // 2. Inner crystalline solid core
    const innerGeom = new THREE.OctahedronGeometry(0.54, 0);
    const innerMat = new THREE.MeshBasicMaterial({
      color: palette.primary,
      wireframe: true,
      transparent: true,
      opacity: 0.72,
    });
    const innerCore = new THREE.Mesh(innerGeom, innerMat);
    coreGroup.add(innerCore);

    // 3. Orbital gyroscope rings
    const ringConfigs = [
      { radius: 1.75, tube: 0.012, rx: 1.15, ry: 0.35, color: palette.primary },
      { radius: 2.08, tube: 0.01, rx: -0.65, ry: 1.1, color: palette.secondary },
      { radius: 2.42, tube: 0.008, rx: 0.45, ry: -0.9, color: palette.glow },
    ];
    const rings: THREE.Mesh[] = [];
    const ringDisposables: Array<THREE.BufferGeometry | THREE.Material> = [];

    for (const cfg of ringConfigs) {
      const rGeom = new THREE.TorusGeometry(cfg.radius, cfg.tube, 12, 96);
      const rMat = new THREE.MeshBasicMaterial({
        color: cfg.color,
        transparent: true,
        opacity: theme === "cryo" ? 0.55 : 0.45,
      });
      const ring = new THREE.Mesh(rGeom, rMat);
      ring.rotation.set(cfg.rx, cfg.ry, 0);
      coreGroup.add(ring);
      rings.push(ring);
      ringDisposables.push(rGeom, rMat);
    }

    // 4. Neural lattice satellite nodes around core
    const nodeCount = isMobile ? 22 : 34;
    const nodePositions: THREE.Vector3[] = [];
    const nodeGeom = new THREE.SphereGeometry(0.036, 10, 10);
    const nodeMat = new THREE.MeshBasicMaterial({ color: palette.secondary });
    const nodesGroup = new THREE.Group();

    for (let i = 0; i < nodeCount; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / nodeCount);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const r = 1.56;
      const v = new THREE.Vector3(
        r * Math.sin(phi) * Math.cos(theta),
        r * Math.sin(phi) * Math.sin(theta),
        r * Math.cos(phi)
      );
      nodePositions.push(v);
      const dot = new THREE.Mesh(nodeGeom, nodeMat);
      dot.position.copy(v);
      nodesGroup.add(dot);
    }
    coreGroup.add(nodesGroup);

    // Connect nearby neural nodes with subtle lines
    const linePoints: number[] = [];
    for (let i = 0; i < nodePositions.length; i++) {
      for (let j = i + 1; j < nodePositions.length; j++) {
        if (nodePositions[i].distanceTo(nodePositions[j]) < 1.15) {
          linePoints.push(
            nodePositions[i].x,
            nodePositions[i].y,
            nodePositions[i].z,
            nodePositions[j].x,
            nodePositions[j].y,
            nodePositions[j].z
          );
        }
      }
    }
    const lineGeom = new THREE.BufferGeometry();
    lineGeom.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(linePoints, 3)
    );
    const lineMat = new THREE.LineBasicMaterial({
      color: palette.primary,
      transparent: true,
      opacity: theme === "cryo" ? 0.28 : 0.22,
    });
    const latticeLines = new THREE.LineSegments(lineGeom, lineMat);
    nodesGroup.add(latticeLines);

    // 5. Mouse-reactive digital starfield
    const particleCount = isMobile ? 280 : 680;
    const pPositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      pPositions[i * 3] = (Math.random() - 0.5) * 16;
      pPositions[i * 3 + 1] = (Math.random() - 0.5) * 10;
      pPositions[i * 3 + 2] = (Math.random() - 0.5) * 10 - 1;
    }
    const particleGeom = new THREE.BufferGeometry();
    particleGeom.setAttribute(
      "position",
      new THREE.BufferAttribute(pPositions, 3)
    );
    const particleMat = new THREE.PointsMaterial({
      color: theme === "cryo" ? 0x1e40af : 0x93c5fd,
      size: isMobile ? 0.032 : 0.028,
      transparent: true,
      opacity: theme === "cryo" ? 0.45 : 0.58,
    });
    const particles = new THREE.Points(particleGeom, particleMat);
    scene.add(particles);

    let pointerX = 0;
    let pointerY = 0;
    const onPointerMove = (e: PointerEvent) => {
      pointerX = (e.clientX / window.innerWidth) * 2 - 1;
      pointerY = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const onResize = () => {
      if (!container || !renderer) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    let isVisible = true;
    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    let rafId = 0;
    const clock = new THREE.Clock();

    const renderFrame = () => {
      if (!renderer) return;
      if (isVisible && !reducedMotion) {
        const t = clock.getElapsedTime();
        icosahedron.rotation.y = t * 0.16;
        icosahedron.rotation.x = t * 0.09;
        innerCore.rotation.y = -t * 0.35;
        innerCore.rotation.z = t * 0.22;
        nodesGroup.rotation.y = t * 0.11;

        rings[0].rotation.z = t * 0.22;
        rings[1].rotation.x = -0.65 + t * 0.15;
        rings[2].rotation.y = -0.9 - t * 0.18;

        coreGroup.rotation.y += (pointerX * 0.28 - coreGroup.rotation.y) * 0.04;
        coreGroup.rotation.x += (pointerY * 0.18 - coreGroup.rotation.x) * 0.04;

        particles.rotation.y = t * 0.02 + pointerX * 0.08;
        particles.rotation.x = pointerY * 0.05;
      }

      renderer.render(scene, camera);
      if (!reducedMotion) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", onResize);

      icoGeom.dispose();
      icoMat.dispose();
      innerGeom.dispose();
      innerMat.dispose();
      nodeGeom.dispose();
      nodeMat.dispose();
      lineGeom.dispose();
      lineMat.dispose();
      particleGeom.dispose();
      particleMat.dispose();
      ringDisposables.forEach((d) => d.dispose());

      if (renderer) {
        renderer.dispose();
        if (renderer.domElement.parentNode === container) {
          container.removeChild(renderer.domElement);
        }
      }
    };
  }, [accent, theme, reducedMotion]);

  if (webglFailed) {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-end opacity-40"
      >
        <div className="mr-12 h-80 w-80 rounded-full border border-cyan-500/30 bg-radial from-cyan-500/20 via-blue-600/10 to-transparent blur-xl" />
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 opacity-90"
    />
  );
}
