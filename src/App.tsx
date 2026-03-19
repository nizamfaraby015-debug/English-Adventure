/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { GameProvider, useGame } from './store/GameContext';
import { HomeScreen } from './screens/HomeScreen';
import { WorldMapScreen } from './screens/WorldMapScreen';
import { LevelSelectScreen } from './screens/LevelSelectScreen';
import { StageSelectScreen } from './screens/StageSelectScreen';
import { GameScreen } from './screens/GameScreen';
import { ScoreScreen } from './screens/ScoreScreen';
import { ProfileScreen } from './screens/ProfileScreen';
import { SplashScreen } from './screens/SplashScreen';
import { MatchWorldMapScreen } from './screens/MatchWorldMapScreen';
import { MatchLevelSelectScreen } from './screens/MatchLevelSelectScreen';
import { MatchStageSelectScreen } from './screens/MatchStageSelectScreen';
import { MatchGameScreen } from './screens/MatchGameScreen';

const ScreenManager: React.FC = () => {
  const { currentScreen } = useGame();

  switch (currentScreen) {
    case 'splash': return <SplashScreen />;
    case 'home': return <HomeScreen />;
    case 'world_map': return <WorldMapScreen />;
    case 'level_select': return <LevelSelectScreen />;
    case 'stage_select': return <StageSelectScreen />;
    case 'game': return <GameScreen />;
    case 'score': return <ScoreScreen />;
    case 'profile': return <ProfileScreen />;
    case 'match_world_map': return <MatchWorldMapScreen />;
    case 'match_level_select': return <MatchLevelSelectScreen />;
    case 'match_stage_select': return <MatchStageSelectScreen />;
    case 'match_game': return <MatchGameScreen />;
    default: return <HomeScreen />;
  }
};

export default function App() {
  return (
    <GameProvider>
      <ScreenManager />
    </GameProvider>
  );
}

