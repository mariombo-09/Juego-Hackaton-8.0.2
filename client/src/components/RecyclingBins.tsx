import { useMemo } from "react";
import * as THREE from "three";
import { useRecyclingGame } from "../lib/stores/useRecyclingGame";
import { TrashType } from "../types/game";

export default function RecyclingBins() {
  const { obstacles, playerPosition } = useRecyclingGame();
  
  // Define all possible bin configurations
  const allBinConfigs = useMemo(() => ({
    glass: { x: -3, color: '#4CAF50', type: 'glass' },      // Lane 0 - Glass (Green)
    organic: { x: -1, color: '#8D6E63', type: 'organic' },    // Lane 1 - Organic (Brown) 
    paper: { x: 1, color: '#2196F3', type: 'paper' },       // Lane 2 - Paper (Blue)
    plastic: { x: 3, color: '#F8E71C', type: 'plastic' }      // Lane 3 - Plastic (Yellow)
  }), []);
  
  // Find approaching trash types (within next 15 units ahead of player)
  const approachingTrashTypes = useMemo(() => {
    const approachingObstacles = obstacles.filter(obs => 
      obs.position.z > playerPosition.z && 
      obs.position.z <= playerPosition.z + 15
    );
    
    // Get unique trash types that are approaching
    const uniqueTypes = new Set<TrashType>();
    approachingObstacles.forEach(obs => uniqueTypes.add(obs.trashType));
    
    return Array.from(uniqueTypes);
  }, [obstacles, playerPosition.z]);
  
  // Only show bins for approaching trash types
  const binsToShow = useMemo(() => {
    return approachingTrashTypes.map(trashType => allBinConfigs[trashType]);
  }, [approachingTrashTypes, allBinConfigs]);

  return (
    <group position={[0, 0, -3]}>
      {binsToShow.map((bin, index) => (
        <group key={bin.type} position={[bin.x, 0, 0]}>
          {/* Recycling bin */}
          <mesh position={[0, 0.5, 0]} castShadow>
            <cylinderGeometry args={[0.4, 0.5, 1, 8]} />
            <meshLambertMaterial color={bin.color} />
          </mesh>
          
          {/* Bin lid */}
          <mesh position={[0, 1.1, 0]} castShadow>
            <cylinderGeometry args={[0.45, 0.45, 0.1, 8]} />
            <meshLambertMaterial color={new THREE.Color(bin.color).multiplyScalar(0.8)} />
          </mesh>
          
          {/* Recycling symbol on bin */}
          <mesh position={[0, 0.5, 0.51]} castShadow>
            <boxGeometry args={[0.2, 0.2, 0.02]} />
            <meshLambertMaterial color="#FFFFFF" />
          </mesh>
          
          {/* Type label on bin */}
          <mesh position={[0, 0.2, 0.51]} castShadow>
            <boxGeometry args={[0.3, 0.1, 0.02]} />
            <meshLambertMaterial color={new THREE.Color(bin.color).multiplyScalar(0.6)} />
          </mesh>
          
          {/* Visual indicator when bin is active */}
          <mesh position={[0, 1.3, 0]} castShadow>
            <coneGeometry args={[0.2, 0.3, 6]} />
            <meshLambertMaterial 
              color={bin.color} 
              transparent 
              opacity={0.8} 
            />
          </mesh>
        </group>
      ))}
    </group>
  );
}
