import { useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

const CHAIR_POS = new THREE.Vector3(0.25, 0, -4.5);

export default function Chair({ onSit, onNearChange }) {
  const { camera } = useThree();
  const isNearRef = useRef(false);

  useFrame(() => {
    const dx = camera.position.x - CHAIR_POS.x;
    const dz = camera.position.z - CHAIR_POS.z;
    const distance = Math.sqrt(dx * dx + dz * dz);
    const near = distance < 2.2;

    if (near !== isNearRef.current) {
      isNearRef.current = near;
      if (onNearChange) onNearChange(near);
    }
  });

  return (
    <group
      name="gaming-chair"
      position={[0.25, 0, -4.5]}
      rotation={[0, -0.18, 0]}
      onClick={(e) => {
        e.stopPropagation();
        if (onSit) onSit();
      }}
      onPointerOver={() => {
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        document.body.style.cursor = "default";
      }}
    >
      {/* 5-Star Base Legs + Wheels */}
      {[0, 1, 2, 3, 4].map((i) => {
        const angle = (i * Math.PI * 2) / 5;
        return (
          <group key={i} rotation={[0, angle, 0]}>
            {/* Base Arm */}
            <mesh castShadow receiveShadow position={[0, 0.08, 0.18]}>
              <boxGeometry args={[0.045, 0.04, 0.34]} />
              <meshStandardMaterial color="#1f2024" roughness={0.5} metalness={0.5} />
            </mesh>
            {/* Caster Wheel */}
            <mesh
              castShadow
              receiveShadow
              position={[0, 0.035, 0.32]}
              rotation={[0, 0, Math.PI / 2]}
            >
              <cylinderGeometry args={[0.035, 0.035, 0.04, 12]} />
              <meshStandardMaterial color="#141417" roughness={0.8} />
            </mesh>
          </group>
        );
      })}

      {/* Center Gas Lift Cylinder */}
      <mesh castShadow receiveShadow position={[0, 0.25, 0]}>
        <cylinderGeometry args={[0.035, 0.04, 0.36, 16]} />
        <meshStandardMaterial color="#2a2b30" roughness={0.4} metalness={0.6} />
      </mesh>

      {/* Seat Cushion */}
      <mesh castShadow receiveShadow position={[0, 0.45, 0]}>
        <boxGeometry args={[0.52, 0.08, 0.5]} />
        <meshStandardMaterial color="#26282e" roughness={0.85} />
      </mesh>

      {/* Seat Side Bolsters (Olive-Sage Accent) */}
      <mesh castShadow receiveShadow position={[-0.27, 0.48, 0]}>
        <boxGeometry args={[0.06, 0.09, 0.5]} />
        <meshStandardMaterial color="#4e5e4f" roughness={0.8} />
      </mesh>
      <mesh castShadow receiveShadow position={[0.27, 0.48, 0]}>
        <boxGeometry args={[0.06, 0.09, 0.5]} />
        <meshStandardMaterial color="#4e5e4f" roughness={0.8} />
      </mesh>

      {/* Armrests (Left & Right) */}
      {[-0.31, 0.31].map((x, idx) => (
        <group key={idx}>
          <mesh castShadow receiveShadow position={[x, 0.58, 0.02]}>
            <boxGeometry args={[0.035, 0.22, 0.04]} />
            <meshStandardMaterial color="#1f2024" roughness={0.5} metalness={0.4} />
          </mesh>
          <mesh castShadow receiveShadow position={[x, 0.7, 0.02]}>
            <boxGeometry args={[0.08, 0.03, 0.28]} />
            <meshStandardMaterial color="#1c1d21" roughness={0.6} />
          </mesh>
        </group>
      ))}

      {/* Tall Racing Backrest (angled slightly back, facing -Z desk) */}
      <group position={[0, 0.88, 0.24]} rotation={[0.12, 0, 0]}>
        {/* Main Back */}
        <mesh castShadow receiveShadow>
          <boxGeometry args={[0.48, 0.8, 0.07]} />
          <meshStandardMaterial color="#26282e" roughness={0.85} />
        </mesh>

        {/* Backrest Side Bolsters (Olive-Sage Accent) */}
        <mesh castShadow receiveShadow position={[-0.25, 0, -0.02]}>
          <boxGeometry args={[0.07, 0.78, 0.09]} />
          <meshStandardMaterial color="#4e5e4f" roughness={0.8} />
        </mesh>
        <mesh castShadow receiveShadow position={[0.25, 0, -0.02]}>
          <boxGeometry args={[0.07, 0.78, 0.09]} />
          <meshStandardMaterial color="#4e5e4f" roughness={0.8} />
        </mesh>

        {/* Lumbar Cushion */}
        <mesh castShadow receiveShadow position={[0, -0.22, -0.055]}>
          <boxGeometry args={[0.32, 0.14, 0.05]} />
          <meshStandardMaterial color="#4e5e4f" roughness={0.9} />
        </mesh>

        {/* Headrest Pillow */}
        <mesh castShadow receiveShadow position={[0, 0.34, -0.055]}>
          <boxGeometry args={[0.26, 0.13, 0.055]} />
          <meshStandardMaterial color="#4e5e4f" roughness={0.9} />
        </mesh>
      </group>
    </group>
  );
}