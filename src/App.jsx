import { Canvas } from "@react-three/fiber";
import Room from "./components/Room";
import Player from "./components/Player";
import Desk from "./components/Desk";

function App() {
  return (
    <Canvas shadows camera={{ position: [0, 1.65, 3.5], fov: 60 }}>
      <color attach="background" args={["#141118"]} />
      <fog attach="fog" args={["#231a14", 6, 18]} />

      {/* Warm Cafe Ambient Fill */}
      <ambientLight intensity={0.42} color="#ffd5a3" />

      {/* Golden Amber Ceiling Light */}
      <pointLight
        castShadow
        position={[0, 3.82, 0]}
        color="#ffb463"
        intensity={18}
        distance={26}
        decay={2}
        shadow-mapSize={[1024, 1024]}
      />

      {/* Soft Dusk Window Spill */}
      <pointLight
        position={[0, 2.0, -6.5]}
        color="#b8c7e8"
        intensity={6}
        distance={12}
        decay={2}
      />

      <Room />
      <Desk />
      <Player />
    </Canvas>
  );
}

export default App;