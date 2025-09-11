import { useMemo } from "react";
import * as THREE from "three";

export default function RecyclingBins() {
  // Pre-calculate bin positions to match 4-lane system: [-3, -1, 1, 3]
  const binPositions = useMemo(() => [
    { x: -3, color: '#4CAF50', type: 'glass' },      // Lane 0 - Glass (Green)
    { x: -1, color: '#8D6E63', type: 'organic' },    // Lane 1 - Organic (Brown)
    { x: 1, color: '#2196F3', type: 'paper' },       // Lane 2 - Paper (Blue)
    { x: 3, color: '#F8E71C', type: 'plastic' }      // Lane 3 - Plastic (Yellow)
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
          
          {/* Type label on bin */}
          <mesh position={[0, 0.2, 0.51]} castShadow>
            <boxGeometry args={[0.3, 0.1, 0.02]} />
            <meshLambertMaterial color={new THREE.Color(bin.color).multiplyScalar(0.6)} />
          </mesh>
        </group>
      ))}
    </group>
  );
}
