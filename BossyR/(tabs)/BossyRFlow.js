// app/(tabs)/BossyRFlow.js
import React, { useState } from 'react';
import BossyRModeSelect from './BossyRModeSelect';
import BossyRLevels from './BossyRLevels';
import BossyRLearnScreen from './BossyRLearnScreen';
import BossyRGameScreen from './BossyRGame';

export default function BossyRFlow({ onExit }) {
  const [currentScreen, setCurrentScreen] = useState('mode'); // mode | level | learn | game
  const [selectedLevel, setSelectedLevel] = useState(null);
  const [selectedMode, setSelectedMode] = useState(); // ✅ Make sure this line is NOT commented out

  const handleModeSelect = (mode) => {
    console.log("handleModeSelect called with:", mode);
    setSelectedMode(mode); // ✅ This will fail if setSelectedMode is undefined
    setSelectedLevel(null); 
    setCurrentScreen('level');
  };

  const handleLevelSelect = (level) => {
    setSelectedLevel(level);
    setCurrentScreen('learn');
  };

  const handleFinishLearn = () => {
    setCurrentScreen('game');
  };

  const handleBack = () => {
    if (currentScreen === 'level') {
      setCurrentScreen('mode');
    } else if (currentScreen === 'learn') {
      setCurrentScreen('level');
    } else if (currentScreen === 'game') {
      onExit?.();
    }
  };

  return (
    <>
      {currentScreen === 'mode' && (
        <BossyRModeSelect onSelectMode={handleModeSelect} />
      )}

      {currentScreen === 'level' && (
        <BossyRLevels onSelectLevel={handleLevelSelect} onBack={handleBack} />
      )}

      {currentScreen === 'learn' && (
        <BossyRLearnScreen
          level={selectedLevel}
          onFinishLearn={handleFinishLearn}
          onBack={handleBack}
        />
      )}

      {currentScreen === 'game' && (
        <BossyRGameScreen level={selectedLevel} onBack={handleBack} />
      )}
    </>
  );
}