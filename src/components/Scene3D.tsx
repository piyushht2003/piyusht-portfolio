"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";
import { useTheme } from "./ThemeProvider";

function Icosahedron({ color, opacity }: { color: string; opacity: number }) {
  const meshRef = useRef<THREE.Mesh>(null!);
  const { pointer } = useThree();

  const springTarget = useMemo(() => new THREE.Vector3(), []);
  const springCurrent = useMemo(() => new THREE.Vector3(), []);

  useFrame((_state, delta) => {
    if (!meshRef.current) return;

    meshRef.current.rotation.x += delta * 0.08;
    meshRef.current.rotation.y += delta * 0.12;
    meshRef.current.rotation.z += delta * 0.05;

    springTarget.set(pointer.y * 0.3, pointer.x * 0.3, 0);
    springCurrent.lerp(springTarget, 2.5 * delta);
    meshRef.current.position.x = springCurrent.y;
    meshRef.current.position.y = springCurrent.x;
  });

  return (
    <mesh ref={meshRef}>
      <icosahedronGeometry args={[2.6, 1]} />
      <meshBasicMaterial
        color={color}
        wireframe
        transparent
        opacity={opacity}
      />
    </mesh>
  );
}

function OrbitingTorus({ color, opacity }: { color: string; opacity: number }) {
  const groupRef = useRef<THREE.Group>(null!);
  const meshRef = useRef<THREE.Mesh>(null!);

  useFrame((_state, delta) => {
    if (!groupRef.current || !meshRef.current) return;

    groupRef.current.rotation.y += delta * 0.25;
    groupRef.current.rotation.x += delta * 0.1;

    meshRef.current.rotation.x += delta * 0.4;
    meshRef.current.rotation.z += delta * 0.3;
  });

  return (
    <group ref={groupRef}>
      <mesh ref={meshRef} position={[4, 0.5, 0]}>
        <torusKnotGeometry args={[0.55, 0.18, 64, 12, 2, 3]} />
        <meshBasicMaterial
          color={color}
          wireframe
          transparent
          opacity={opacity}
        />
      </mesh>
    </group>
  );
}

export default function Scene3D() {
  const { theme } = useTheme();
  const isLight = theme === "light";

  return (
    <Canvas
      gl={{ alpha: true, antialias: true }}
      dpr={[1, 2]}
      camera={{ position: [0, 0, 8], fov: 45 }}
      style={{ background: "transparent" }}
    >
      <ambientLight intensity={0.1} />

      <Float speed={1.4} rotationIntensity={0.15} floatIntensity={0.6}>
        <Icosahedron
          color={isLight ? "#7c3aed" : "#2e2245"}
          opacity={isLight ? 0.55 : 0.85}
        />
      </Float>

      <OrbitingTorus
        color={isLight ? "#8b5cf6" : "#1e1530"}
        opacity={isLight ? 0.5 : 0.7}
      />
    </Canvas>
  );
}
