export default function Room() {
  // Spacious student room dimensions in meters
  const width = 12;
  const depth = 12;
  const height = 4;
  const thickness = 0.15;

  // Baseboard dimensions
  const baseboardHeight = 0.12;
  const baseboardThickness = 0.025;

  // Panoramic Lo-Fi Window dimensions (centered at x = 0 on Back Wall)
  const winWidth = 4.8;
  const winBottom = 0.85;
  const winTop = 3.05;
  const winHeight = winTop - winBottom; // 2.2m
  const winCenterY = (winBottom + winTop) / 2; // 1.95m
  const sideWallWidth = (width + thickness * 2 - winWidth) / 2; // 3.75m
  const sideWallCenterX = winWidth / 2 + sideWallWidth / 2; // 4.275m
  const backZ = -depth / 2 - thickness / 2; // -6.075m

  return (
    <group name="room-shell">
      {/* 1. Espresso Hardwood Floor */}
      <mesh receiveShadow position={[0, 0, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[width, depth]} />
        <meshStandardMaterial color="#3d2718" roughness={0.52} metalness={0.05} />
      </mesh>

      {/* 2. Ceiling */}
      <mesh receiveShadow position={[0, height, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <planeGeometry args={[width, depth]} />
        <meshStandardMaterial color="#e8dfd1" roughness={0.95} />
      </mesh>

      {/* Ceiling Light Fixture */}
      <group position={[0, height, 0]}>
        <mesh position={[0, -0.03, 0]}>
          <cylinderGeometry args={[0.38, 0.38, 0.06, 32]} />
          <meshStandardMaterial color="#2b2b33" roughness={0.6} />
        </mesh>
        <mesh position={[0, -0.07, 0]}>
          <cylinderGeometry args={[0.34, 0.34, 0.04, 32]} />
          <meshStandardMaterial
            color="#fff0d6"
            emissive="#ffbe73"
            emissiveIntensity={1.4}
            toneMapped={false}
          />
        </mesh>
      </group>

      {/* 3. Back Accent Wall (-Z) Split Around Panoramic Window */}
      <group name="back-wall-with-window">
        {/* Bottom Wall Section (below window) */}
        <mesh receiveShadow castShadow position={[0, winBottom / 2, backZ]}>
          <boxGeometry args={[width + thickness * 2, winBottom, thickness]} />
          <meshStandardMaterial color="#384539" roughness={0.92} />
        </mesh>

        {/* Top Header Wall Section (above window) */}
        <mesh
          receiveShadow
          castShadow
          position={[0, winTop + (height - winTop) / 2, backZ]}
        >
          <boxGeometry args={[width + thickness * 2, height - winTop, thickness]} />
          <meshStandardMaterial color="#384539" roughness={0.92} />
        </mesh>

        {/* Left Pier Wall */}
        <mesh
          receiveShadow
          castShadow
          position={[-sideWallCenterX, winCenterY, backZ]}
        >
          <boxGeometry args={[sideWallWidth, winHeight, thickness]} />
          <meshStandardMaterial color="#384539" roughness={0.92} />
        </mesh>

        {/* Right Pier Wall */}
        <mesh
          receiveShadow
          castShadow
          position={[sideWallCenterX, winCenterY, backZ]}
        >
          <boxGeometry args={[sideWallWidth, winHeight, thickness]} />
          <meshStandardMaterial color="#384539" roughness={0.92} />
        </mesh>

        {/* Panoramic Window Frame, Sill & 3-Pane Mullions */}
        <group position={[0, winCenterY, backZ]}>
          {/* Deep Walnut Windowsill */}
          <mesh receiveShadow castShadow position={[0, -winHeight / 2 + 0.025, 0.05]}>
            <boxGeometry args={[winWidth + 0.24, 0.05, thickness + 0.16]} />
            <meshStandardMaterial color="#4a2f1d" roughness={0.6} />
          </mesh>

          {/* Top Frame Bar */}
          <mesh position={[0, winHeight / 2 - 0.03, 0]}>
            <boxGeometry args={[winWidth, 0.06, thickness + 0.02]} />
            <meshStandardMaterial color="#241c17" roughness={0.7} />
          </mesh>

          {/* Left & Right Frame Stiles */}
          <mesh position={[-winWidth / 2 + 0.03, 0, 0]}>
            <boxGeometry args={[0.06, winHeight, thickness + 0.02]} />
            <meshStandardMaterial color="#241c17" roughness={0.7} />
          </mesh>
          <mesh position={[winWidth / 2 - 0.03, 0, 0]}>
            <boxGeometry args={[0.06, winHeight, thickness + 0.02]} />
            <meshStandardMaterial color="#241c17" roughness={0.7} />
          </mesh>

          {/* 3-Pane Vertical Mullions & Upper Transom Bar */}
          <mesh position={[-winWidth / 6, 0, 0]}>
            <boxGeometry args={[0.045, winHeight, 0.05]} />
            <meshStandardMaterial color="#241c17" roughness={0.7} />
          </mesh>
          <mesh position={[winWidth / 6, 0, 0]}>
            <boxGeometry args={[0.045, winHeight, 0.05]} />
            <meshStandardMaterial color="#241c17" roughness={0.7} />
          </mesh>
          <mesh position={[0, 0.45, 0]}>
            <boxGeometry args={[winWidth, 0.04, 0.05]} />
            <meshStandardMaterial color="#241c17" roughness={0.7} />
          </mesh>

          {/* Subtle Tinted Window Glass */}
          <mesh position={[0, 0, 0]}>
            <planeGeometry args={[winWidth - 0.06, winHeight - 0.06]} />
            <meshStandardMaterial
              color="#9ec5ff"
              transparent
              opacity={0.12}
              roughness={0.1}
              metalness={0.2}
            />
          </mesh>
        </group>
      </group>

      {/* 4. Front Wall (+Z side) */}
      <mesh
        receiveShadow
        castShadow
        position={[0, height / 2, depth / 2 + thickness / 2]}
      >
        <boxGeometry args={[width + thickness * 2, height, thickness]} />
        <meshStandardMaterial color="#dfd3c1" roughness={0.95} />
      </mesh>

      {/* 5. Left Wall (-X side) */}
      <mesh
        receiveShadow
        castShadow
        position={[-width / 2 - thickness / 2, height / 2, 0]}
      >
        <boxGeometry args={[thickness, height, depth]} />
        <meshStandardMaterial color="#dfd3c1" roughness={0.95} />
      </mesh>

      {/* 6. Right Wall (+X side) */}
      <mesh
        receiveShadow
        castShadow
        position={[width / 2 + thickness / 2, height / 2, 0]}
      >
        <boxGeometry args={[thickness, height, depth]} />
        <meshStandardMaterial color="#dfd3c1" roughness={0.95} />
      </mesh>

      {/* 7. Perimeter Walnut Baseboards */}
      <group name="baseboards">
        <mesh
          receiveShadow
          position={[0, baseboardHeight / 2, -depth / 2 + baseboardThickness / 2]}
        >
          <boxGeometry args={[width, baseboardHeight, baseboardThickness]} />
          <meshStandardMaterial color="#4a2f1d" roughness={0.65} />
        </mesh>
        <mesh
          receiveShadow
          position={[0, baseboardHeight / 2, depth / 2 - baseboardThickness / 2]}
        >
          <boxGeometry args={[width, baseboardHeight, baseboardThickness]} />
          <meshStandardMaterial color="#4a2f1d" roughness={0.65} />
        </mesh>
        <mesh
          receiveShadow
          position={[-width / 2 + baseboardThickness / 2, baseboardHeight / 2, 0]}
        >
          <boxGeometry
            args={[baseboardThickness, baseboardHeight, depth - baseboardThickness * 2]}
          />
          <meshStandardMaterial color="#4a2f1d" roughness={0.65} />
        </mesh>
        <mesh
          receiveShadow
          position={[width / 2 - baseboardThickness / 2, baseboardHeight / 2, 0]}
        >
          <boxGeometry
            args={[baseboardThickness, baseboardHeight, depth - baseboardThickness * 2]}
          />
          <meshStandardMaterial color="#4a2f1d" roughness={0.65} />
        </mesh>
      </group>
    </group>
  );
}