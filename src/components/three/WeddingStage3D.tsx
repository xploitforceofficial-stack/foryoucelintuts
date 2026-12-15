"use client";

import React, { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface WeddingStage3DProps {
  celebrating?: boolean;
  warmMode?: boolean;
}

function RoseCluster({
  position,
  scale = 1,
  bloomDelay = 0,
  variant = "rose",
}: {
  position: [number, number, number];
  scale?: number;
  bloomDelay?: number;
  variant?: "rose" | "peony" | "babysbreath";
}) {
  const ref = useRef<THREE.Group>(null);
  const age = useRef(0);

  useFrame((state, delta) => {
    age.current += delta;
    if (!ref.current) return;
    const t = Math.max(0, age.current - bloomDelay);
    const bloom = THREE.MathUtils.clamp(t * 1.4, 0.01, 1);
    const eased = 1 - Math.pow(1 - bloom, 3);
    ref.current.scale.setScalar(scale * eased);
    ref.current.rotation.z =
      Math.sin(state.clock.getElapsedTime() * 0.7 + position[0]) * 0.05;
  });

  if (variant === "babysbreath") {
    return (
      <group ref={ref} position={position}>
        <mesh position={[0, 0, 0]}>
          <icosahedronGeometry args={[0.06, 0]} />
          <meshStandardMaterial color="#FFFFFF" roughness={0.4} />
        </mesh>
        <mesh position={[0.09, 0.06, 0.02]}>
          <icosahedronGeometry args={[0.045, 0]} />
          <meshStandardMaterial color="#FFF9F2" roughness={0.4} />
        </mesh>
        <mesh position={[-0.08, 0.05, 0.03]}>
          <icosahedronGeometry args={[0.045, 0]} />
          <meshStandardMaterial color="#FFFFFF" roughness={0.4} />
        </mesh>
      </group>
    );
  }

  const outer = variant === "peony" ? "#FFFFFF" : "#D9A0A7";
  const inner = variant === "peony" ? "#F4DCE1" : "#814C5A";

  return (
    <group ref={ref} position={position}>
      <mesh>
        <dodecahedronGeometry args={[0.17, 0]} />
        <meshStandardMaterial color={outer} roughness={0.55} />
      </mesh>
      <mesh position={[0, 0.02, 0.06]} scale={0.62}>
        <dodecahedronGeometry args={[0.15, 0]} />
        <meshStandardMaterial color={inner} roughness={0.42} />
      </mesh>
    </group>
  );
}

export function WeddingStage3D({
  celebrating = false,
  warmMode = false,
}: WeddingStage3DProps) {
  const stageRef = useRef<THREE.Group>(null);
  const heartRef = useRef<THREE.Mesh>(null);
  const ringsRef = useRef<THREE.Group>(null);
  const petalsRef = useRef<THREE.Points>(null);
  const goldDustRef = useRef<THREE.Points>(null);

  const heartGeometry = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(0, -0.26);
    shape.bezierCurveTo(0.03, -0.26, 0.3, -0.06, 0.3, 0.13);
    shape.bezierCurveTo(0.3, 0.28, 0.12, 0.33, 0, 0.19);
    shape.bezierCurveTo(-0.12, 0.33, -0.3, 0.28, -0.3, 0.13);
    shape.bezierCurveTo(-0.3, -0.06, -0.03, -0.26, 0, -0.26);

    return new THREE.ExtrudeGeometry(shape, {
      depth: 0.09,
      bevelEnabled: true,
      bevelSegments: 4,
      bevelSize: 0.03,
      bevelThickness: 0.03,
    });
  }, []);

  const petalPositions = useMemo(() => {
    const count = celebrating ? 90 : 55;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 7.5;
      arr[i * 3 + 1] = (Math.random() - 0.2) * 5.2;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 3.8;
    }
    return arr;
  }, [celebrating]);

  const goldPositions = useMemo(() => {
    const count = celebrating ? 75 : 40;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 6.0;
      arr[i * 3 + 1] = (Math.random() - 0.3) * 4.5;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 3.0;
    }
    return arr;
  }, [celebrating]);

  const floralNodes = useMemo(
    () => [
      { pos: [-1.72, 0.1, 0.12] as [number, number, number], s: 1.05, d: 0.2, v: "rose" as const },
      { pos: [-1.68, 0.68, 0.14] as [number, number, number], s: 0.95, d: 0.35, v: "peony" as const },
      { pos: [-1.52, 1.15, 0.14] as [number, number, number], s: 0.85, d: 0.45, v: "babysbreath" as const },
      { pos: [-1.24, 1.56, 0.16] as [number, number, number], s: 1.15, d: 0.55, v: "rose" as const },
      { pos: [-0.74, 1.92, 0.16] as [number, number, number], s: 1.0, d: 0.7, v: "peony" as const },
      { pos: [-0.35, 2.08, 0.16] as [number, number, number], s: 0.9, d: 0.8, v: "babysbreath" as const },
      { pos: [0, 2.15, 0.18] as [number, number, number], s: 1.25, d: 0.9, v: "rose" as const },
      { pos: [0.35, 2.08, 0.16] as [number, number, number], s: 0.9, d: 0.8, v: "babysbreath" as const },
      { pos: [0.74, 1.92, 0.16] as [number, number, number], s: 1.0, d: 0.7, v: "peony" as const },
      { pos: [1.24, 1.56, 0.16] as [number, number, number], s: 1.15, d: 0.55, v: "rose" as const },
      { pos: [1.52, 1.15, 0.14] as [number, number, number], s: 0.85, d: 0.45, v: "babysbreath" as const },
      { pos: [1.68, 0.68, 0.14] as [number, number, number], s: 0.95, d: 0.35, v: "peony" as const },
      { pos: [1.72, 0.1, 0.12] as [number, number, number], s: 1.05, d: 0.2, v: "rose" as const },
    ],
    []
  );

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();

    if (stageRef.current) {
      stageRef.current.rotation.y = Math.sin(t * (celebrating ? 0.42 : 0.22)) * 0.1;
    }

    if (heartRef.current) {
      heartRef.current.rotation.y = t * (celebrating ? 1.1 : 0.55);
      heartRef.current.position.y = 1.48 + Math.sin(t * 1.6) * 0.06;
    }

    if (ringsRef.current) {
      ringsRef.current.rotation.y = Math.sin(t * 0.5) * 0.25;
      ringsRef.current.position.y = -0.78 + Math.sin(t * 1.3) * 0.03;
    }

    if (petalsRef.current) {
      const attr = petalsRef.current.geometry.attributes
        .position as THREE.BufferAttribute;
      const speed = celebrating ? 0.58 : 0.34;
      for (let i = 0; i < attr.count; i++) {
        let y = attr.getY(i) - delta * speed;
        const x = attr.getX(i) + Math.sin(t * 1.2 + i) * delta * 0.16;
        if (y < -2.2) y = 2.8;
        attr.setXY(i, x, y);
      }
      attr.needsUpdate = true;
    }

    if (goldDustRef.current) {
      const attr = goldDustRef.current.geometry.attributes
        .position as THREE.BufferAttribute;
      for (let i = 0; i < attr.count; i++) {
        let y = attr.getY(i) + delta * (celebrating ? 0.28 : 0.12);
        if (y > 2.6) y = -1.8;
        attr.setY(i, y);
      }
      attr.needsUpdate = true;
    }
  });

  return (
    <>
      <ambientLight intensity={warmMode ? 1.25 : 1.1} color="#FFF9F2" />
      <directionalLight position={[4, 5, 5]} intensity={1.45} color="#FFE7C2" />
      <pointLight
        position={[0, 1.5, 2.5]}
        intensity={celebrating ? 1.35 : 0.9}
        color={warmMode ? "#FFE8C8" : "#F4DCE1"}
      />

      <group ref={stageRef} position={[0, -0.75, 0]}>
        {/* Grand Champagne Gold Wedding Arch */}
        <mesh position={[0, 0.45, 0]}>
          <torusGeometry args={[1.75, 0.055, 14, 56, Math.PI]} />
          <meshStandardMaterial color="#B99A68" roughness={0.25} metalness={0.78} />
        </mesh>
        <mesh position={[0, 0.45, -0.06]}>
          <torusGeometry args={[1.64, 0.025, 10, 48, Math.PI]} />
          <meshStandardMaterial color="#E8D5B5" roughness={0.3} metalness={0.65} />
        </mesh>

        {/* Arch Pillars */}
        <mesh position={[-1.75, -0.42, 0]}>
          <cylinderGeometry args={[0.05, 0.06, 1.75, 14]} />
          <meshStandardMaterial color="#B99A68" roughness={0.26} metalness={0.75} />
        </mesh>
        <mesh position={[1.75, -0.42, 0]}>
          <cylinderGeometry args={[0.05, 0.06, 1.75, 14]} />
          <meshStandardMaterial color="#B99A68" roughness={0.26} metalness={0.75} />
        </mesh>

        {/* Climbing Roses, Peonies & Baby's Breath */}
        {floralNodes.map((n, idx) => (
          <RoseCluster
            key={idx}
            position={n.pos}
            scale={n.s}
            bloomDelay={n.d}
            variant={n.v}
          />
        ))}

        {/* Glossy 3D Heart Ornament */}
        <mesh ref={heartRef} geometry={heartGeometry} position={[0, 1.48, 0.05]} scale={0.72}>
          <meshStandardMaterial
            color={celebrating ? "#A65367" : "#D9A0A7"}
            roughness={0.18}
            metalness={0.35}
          />
        </mesh>

        {/* Intertwined Metallic Champagne Gold Wedding Rings */}
        <group ref={ringsRef} position={[0, -0.78, 0.35]}>
          <mesh position={[-0.14, 0, 0]} rotation={[0.45, 0.3, 0]}>
            <torusGeometry args={[0.2, 0.032, 16, 40]} />
            <meshStandardMaterial color="#D4B57E" roughness={0.18} metalness={0.88} />
          </mesh>
          <mesh position={[0.14, 0, 0.04]} rotation={[0.45, -0.3, 0]}>
            <torusGeometry args={[0.2, 0.032, 16, 40]} />
            <meshStandardMaterial color="#E8D5B5" roughness={0.18} metalness={0.88} />
          </mesh>
        </group>
      </group>

      {/* Falling Flower Petals */}
      <points ref={petalsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[petalPositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={celebrating ? 0.09 : 0.075}
          color="#F4DCE1"
          transparent
          opacity={0.9}
          sizeAttenuation
        />
      </points>

      {/* Soft Golden Particles */}
      <points ref={goldDustRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[goldPositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={celebrating ? 0.065 : 0.05}
          color="#E8D5B5"
          transparent
          opacity={0.85}
          sizeAttenuation
        />
      </points>
    </>
  );
}
