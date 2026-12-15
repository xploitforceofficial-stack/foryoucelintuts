"use client";

import React, { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

function LowPolyRose({
  position,
  scale = 1,
  color = "#D9A0A7",
  innerColor = "#814C5A",
}: {
  position: [number, number, number];
  scale?: number;
  color?: string;
  innerColor?: string;
}) {
  const ref = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (ref.current) {
      const t = state.clock.getElapsedTime();
      ref.current.rotation.z = Math.sin(t * 0.6 + position[0]) * 0.06;
    }
  });

  return (
    <group ref={ref} position={position} scale={scale}>
      <mesh>
        <dodecahedronGeometry args={[0.16, 0]} />
        <meshStandardMaterial color={color} roughness={0.62} />
      </mesh>
      <mesh position={[0, 0.03, 0.05]} scale={0.65}>
        <dodecahedronGeometry args={[0.14, 0]} />
        <meshStandardMaterial color={innerColor} roughness={0.5} />
      </mesh>
    </group>
  );
}

export function Garden3D() {
  const groupRef = useRef<THREE.Group>(null);
  const petalsRef = useRef<THREE.Points>(null);

  const petalPositions = useMemo(() => {
    const count = 48;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 6.5;
      positions[i * 3 + 1] = (Math.random() - 0.2) * 4.5;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 3.5;
    }
    return positions;
  }, []);

  const archFlowers = useMemo(
    () => [
      { pos: [-1.42, 0.3, 0.12] as [number, number, number], s: 1.05, c: "#D9A0A7", ic: "#814C5A" },
      { pos: [-1.35, 0.85, 0.14] as [number, number, number], s: 0.9, c: "#FFFFFF", ic: "#F4DCE1" },
      { pos: [-1.05, 1.35, 0.15] as [number, number, number], s: 1.1, c: "#F4DCE1", ic: "#D9A0A7" },
      { pos: [-0.55, 1.68, 0.16] as [number, number, number], s: 0.95, c: "#FFFFFF", ic: "#E8D5B5" },
      { pos: [0, 1.82, 0.16] as [number, number, number], s: 1.2, c: "#D9A0A7", ic: "#814C5A" },
      { pos: [0.55, 1.68, 0.16] as [number, number, number], s: 0.95, c: "#FFFFFF", ic: "#E8D5B5" },
      { pos: [1.05, 1.35, 0.15] as [number, number, number], s: 1.1, c: "#F4DCE1", ic: "#D9A0A7" },
      { pos: [1.35, 0.85, 0.14] as [number, number, number], s: 0.9, c: "#FFFFFF", ic: "#F4DCE1" },
      { pos: [1.42, 0.3, 0.12] as [number, number, number], s: 1.05, c: "#D9A0A7", ic: "#814C5A" },
    ],
    []
  );

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(t * 0.25) * 0.08;
    }
    if (petalsRef.current) {
      const attr = petalsRef.current.geometry.attributes
        .position as THREE.BufferAttribute;
      for (let i = 0; i < attr.count; i++) {
        let y = attr.getY(i) - delta * 0.32;
        const x = attr.getX(i) + Math.sin(t + i) * delta * 0.12;
        if (y < -1.8) y = 2.6;
        attr.setXY(i, x, y);
      }
      attr.needsUpdate = true;
    }
  });

  return (
    <>
      <ambientLight intensity={1.15} color="#FFF9F2" />
      <directionalLight position={[4, 5, 4]} intensity={1.4} color="#FFE9C9" />
      <pointLight position={[0, 1.2, 2.5]} intensity={0.85} color="#F4DCE1" />

      <group ref={groupRef} position={[0, -0.55, 0]}>
        {/* Champagne gold curved arch */}
        <mesh position={[0, 0.4, 0]}>
          <torusGeometry args={[1.45, 0.045, 12, 48, Math.PI]} />
          <meshStandardMaterial color="#B99A68" roughness={0.28} metalness={0.72} />
        </mesh>

        {/* Left & right arch pillars */}
        <mesh position={[-1.45, -0.45, 0]}>
          <cylinderGeometry args={[0.045, 0.05, 1.7, 12]} />
          <meshStandardMaterial color="#B99A68" roughness={0.28} metalness={0.72} />
        </mesh>
        <mesh position={[1.45, -0.45, 0]}>
          <cylinderGeometry args={[0.045, 0.05, 1.7, 12]} />
          <meshStandardMaterial color="#B99A68" roughness={0.28} metalness={0.72} />
        </mesh>

        {/* Floral clusters */}
        {archFlowers.map((f, idx) => (
          <LowPolyRose
            key={idx}
            position={f.pos}
            scale={f.s}
            color={f.c}
            innerColor={f.ic}
          />
        ))}
      </group>

      {/* Warm drifting petals / sunlight motes */}
      <points ref={petalsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[petalPositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.075}
          color="#F4DCE1"
          transparent
          opacity={0.85}
          sizeAttenuation
        />
      </points>
    </>
  );
}
