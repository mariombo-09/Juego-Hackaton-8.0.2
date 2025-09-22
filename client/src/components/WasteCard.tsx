import { useRecyclingGame } from "../lib/stores/useRecyclingGame";

interface WasteCardProps {
  className?: string;
}

export default function WasteCard({ className }: WasteCardProps) {
  const { currentWasteItem } = useRecyclingGame();

  if (!currentWasteItem) return null;

  // Get container color based on correct container type
  const getContainerColor = (type: string) => {
    switch (type) {
      case 'glass':
        return '#2E7D32'; // Dark green
      case 'organic':
        return '#5D4037'; // Dark brown
      case 'paper':
        return '#1976D2'; // Dark blue
      case 'plastic':
        return '#FFD700'; // Yellow (updated from orange)
      default:
        return '#666666';
    }
  };

  // Get container name in Spanish
  const getContainerName = (type: string) => {
    switch (type) {
      case 'glass':
        return 'Vidrio';
      case 'organic':
        return 'Orgánico';
      case 'paper':
        return 'Papel';
      case 'plastic':
        return 'Plástico';
      default:
        return 'Desconocido';
    }
  };

  return (
    <div className={`fixed top-4 left-1/2 transform -translate-x-1/2 z-20 ${className}`}>
      <div className="bg-white border-4 border-gray-800 rounded-lg shadow-2xl p-6 max-w-md min-w-80">
        {/* Header */}
        <div className="text-center mb-4">
          <h2 className="text-xl font-bold text-gray-800 mb-2">🗂️ Clasifica este residuo</h2>
          <div className="w-full h-1 bg-gradient-to-r from-green-400 via-blue-400 to-yellow-400 rounded"></div>
        </div>

        {/* Waste Item Display */}
        <div className="text-center mb-4">
          <div className="bg-gray-100 rounded-lg p-4 mb-3">
            <span className="text-3xl mb-2 block">🗑️</span>
            <h3 className="text-lg font-bold text-gray-900">{currentWasteItem.name}</h3>
          </div>
        </div>

        {/* Container Hint */}
        <div className="text-center">
          <p className="text-sm text-gray-600 mb-2">Contenedor correcto:</p>
          <div 
            className="inline-block px-4 py-2 rounded-full text-white font-bold text-sm shadow-lg"
            style={{ backgroundColor: getContainerColor(currentWasteItem.correctContainer) }}
          >
            {getContainerName(currentWasteItem.correctContainer)}
          </div>
        </div>

        {/* Instructions */}
        <div className="mt-4 p-3 bg-blue-50 rounded-lg">
          <p className="text-xs text-blue-800 text-center">
            💡 Muévete al carril correcto y presiona <span className="font-bold">ESPACIO</span> para saltar y clasificar
          </p>
        </div>
      </div>
    </div>
  );
}