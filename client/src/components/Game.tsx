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
      
      // Spawn fewer obstacles since they're static (reduce spawn rate significantly)
      if (obstacles.length < 15 && Math.random() < 0.002) { // Limit to 15 obstacles max
        spawnObstacle();
      }
    } else if (gameState === 'tutorial') {
      // Tutorial mode - spawn specific obstacles for learning
      updateGame(delta);
      
      // Spawn tutorial-specific obstacles less frequently and with limit
      if (obstacles.length < 8 && Math.random() < 0.001) { // Limit to 8 obstacles in tutorial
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
