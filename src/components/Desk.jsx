export default function Desk() {
  const height = 0.78;
  const topThickness = 0.055;
  const legHeight = height - topThickness; // 0.725m
  const legSize = 0.06;
  const topY = height - topThickness / 2; // 0.7525m
  const legY = legHeight / 2; // 0.3625m

  // Main wing centered under the panoramic window (-Z): X [-1.70 to +1.70], Z [-5.95 to -5.00]
  const mainWidth = 3.4;
  const mainDepth = 0.95;
  const mainPos = [0, topY, -5.475];

  // Side return wing extending forward on the left: X [-1.70 to -0.75], Z [-5.00 to -3.20]
  const sideWidth = 0.95;
  const sideDepth = 1.8;
  const sidePos = [-1.225, topY, -4.1];

  // 6 leg [x, z] coordinates inset slightly from tabletop edges
  const legPositions = [
    [-1.62, -5.87], // Back-left corner
    [1.62, -5.87],  // Back-right corner
    [1.62, -5.08],  // Front-right of main wing
    [-0.83, -5.08], // Inner L-corner
    [-1.62, -3.28], // Front-left of side wing
    [-0.83, -3.28], // Front-right of side wing
  ];

  return (
    <group name="l-shaped-desk">
      {/* Main Warm Oak Tabletop */}
      <mesh castShadow receiveShadow position={mainPos}>
        <boxGeometry args={[mainWidth, topThickness, mainDepth]} />
        <meshStandardMaterial color="#b8895c" roughness={0.5} metalness={0.05} />
      </mesh>

      {/* Side Return Warm Oak Tabletop */}
      <mesh castShadow receiveShadow position={sidePos}>
        <boxGeometry args={[sideWidth, topThickness, sideDepth]} />
        <meshStandardMaterial color="#b8895c" roughness={0.5} metalness={0.05} />
      </mesh>

      {/* Matching Wooden Legs */}
      {legPositions.map(([x, z], index) => (
        <mesh key={index} castShadow receiveShadow position={[x, legY, z]}>
          <boxGeometry args={[legSize, legHeight, legSize]} />
          <meshStandardMaterial color="#9c6f44" roughness={0.55} metalness={0.05} />
        </mesh>
      ))}
    </group>
  );
}