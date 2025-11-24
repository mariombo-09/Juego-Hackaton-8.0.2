import { useEffect, useRef, useState } from "react";
import { useMobileControls } from "../lib/stores/useMobileControls";
import { useRecyclingGame } from "../lib/stores/useRecyclingGame";
import { useI18n } from "../lib/i18n";

export default function MobileControls() {
  const { isMobileMode, setJoystickDirection, setJumpPressed } = useMobileControls();
  const { gameState } = useRecyclingGame();
  const { t } = useI18n();
  const [activeDirection, setActiveDirection] = useState<'left' | 'right' | null>(null);
  const [jumpActive, setJumpActive] = useState(false);
  const joystickRef = useRef<HTMLDivElement>(null);

  // Solo mostrar controles en modo móvil y cuando el juego está activo
  if (!isMobileMode || (gameState !== 'playing' && gameState !== 'tutorial')) {
    return null;
  }

  // 🔁 Invertimos los controles izquierda/derecha
  const handleJoystickLeft = () => {
    setActiveDirection('left');
    setJoystickDirection('right'); // ← invertido
  };

  const handleJoystickRight = () => {
    setActiveDirection('right');
    setJoystickDirection('left'); // ← invertido
  };

  const handleJoystickRelease = () => {
    setActiveDirection(null);
    setJoystickDirection(null);
  };

  const handleJumpPress = () => {
    setJumpActive(true);
    setJumpPressed(true);
  };

  const handleJumpRelease = () => {
    setJumpActive(false);
    setJumpPressed(false);
  };

  return (
    <div className="absolute bottom-4 right-4 flex flex-col items-end gap-4 z-30 pointer-events-none">
      {/* Botón de Salto */}
      <div className="pointer-events-auto">
        <button
          onTouchStart={handleJumpPress}
          onTouchEnd={handleJumpRelease}
          onMouseDown={handleJumpPress}
          onMouseUp={handleJumpRelease}
          onMouseLeave={handleJumpRelease}
          className={`
            w-20 h-20 rounded-full font-bold text-xl
            transition-all duration-100
            shadow-lg border-4
            ${jumpActive 
              ? 'bg-yellow-400 border-yellow-600 scale-95' 
              : 'bg-yellow-300 border-yellow-500'
            }
          `}
          style={{ touchAction: 'none' }}
        >
          <div className="text-white text-2xl">⬆️</div>
          <div className="text-xs text-white font-bold">{t('jump')}</div>
        </button>
      </div>

      {/* Joystick de Movimiento */}
      <div className="pointer-events-auto" ref={joystickRef}>
        <div className="bg-black bg-opacity-50 p-2 rounded-2xl">
          <div className="text-white text-xs text-center mb-1 font-bold">{t('move')}</div>
          <div className="flex gap-2">
            {/* Botón Izquierda */}
            <button
              onTouchStart={handleJoystickLeft}
              onTouchEnd={handleJoystickRelease}
              onMouseDown={handleJoystickLeft}
              onMouseUp={handleJoystickRelease}
              onMouseLeave={handleJoystickRelease}
              className={`
                w-16 h-16 rounded-lg font-bold text-2xl
                transition-all duration-100
                shadow-lg border-4
                ${activeDirection === 'left'
                  ? 'bg-blue-400 border-blue-600 scale-95'
                  : 'bg-blue-300 border-blue-500'
                }
              `}
              style={{ touchAction: 'none' }}
            >
              ◀️
            </button>

            {/* Botón Derecha */}
            <button
              onTouchStart={handleJoystickRight}
              onTouchEnd={handleJoystickRelease}
              onMouseDown={handleJoystickRight}
              onMouseUp={handleJoystickRelease}
              onMouseLeave={handleJoystickRelease}
              className={`
                w-16 h-16 rounded-lg font-bold text-2xl
                transition-all duration-100
                shadow-lg border-4
                ${activeDirection === 'right'
                  ? 'bg-blue-400 border-blue-600 scale-95'
                  : 'bg-blue-300 border-blue-500'
                }
              `}
              style={{ touchAction: 'none' }}
            >
              ▶️
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
