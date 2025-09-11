import { useFrame } from "@react-three/fiber";
import { useRecyclingGame } from "../lib/stores/useRecyclingGame";
import Player from "./Player";
import TrashObstacle from "./TrashObstacle";
import RecyclingBins from "./RecyclingBins";
import Environment from "./Environment";
import Lights from "./Lights";

export default function Game() {
  const { 
    obstacles, 
    gameState, 
    gameSpeed, 
    updateGame, 
    spawnObstacle 
  } = useRecyclingGame();

  useFrame((state, delta) => {
    if (gameState === 'playing') {
      updateGame(delta);
      
      // Spawn obstacles periodically
      if (Math.random() < 0.008) { // Adjust spawn rate
        spawnObstacle();
      }
    } else if (gameState === 'tutorial') {
      // Tutorial mode - spawn specific obstacles for learning
      updateGame(delta);
      
      // Spawn tutorial-specific obstacles less frequently
      if (Math.random() < 0.003) {
        spawnObstacle();
      }
    }
  });

  return (
    <>
      <Lights />
      <Environment />
      
      {(gameState === 'playing' || gameState === 'tutorial') && (
        <>
          <Player />
          <RecyclingBins />
          
          {obstacles.map((obstacle) => (
            <TrashObstacle key={obstacle.id} obstacle={obstacle} />
          ))}
        </>
      )}
    </>
  );
}
