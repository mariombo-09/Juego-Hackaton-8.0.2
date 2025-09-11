import { create } from "zustand";
import { subscribeWithSelector } from "zustand/middleware";
import { TrashObstacle, GameState, TrashType, Vector3, TutorialStep } from "../../types/game";

interface RecyclingGameState {
  // Game state
  gameState: GameState;
  score: number;
  lives: number;
  gameSpeed: number;
  combo: number;
  
  // Tutorial state
  tutorialStep: number;
  currentTutorialStep: TutorialStep | null;
  tutorialCompleted: boolean;
  
  // Player state
  playerPosition: Vector3;
  playerLane: number; // 0 = glass (left), 1 = organic, 2 = paper, 3 = plastic (right)
  isJumping: boolean;
  jumpStartTime: number;
  
  // Game objects
  obstacles: TrashObstacle[];
  nextObstacleId: number;
  
  // UI feedback
  classificationMessage: string | null;
  messageTimeout: NodeJS.Timeout | null;
  
  // Actions
  startGame: () => void;
  startTutorial: () => void;
  restartGame: () => void;
  endGame: () => void;
  setPlayerLane: (lane: number) => void;
  jump: () => void;
  spawnObstacle: () => void;
  removeObstacle: (id: number) => void;
  updateGame: (delta: number) => void;
  classifyTrash: (obstacle: TrashObstacle) => void;
  nextTutorialStep: () => void;
  completeTutorial: () => void;
}

const LANE_POSITIONS = [-3, -1, 1, 3]; // x positions for 4 lanes: glass, organic, paper, plastic
const JUMP_DURATION = 0.8; // seconds
const JUMP_HEIGHT = 2;

const TUTORIAL_STEPS: TutorialStep[] = [
  {
    id: 'welcome',
    title: '¡Bienvenido a EcoRunner!',
    description: 'Aprenderás a clasificar basura para ayudar al medio ambiente.',
    instruction: 'Lee la información y haz clic en "Continuar"',
  },
  {
    id: 'movement',
    title: 'Movimiento por Carriles',
    description: 'Usa las teclas de flecha o A/D para moverte entre carriles.',
    instruction: 'Prueba mover tu personaje a la izquierda',
    targetAction: 'move-left',
    completionMessage: '¡Bien! Ahora prueba mover a la derecha',
  },
  {
    id: 'jumping',
    title: 'Saltar y Clasificar',
    description: 'Presiona ESPACIO para saltar sobre obstáculos y clasificar basura.',
    instruction: 'Presiona ESPACIO para saltar',
    targetAction: 'jump',
    completionMessage: '¡Excelente! El salto también sirve para clasificar basura.',
  },
  {
    id: 'trash-types',
    title: 'Tipos de Basura y Colores',
    description: 'Hay 4 tipos de basura: Plástico (amarillo), Vidrio (verde), Orgánico (marrón), y Papel (azul).',
    instruction: 'Memoriza los colores correctos para cada tipo de basura',
  },
  {
    id: 'classification',
    title: 'Clasificación Correcta',
    description: 'Muévete al carril del cubo correcto y salta para clasificar. De izquierda a derecha: Vidrio=verde, Orgánico=marrón, Papel=azul, Plástico=amarillo.',
    instruction: 'Clasifica correctamente la basura que aparece',
    targetAction: 'classify-correct',
    completionMessage: '¡Perfecto! Has aprendido a reciclar correctamente.',
  }
];

export const useRecyclingGame = create<RecyclingGameState>()(
  subscribeWithSelector((set, get) => ({
    // Initial state
    gameState: 'menu',
    score: 0,
    lives: 3,
    gameSpeed: 8,
    combo: 1,
    
    // Tutorial state
    tutorialStep: 0,
    currentTutorialStep: null,
    tutorialCompleted: false,
    
    playerPosition: { x: 0, y: 0.5, z: 0 },
    playerLane: 1, // Start in second lane (organic)
    isJumping: false,
    jumpStartTime: 0,
    
    obstacles: [],
    nextObstacleId: 1,
    
    classificationMessage: null,
    messageTimeout: null,
    
    startGame: () => {
      console.log("Starting game");
      set({
        gameState: 'playing',
        score: 0,
        lives: 3,
        obstacles: [],
        playerLane: 1,
        playerPosition: { x: 0, y: 0.5, z: 0 },
        isJumping: false,
        combo: 1
      });
    },
    
    startTutorial: () => {
      console.log("Starting tutorial");
      set({
        gameState: 'tutorial',
        score: 0,
        lives: 3,
        obstacles: [],
        playerLane: 1,
        playerPosition: { x: 0, y: 0.5, z: 0 },
        isJumping: false,
        combo: 1,
        tutorialStep: 0,
        currentTutorialStep: TUTORIAL_STEPS[0]
      });
    },
    
    restartGame: () => {
      const { messageTimeout } = get();
      if (messageTimeout) clearTimeout(messageTimeout);
      
      set({
        gameState: 'menu',
        score: 0,
        lives: 3,
        obstacles: [],
        playerLane: 1,
        playerPosition: { x: 0, y: 0.5, z: 0 },
        isJumping: false,
        classificationMessage: null,
        messageTimeout: null,
        combo: 1
      });
    },
    
    endGame: () => {
      console.log("Game over");
      set({ gameState: 'gameOver' });
    },
    
    setPlayerLane: (lane: number) => {
      const clampedLane = Math.max(0, Math.min(3, lane));
      console.log(`Setting player lane to ${clampedLane}`);
      
      set((state) => ({
        playerLane: clampedLane,
        playerPosition: {
          ...state.playerPosition,
          x: LANE_POSITIONS[clampedLane]
        }
      }));
    },
    
    jump: () => {
      const currentTime = Date.now() / 1000;
      console.log("Player jumping");
      
      set({
        isJumping: true,
        jumpStartTime: currentTime
      });
      
      // Check for nearby obstacles to classify
      const { obstacles, playerLane } = get();
      const nearbyObstacle = obstacles.find(obs => 
        obs.lane === playerLane && 
        obs.position.z >= -2 && 
        obs.position.z <= 2
      );
      
      if (nearbyObstacle) {
        get().classifyTrash(nearbyObstacle);
      }
    },
    
    spawnObstacle: () => {
      const { nextObstacleId } = get();
      const trashTypes: TrashType[] = ['plastic', 'glass', 'organic', 'paper'];
      const randomType = trashTypes[Math.floor(Math.random() * trashTypes.length)];
      const randomLane = Math.floor(Math.random() * 4); // Now using 4 lanes
      
      // Spawn obstacles within interaction range (z between -2 and 2)
      const randomZ = (Math.random() - 0.5) * 4; // Between -2 and 2
      
      const obstacle: TrashObstacle = {
        id: nextObstacleId,
        trashType: randomType,
        position: {
          x: LANE_POSITIONS[randomLane],
          y: 0.3,
          z: randomZ
        },
        lane: randomLane
      };
      
      set((state) => ({
        obstacles: [...state.obstacles, obstacle],
        nextObstacleId: nextObstacleId + 1
      }));
    },
    
    removeObstacle: (id: number) => {
      set((state) => ({
        obstacles: state.obstacles.filter(obs => obs.id !== id)
      }));
    },
    
    updateGame: (delta: number) => {
      const state = get();
      
      // Update jump animation
      if (state.isJumping) {
        const currentTime = Date.now() / 1000;
        const jumpProgress = (currentTime - state.jumpStartTime) / JUMP_DURATION;
        
        if (jumpProgress >= 1) {
          // Landing
          set({
            isJumping: false,
            playerPosition: {
              ...state.playerPosition,
              y: 0.5
            }
          });
        } else {
          // Jump arc (parabolic)
          const height = 0.5 + JUMP_HEIGHT * Math.sin(jumpProgress * Math.PI);
          set({
            playerPosition: {
              ...state.playerPosition,
              y: height
            }
          });
        }
      }
      
      // Check for collisions with obstacles (if not jumping)
      if (!state.isJumping) {
        const playerObstacle = state.obstacles.find(obs =>
          obs.lane === state.playerLane &&
          obs.position.z >= -1 &&
          obs.position.z <= 1
        );
        
        if (playerObstacle) {
          // Hit obstacle - lose life
          console.log("Hit obstacle, losing life");
          const newLives = state.lives - 1;
          
          get().removeObstacle(playerObstacle.id);
          
          if (newLives <= 0) {
            get().endGame();
          } else {
            set({ 
              lives: newLives,
              combo: 1 // Reset combo on hit
            });
          }
        }
      }
      
      // Increase game speed over time
      const speedIncrease = delta * 0.1;
      set((state) => ({
        gameSpeed: Math.min(state.gameSpeed + speedIncrease, 15)
      }));
    },
    
    classifyTrash: (obstacle: TrashObstacle) => {
      const { playerLane, combo } = get();
      let isCorrect = false;
      let message = "";
      
      // Determine correct classification based on player lane and trash type
      switch (playerLane) {
        case 0: // Lane 0 - Glass (green)
          isCorrect = obstacle.trashType === 'glass';
          break;
        case 1: // Lane 1 - Organic (brown)
          isCorrect = obstacle.trashType === 'organic';
          break;
        case 2: // Lane 2 - Paper (blue)
          isCorrect = obstacle.trashType === 'paper';
          break;
        case 3: // Lane 3 - Plastic (yellow)
          isCorrect = obstacle.trashType === 'plastic';
          break;
      }
      
      if (isCorrect) {
        const points = 10 * combo;
        message = `¡Correcto! +${points} puntos`;
        
        set((state) => ({
          score: state.score + points,
          combo: Math.min(state.combo + 1, 5) // Max combo of 5
        }));
      } else {
        message = `¡Incorrecto! Era ${obstacle.trashType}`;
        set({ combo: 1 }); // Reset combo
      }
      
      // Remove the obstacle
      get().removeObstacle(obstacle.id);
      
      // Show message
      const { messageTimeout } = get();
      if (messageTimeout) clearTimeout(messageTimeout);
      
      const timeout = setTimeout(() => {
        set({ classificationMessage: null, messageTimeout: null });
      }, 2000);
      
      set({
        classificationMessage: message,
        messageTimeout: timeout
      });
      
      console.log(`Classification: ${message}`);
    },
    
    nextTutorialStep: () => {
      const { tutorialStep } = get();
      const nextStep = tutorialStep + 1;
      
      if (nextStep >= TUTORIAL_STEPS.length) {
        get().completeTutorial();
        return;
      }
      
      set({
        tutorialStep: nextStep,
        currentTutorialStep: TUTORIAL_STEPS[nextStep]
      });
    },
    
    completeTutorial: () => {
      set({
        tutorialCompleted: true,
        gameState: 'menu',
        currentTutorialStep: null
      });
      
      // Show completion message
      const timeout = setTimeout(() => {
        set({ classificationMessage: null, messageTimeout: null });
      }, 3000);
      
      set({
        classificationMessage: '¡Tutorial completado! Ahora puedes jugar el juego completo.',
        messageTimeout: timeout
      });
    }
  }))
);
