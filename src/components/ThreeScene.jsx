import React, { useEffect, useRef } from "react";
import * as THREE from "three";

export default function ThreeScene() {
  const mountRef = useRef(null);
  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;
    let renderer, frame;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.z = 8;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    } catch {
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.7));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);

    const group = new THREE.Group();
    scene.add(group);
    const geometry = new THREE.IcosahedronGeometry(1, 2);
    const material = new THREE.MeshPhysicalMaterial({
      color: 0x8dffb0, roughness: 0.22, metalness: 0.35,
      transparent: true, opacity: 0.14, transmission: 0.25, thickness: 1.2,
      wireframe: false
    });
    const orb = new THREE.Mesh(geometry, material);
    orb.scale.set(1.45, 1.45, 1.45);
    group.add(orb);

    const wire = new THREE.Mesh(
      new THREE.TorusGeometry(1.65, 0.008, 8, 120),
      new THREE.MeshBasicMaterial({ color: 0x6bff9b, transparent: true, opacity: 0.38 })
    );
    wire.rotation.set(1.1, 0.2, 0.3);
    group.add(wire);

    const points = new THREE.BufferGeometry();
    const positions = new Float32Array(240 * 3);
    for (let i = 0; i < 240; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 17;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 11;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 8;
    }
    points.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const stars = new THREE.Points(points, new THREE.PointsMaterial({ color: 0x9bffb9, size: 0.018, transparent: true, opacity: 0.55 }));
    scene.add(stars);

    const resize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener("resize", resize);
    let pointerX = 0, pointerY = 0;
    const move = (event) => {
      pointerX = (event.clientX / window.innerWidth - 0.5) * 0.3;
      pointerY = (event.clientY / window.innerHeight - 0.5) * 0.2;
    };
    window.addEventListener("pointermove", move);
    const animate = () => {
      frame = requestAnimationFrame(animate);
      group.rotation.y += 0.0018;
      group.rotation.x += 0.0007;
      group.position.x += (pointerX - group.position.x * 0.04) * 0.012;
      group.position.y += (-pointerY - group.position.y * 0.04) * 0.012;
      stars.rotation.y -= 0.00015;
      renderer.render(scene, camera);
    };
    animate();
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", move);
      geometry.dispose(); material.dispose(); wire.geometry.dispose(); wire.material.dispose();
      points.dispose(); stars.material.dispose(); renderer.dispose();
      if (mount.contains(renderer.domElement)) mount.removeChild(renderer.domElement);
    };
  }, []);
  return <div className="three-background" ref={mountRef} aria-hidden="true" />;
}
