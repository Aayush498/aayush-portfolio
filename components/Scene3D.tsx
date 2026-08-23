"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { MeshDistortMaterial, Icosahedron, Torus } from "@react-three/drei";
import * as THREE from "three";

function CyberCore({ offsetX = 0 }: { offsetX?: number }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const coreRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * 0.15;
      meshRef.current.rotation.y += delta * 0.25;
      const t = state.clock.getElapsedTime();
      meshRef.current.position.y = Math.sin(t * 0.8) * 0.2;
      meshRef.current.position.x = offsetX + (state.pointer.x * 0.3);
    }
    if (coreRef.current) {
      coreRef.current.rotation.y -= delta * 0.4;
      coreRef.current.rotation.z += delta * 0.2;
    }
  });

  return (
    <group position={[offsetX, 0, 0]}>
      {/* Outer Wireframe Distorted Hologram */}
      <Icosahedron ref={meshRef} args={[1.7, 5]} position={[0, 0, 0]}>
        <MeshDistortMaterial
          color="#00f0ff"
          attach="material"
          distort={0.4}
          speed={1.8}
          roughness={0.1}
          metalness={0.8}
          wireframe
        />
      </Icosahedron>

      {/* Inner Glowing Solid Core */}
      <Icosahedron ref={coreRef} args={[0.95, 3]} position={[0, 0, 0]}>
        <meshStandardMaterial
          color="#d4ff3f"
          emissive="#d4ff3f"
          emissiveIntensity={0.6}
          roughness={0.2}
          wireframe={false}
        />
      </Icosahedron>
    </group>
  );
}

function CyberRings({ offsetX = 0 }: { offsetX?: number }) {
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (ring1Ref.current) {
      ring1Ref.current.rotation.x = Math.sin(t * 0.5) * 0.5 + Math.PI / 3;
      ring1Ref.current.rotation.y += delta * 0.3;
      ring1Ref.current.position.x = offsetX + (state.pointer.x * 0.2);
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.x = Math.cos(t * 0.4) * 0.5 - Math.PI / 4;
      ring2Ref.current.rotation.y -= delta * 0.4;
      ring2Ref.current.position.x = offsetX + (state.pointer.x * 0.2);
    }
  });

  return (
    <group position={[offsetX, 0, 0]}>
      <Torus ref={ring1Ref} args={[2.3, 0.02, 16, 100]}>
        <meshBasicMaterial color="#00f0ff" wireframe transparent opacity={0.6} />
      </Torus>
      <Torus ref={ring2Ref} args={[2.8, 0.015, 16, 100]}>
        <meshBasicMaterial color="#d4ff3f" wireframe transparent opacity={0.5} />
      </Torus>
    </group>
  );
}

function QuantumParticles() {
  const pointsRef = useRef<THREE.Points>(null);
  const count = 600;

  const [positions, colors] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const cyan = new THREE.Color("#00f0ff");
    const lime = new THREE.Color("#d4ff3f");

    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 16;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 16;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 16;

      const mixColor = Math.random() > 0.5 ? cyan : lime;
      col[i * 3] = mixColor.r;
      col[i * 3 + 1] = mixColor.g;
      col[i * 3 + 2] = mixColor.b;
    }
    return [pos, col];
  }, [count]);

  useFrame((state, delta) => {
    if (!pointsRef.current) return;
    pointsRef.current.rotation.y += delta * 0.04;
    pointsRef.current.rotation.x = state.pointer.y * 0.05;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.025}
        sizeAttenuation
        vertexColors
        transparent
        opacity={0.65}
      />
    </points>
  );
}

export default function Scene3D({ blobOffsetX = 0 }: { blobOffsetX?: number }) {
  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 45 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.5} />
      <pointLight position={[5, 5, 5]} intensity={1.5} color="#00f0ff" />
      <pointLight position={[-5, -5, -5]} intensity={1.2} color="#d4ff3f" />
      <CyberCore offsetX={blobOffsetX} />
      <CyberRings offsetX={blobOffsetX} />
      <QuantumParticles />
    </Canvas>
  );
}
