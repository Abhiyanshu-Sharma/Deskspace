import { useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import Room from "./components/Room";
import Desk from "./components/Desk";
import Chair from "./components/Chair";
import Bed from "./components/Bed";
import WakeUp from "./components/WakeUp";
import Player from "./components/Player";

function App() {
  const [awake, setAwake] = useState(false);
  const [sitting, setSitting] = useState(false);
  const [nearChair, setNearChair] = useState(false);
  const [fadeOpacity, setFadeOpacity] = useState(1);

  const handleSit = () => {
    if (!awake || sitting) return;
    setSitting(true);
  };

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key.toLowerCase() !== "f") return;
      if (!awake) return;

      if (sitting) {
        setSitting(false);
      } else if (nearChair) {
        handleSit();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [awake, sitting, nearChair]);

  return (
    <div style={{ position: "relative", width: "100vw", height: "100vh" }}>
      <Canvas shadows camera={{ position: [5.2, 0.72, 0], fov: 60 }}>
        <color attach="background" args={["#141118"]} />
        <fog attach="fog" args={["#231a14", 6, 18]} />

        <ambientLight intensity={0.42} color="#ffd5a3" />

        <pointLight
          castShadow
          position={[0, 3.82, 0]}
          color="#ffb463"
          intensity={18}
          distance={26}
          decay={2}
          shadow-mapSize={[1024, 1024]}
        />

        <pointLight
          position={[0, 2.0, -6.5]}
          color="#b8c7e8"
          intensity={6}
          distance={12}
          decay={2}
        />

        <Room />
        <Desk />
        <Chair onSit={handleSit} onNearChange={setNearChair} />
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
          <Player sitting={sitting} />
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

      {/* Minimal In-Game Keycap Prompt: Sit */}
      {awake && !sitting && nearChair && (
        <div
          style={{
            position: "absolute",
            bottom: "48px",
            left: "50%",
            transform: "translateX(-50%)",
            display: "flex",
            alignItems: "center",
            gap: "10px",
            fontFamily: "Inter, system-ui, sans-serif",
            fontSize: "13px",
            fontWeight: 500,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            color: "#f5efe6",
            textShadow: "0 2px 6px rgba(0, 0, 0, 0.85)",
            pointerEvents: "none",
          }}
        >
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              width: "26px",
              height: "26px",
              backgroundColor: "rgba(245, 239, 230, 0.92)",
              color: "#14110f",
              fontSize: "13px",
              fontWeight: 700,
              borderRadius: "4px",
              boxShadow: "0 2px 8px rgba(0, 0, 0, 0.5)",
              textShadow: "none",
            }}
          >
            F
          </span>
          <span>Sit</span>
        </div>
      )}

      {/* Minimal In-Game Keycap Prompt: Stand Up */}
      {sitting && (
        <div
          onClick={() => setSitting(false)}
          style={{
            position: "absolute",
            bottom: "48px",
            left: "50%",
            transform: "translateX(-50%)",
            display: "flex",
            alignItems: "center",
            gap: "10px",
            fontFamily: "Inter, system-ui, sans-serif",
            fontSize: "13px",
            fontWeight: 500,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            color: "#f5efe6",
            textShadow: "0 2px 6px rgba(0, 0, 0, 0.85)",
            cursor: "pointer",
          }}
        >
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              width: "26px",
              height: "26px",
              backgroundColor: "rgba(245, 239, 230, 0.92)",
              color: "#14110f",
              fontSize: "13px",
              fontWeight: 700,
              borderRadius: "4px",
              boxShadow: "0 2px 8px rgba(0, 0, 0, 0.5)",
              textShadow: "none",
            }}
          >
            F
          </span>
          <span>Stand</span>
        </div>
      )}
    </div>
  );
}

export default App;