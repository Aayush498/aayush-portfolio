"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { MeshDistortMaterial, Icosahedron } from "@react-three/drei";
import * as THREE from "three";

function DistortedBlob({ offsetX = 0 }: { offsetX?: number }) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.x += delta * 0.12;
    meshRef.current.rotation.y += delta * 0.18;
    const t = state.clock.getElapsedTime();
    meshRef.current.position.y = Math.sin(t * 0.6) * 0.15;
    meshRef.current.position.x = offsetX;
  });

  return (
    <Icosahedron ref={meshRef} args={[1.7, 6]} position={[offsetX, 0, 0]}>
      <MeshDistortMaterial
        color="#d4ff3f"
        attach="material"
        distort={0.45}
        speed={1.6}
        roughness={0.15}
        metalness={0.3}
        wireframe
      />
    </Icosahedron>
  );
}

function Particles() {
  const pointsRef = useRef<THREE.Points>(null);
  const count = 400;
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 12;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 12;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 12;
  }

  useFrame((_, delta) => {
    if (!pointsRef.current) return;
    pointsRef.current.rotation.y += delta * 0.03;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color="#f2f2f0" size={0.02} sizeAttenuation transparent opacity={0.5} />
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
      <ambientLight intensity={0.6} />
      <pointLight position={[5, 5, 5]} intensity={1.2} color="#d4ff3f" />
      <DistortedBlob offsetX={blobOffsetX} />
      <Particles />
    </Canvas>
  );
}
