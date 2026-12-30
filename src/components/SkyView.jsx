const STARS = [
  [-6, 5.2, -20], [-4.2, 6.1, -21], [-2.5, 4.8, -19], [-1.1, 6.4, -22],
  [0.8, 5.5, -20], [2.4, 6.2, -21], [4.1, 4.9, -19], [5.8, 5.9, -20],
  [-3.4, 3.6, -21], [1.6, 3.9, -22], [3.5, 3.4, -20], [-5.1, 4.1, -22],
];

export default function SkyView({ timeOfDay }) {
  const isNight = timeOfDay === "night";

  return (
    <group name="window-sky">
      {isNight ? (
        <>
          {/* Glowing Moon */}
          <mesh position={[-1.8, 4.6, -18]}>
            <sphereGeometry args={[0.9, 32, 32]} />
            <meshBasicMaterial color="#e8eef7" fog={false} />
          </mesh>

          {/* Soft Moon Halo */}
          <mesh position={[-1.8, 4.6, -18.2]}>
            <sphereGeometry args={[1.45, 24, 24]} />
            <meshBasicMaterial
              color="#7a94c2"
              transparent
              opacity={0.18}
              fog={false}
            />
          </mesh>

          {/* Subtle Stars */}
          {STARS.map((pos, i) => (
            <mesh key={i} position={pos}>
              <sphereGeometry args={[0.045, 8, 8]} />
              <meshBasicMaterial color="#dce6f5" fog={false} />
            </mesh>
          ))}
        </>
      ) : (
        <>
          {/* Warm Morning Sun */}
          <mesh position={[1.8, 4.5, -18]}>
            <sphereGeometry args={[1.15, 32, 32]} />
            <meshBasicMaterial color="#ffe5a3" fog={false} />
          </mesh>

          {/* Soft Sun Glow */}
          <mesh position={[1.8, 4.5, -18.2]}>
            <sphereGeometry args={[2.1, 24, 24]} />
            <meshBasicMaterial
              color="#ffd27d"
              transparent
              opacity={0.22}
              fog={false}
            />
          </mesh>
        </>
      )}
    </group>
  );
}