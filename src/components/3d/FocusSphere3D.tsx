import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface FocusSphere3DProps {
  isActive: boolean;
  isBreak: boolean;
  progress: number; // 0 to 1
  className?: string;
}

export const FocusSphere3D: React.FC<FocusSphere3DProps> = ({
  isActive,
  isBreak,
  progress,
  className = 'w-48 h-48 sm:w-60 sm:h-60',
}) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const activeRef = useRef(isActive);
  const breakRef = useRef(isBreak);
  const progressRef = useRef(progress);

  activeRef.current = isActive;
  breakRef.current = isBreak;
  progressRef.current = progress;

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, container.clientWidth / container.clientHeight, 0.1, 100);
    camera.position.z = 3.6;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Master Group
    const coreGroup = new THREE.Group();
    scene.add(coreGroup);

    // Inner Icosahedron Core
    const coreGeo = new THREE.IcosahedronGeometry(0.85, 1);
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0x6366f1,
      wireframe: true,
      roughness: 0.1,
      metalness: 0.9,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    coreGroup.add(coreMesh);

    // Inner Glow Sphere
    const innerSphereGeo = new THREE.SphereGeometry(0.65, 24, 24);
    const innerSphereMat = new THREE.MeshBasicMaterial({
      color: 0x818cf8,
      transparent: true,
      opacity: 0.35,
    });
    const innerSphere = new THREE.Mesh(innerSphereGeo, innerSphereMat);
    coreGroup.add(innerSphere);

    // Orbit Ring 1
    const ring1Geo = new THREE.TorusGeometry(1.25, 0.02, 16, 64);
    const ring1Mat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
    const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
    ring1.rotation.x = Math.PI / 3;
    scene.add(ring1);

    // Orbit Ring 2
    const ring2Geo = new THREE.TorusGeometry(1.35, 0.02, 16, 64);
    const ring2Mat = new THREE.MeshBasicMaterial({ color: 0xec4899 });
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2.rotation.y = Math.PI / 3;
    ring2.rotation.x = -Math.PI / 6;
    scene.add(ring2);

    // Orbiting Electron Satellite
    const satGeo = new THREE.SphereGeometry(0.08, 16, 16);
    const satMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
    const satMesh = new THREE.Mesh(satGeo, satMat);
    scene.add(satMesh);

    // Lighting
    const pointLight = new THREE.PointLight(0x818cf8, 3, 10);
    scene.add(pointLight);

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.7);
    scene.add(ambientLight);

    let clock = new THREE.Clock();
    let animationFrameId: number;

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const time = clock.getElapsedTime();
      const speed = activeRef.current ? 1.8 : 0.6;

      // Color shifts according to study or break
      if (breakRef.current) {
        coreMat.color.setHex(0x10b981); // Emerald green for breaks
        innerSphereMat.color.setHex(0x34d399);
        pointLight.color.setHex(0x10b981);
      } else {
        coreMat.color.setHex(0x6366f1); // Indigo for study focus
        innerSphereMat.color.setHex(0x818cf8);
        pointLight.color.setHex(0x6366f1);
      }

      // Rotation
      coreMesh.rotation.x = time * 0.4 * speed;
      coreMesh.rotation.y = time * 0.6 * speed;

      ring1.rotation.z = time * 0.8 * speed;
      ring2.rotation.z = -time * 0.7 * speed;

      // Electron orbit along Ring 1
      const satAngle = time * 1.5 * speed;
      satMesh.position.x = Math.cos(satAngle) * 1.25;
      satMesh.position.y = Math.sin(satAngle) * 1.25 * Math.sin(Math.PI / 3);
      satMesh.position.z = Math.sin(satAngle) * 1.25 * Math.cos(Math.PI / 3);

      // Pulse size with breathing cycle
      const pulse = Math.sin(time * 2) * 0.06 + 1;
      coreGroup.scale.set(pulse, pulse, pulse);

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      if (!container) return;
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <div ref={mountRef} className="w-full h-full" />
    </div>
  );
};
