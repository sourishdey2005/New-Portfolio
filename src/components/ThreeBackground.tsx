import React, { useRef, useMemo, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { ScrollControls, useScroll } from '@react-three/drei';
import * as THREE from 'three';

function AnimatedGridParticles() {
  const pointsRef = useRef<THREE.Points>(null);
  const scroll = useScroll();
  const mouse = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const { positions, count, cols, rows } = useMemo(() => {
    const cols = 50;
    const rows = 50;
    const count = cols * rows;
    const positions = new Float32Array(count * 3);
    const spacing = 9;
    const halfWidth = (cols * spacing) / 2;
    const halfHeight = (rows * spacing) / 2;

    let index = 0;
    for (let i = 0; i < cols; i++) {
      for (let j = 0; j < rows; j++) {
        const x = i * spacing - halfWidth;
        const z = j * spacing - halfHeight;
        positions[index * 3] = x;
        positions[index * 3 + 1] = 0;
        positions[index * 3 + 2] = z;
        index++;
      }
    }
    return { positions, count, cols, rows };
  }, []);

  const canvasTexture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 16;
    canvas.height = 16;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      const gradient = ctx.createRadialGradient(8, 8, 0, 8, 8, 8);
      gradient.addColorStop(0, 'rgba(30, 41, 59, 0.4)');
      gradient.addColorStop(0.3, 'rgba(100, 116, 139, 0.12)');
      gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, 16, 16);
    }
    return new THREE.CanvasTexture(canvas);
  }, []);

  useFrame((state) => {
    if (!pointsRef.current) return;

    // Get smooth scroll fraction from ScrollControls
    const scrollOffset = scroll.offset;
    const time = state.clock.getElapsedTime();

    const geo = pointsRef.current.geometry;
    const posAttr = geo.getAttribute('position') as THREE.BufferAttribute;
    const posArr = posAttr.array as Float32Array;

    const spacing = 9;
    const halfWidth = (cols * spacing) / 2;
    const halfHeight = (rows * spacing) / 2;

    let index = 0;
    for (let i = 0; i < cols; i++) {
      for (let j = 0; j < rows; j++) {
        const x = i * spacing - halfWidth;
        const z = j * spacing - halfHeight;

        // Base Gaussian and sinusoidal mathematical grids
        const d = Math.sqrt(x * x + z * z);
        const wave = Math.sin(d * 0.04 - time * 0.7) * 10;
        
        // Scroll-driven elevation shift representing spatial field expansions
        const scrollWave = Math.sin(d * 0.025 + scrollOffset * 6.5) * 16;

        // Mouse hover interaction representing attractive gravity wells
        const targetWorldX = mouse.current.x * 110;
        const targetWorldZ = -mouse.current.y * 110;
        const mouseDist = Math.sqrt((x - targetWorldX) ** 2 + (z - targetWorldZ) ** 2);
        const gravityDecay = Math.max(0, 1 - mouseDist / 80);
        const interactionHeight = gravityDecay * Math.sin(mouseDist * 0.12 - time * 3.5) * 12;

        posArr[index * 3 + 1] = wave + scrollWave + interactionHeight;
        index++;
      }
    }
    posAttr.needsUpdate = true;

    // Parallax scene adjustments matching user context with dynamic rotation and scaling
    pointsRef.current.rotation.x = scrollOffset * 0.45;
    pointsRef.current.rotation.y = time * 0.02 + scrollOffset * 0.85;
    pointsRef.current.rotation.z = scrollOffset * 0.25;

    // Dynamic scale oscillation & contraction matching scroll progression
    const pulseScale = 1.0 - (scrollOffset * 0.35);
    pointsRef.current.scale.set(pulseScale, pulseScale, pulseScale);

    // Multi-dimensional fly-over flight controls
    state.camera.position.y = 80 - scrollOffset * 50;
    state.camera.position.z = 240 - scrollOffset * 45;
    state.camera.lookAt(0, -scrollOffset * 25, 0);
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={4.2}
        map={canvasTexture}
        transparent={true}
        depthWrite={false}
        blending={THREE.NormalBlending}
      />
    </points>
  );
}

export function ThreeBackground() {
  return (
    <div className="absolute top-0 left-0 w-full h-full -z-10 pointer-events-none select-none overflow-hidden bg-[#fbfaf6]">
      <Canvas
        camera={{ position: [0, 80, 240], fov: 60 }}
        gl={{ antialias: true, alpha: true }}
        style={{ width: '100%', height: '100%' }}
      >
        <ScrollControls pages={3} damping={0.25} style={{ pointerEvents: 'none' }}>
          <AnimatedGridParticles />
        </ScrollControls>
      </Canvas>
    </div>
  );
}
