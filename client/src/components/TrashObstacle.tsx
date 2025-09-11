import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { Mesh } from "three";
import * as THREE from "three";
import { useRecyclingGame } from "../lib/stores/useRecyclingGame";
import { TrashObstacle as TrashObstacleType } from "../types/game";

interface Props {
  obstacle: TrashObstacleType;
}

export default function TrashObstacle({ obstacle }: Props) {
  const meshRef = useRef<Mesh>(null);
  const { gameSpeed, removeObstacle } = useRecyclingGame();

  // Pre-calculate colors and shapes based on trash type
  const { color, geometry } = useMemo(() => {
    switch (obstacle.trashType) {
      case 'plastic':
        return { color: '#F8E71C', geometry: [0.3, 0.8, 0.3] as [number, number, number] }; // Yellow bottle shape
      case 'glass':
        return { color: '#4CAF50', geometry: [0.25, 0.9, 0.25] as [number, number, number] }; // Green bottle shape
      case 'organic':
        return { color: '#8D6E63', geometry: [0.4, 0.2, 0.6] as [number, number, number] }; // Brown flat shape (organic waste)
      case 'paper':
        return { color: '#2196F3', geometry: [0.5, 0.1, 0.7] as [number, number, number] }; // Blue flat shape
      default:
        return { color: '#666666', geometry: [0.4, 0.4, 0.4] as [number, number, number] };
    }
  }, [obstacle.trashType]);

  useFrame((state, delta) => {
    if (meshRef.current) {
      // Move obstacle towards camera
      obstacle.position.z += gameSpeed * delta;
      meshRef.current.position.set(
        obstacle.position.x,
        obstacle.position.y,
        obstacle.position.z
      );

      // Remove obstacle if it's too far behind
      if (obstacle.position.z > 5) {
        removeObstacle(obstacle.id);
      }
    }
  });

  return (
    <mesh 
      ref={meshRef} 
      position={[obstacle.position.x, obstacle.position.y, obstacle.position.z]}
      castShadow
    >
      <boxGeometry args={geometry} />
      <meshLambertMaterial color={color} />
    </mesh>
  );
}
