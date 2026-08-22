import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface StudyRoom3DProps {
  className?: string;
  focusLevel?: number;
}

export const StudyRoom3D: React.FC<StudyRoom3DProps> = ({
  className = 'w-full h-64 md:h-80',
}) => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Three.js Scene Setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, container.clientWidth / container.clientHeight, 0.1, 1000);
    camera.position.set(3.2, 2.6, 4.5);
    camera.lookAt(0, 0.2, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    container.appendChild(renderer.domElement);

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);

    const deskLamp = new THREE.PointLight(0x6366f1, 4, 8);
    deskLamp.position.set(-0.8, 1.6, 0.5);
    scene.add(deskLamp);

    const screenGlow = new THREE.PointLight(0x38bdf8, 2.5, 5);
    screenGlow.position.set(0, 0.6, 0.2);
    scene.add(screenGlow);

    const crystalGlow = new THREE.PointLight(0xec4899, 3, 6);
    crystalGlow.position.set(1.1, 0.9, -0.4);
    scene.add(crystalGlow);

    // Study Room Group
    const roomGroup = new THREE.Group();
    scene.add(roomGroup);

    // 1. Floating Desk Surface (Cyber Glass aesthetic)
    const deskGeo = new THREE.BoxGeometry(3.2, 0.12, 1.8);
    const deskMat = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      metalness: 0.8,
      roughness: 0.2,
    });
    const deskMesh = new THREE.Mesh(deskGeo, deskMat);
    deskMesh.position.set(0, 0, 0);
    roomGroup.add(deskMesh);

    // Desk Neon Trim
    const trimGeo = new THREE.BoxGeometry(3.24, 0.04, 1.84);
    const trimMat = new THREE.MeshBasicMaterial({ color: 0x6366f1 });
    const trimMesh = new THREE.Mesh(trimGeo, trimMat);
    trimMesh.position.set(0, -0.05, 0);
    roomGroup.add(trimMesh);

    // 2. Open Laptop
    const laptopBaseGeo = new THREE.BoxGeometry(0.8, 0.02, 0.6);
    const laptopMat = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.9, roughness: 0.2 });
    const laptopBase = new THREE.Mesh(laptopBaseGeo, laptopMat);
    laptopBase.position.set(0, 0.07, 0.2);
    roomGroup.add(laptopBase);

    const laptopScreenGeo = new THREE.BoxGeometry(0.8, 0.55, 0.02);
    const screenMat = new THREE.MeshBasicMaterial({ color: 0x0284c7 });
    const laptopScreen = new THREE.Mesh(laptopScreenGeo, screenMat);
    laptopScreen.position.set(0, 0.35, -0.09);
    laptopScreen.rotation.x = -0.15;
    roomGroup.add(laptopScreen);

    // 3. Floating Holographic Knowledge Octahedron (Crystal)
    const crystalGeo = new THREE.OctahedronGeometry(0.28, 0);
    const crystalMat = new THREE.MeshStandardMaterial({
      color: 0xf43f5e,
      emissive: 0xec4899,
      emissiveIntensity: 0.6,
      wireframe: false,
      roughness: 0.1,
      metalness: 0.9,
    });
    const crystal = new THREE.Mesh(crystalGeo, crystalMat);
    crystal.position.set(1.1, 0.7, -0.4);
    roomGroup.add(crystal);

    const crystalWireGeo = new THREE.OctahedronGeometry(0.32, 0);
    const crystalWireMat = new THREE.MeshBasicMaterial({ color: 0xfbcfe8, wireframe: true });
    const crystalWire = new THREE.Mesh(crystalWireGeo, crystalWireMat);
    crystalWire.position.set(1.1, 0.7, -0.4);
    roomGroup.add(crystalWire);

    // 4. Floating Academic Textbooks Stack
    const bookColors = [0x6366f1, 0x10b981, 0xf59e0b];
    bookColors.forEach((color, i) => {
      const bookGeo = new THREE.BoxGeometry(0.5, 0.08, 0.65);
      const bookMat = new THREE.MeshStandardMaterial({ color, roughness: 0.4 });
      const book = new THREE.Mesh(bookGeo, bookMat);
      book.position.set(-1.05, 0.1 + i * 0.09, -0.3 + (i % 2) * 0.04);
      book.rotation.y = (i * 0.15) - 0.1;
      roomGroup.add(book);
    });

    // 5. Coffee Mug with Steam
    const mugGeo = new THREE.CylinderGeometry(0.1, 0.08, 0.18, 16);
    const mugMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.3 });
    const mug = new THREE.Mesh(mugGeo, mugMat);
    mug.position.set(0.9, 0.15, 0.4);
    roomGroup.add(mug);

    // Floating Ambient Particles (Study stars)
    const particleCount = 45;
    const particleGeo = new THREE.BufferGeometry();
    const pos = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 4;
      pos[i * 3 + 1] = Math.random() * 2.5;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 4;
    }
    particleGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0x818cf8,
      size: 0.03,
      transparent: true,
      opacity: 0.7,
    });
    const starField = new THREE.Points(particleGeo, particleMat);
    scene.add(starField);

    // Mouse Interaction
    let mouseX = 0;
    let mouseY = 0;
    let targetRotationY = 0;
    let targetRotationX = 0;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      mouseX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouseY = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      targetRotationY = mouseX * 0.3;
      targetRotationX = mouseY * 0.15;
    };

    window.addEventListener('mousemove', handleMouseMove);

    const handleResize = () => {
      if (!container) return;
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };

    window.addEventListener('resize', handleResize);

    // Animation Loop
    let clock = new THREE.Clock();
    let animationFrameId: number;

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const time = clock.getElapsedTime();

      // Smooth camera tilt
      roomGroup.rotation.y += (targetRotationY - roomGroup.rotation.y) * 0.05;
      roomGroup.rotation.x += (targetRotationX - roomGroup.rotation.x) * 0.05;

      // Floating Crystal Animation
      crystal.position.y = 0.7 + Math.sin(time * 2.5) * 0.08;
      crystal.rotation.y = time * 1.5;
      crystal.rotation.x = Math.sin(time) * 0.5;

      crystalWire.position.y = crystal.position.y;
      crystalWire.rotation.y = -time * 1.0;

      // Pulse screen light
      screenGlow.intensity = 2.0 + Math.sin(time * 3) * 0.5;

      // Orbit stars
      starField.rotation.y = time * 0.05;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  return (
    <div className={`relative flex items-center justify-center rounded-2xl overflow-hidden glass-panel border border-indigo-500/20 ${className}`}>
      <div ref={mountRef} className="w-full h-full cursor-grab active:cursor-grabbing" />
      <div className="absolute top-3 left-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-indigo-400 bg-slate-900/80 px-3 py-1 rounded-full border border-indigo-500/30 backdrop-blur-md">
        <span className="w-2 h-2 rounded-full bg-indigo-500 animate-ping" />
        3D Interactive College Study Lab
      </div>
    </div>
  );
};
