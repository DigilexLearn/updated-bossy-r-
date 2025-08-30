import React, { useState } from 'react';
import { View } from 'react-native';
import Welcome from '../welcome';
import ModeSelection from '../ModeSelection';
import DigraphFlow from '../digraph/DigraphFlow';
import TrigraphScreen from '../trigraph/ModeSelect';
 import BossyRFlow from '../(tabs)/BossyRFlow';


export default function HomeScreen() {
  const [screen, setScreen] = useState('welcome');

  const handleModeSelect = (mode) => {
    setScreen(mode); // 'digraph', 'trigraph', 'bossyR'
  };

  return (
    <View style={{ flex: 1 }}>
      {screen === 'welcome' && <Welcome onNext={() => setScreen('mode')} />}
      {screen === 'mode' && <ModeSelection onSelect={handleModeSelect} />}
      {screen === 'digraph' && (
        <DigraphFlow
          onExit={() => setScreen('mode')} // Back to ModeSelection
        />
      )}
      {screen === 'trigraph' && <TrigraphScreen />}
    

     {screen === 'bossyR' && <BossyRFlow onExit={() => setScreen('mode')} />}

       


    </View>
  );
}
