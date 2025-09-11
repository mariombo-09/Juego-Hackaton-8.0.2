import { useMemo } from "react";
import * as THREE from "three";

export default function RecyclingBins() {
  // Pre-calculate bin positions
  const binPositions = useMemo(() => [
    { x: -2, color: '#4ECDC4', type: 'glass' },      // Left - Glass (Teal)
    { x: 0, color: '#95E1D3', type: 'organic' },     // Center - Organic (Green)
    { x: 2, color: '#FF6B6B', type: 'plastic' }      // Right - Plastic (Red)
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
      
      {/* Paper bin (yellow) positioned slightly behind */}
      <group position={[0, 0, -1]}>
        <mesh position={[0, 0.5, 0]} castShadow>
          <cylinderGeometry args={[0.4, 0.5, 1, 8]} />
          <meshLambertMaterial color="#F8E71C" />
        </mesh>
        
        <mesh position={[0, 1.1, 0]} castShadow>
          <cylinderGeometry args={[0.45, 0.45, 0.1, 8]} />
          <meshLambertMaterial color={new THREE.Color("#F8E71C").multiplyScalar(0.8)} />
        </mesh>
        
        <mesh position={[0, 0.5, 0.51]} castShadow>
          <boxGeometry args={[0.2, 0.2, 0.02]} />
          <meshLambertMaterial color="#FFFFFF" />
        </mesh>
      </group>
    </group>
  );
}
