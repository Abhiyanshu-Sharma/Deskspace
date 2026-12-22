import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

const START_POS = new THREE.Vector3(5.2, 0.72, 0);   // On the pillow
const END_POS = new THREE.Vector3(2.8, 1.65, 0);     // Standing beside the bed
const LOOK_AT_TARGET = new THREE.Vector3(-6, 1.3, 0); // Looking toward the left wall (-X)

export default function WakeUp({ onComplete, onFadeChange }) {
  const progress = useRef(0);
  const finished = useRef(false);

  useFrame((state, delta) => {
    if (finished.current) return;

    // 3-second gentle wake-up sequence
    progress.current = Math.min(progress.current + delta / 3.0, 1);
    const t = progress.current;

    // Smooth ease-in-out curve
    const ease = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;

    // Move camera from pillow to standing beside the bed
    state.camera.position.lerpVectors(START_POS, END_POS, ease);

    // Gently look across the room toward the left wall (-X)
    state.camera.lookAt(LOOK_AT_TARGET);

    // Fade black overlay out during the first 60% of the animation
    const fadeOpacity = Math.max(1 - t / 0.6, 0);
    if (onFadeChange) onFadeChange(fadeOpacity);

    if (t >= 1) {
      finished.current = true;
      if (onComplete) onComplete();
    }
  });

  return null;
}