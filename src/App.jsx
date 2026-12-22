import { useState } from "react";
import { Canvas } from "@react-three/fiber";
import Room from "./components/Room";
import Desk from "./components/Desk";
import Bed from "./components/Bed";
import WakeUp from "./components/WakeUp";
import Player from "./components/Player";

function App() {
  const [awake, setAwake] = useState(false);
  const [fadeOpacity, setFadeOpacity] = useState(1);

  return (
    <div style={{ position: "relative", width: "100vw", height: "100vh" }}>
      <Canvas shadows camera={{ position: [5.2, 0.72, 0], fov: 60 }}>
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
        <Bed />

        {!awake ? (
          <WakeUp
            onFadeChange={setFadeOpacity}
            onComplete={() => {
              setFadeOpacity(0);
              setAwake(true);
            }}
          />
        ) : (
          <Player />
        )}
      </Canvas>

      {/* Black Fade Overlay for Opening Eyes */}
      {fadeOpacity > 0 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundColor: "#0d0a08",
            opacity: fadeOpacity,
            pointerEvents: "none",
          }}
        />
      )}
    </div>
  );
}

export default App;