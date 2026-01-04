import React, { useState } from 'react';
import LandingPage from '../components/LandingPage/LandingPage';
import LevelSelection from '../components/LevelSelection/LevelSelection';
import GameBoard from '../components/GameBoard/GameBoard';
import LearnModal from '../components/LearnModal/LearnModal';

const Index = () => {
  const [screen, setScreen] = useState('landing');
  const [currentLevel, setCurrentLevel] = useState(null);
  const [unlockedLevels, setUnlockedLevels] = useState([1]);
  const [totalScore, setTotalScore] = useState(0);
  const [showLearnModal, setShowLearnModal] = useState(false);

  /* ---------- NAVIGATION ---------- */
  const handlePlay = () => {
    setScreen('levels');
  };

  const handleSelectLevel = (level) => {
    if (!unlockedLevels.includes(level)) return; // safety
    setCurrentLevel(level);
    setScreen('game');
  };

  const handleBackToLevels = () => {
    setScreen('levels');
  };

  const handleBackToLanding = () => {
    setScreen('landing');
  };

  /* ---------- LEVEL COMPLETE (FIXED) ---------- */
  const handleLevelComplete = (score) => {
    // Update total score
    setTotalScore(prev => prev + score);

    // Unlock ONLY next level
    setUnlockedLevels(prev => {
      const nextLevel = currentLevel + 1;
      if (nextLevel <= 3 && !prev.includes(nextLevel)) {
        return [...prev, nextLevel];
      }
      return prev;
    });

    setCurrentLevel(null);
    setScreen('levels');
  };

  /* ---------- LEARN MODAL ---------- */
  const handleLearnMore = () => {
    setShowLearnModal(true);
  };

  const handleCloseLearnModal = () => {
    setShowLearnModal(false);
  };

  return (
    <>
      {screen === 'landing' && (
        <LandingPage onPlay={handlePlay} />
      )}

      {screen === 'levels' && (
        <LevelSelection
          onSelectLevel={handleSelectLevel}
          onBack={handleBackToLanding}
          unlockedLevels={unlockedLevels}
          totalScore={totalScore}
        />
      )}

      {screen === 'game' && currentLevel && (
        <GameBoard
          level={currentLevel}
          onBack={handleBackToLevels}
          onComplete={handleLevelComplete}
          onLearnMore={handleLearnMore}
        />
      )}

      {showLearnModal && (
        <LearnModal onClose={handleCloseLearnModal} />
      )}
    </>
  );
};

export default Index;
