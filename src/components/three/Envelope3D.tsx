"use client";

import React, { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface Envelope3DProps {
  isOpening: boolean;
  onClick?: () => void;
}

export function Envelope3D({ isOpening, onClick }: Envelope3DProps) {
  const groupRef = useRef<THREE.Group>(null);
  const flapRef = useRef<THREE.Group>(null);
  const sealRef = useRef<THREE.Group>(null);
  const cardRef = useRef<THREE.Mesh>(null);
  const openProgress = useRef(0);

  // Heart shape for the burgundy wax seal
  const heartGeometry = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(0, -0.22);
    shape.bezierCurveTo(0.02, -0.22, 0.24, -0.05, 0.24, 0.11);
    shape.bezierCurveTo(0.24, 0.23, 0.1, 0.28, 0, 0.16);
    shape.bezierCurveTo(-0.1, 0.28, -0.24, 0.23, -0.24, 0.11);
    shape.bezierCurveTo(-0.24, -0.05, -0.02, -0.22, 0, -0.22);

    const extrudeSettings = {
      depth: 0.045,
      bevelEnabled: true,
      bevelSegments: 3,
      steps: 1,
      bevelSize: 0.015,
      bevelThickness: 0.015,
    };
    return new THREE.ExtrudeGeometry(shape, extrudeSettings);
  }, []);

  // Triangular envelope flap geometry
  const flapGeometry = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(-1.38, 0);
    shape.lineTo(1.38, 0);
    shape.lineTo(0, -0.96);
    shape.closePath();

    return new THREE.ExtrudeGeometry(shape, {
      depth: 0.022,
      bevelEnabled: true,
      bevelSegments: 2,
      bevelSize: 0.008,
      bevelThickness: 0.008,
    });
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();

    if (groupRef.current) {
      if (!isOpening) {
        groupRef.current.rotation.y = Math.sin(t * 0.7) * 0.12;
        groupRef.current.rotation.x = Math.cos(t * 0.5) * 0.04 + 0.08;
        groupRef.current.position.y = Math.sin(t * 1.1) * 0.06;
      } else {
        groupRef.current.rotation.y = THREE.MathUtils.lerp(
          groupRef.current.rotation.y,
          0,
          delta * 3
        );
        groupRef.current.rotation.x = THREE.MathUtils.lerp(
          groupRef.current.rotation.x,
          0.14,
          delta * 3
        );
      }
    }

    if (isOpening) {
      openProgress.current = Math.min(1, openProgress.current + delta * 0.75);
    }

    const p = openProgress.current;

    // 1. Wax seal gently scales & lifts away
    if (sealRef.current) {
      const sealScale = isOpening
        ? Math.max(0.001, 1 - p * 2.2)
        : 1 + Math.sin(t * 2.2) * 0.035;
      sealRef.current.scale.setScalar(sealScale);
      sealRef.current.position.z = 0.12 + p * 0.2;
      sealRef.current.visible = sealScale > 0.05;
    }

    // 2. Flap rotates open
    if (flapRef.current) {
      const flapPhase = THREE.MathUtils.clamp((p - 0.12) / 0.45, 0, 1);
      const eased = 1 - Math.pow(1 - flapPhase, 3);
      flapRef.current.rotation.x = -eased * Math.PI * 0.88;
    }

    // 3. Inner letter slides out
    if (cardRef.current) {
      const cardPhase = THREE.MathUtils.clamp((p - 0.4) / 0.6, 0, 1);
      const easedCard = 1 - Math.pow(1 - cardPhase, 3);
      cardRef.current.position.y = easedCard * 1.05;
      cardRef.current.position.z = 0.015 + easedCard * 0.06;
    }
  });

  return (
    <>
      <ambientLight intensity={1.1} color="#FFF9F2" />
      <directionalLight
        position={[3, 4, 5]}
        intensity={1.35}
        color="#FFF3E0"
        castShadow
      />
      <pointLight position={[-3, -2, 3]} intensity={0.6} color="#F4DCE1" />

      <group
        ref={groupRef}
        onClick={onClick}
        onPointerOver={() => {
          if (typeof document !== "undefined") {
            document.body.style.cursor = "pointer";
          }
        }}
        onPointerOut={() => {
          if (typeof document !== "undefined") {
            document.body.style.cursor = "auto";
          }
        }}
      >
        {/* Envelope back & body */}
        <mesh position={[0, 0, -0.02]} receiveShadow castShadow>
          <boxGeometry args={[2.8, 1.82, 0.08]} />
          <meshStandardMaterial color="#FDF5EA" roughness={0.68} metalness={0.04} />
        </mesh>

        {/* Champagne gold border trim */}
        <mesh position={[0, 0, 0.024]}>
          <boxGeometry args={[2.68, 1.7, 0.008]} />
          <meshStandardMaterial color="#B99A68" roughness={0.35} metalness={0.55} />
        </mesh>

        {/* Inner ivory pocket face */}
        <mesh position={[0, -0.02, 0.032]}>
          <boxGeometry args={[2.62, 1.64, 0.01]} />
          <meshStandardMaterial color="#FFF9F2" roughness={0.72} metalness={0.02} />
        </mesh>

        {/* Emerging letter card */}
        <mesh ref={cardRef} position={[0, 0, 0.015]}>
          <boxGeometry args={[2.38, 1.5, 0.015]} />
          <meshStandardMaterial color="#FFFFFF" roughness={0.6} metalness={0.02} />
        </mesh>

        {/* Animated top flap */}
        <group ref={flapRef} position={[0, 0.91, 0.048]}>
          <mesh geometry={flapGeometry} castShadow>
            <meshStandardMaterial color="#F9EFE2" roughness={0.65} metalness={0.05} />
          </mesh>
        </group>

        {/* Burgundy heart wax seal */}
        <group ref={sealRef} position={[0, -0.04, 0.11]}>
          <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, -0.02]}>
            <cylinderGeometry args={[0.29, 0.31, 0.035, 28]} />
            <meshStandardMaterial color="#814C5A" roughness={0.38} metalness={0.18} />
          </mesh>
          <mesh geometry={heartGeometry} position={[0, 0, -0.01]} scale={0.78}>
            <meshStandardMaterial color="#9E5E6F" roughness={0.3} metalness={0.25} />
          </mesh>
        </group>
      </group>
    </>
  );
}
