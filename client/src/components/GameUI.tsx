import { useState } from "react";
import { useRecyclingGame } from "../lib/stores/useRecyclingGame";
import { useMobileControls } from "../lib/stores/useMobileControls";
import { useI18n } from "../lib/i18n";

export default function GameUI() {
  const [showDeviceSelection, setShowDeviceSelection] = useState(false);
  const { setMobileMode } = useMobileControls();
  const { t } = useI18n();
  const { 
    score, 
    lives, 
    coins,
    gameState, 
    startGame, 
    startTutorial,
    restartGame,
    classificationMessage,
    combo,
    currentTutorialStep,
    nextTutorialStep,
    completeTutorial,
    revivePlayer,
    canRevive,
    highScore
  } = useRecyclingGame();

  const handlePlayNow = () => {
    setShowDeviceSelection(true);
  };

  const handleDeviceSelection = (isMobile: boolean) => {
    setMobileMode(isMobile);
    setShowDeviceSelection(false);
    startGame();
  };

  if (gameState === 'menu') {
    if (showDeviceSelection) {
      return (
        <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-50 z-10">
          <div className="bg-white rounded-lg p-8 text-center shadow-lg max-w-md">
            <h2 className="text-3xl font-bold text-green-600 mb-4">
              {t('selectDevice')}
            </h2>
            <p className="text-lg text-gray-700 mb-6">
              {t('howToPlay2')}
            </p>
            <div className="space-y-4">
              <button
                onClick={() => handleDeviceSelection(false)}
                className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-4 px-6 rounded-lg text-xl w-full"
              >
                💻 {t('computer')}
              </button>
              <button
                onClick={() => handleDeviceSelection(true)}
                className="bg-green-500 hover:bg-green-600 text-white font-bold py-4 px-6 rounded-lg text-xl w-full"
              >
                📱 {t('mobile')}
              </button>
            </div>
            <button
              onClick={() => setShowDeviceSelection(false)}
              className="mt-4 text-gray-500 hover:text-gray-700 underline text-sm"
            >
              {t('back')}
            </button>
          </div>
        </div>
      );
    }

    return (
      <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-50 z-10">
        <div className="bg-white rounded-lg p-8 text-center shadow-lg max-w-md">
          <h1 className="text-4xl font-bold text-green-600 mb-4">
            🌍 {t('ecoRunner')} 🌍
          </h1>
          <p className="text-lg text-gray-700 mb-6">
            {t('helpCleanStreets')}
          </p>
          <div className="mb-6 text-left">
            <h3 className="font-bold text-lg mb-2">{t('controls')}</h3>
            <p className="text-sm mb-1">← → : {t('changeLane')}</p>
            <p className="text-sm mb-1">{t('jumpAndClassify')}</p>
            <p className="text-sm">R: {t('restart')}</p>
          </div>
          <div className="mb-6 text-left">
            <h3 className="font-bold text-lg mb-2">{t('correctRecycling')}</h3>
            <p className="text-sm mb-1">🟡 {t('plastic')}</p>
            <p className="text-sm mb-1">🟢 {t('glass')}</p>
            <p className="text-sm mb-1">🟤 {t('organic')}</p>
            <p className="text-sm">🔵 {t('paper')}</p>
          </div>
          <div className="mb-6 text-left">
            <h3 className="font-bold text-lg mb-2">{t('howToPlay')}</h3>
            <p className="text-sm mb-1">• {t('moveBetweenLanes')} ← →</p>
            <p className="text-sm mb-1">• {t('positionCorrectBin')}</p>
            <p className="text-sm mb-1">• {t('jumpWithSpace')}</p>
            <p className="text-sm">• {t('avoidTrash')}</p>
          </div>
          <div className="space-y-4">
            <button
              onClick={startTutorial}
              className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-6 rounded-lg text-xl w-full"
            >
              🎓 {t('tutorial')}
            </button>
            <button
              onClick={handlePlayNow}
              className="bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-6 rounded-lg text-xl w-full"
            >
              {t('playNow')}
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (gameState === 'tutorial') {
    return (
      <>
        {/* Tutorial HUD - simplified */}
        <div className="absolute top-4 left-4 bg-blue-600 bg-opacity-90 text-white p-4 rounded-lg z-10 max-w-md">
          <div className="text-lg font-bold mb-2">🎓 {t('tutorialEcoRunner')}</div>
          {currentTutorialStep && (
            <>
              <h3 className="text-lg font-bold mb-2">{currentTutorialStep.title}</h3>
              <p className="text-sm mb-3">{currentTutorialStep.description}</p>
              <p className="text-yellow-200 font-semibold">{currentTutorialStep.instruction}</p>
            </>
          )}
        </div>
        
        {/* Tutorial Controls */}
        <div className="absolute bottom-4 right-4 bg-white bg-opacity-90 p-4 rounded-lg z-10">
          <button
            onClick={nextTutorialStep}
            className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded mr-2"
          >
            {t('continue')}
          </button>
          <button
            onClick={completeTutorial}
            className="bg-gray-500 hover:bg-gray-600 text-white font-bold py-2 px-4 rounded"
          >
            {t('skipTutorial')}
          </button>
        </div>

        {/* Tutorial classification feedback */}
        {classificationMessage && (
          <div className="absolute top-1/3 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-20">
            <div className={`text-2xl font-bold px-6 py-3 rounded-lg ${
              classificationMessage.includes(t('correct')) || classificationMessage.includes(t('well')) || classificationMessage.includes(t('excellent'))
                ? 'bg-green-500 text-white' 
                : 'bg-blue-500 text-white'
            }`}>
              {classificationMessage}
            </div>
          </div>
        )}
      </>
    );
  }

  if (gameState === 'gameOver') {
    return (
      <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-50 z-10">
        <div className="bg-white rounded-lg p-8 text-center shadow-lg max-w-md">
          <h2 className="text-3xl font-bold text-red-600 mb-4">{t('gameOver')}</h2>
          <p className="text-xl mb-2">{t('finalScore')} {score}</p>
          <p className="text-lg mb-2">🏆 {t('record')} {highScore}</p>
          <p className="text-xl mb-4">💰 {t('coins')} {coins}</p>
          
          <div className="space-y-3">
            {canRevive() && (
              <button
                onClick={revivePlayer}
                className="bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-6 rounded-lg text-lg w-full"
              >
                💖 {t('revive')} (150 {t('coins').toLowerCase()})
              </button>
            )}
            
            <button
              onClick={restartGame}
              className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded w-full"
            >
              🔄 {t('playAgain')}
            </button>
          </div>
          
          {!canRevive() && (
            <p className="text-sm text-gray-600 mt-3">
              {t('needCoinsToRevive')}
            </p>
          )}
        </div>
      </div>
    );
  }

  return (
    <>
      {/* HUD */}
      <div className="absolute top-4 left-4 bg-black bg-opacity-70 text-white p-4 rounded-lg z-10">
        <div className="text-xl font-bold mb-2">{t('score')} {score}</div>
        <div className="text-lg mb-2">🏆 {t('record')} {highScore}</div>
        <div className="text-lg mb-2">{t('lives')} {'❤️'.repeat(lives)}</div>
        <div className="text-lg mb-2">💰 {t('coins')} {coins}</div>
        {combo > 1 && (
          <div className="text-yellow-400 text-lg font-bold">
            {t('combo')}{combo}!
          </div>
        )}
      </div>

      {/* Classification feedback */}
      {classificationMessage && (
        <div className="absolute top-1/3 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-20">
          <div className={`text-3xl font-bold px-6 py-3 rounded-lg ${
            classificationMessage.includes(t('correct')) 
              ? 'bg-green-500 text-white' 
              : 'bg-red-500 text-white'
          }`}>
            {classificationMessage}
          </div>
        </div>
      )}

      {/* Instructions */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-black bg-opacity-70 text-white p-2 rounded text-sm z-10">
        {t('instructions')}
      </div>
    </>
  );
}
