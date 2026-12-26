import { useEffect, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { PointerLockControls } from "@react-three/drei";
import * as THREE from "three";

const SEATED_POS = new THREE.Vector3(0.25, 1.18, -4.55);
const STAND_POS = new THREE.Vector3(0.25, 1.65, -3.65);

export default function Player({ sitting = false }) {
  const { camera } = useThree();
  const keys = useRef({ w: false, a: false, s: false, d: false });
  const prevSitting = useRef(sitting);
  const tweenProgress = useRef(1);
  const tweenStart = useRef(camera.position.clone());
  const tweenTarget = useRef(camera.position.clone());

  useEffect(() => {
    const onKeyDown = (e) => {
      const k = e.key.toLowerCase();
      if (k in keys.current) keys.current[k] = true;
    };
    const onKeyUp = (e) => {
      const k = e.key.toLowerCase();
      if (k in keys.current) keys.current[k] = false;
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
    };
  }, []);

  // Trigger smooth sit/stand camera position tween without unmounting PointerLockControls
  useEffect(() => {
    if (sitting !== prevSitting.current) {
      prevSitting.current = sitting;
      tweenStart.current.copy(camera.position);
      tweenTarget.current.copy(sitting ? SEATED_POS : STAND_POS);
      tweenProgress.current = 0;
    }
  }, [sitting, camera]);

  useFrame((_, delta) => {
    // 1. Handle smooth sit / stand tween (camera rotation stays FREE the whole time!)
    if (tweenProgress.current < 1) {
      tweenProgress.current = Math.min(tweenProgress.current + delta / 0.8, 1);
      const t = tweenProgress.current;
      const ease = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      camera.position.lerpVectors(tweenStart.current, tweenTarget.current, ease);
      return;
    }

    // 2. Disable WASD walking while sitting
    if (sitting) return;

    // 3. Normal walking
    const speed = 3.5;
    const forward = new THREE.Vector3();
    camera.getWorldDirection(forward);
    forward.y = 0;
    forward.normalize();

    const right = new THREE.Vector3();
    right.crossVectors(forward, camera.up).normalize();

    if (keys.current.w) camera.position.addScaledVector(forward, speed * delta);
    if (keys.current.s) camera.position.addScaledVector(forward, -speed * delta);
    if (keys.current.a) camera.position.addScaledVector(right, -speed * delta);
    if (keys.current.d) camera.position.addScaledVector(right, speed * delta);

    // Clamp to room bounds
    camera.position.x = THREE.MathUtils.clamp(camera.position.x, -5.5, 5.5);
    camera.position.z = THREE.MathUtils.clamp(camera.position.z, -5.5, 5.5);
    camera.position.y = 1.65;
  });

  return <PointerLockControls pointerSpeed={0.45} />;
}