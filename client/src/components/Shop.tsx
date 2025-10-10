import { useState } from 'react';
import { useRecyclingGame } from '../lib/stores/useRecyclingGame';
import { usePlayerSkins, AVAILABLE_SKINS } from '../lib/stores/usePlayerSkins';

export default function Shop() {
  const [isOpen, setIsOpen] = useState(false);
  const { coins } = useRecyclingGame();
  const { purchaseSkin, selectSkin, getCurrentSkin, isPurchased } = usePlayerSkins();
  const currentSkin = getCurrentSkin();

  const handlePurchase = (skinId: string) => {
    const result = purchaseSkin(skinId, coins);
    if (result.success) {
      // Update coins in the game store
      const { set: setGameState } = useRecyclingGame.getState() as any;
      setGameState({ coins: result.newCoins });
      
      // Save to localStorage
      try {
        localStorage.setItem('ecorunner_coins', result.newCoins.toString());
      } catch (error) {
        console.warn('Failed to save coins:', error);
      }
      
      // Auto-select the purchased skin
      selectSkin(skinId);
    }
  };

  return (
    <>
      {/* Shop button on the right edge */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed right-0 top-1/2 transform -translate-y-1/2 bg-yellow-500 hover:bg-yellow-600 text-white font-bold py-6 px-3 rounded-l-lg shadow-lg z-30 transition-all"
        style={{ borderRadius: '8px 0 0 8px' }}
      >
        <div className="flex flex-col items-center">
          <span className="text-2xl mb-1">🛒</span>
          <span className="text-xs">TIENDA</span>
        </div>
      </button>

      {/* Shop panel */}
      {isOpen && (
        <div className="fixed right-0 top-0 h-full w-96 bg-white shadow-2xl z-40 transform transition-transform duration-300 ease-in-out overflow-y-auto">
          {/* Header with coins */}
          <div className="bg-gradient-to-r from-yellow-400 to-yellow-600 p-4 sticky top-0 z-10">
            <div className="flex justify-between items-center mb-2">
              <h2 className="text-2xl font-bold text-white">🛒 Tienda</h2>
              <button
                onClick={() => setIsOpen(false)}
                className="text-white hover:text-gray-200 text-2xl font-bold"
              >
                ✕
              </button>
            </div>
            <div className="bg-white bg-opacity-20 rounded-lg p-3 text-center">
              <p className="text-white text-lg font-semibold">💰 Tus Monedas</p>
              <p className="text-3xl font-bold text-white">{coins}</p>
            </div>
          </div>

          {/* Skins grid */}
          <div className="p-4 space-y-3">
            {AVAILABLE_SKINS.map((skin) => {
              const purchased = isPurchased(skin.id);
              const isCurrentSkin = currentSkin.id === skin.id;
              const canAfford = coins >= skin.price;

              return (
                <div
                  key={skin.id}
                  className={`border-2 rounded-lg p-3 transition-all ${
                    isCurrentSkin 
                      ? 'border-green-500 bg-green-50' 
                      : purchased 
                      ? 'border-blue-300 bg-blue-50' 
                      : 'border-gray-200 bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex-1">
                      <h3 className="font-bold text-gray-800">{skin.name}</h3>
                      <div className="flex gap-1 mt-1">
                        <div 
                          className="w-4 h-4 rounded-full border border-gray-300" 
                          style={{ backgroundColor: skin.colors.body }}
                        />
                        <div 
                          className="w-4 h-4 rounded-full border border-gray-300" 
                          style={{ backgroundColor: skin.colors.legs }}
                        />
                        <div 
                          className="w-4 h-4 rounded-full border border-gray-300" 
                          style={{ backgroundColor: skin.colors.hair }}
                        />
                        {skin.hasHat && (
                          <span className="text-sm ml-1">🧢</span>
                        )}
                      </div>
                    </div>
                    <div className="text-right">
                      {skin.price === 0 ? (
                        <span className="text-green-600 font-bold text-sm">GRATIS</span>
                      ) : (
                        <span className="text-yellow-600 font-bold">{skin.price} 💰</span>
                      )}
                    </div>
                  </div>

                  <div className="flex gap-2">
                    {!purchased ? (
                      <button
                        onClick={() => handlePurchase(skin.id)}
                        disabled={!canAfford}
                        className={`flex-1 py-2 px-4 rounded font-semibold text-sm transition-all ${
                          canAfford
                            ? 'bg-green-500 hover:bg-green-600 text-white'
                            : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                        }`}
                      >
                        {canAfford ? '💳 Comprar' : '🔒 Bloqueado'}
                      </button>
                    ) : isCurrentSkin ? (
                      <button
                        disabled
                        className="flex-1 py-2 px-4 rounded font-semibold text-sm bg-green-500 text-white"
                      >
                        ✓ Equipado
                      </button>
                    ) : (
                      <button
                        onClick={() => selectSkin(skin.id)}
                        className="flex-1 py-2 px-4 rounded font-semibold text-sm bg-blue-500 hover:bg-blue-600 text-white transition-all"
                      >
                        👕 Equipar
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </>
  );
}
