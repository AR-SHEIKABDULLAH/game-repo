import { useNavigate } from "react-router-dom";
import bgLanding from "../../assets/bg-office.jpg";
import "./LevelSelection.css";
import { useEffect, useState } from "react";

/* =========================
   LEVEL CONFIG
========================= */
const LEVEL_CONFIG = {
  1: {
    title: "Rookie Detective",
    description: "Begin your journey with simple detective words.",
    words: ["CLUE", "CASE", "FILE", "LOCK", "KEY"],
    gridSize: 8,
    timeLimit: 120,
    scoreToPass: 80,
    difficulty: "Beginner",
  },
  2: {
    title: "Field Agent",
    description: "Words appear in multiple directions.",
    words: ["ALIBI", "CODE", "TRACK", "EVIDENCE", "LOCKUP"],
    gridSize: 10,
    timeLimit: 150,
    scoreToPass: 100,
    difficulty: "Intermediate",
  },
  3: {
    title: "Master Investigator",
    description: "Advanced vocabulary in all directions.",
    words: ["SUSPECT", "FORENSIC", "UNDERCOVER", "INTERROGATION", "SURVEILLANCE"],
    gridSize: 12,
    timeLimit: 180,
    scoreToPass: 150,
    difficulty: "Advanced",
  },
};

export default function LevelSelection() {
  const navigate = useNavigate();
  const [unlockedLevel, setUnlockedLevel] = useState(1);

  useEffect(() => {
    const saved = Number(localStorage.getItem("ua_unlocked_level")) || 1;
    setUnlockedLevel(saved);
  }, []);

  return (
    <div
      className="ua-level-selection"
      style={{ backgroundImage: `url(${bgLanding})` }}
    >
      <div className="ua-level-header">
        <h1 className="ua-level-title">Select Case</h1>
        <p className="ua-level-subtitle">Choose your investigation</p>
      </div>

      <div className="ua-level-cards-container">
        {[1, 2, 3].map(levelNum => {
          const config = LEVEL_CONFIG[levelNum];
          const isUnlocked = levelNum <= unlockedLevel;

          return (
            <div
              key={levelNum}
              className={`ua-level-card ${isUnlocked ? "unlocked" : "locked"}`}
              onClick={() => isUnlocked && navigate(`/game/${levelNum}`)}
            >
              <div className="ua-card-level-number">Level {levelNum}</div>
              <div className="ua-card-difficulty">{config.difficulty}</div>

              <h2 className="ua-card-title">{config.title}</h2>
              <p className="ua-card-description">{config.description}</p>

              {!isUnlocked && (
                <div className="ua-card-lock-overlay">
                  🔒 Complete previous level
                </div>
              )}

              {isUnlocked && <div className="ua-card-stamp">OPEN</div>}
            </div>
          );
        })}
      </div>

      <button className="ua-back-button" onClick={() => navigate("/")}>
        ← Back to Menu
      </button>
    </div>
  );
}

export { LEVEL_CONFIG };
