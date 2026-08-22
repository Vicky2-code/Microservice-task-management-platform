import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export type BotMode = 'idle' | 'typing_email' | 'typing_password' | 'success' | 'studying' | 'celebrating';

interface StudyBot3DProps {
  mode?: BotMode;
  className?: string;
  interactive?: boolean;
}

export const StudyBot3D: React.FC<StudyBot3DProps> = ({
  mode = 'idle',
  className = 'w-full h-full min-h-[320px]',
  interactive = true,
}) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const modeRef = useRef<BotMode>(mode);
  modeRef.current = mode;

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Scene, Camera, Renderer
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, container.clientWidth / container.clientHeight, 0.1, 1000);
    camera.position.set(0, 0.4, 4.2);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0x818cf8, 2.5); // Indigo light
    dirLight.position.set(5, 8, 5);
    scene.add(dirLight);

    const accentLight = new THREE.PointLight(0xc084fc, 3, 10); // Purple point light
    accentLight.position.set(-4, -2, 3);
    scene.add(accentLight);

    const eyeGlowLight = new THREE.PointLight(0x38bdf8, 2, 5); // Cyan eye glow
    eyeGlowLight.position.set(0, 0.6, 1.2);
    scene.add(eyeGlowLight);

    // Robot Master Group
    const robotGroup = new THREE.Group();
    scene.add(robotGroup);

    // Materials
    const bodyMaterial = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      metalness: 0.85,
      roughness: 0.2,
    });

    const whitePlateMaterial = new THREE.MeshStandardMaterial({
      color: 0xf8fafc,
      metalness: 0.4,
      roughness: 0.25,
    });

    const visorMaterial = new THREE.MeshStandardMaterial({
      color: 0x0284c7,
      emissive: 0x0284c7,
      emissiveIntensity: 0.9,
      roughness: 0.1,
      metalness: 0.9,
    });

    const eyeGlowMaterial = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
    });

    const goldAccentMaterial = new THREE.MeshStandardMaterial({
      color: 0xf59e0b,
      metalness: 0.9,
      roughness: 0.15,
    });

    // 1. Robot Head Group
    const headGroup = new THREE.Group();
    headGroup.position.set(0, 0.65, 0);

    // Head Base (Rounded Box / Sphere combo)
    const headGeometry = new THREE.SphereGeometry(0.55, 32, 32);
    headGeometry.scale(1.15, 0.95, 1);
    const headMesh = new THREE.Mesh(headGeometry, whitePlateMaterial);
    headGroup.add(headMesh);

    // Dark Visor Face Screen
    const visorGeo = new THREE.CylinderGeometry(0.5, 0.48, 0.35, 32, 1, false, 0, Math.PI);
    visorGeo.rotateY(Math.PI / 2);
    const visorMesh = new THREE.Mesh(visorGeo, visorMaterial);
    visorMesh.position.set(0, 0.02, 0.22);
    headGroup.add(visorMesh);

    // Left Eye
    const eyeGeo = new THREE.CapsuleGeometry(0.06, 0.12, 16, 16);
    const leftEye = new THREE.Mesh(eyeGeo, eyeGlowMaterial);
    leftEye.rotation.z = Math.PI / 2;
    leftEye.position.set(-0.18, 0.05, 0.52);
    headGroup.add(leftEye);

    // Right Eye
    const rightEye = new THREE.Mesh(eyeGeo, eyeGlowMaterial);
    rightEye.rotation.z = Math.PI / 2;
    rightEye.position.set(0.18, 0.05, 0.52);
    headGroup.add(rightEye);

    // Privacy Blindfolds / Visor Shield (For Password mode)
    const shieldGeo = new THREE.BoxGeometry(0.65, 0.25, 0.08);
    const shieldMaterial = new THREE.MeshStandardMaterial({
      color: 0x6366f1,
      metalness: 0.8,
      roughness: 0.2,
      emissive: 0x4338ca,
      emissiveIntensity: 0.5,
    });
    const privacyShield = new THREE.Mesh(shieldGeo, shieldMaterial);
    privacyShield.position.set(0, 0.05, 0.54);
    privacyShield.visible = false;
    headGroup.add(privacyShield);

    // Antennas / Ear Pods
    const earGeo = new THREE.CylinderGeometry(0.12, 0.12, 0.1, 16);
    earGeo.rotateZ(Math.PI / 2);

    const leftEar = new THREE.Mesh(earGeo, bodyMaterial);
    leftEar.position.set(-0.62, 0.05, 0);
    headGroup.add(leftEar);

    const rightEar = new THREE.Mesh(earGeo, bodyMaterial);
    rightEar.position.set(0.62, 0.05, 0);
    headGroup.add(rightEar);

    // Top Halo / Scholar Cap Antenna
    const haloGeo = new THREE.TorusGeometry(0.28, 0.03, 16, 32);
    haloGeo.rotateX(Math.PI / 2);
    const haloMesh = new THREE.Mesh(haloGeo, goldAccentMaterial);
    haloMesh.position.set(0, 0.65, 0);
    headGroup.add(haloMesh);

    robotGroup.add(headGroup);

    // 2. Robot Body (Floating Torso)
    const torsoGroup = new THREE.Group();
    torsoGroup.position.set(0, -0.25, 0);

    const bodyGeo = new THREE.ConeGeometry(0.48, 0.7, 32);
    bodyGeo.rotateX(Math.PI);
    const bodyMesh = new THREE.Mesh(bodyGeo, whitePlateMaterial);
    torsoGroup.add(bodyMesh);

    // Glowing Core Reactor (Arc Reactor)
    const coreGeo = new THREE.CylinderGeometry(0.12, 0.12, 0.06, 24);
    coreGeo.rotateX(Math.PI / 2);
    const coreMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    coreMesh.position.set(0, 0.08, 0.32);
    torsoGroup.add(coreMesh);

    // Anti-Gravity Levitation Energy Rings
    const ring1Geo = new THREE.TorusGeometry(0.45, 0.025, 16, 32);
    ring1Geo.rotateX(Math.PI / 2);
    const ringMat = new THREE.MeshStandardMaterial({
      color: 0x818cf8,
      emissive: 0x6366f1,
      emissiveIntensity: 0.8,
    });
    const levRing1 = new THREE.Mesh(ring1Geo, ringMat);
    levRing1.position.set(0, -0.42, 0);
    torsoGroup.add(levRing1);

    const ring2Geo = new THREE.TorusGeometry(0.3, 0.02, 16, 32);
    ring2Geo.rotateX(Math.PI / 2);
    const levRing2 = new THREE.Mesh(ring2Geo, ringMat);
    levRing2.position.set(0, -0.58, 0);
    torsoGroup.add(levRing2);

    // Floating Robotic Hands
    const handGeo = new THREE.SphereGeometry(0.1, 16, 16);
    const leftHand = new THREE.Mesh(handGeo, whitePlateMaterial);
    leftHand.position.set(-0.65, 0.05, 0.1);
    torsoGroup.add(leftHand);

    const rightHand = new THREE.Mesh(handGeo, whitePlateMaterial);
    rightHand.position.set(0.65, 0.05, 0.1);
    torsoGroup.add(rightHand);

    // Floating Graduation Book / Data Tablet (Rotates around bot)
    const bookGeo = new THREE.BoxGeometry(0.32, 0.42, 0.06);
    const bookMat = new THREE.MeshStandardMaterial({
      color: 0x4f46e5,
      metalness: 0.3,
      roughness: 0.4,
    });
    const bookMesh = new THREE.Mesh(bookGeo, bookMat);
    bookMesh.position.set(0.75, 0.35, 0.2);
    bookMesh.rotation.set(0.3, -0.4, 0.2);
    robotGroup.add(bookMesh);

    robotGroup.add(torsoGroup);

    // Background Orbiting Floating Particles
    const particleCount = 80;
    const particleGeometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount; i++) {
      const radius = 1.6 + Math.random() * 1.8;
      const theta = Math.random() * Math.PI * 2;
      const phi = (Math.random() - 0.5) * Math.PI;

      positions[i * 3] = radius * Math.cos(theta) * Math.cos(phi);
      positions[i * 3 + 1] = radius * Math.sin(phi);
      positions[i * 3 + 2] = radius * Math.sin(theta) * Math.cos(phi);

      // Gradient indigo & cyan colors
      colors[i * 3] = 0.4 + Math.random() * 0.4;
      colors[i * 3 + 1] = 0.6 + Math.random() * 0.4;
      colors[i * 3 + 2] = 1.0;
    }

    particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const particleMaterial = new THREE.PointsMaterial({
      size: 0.04,
      vertexColors: true,
      transparent: true,
      opacity: 0.8,
    });

    const particles = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particles);

    // Mouse Tracking state
    const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };

    const handleMouseMove = (event: MouseEvent) => {
      if (!interactive) return;
      const rect = container.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      const y = -(((event.clientY - rect.top) / rect.height) * 2 - 1);
      mouse.targetX = x;
      mouse.targetY = y;
    };

    window.addEventListener('mousemove', handleMouseMove);

    // Handle Click: Interactive spin
    let spinVelocity = 0;
    const handleClick = () => {
      spinVelocity = 0.25;
    };
    container.addEventListener('click', handleClick);

    // Resize Handler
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
      const elapsedTime = clock.getElapsedTime();
      const currentMode = modeRef.current;

      // Smooth mouse follow
      mouse.x += (mouse.targetX - mouse.x) * 0.08;
      mouse.y += (mouse.targetY - mouse.y) * 0.08;

      // Floating Bobbing Effect
      robotGroup.position.y = Math.sin(elapsedTime * 2.2) * 0.08;

      // Anti-gravity rings rotation
      levRing1.rotation.z = elapsedTime * 1.5;
      levRing2.rotation.z = -elapsedTime * 2.0;

      // Orbiting particles rotation
      particles.rotation.y = elapsedTime * 0.15;
      particles.rotation.x = Math.sin(elapsedTime * 0.2) * 0.1;

      // Floating Book orbit
      bookMesh.position.x = Math.cos(elapsedTime * 1.2) * 0.8;
      bookMesh.position.z = Math.sin(elapsedTime * 1.2) * 0.4 + 0.2;
      bookMesh.rotation.y = elapsedTime * 1.2;

      // Apply Click Spin
      if (spinVelocity > 0.001) {
        robotGroup.rotation.y += spinVelocity;
        spinVelocity *= 0.92;
      } else {
        spinVelocity = 0;
      }

      // Mode-specific animations
      if (currentMode === 'typing_password') {
        // Shield eyes mode
        privacyShield.visible = true;
        leftEye.visible = false;
        rightEye.visible = false;
        headGroup.rotation.x = 0.2; // Look down shyly
        headGroup.rotation.y = Math.sin(elapsedTime * 4) * 0.15; // Shaking head slightly
        visorMaterial.emissive.setHex(0x4f46e5);
      } else {
        privacyShield.visible = false;
        leftEye.visible = true;
        rightEye.visible = true;

        if (currentMode === 'typing_email') {
          // Look down directly at the input form
          headGroup.rotation.x = 0.25;
          headGroup.rotation.y = mouse.x * 0.3;
          eyeGlowMaterial.color.setHex(0x38bdf8);
        } else if (currentMode === 'success' || currentMode === 'celebrating') {
          // Celebrating: rapid spin, rainbow glow
          robotGroup.rotation.y += 0.08;
          headGroup.position.y = 0.65 + Math.abs(Math.sin(elapsedTime * 8)) * 0.1;
          eyeGlowMaterial.color.setHex(0x10b981); // Emerald green
          visorMaterial.emissive.setHex(0x10b981);
        } else if (currentMode === 'studying') {
          // Deep focus: steady pulsing glow
          headGroup.rotation.x = Math.sin(elapsedTime) * 0.05 + 0.1;
          headGroup.rotation.y = mouse.x * 0.4;
          eyeGlowMaterial.color.setHex(0xa855f7); // Purple focus
          visorMaterial.emissive.setHex(0x9333ea);
        } else {
          // Normal Idle: follow mouse
          headGroup.rotation.y = mouse.x * 0.65;
          headGroup.rotation.x = -mouse.y * 0.45;
          robotGroup.rotation.y = mouse.x * 0.2;
          eyeGlowMaterial.color.setHex(0x38bdf8);
          visorMaterial.emissive.setHex(0x0284c7);

          // Subtle eye blink
          const blink = Math.sin(elapsedTime * 0.8);
          if (blink > 0.97) {
            leftEye.scale.y = 0.1;
            rightEye.scale.y = 0.1;
          } else {
            leftEye.scale.y = 1.0;
            rightEye.scale.y = 1.0;
          }
        }
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      container.removeEventListener('click', handleClick);
      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, [interactive]);

  return (
    <div className={`relative flex items-center justify-center select-none ${className}`}>
      <div ref={mountRef} className="w-full h-full cursor-grab active:cursor-grabbing" />
      {interactive && (
        <div className="absolute bottom-2 text-xs text-slate-400/70 pointer-events-none flex items-center gap-1.5 bg-slate-900/60 px-3 py-1 rounded-full border border-slate-700/40 backdrop-blur-sm">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>Interactive 3D Study Companion (Click to spin & move mouse)</span>
        </div>
      )}
    </div>
  );
};
