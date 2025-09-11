import { useMemo } from "react";
import * as THREE from "three";

export default function RecyclingBins() {
  // Pre-calculate bin positions
  const binPositions = useMemo(() => [
    { x: -2, color: '#4CAF50', type: 'glass' },      // Left - Glass (Green)
    { x: 0, color: '#8D6E63', type: 'organic' },     // Center - Organic (Brown)
    { x: 2, color: '#F8E71C', type: 'plastic' }      // Right - Plastic (Yellow)
  ], []);

  return (
    <group position={[0, 0, -3]}>
      {binPositions.map((bin, index) => (
        <group key={index} position={[bin.x, 0, 0]}>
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
        </group>
      ))}
      
      {/* Paper bin (blue) positioned slightly behind */}
      <group position={[0, 0, -1]}>
        <mesh position={[0, 0.5, 0]} castShadow>
          <cylinderGeometry args={[0.4, 0.5, 1, 8]} />
          <meshLambertMaterial color="#2196F3" />
        </mesh>
        
        <mesh position={[0, 1.1, 0]} castShadow>
          <cylinderGeometry args={[0.45, 0.45, 0.1, 8]} />
          <meshLambertMaterial color={new THREE.Color("#2196F3").multiplyScalar(0.8)} />
        </mesh>
        
        <mesh position={[0, 0.5, 0.51]} castShadow>
          <boxGeometry args={[0.2, 0.2, 0.02]} />
          <meshLambertMaterial color="#FFFFFF" />
        </mesh>
      </group>
    </group>
  );
}
