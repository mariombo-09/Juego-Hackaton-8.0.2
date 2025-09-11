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
  const meshRef = useRef<THREE.Group>(null);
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
          setPlayerLane(Math.min(3, playerLane + 1));
          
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
    <group ref={meshRef} position={[0, 0.5, 0]} castShadow>
      {/* Head */}
      <mesh position={[0, 0.8, 0]} castShadow>
        <sphereGeometry args={[0.2, 16, 16]} />
        <meshLambertMaterial color="#FFD8B5" />
      </mesh>
      
      {/* Body */}
      <mesh position={[0, 0.2, 0]} castShadow>
        <boxGeometry args={[0.4, 0.6, 0.3]} />
        <meshLambertMaterial color="#FF6B6B" />
      </mesh>
      
      {/* Left Arm */}
      <mesh position={[-0.3, 0.3, 0]} castShadow>
        <cylinderGeometry args={[0.08, 0.08, 0.4, 8]} />
        <meshLambertMaterial color="#FFD8B5" />
      </mesh>
      
      {/* Right Arm */}
      <mesh position={[0.3, 0.3, 0]} castShadow>
        <cylinderGeometry args={[0.08, 0.08, 0.4, 8]} />
        <meshLambertMaterial color="#FFD8B5" />
      </mesh>
      
      {/* Left Leg */}
      <mesh position={[-0.12, -0.3, 0]} castShadow>
        <cylinderGeometry args={[0.08, 0.08, 0.5, 8]} />
        <meshLambertMaterial color="#4ECDC4" />
      </mesh>
      
      {/* Right Leg */}
      <mesh position={[0.12, -0.3, 0]} castShadow>
        <cylinderGeometry args={[0.08, 0.08, 0.5, 8]} />
        <meshLambertMaterial color="#4ECDC4" />
      </mesh>
      
      {/* Eyes */}
      <mesh position={[-0.08, 0.85, 0.18]} castShadow>
        <sphereGeometry args={[0.03, 8, 8]} />
        <meshLambertMaterial color="#000000" />
      </mesh>
      
      <mesh position={[0.08, 0.85, 0.18]} castShadow>
        <sphereGeometry args={[0.03, 8, 8]} />
        <meshLambertMaterial color="#000000" />
      </mesh>
      
      {/* Hair */}
      <mesh position={[0, 0.95, 0]} castShadow>
        <boxGeometry args={[0.3, 0.15, 0.3]} />
        <meshLambertMaterial color="#8B4513" />
      </mesh>
    </group>
  );
}
