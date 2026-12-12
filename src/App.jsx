import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";

function App() {
  return (
    <Canvas shadows camera={{ position: [4, 3, 4], fov: 50 }}>
      <color attach="background" args={["#111116"]} />
      <ambientLight intensity={0.6} />
      <directionalLight position={[5, 8, 5]} intensity={1.5} />

      <gridHelper args={[10, 10, "#444455", "#22222c"]} />
      <OrbitControls makeDefault />
    </Canvas>
  );
}

export default App;