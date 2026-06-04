import React, { useRef, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

// Custom Shader interface structure
interface FluidShaderMaterial extends THREE.ShaderMaterial {
  uniforms: {
    uTime: { value: number };
    uMouse: { value: THREE.Vector2 };
  };
}

// Shader Source definitions
const vertexShader = `
  uniform float uTime;
  uniform vec2 uMouse;
  varying vec2 vUv;
  varying float vElevation;

  // Simple 2D Pseudo-Random Noise generator
  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }
  
  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i + vec2(0.0,0.0)), hash(i + vec2(1.0,0.0)), u.x),
               mix(hash(i + vec2(0.0,1.0)), hash(i + vec2(1.0,1.0)), u.x), u.y);
  }

  void main() {
    vUv = uv;
    vec4 modelPosition = modelMatrix * vec4(position, 1.0);
    
    // Normalized distance from position to localized cursor action
    float d = distance(modelPosition.xy * 0.015, uMouse * 1.5);
    float mouseForce = smoothstep(1.8, 0.0, d);
    
    // Fluid underlying math waves represent neural fields
    float waveX = sin(modelPosition.x * 0.04 + uTime * 0.7) * 5.0;
    float waveY = cos(modelPosition.y * 0.03 + uTime * 0.5) * 4.0;
    
    // Simplex style noise displacement
    float noiseLayer = noise(modelPosition.xy * 0.05 + vec2(uTime * 0.15)) * 5.0;
    
    // Mouse dip ripple
    float mouseInfluence = mouseForce * sin(d * 5.0 - uTime * 3.5) * 10.0;
    
    modelPosition.z += waveX + waveY + noiseLayer + mouseInfluence;
    vElevation = modelPosition.z;
    
    vec4 viewPosition = viewMatrix * modelPosition;
    vec4 projectionPosition = projectionMatrix * viewPosition;
    gl_Position = projectionPosition;
  }
`;

const fragmentShader = `
  varying vec2 vUv;
  varying float vElevation;
  uniform float uTime;

  void main() {
    // Drive fine-tuned color transitions spanning brand ivory palette
    float normElev = (vElevation + 12.0) / 26.0;
    normElev = clamp(normElev, 0.0, 1.0);
    
    vec3 colorLow = vec3(0.98, 0.98, 0.96);  // Deep pristine ivory (#fbfaf6)
    vec3 colorMid = vec3(0.92, 0.90, 0.86);  // Warm clay slate (#eae6e1)
    vec3 colorHigh = vec3(0.55, 0.48, 0.40); // Subtle accent gold-sand (#8c7a65)
    
    vec3 mixedColor = mix(colorLow, colorMid, normElev * 1.5);
    mixedColor = mix(mixedColor, colorHigh, smoothstep(0.4, 1.0, normElev));
    
    // Grid lines for statistical wireframe motif
    float linePatternX = step(0.98, fract(vUv.x * 24.0));
    float linePatternY = step(0.98, fract(vUv.y * 24.0));
    vec3 gridOverlay = vec3(linePatternX + linePatternY) * 0.06;
    
    mixedColor += gridOverlay;
    
    // Smoothly fade edges to fit bounds inside modern layout frames
    float borderAlpha = smoothstep(0.0, 0.15, vUv.x) * smoothstep(1.0, 0.85, vUv.x) *
                        smoothstep(0.0, 0.15, vUv.y) * smoothstep(1.0, 0.85, vUv.y);
                        
    gl_FragColor = vec4(mixedColor, borderAlpha * 0.5);
  }
`;

// Separate Canvas Child to make full use of useFrame
function FluidMeshChild() {
  const meshRef = useRef<THREE.Mesh>(null);
  const materialRef = useRef<FluidShaderMaterial>(null);
  const { size } = useThree();
  
  // Track continuous mouse movement vectors smoothly
  const mouseRef = useRef<THREE.Vector2>(new THREE.Vector2(0, 0));

  useEffect(() => {
    const handleGlobalMouseMove = (e: MouseEvent) => {
      // Normalize coordinate metrics
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = -(e.clientY / window.innerHeight) * 2 + 1;
      mouseRef.current.set(nx, ny);
    };

    window.addEventListener('mousemove', handleGlobalMouseMove);
    return () => window.removeEventListener('mousemove', handleGlobalMouseMove);
  }, []);

  useFrame((state) => {
    if (materialRef.current) {
      // Advance uniform animation elapsed time
      materialRef.current.uniforms.uTime.value = state.clock.getElapsedTime();
      
      // Interpolate mouse coordinates smoothly (easing) for realistic drag fluidity
      const uniforms = materialRef.current.uniforms;
      uniforms.uMouse.value.x += (mouseRef.current.x - uniforms.uMouse.value.x) * 0.05;
      uniforms.uMouse.value.y += (mouseRef.current.y - uniforms.uMouse.value.y) * 0.05;
    }
    
    if (meshRef.current) {
      // Slight atmospheric rotation matching viewport physics
      meshRef.current.rotation.z = Math.sin(state.clock.getElapsedTime() * 0.08) * 0.03;
    }
  });

  return (
    <mesh ref={meshRef} position={[0, 0, -20]} rotation={[-0.4, 0.1, 0.1]}>
      {/* High-definition plane segmentation to capture elegant wave curves */}
      <planeGeometry args={[180, 100, 100, 100]} />
      <shaderMaterial
        ref={materialRef}
        fragmentShader={fragmentShader}
        vertexShader={vertexShader}
        transparent={true}
        depthWrite={false}
        uniforms={{
          uTime: { value: 0 },
          uMouse: { value: new THREE.Vector2(0, 0) }
        }}
      />
    </mesh>
  );
}

export function HeroFluidMesh() {
  return (
    <div className="absolute inset-0 w-full h-full pointer-events-none -z-10 select-none overflow-hidden">
      <Canvas
        camera={{ position: [0, 0, 50], fov: 65 }}
        gl={{ antialias: true, alpha: true }}
        id="hero-fluid-canvas"
        style={{ width: '100%', height: '100%' }}
      >
        <FluidMeshChild />
      </Canvas>
    </div>
  );
}
