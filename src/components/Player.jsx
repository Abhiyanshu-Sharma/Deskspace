import { useEffect, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { PointerLockControls } from "@react-three/drei";
import * as THREE from "three";

export default function Player() {
  const keys = useRef({
    forward: false,
    backward: false,
    left: false,
    right: false,
  });

  const forwardVec = useRef(new THREE.Vector3());
  const rightVec = useRef(new THREE.Vector3());
  const moveDir = useRef(new THREE.Vector3());

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.code === "KeyW" || e.code === "ArrowUp") keys.current.forward = true;
      if (e.code === "KeyS" || e.code === "ArrowDown") keys.current.backward = true;
      if (e.code === "KeyA" || e.code === "ArrowLeft") keys.current.left = true;
      if (e.code === "KeyD" || e.code === "ArrowRight") keys.current.right = true;
    };

    const handleKeyUp = (e) => {
      if (e.code === "KeyW" || e.code === "ArrowUp") keys.current.forward = false;
      if (e.code === "KeyS" || e.code === "ArrowDown") keys.current.backward = false;
      if (e.code === "KeyA" || e.code === "ArrowLeft") keys.current.left = false;
      if (e.code === "KeyD" || e.code === "ArrowRight") keys.current.right = false;
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
    };
  }, []);

  useFrame((state, delta) => {
    const { camera } = state;
    const speed = 4.5;

    camera.getWorldDirection(forwardVec.current);
    forwardVec.current.y = 0;
    forwardVec.current.normalize();

    rightVec.current.crossVectors(forwardVec.current, camera.up).normalize();

    moveDir.current.set(0, 0, 0);
    if (keys.current.forward) moveDir.current.add(forwardVec.current);
    if (keys.current.backward) moveDir.current.sub(forwardVec.current);
    if (keys.current.right) moveDir.current.add(rightVec.current);
    if (keys.current.left) moveDir.current.sub(rightVec.current);

    if (moveDir.current.lengthSq() > 0) {
      moveDir.current.normalize().multiplyScalar(speed * delta);
      camera.position.add(moveDir.current);
    }

    // Clamp inside 12x12m room (-6 to +6 minus 0.4m wall buffer)
    camera.position.x = THREE.MathUtils.clamp(camera.position.x, -5.6, 5.6);
    camera.position.z = THREE.MathUtils.clamp(camera.position.z, -5.6, 5.6);
    camera.position.y = 1.65;
  });

  return <PointerLockControls pointerSpeed={0.45} />;
}