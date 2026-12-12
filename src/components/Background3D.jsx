import { useRef, useMemo, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { MeshDistortMaterial, Sphere, Float, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

function LiquidOrb({ mouse }) {
  const meshRef = useRef();
  const ringRef = useRef();

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (meshRef.current) {
      meshRef.current.rotation.y = time * 0.14 + mouse.current.x * 0.35;
      meshRef.current.rotation.x = THREE.MathUtils.lerp(
        meshRef.current.rotation.x,
        mouse.current.y * 0.25,
        0.04
      );
      meshRef.current.rotation.z = time * 0.06;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z = -time * 0.12;
      ringRef.current.rotation.x = Math.PI / 3 + Math.sin(time * 0.4) * 0.15;
    }
  });

  return (
    <group>
      <Float speed={1.8} rotationIntensity={0.4} floatIntensity={0.6}>
        <Sphere ref={meshRef} args={[1.45, 64, 64]} scale={1.45}>
          <MeshDistortMaterial
            color="#0a192f"
            attach="material"
            distort={0.44}
            speed={1.8}
            roughness={0.18}
            metalness={0.85}
            emissive="#1d4ed8"
            emissiveIntensity={0.28}
          />
        </Sphere>
      </Float>

      {/* Subtle glowing orbital wireframe ring */}
      <mesh ref={ringRef} scale={2.55}>
        <torusGeometry args={[1, 0.008, 16, 120]} />
        <meshBasicMaterial color="#38bdf8" transparent opacity={0.18} />
      </mesh>
    </group>
  );
}

function ParticleField({ mouse }) {
  const pointsRef = useRef();
  const count = 240;

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      // Deterministic pseudo-random distribution so it stays pure
      const seed1 = Math.sin(i * 12.9898) * 43758.5453;
      const seed2 = Math.sin(i * 78.233) * 43758.5453;
      const seed3 = Math.sin(i * 39.425) * 43758.5453;
      const r1 = seed1 - Math.floor(seed1);
      const r2 = seed2 - Math.floor(seed2);
      const r3 = seed3 - Math.floor(seed3);

      arr[i * 3] = (r1 - 0.5) * 18;
      arr[i * 3 + 1] = (r2 - 0.5) * 14;
      arr[i * 3 + 2] = (r3 - 0.5) * 10 - 2;
    }
    return arr;
  }, []);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (pointsRef.current) {
      pointsRef.current.rotation.y = time * 0.025 + mouse.current.x * 0.08;
      pointsRef.current.rotation.x = mouse.current.y * 0.06;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.045}
        color="#60a5fa"
        transparent
        opacity={0.55}
        sizeAttenuation
      />
    </points>
  );
}

export default function Background3D() {
  const mouse = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: 0,
        pointerEvents: 'none',
        background: 'radial-gradient(circle at 50% 45%, #091022 0%, #030306 70%, #010103 100%)',
      }}
    >
      <Canvas camera={{ position: [0, 0, 5.2], fov: 55 }} dpr={[1, 1.5]}>
        <ambientLight intensity={0.6} />
        <directionalLight position={[10, 10, 10]} intensity={1.2} color="#3b82f6" />
        <directionalLight position={[-10, -10, -10]} intensity={0.6} color="#06b6d4" />
        <pointLight position={[0, 4, 2]} intensity={0.8} color="#8b5cf6" />
        <LiquidOrb mouse={mouse} />
        <ParticleField mouse={mouse} />
        <Sparkles count={45} scale={10} size={1.8} speed={0.35} opacity={0.4} color="#38bdf8" />
      </Canvas>
    </div>
  );
}
