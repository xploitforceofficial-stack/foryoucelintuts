"use client";

import React, { Component, ReactNode, useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";

interface ErrorBoundaryState {
  hasError: boolean;
}

class ThreeErrorBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: ReactNode; fallback: ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function detectWebGL(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl") || canvas.getContext("experimental-webgl"))
    );
  } catch {
    return false;
  }
}

interface SceneWrapperProps {
  children: ReactNode;
  fallback: ReactNode;
  cameraPosition?: [number, number, number];
  fov?: number;
  className?: string;
}

export function SceneWrapper({
  children,
  fallback,
  cameraPosition = [0, 0.3, 5.2],
  fov = 42,
  className = "",
}: SceneWrapperProps) {
  const [canRender3D, setCanRender3D] = useState<boolean | null>(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const hasWebGL = detectWebGL();
    setCanRender3D(hasWebGL && !reducedMotion);
  }, []);

  if (canRender3D === null) {
    return <div className={`relative ${className}`}>{fallback}</div>;
  }

  if (!canRender3D) {
    return <div className={`relative ${className}`}>{fallback}</div>;
  }

  return (
    <div className={`relative ${className}`}>
      <ThreeErrorBoundary fallback={fallback}>
        <Canvas
          dpr={[1, 1.5]}
          camera={{ position: cameraPosition, fov, near: 0.1, far: 50 }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: "high-performance",
          }}
          shadows="soft"
        >
          {children}
        </Canvas>
      </ThreeErrorBoundary>
    </div>
  );
}
