export default function Bed() {
  // Larger Queen-size bed against the right wall (+X), extending toward center
  const bedWidth = 2.2;
  const bedLength = 2.5;
  const frameHeight = 0.25;
  const mattressHeight = 0.22;

  return (
    <group
      name="room-bed"
      position={[4.66, 0, 0]}
      rotation={[0, -Math.PI / 2, 0]}
    >
      {/* Oak Bed Frame Base */}
      <mesh castShadow receiveShadow position={[0, frameHeight / 2 + 0.08, 0]}>
        <boxGeometry args={[bedWidth + 0.1, frameHeight, bedLength + 0.1]} />
        <meshStandardMaterial color="#9c6f44" roughness={0.55} metalness={0.05} />
      </mesh>

      {/* 4 Short Frame Legs */}
      {[
        [-bedWidth / 2, -bedLength / 2],
        [bedWidth / 2, -bedLength / 2],
        [-bedWidth / 2, bedLength / 2],
        [bedWidth / 2, bedLength / 2],
      ].map(([x, z], i) => (
        <mesh key={i} castShadow receiveShadow position={[x, 0.04, z]}>
          <boxGeometry args={[0.1, 0.08, 0.1]} />
          <meshStandardMaterial color="#4a2f1d" roughness={0.6} />
        </mesh>
      ))}

      {/* Headboard (flush against the right wall +X) */}
      <mesh
        castShadow
        receiveShadow
        position={[0, 0.7, -bedLength / 2 - 0.04]}
      >
        <boxGeometry args={[bedWidth + 0.1, 1.0, 0.09]} />
        <meshStandardMaterial color="#8f6339" roughness={0.55} />
      </mesh>

      {/* Mattress */}
      <mesh
        castShadow
        receiveShadow
        position={[0, frameHeight + 0.08 + mattressHeight / 2, 0]}
      >
        <boxGeometry args={[bedWidth, mattressHeight, bedLength]} />
        <meshStandardMaterial color="#ebe4d8" roughness={0.95} />
      </mesh>

      {/* Folded Olive-Sage Blanket (covers bottom ~70% of the bed) */}
      <mesh
        castShadow
        receiveShadow
        position={[0, frameHeight + 0.08 + mattressHeight + 0.025, 0.34]}
      >
        <boxGeometry args={[bedWidth + 0.08, 0.06, bedLength * 0.68]} />
        <meshStandardMaterial color="#4e5e4f" roughness={0.92} />
      </mesh>

      {/* Two Pillows */}
      <mesh
        castShadow
        receiveShadow
        position={[-0.5, frameHeight + 0.08 + mattressHeight + 0.06, -0.88]}
      >
        <boxGeometry args={[0.85, 0.13, 0.5]} />
        <meshStandardMaterial color="#f5f0e6" roughness={0.95} />
      </mesh>
      <mesh
        castShadow
        receiveShadow
        position={[0.5, frameHeight + 0.08 + mattressHeight + 0.06, -0.88]}
      >
        <boxGeometry args={[0.85, 0.13, 0.5]} />
        <meshStandardMaterial color="#f5f0e6" roughness={0.95} />
      </mesh>
    </group>
  );
}