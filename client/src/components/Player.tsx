import { useRef, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import { useKeyboardControls } from "@react-three/drei";
import { Mesh, BoxGeometry, MeshLambertMaterial } from "three";
import * as THREE from "three";
import { useRecyclingGame } from "../lib/stores/useRecyclingGame";

enum Controls {
  left = 'left',
  right = 'right',
  jump = 'jump',
  restart = 'restart'
}

export default function Player() {
  const meshRef = useRef<Mesh>(null);
  const [subscribeKeys, getKeys] = useKeyboardControls<Controls>();
  const { 
    playerPosition, 
    isJumping, 
    setPlayerLane, 
    jump, 
    gameState,
    playerLane,
    currentTutorialStep,
    nextTutorialStep
  } = useRecyclingGame();

  // Handle keyboard input
  useEffect(() => {
    const unsubscribeLeft = subscribeKeys(
      (state) => state.left,
      (pressed) => {
        if (pressed && (gameState === 'playing' || gameState === 'tutorial')) {
          console.log("Left key pressed, current lane:", playerLane);
          setPlayerLane(Math.max(0, playerLane - 1));
          
          // Tutorial progression
          if (gameState === 'tutorial' && currentTutorialStep?.targetAction === 'move-left') {
            setTimeout(() => nextTutorialStep(), 1000);
          }
        }
      }
    );

    const unsubscribeRight = subscribeKeys(
      (state) => state.right,
      (pressed) => {
        if (pressed && (gameState === 'playing' || gameState === 'tutorial')) {
          console.log("Right key pressed, current lane:", playerLane);
          setPlayerLane(Math.min(2, playerLane + 1));
          
          // Tutorial progression
          if (gameState === 'tutorial' && currentTutorialStep?.targetAction === 'move-right') {
            setTimeout(() => nextTutorialStep(), 1000);
          }
        }
      }
    );

    const unsubscribeJump = subscribeKeys(
      (state) => state.jump,
      (pressed) => {
        if (pressed && (gameState === 'playing' || gameState === 'tutorial') && !isJumping) {
          console.log("Jump key pressed");
          jump();
          
          // Tutorial progression
          if (gameState === 'tutorial' && currentTutorialStep?.targetAction === 'jump') {
            setTimeout(() => nextTutorialStep(), 800);
          }
        }
      }
    );

    return () => {
      unsubscribeLeft();
      unsubscribeRight();
      unsubscribeJump();
    };
  }, [subscribeKeys, setPlayerLane, jump, gameState, isJumping, playerLane]);

  // Update player position
  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.position.x = playerPosition.x;
      meshRef.current.position.y = playerPosition.y;
      meshRef.current.position.z = playerPosition.z;
    }
  });

  return (
    <mesh ref={meshRef} position={[0, 0.5, 0]} castShadow>
      <boxGeometry args={[0.5, 1, 0.5]} />
      <meshLambertMaterial color="#4A90E2" />
    </mesh>
  );
}
