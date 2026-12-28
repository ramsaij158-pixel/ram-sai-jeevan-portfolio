"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useCallback, useMemo, useRef } from "react";
import * as THREE from "three";

function Network({ paused }: { paused: boolean }) {
  const group = useRef<THREE.Group>(null);
  const { positions, lines } = useMemo(() => {
    const points: THREE.Vector3[] = [];
    const connections: number[] = [];
    for (let i = 0; i < 110; i++) {
      const y = 1 - (i / 109) * 2;
      const radius = Math.sqrt(1 - y * y);
      const theta = Math.PI * (3 - Math.sqrt(5)) * i;
      points.push(
        new THREE.Vector3(
          Math.cos(theta) * radius * 1.68,
          y * 1.68,
          Math.sin(theta) * radius * 1.68,
        ),
      );
    }
    for (let i = 0; i < points.length; i++) {
      for (let j = i + 1; j < points.length; j++) {
        if (points[i].distanceTo(points[j]) < 0.66)
          connections.push(...points[i].toArray(), ...points[j].toArray());
      }
    }
    return {
      positions: new Float32Array(points.flatMap((point) => point.toArray())),
      lines: new Float32Array(connections),
    };
  }, []);

  useFrame(({ pointer, clock }, delta) => {
    if (!group.current || paused) return;
    group.current.rotation.y += delta * 0.075;
    group.current.rotation.x = THREE.MathUtils.damp(
      group.current.rotation.x,
      pointer.y * 0.12 + 0.12,
      2,
      delta,
    );
    group.current.rotation.z = THREE.MathUtils.damp(
      group.current.rotation.z,
      pointer.x * 0.09,
      2,
      delta,
    );
    group.current.position.y = Math.sin(clock.elapsedTime * 0.55) * 0.065;
  });

  return (
    <group ref={group} rotation={[0.12, 0.35, 0]}>
      <mesh>
        <sphereGeometry args={[1.63, 32, 32]} />
        <meshBasicMaterial color="#121027" transparent opacity={0.75} />
      </mesh>
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[lines, 3]} />
        </bufferGeometry>
        <lineBasicMaterial color="#8866df" transparent opacity={0.44} />
      </lineSegments>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          color="#d6c5ff"
          size={0.045}
          sizeAttenuation
          transparent
          opacity={0.95}
        />
      </points>
      <mesh rotation={[Math.PI / 2.7, 0.3, -0.3]}>
        <torusGeometry args={[2.08, 0.006, 6, 160]} />
        <meshBasicMaterial color="#9d7ce8" transparent opacity={0.6} />
      </mesh>
      <mesh rotation={[0.25, 0.8, 0.5]}>
        <torusGeometry args={[2.25, 0.004, 6, 160]} />
        <meshBasicMaterial color="#7060a8" transparent opacity={0.35} />
      </mesh>
      <mesh position={[1.96, 0.46, 0.2]}>
        <sphereGeometry args={[0.045, 12, 12]} />
        <meshBasicMaterial color="#bca0ff" />
      </mesh>
      <mesh position={[-1.6, -0.85, 0.85]}>
        <sphereGeometry args={[0.035, 12, 12]} />
        <meshBasicMaterial color="#74dace" />
      </mesh>
    </group>
  );
}

export default function NeuralScene({
  paused,
  onFailure,
}: {
  paused: boolean;
  onFailure: () => void;
}) {
  const attachCanvas = useCallback(
    (canvas: HTMLCanvasElement | null) => {
      if (!canvas) return;
      canvas.addEventListener("webglcontextlost", onFailure, { once: true });
      return () => canvas.removeEventListener("webglcontextlost", onFailure);
    },
    [onFailure],
  );
  return (
    <Canvas
      ref={attachCanvas}
      aria-hidden="true"
      camera={{ position: [0, 0, 6.4], fov: 45 }}
      dpr={[1, 1.5]}
      frameloop={paused ? "demand" : "always"}
      gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
    >
      <Network paused={paused} />
    </Canvas>
  );
}
