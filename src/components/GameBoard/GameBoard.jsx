import React, { useEffect, useState, useCallback, useRef } from "react";
import { useNavigate } from "react-router-dom";
import bgGame from "../../assets/bg-office.jpg";
import detective from "../../assets/detective.png";
import { LEVEL_CONFIG } from "../LevelSelection/LevelSelection";
import "./GameBoard.css";

/* =======================
   CONSTANTS
======================= */
const COMPLIMENTS = [
  { text: "GREAT JOB!", emoji: "🎯" },
  { text: "PERFECT!", emoji: "⭐" },
  { text: "BRILLIANT!", emoji: "💎" },
  { text: "EXCELLENT!", emoji: "🏆" },
];

const DIRECTIONS = {
  1: [[0, 1], [1, 0]],
  2: [[0, 1], [1, 0], [1, 1], [0, -1]],
  3: [[0, 1], [1, 0], [1, 1], [0, -1], [-1, 0], [-1, -1], [1, -1], [-1, 1]],
};

const randomLetter = () =>
  "ABCDEFGHIJKLMNOPQRSTUVWXYZ"[Math.floor(Math.random() * 26)];

/* =======================
   GRID GENERATOR
======================= */
function generateGrid(level) {
  const { gridSize, words } = LEVEL_CONFIG[level];
  const grid = Array.from({ length: gridSize }, () =>
    Array(gridSize).fill("")
  );

  const canPlace = (word, r, c, [dr, dc]) => {
    for (let i = 0; i < word.length; i++) {
      const nr = r + dr * i;
      const nc = c + dc * i;
      if (nr < 0 || nc < 0 || nr >= gridSize || nc >= gridSize) return false;
      if (grid[nr][nc] && grid[nr][nc] !== word[i]) return false;
    }
    return true;
  };

  const place = (word, r, c, [dr, dc]) => {
    for (let i = 0; i < word.length; i++) {
      grid[r + dr * i][c + dc * i] = word[i];
    }
  };

  words.forEach(word => {
    const dirs = DIRECTIONS[level];
    for (let i = 0; i < 300; i++) {
      const r = Math.floor(Math.random() * gridSize);
      const c = Math.floor(Math.random() * gridSize);
      const dir = dirs[Math.floor(Math.random() * dirs.length)];
      if (canPlace(word, r, c, dir)) {
        place(word, r, c, dir);
        break;
      }
    }
  });

  for (let r = 0; r < gridSize; r++) {
    for (let c = 0; c < gridSize; c++) {
      if (!grid[r][c]) grid[r][c] = randomLetter();
    }
  }

  return grid;
}

/* =======================
   COMPONENT
======================= */
export default function GameBoard({ level, onBack, onComplete }) {
  const navigate = useNavigate();
  const config = LEVEL_CONFIG[level];

  const [grid, setGrid] = useState([]);
  const [selected, setSelected] = useState([]);
  const [foundWords, setFoundWords] = useState([]);
  const [foundCells, setFoundCells] = useState(new Set());
  const [timeLeft, setTimeLeft] = useState(config.timeLimit);
  const [timerActive, setTimerActive] = useState(true);
  const [compliment, setCompliment] = useState(null);
  const [isVictory, setIsVictory] = useState(false);

  const directionRef = useRef(null);

  /* INIT */
  useEffect(() => {
    setGrid(generateGrid(level));
    setFoundWords([]);
    setFoundCells(new Set());
    setSelected([]);
    setTimeLeft(config.timeLimit);
    setTimerActive(true);
    setIsVictory(false);
    directionRef.current = null;
  }, [level, config.timeLimit]);

  /* TIMER */
  useEffect(() => {
    if (!timerActive || timeLeft <= 0) return;
    const id = setInterval(() => {
      setTimeLeft(t => (t <= 1 ? 0 : t - 1));
    }, 1000);
    return () => clearInterval(id);
  }, [timerActive, timeLeft]);

  /* SELECTION */
  const startSelect = (r, c) => {
    setSelected([{ r, c }]);
    directionRef.current = null;
  };

  const moveSelect = (r, c) => {
    if (!selected.length || isVictory) return;

    const start = selected[0];
    const dr = Math.sign(r - start.r);
    const dc = Math.sign(c - start.c);

    if (dr === 0 && dc === 0) return;

    if (!directionRef.current) {
      const allowed = DIRECTIONS[level].some(
        ([ar, ac]) => ar === dr && ac === dc
      );
      if (!allowed) return;
      directionRef.current = [dr, dc];
    }

    const [fr, fc] = directionRef.current;
    if (dr !== fr || dc !== fc) return;

    const cells = [];
    let cr = start.r, cc = start.c;

    while (true) {
      cells.push({ r: cr, c: cc });
      if (cr === r && cc === c) break;
      cr += fr;
      cc += fc;
      if (
        cr < 0 || cc < 0 ||
        cr >= config.gridSize ||
        cc >= config.gridSize
      ) return;
    }

    setSelected(cells);
  };

  const triggerCompliment = () => {
    const c = COMPLIMENTS[Math.floor(Math.random() * COMPLIMENTS.length)];
    setCompliment(c);
    setTimeout(() => setCompliment(null), 1200);
  };

  const endSelect = useCallback(() => {
    if (!selected.length || isVictory) return;

    const word = selected.map(p => grid[p.r][p.c]).join("");
    const rev = word.split("").reverse().join("");

    let matched = null;
    if (config.words.includes(word) && !foundWords.includes(word)) matched = word;
    if (config.words.includes(rev) && !foundWords.includes(rev)) matched = rev;

    if (matched) {
      setFoundWords(prev => [...prev, matched]);
      setFoundCells(prev => {
        const s = new Set(prev);
        selected.forEach(p => s.add(`${p.r}-${p.c}`));
        return s;
      });
      triggerCompliment();
    }

    setSelected([]);
    directionRef.current = null;
  }, [selected, grid, foundWords, config.words, isVictory]);

  useEffect(() => {
    window.addEventListener("mouseup", endSelect);
    return () => window.removeEventListener("mouseup", endSelect);
  }, [endSelect]);

  /* VICTORY */
  useEffect(() => {
    if (foundWords.length === config.words.length && config.words.length > 0) {
      setTimerActive(false);
      setIsVictory(true);
    }
  }, [foundWords, config.words.length]);

  const timePercent = (timeLeft / config.timeLimit) * 100;

  return (
    <div className="ua-game-board" style={{ backgroundImage: `url(${bgGame})` }}>
      <img src={detective} alt="Detective" className="ua-game-detective" />

      {/* HEADER */}
      <div className="ua-game-header">
        <button className="ua-game-back-btn" onClick={onBack}>
          ← Back
        </button>

        <div className="ua-game-title-section">
          <h1 className="ua-game-level-title">
            LEVEL {level}: {config.title}
          </h1>
          <span className="ua-game-difficulty-badge">{config.difficulty}</span>
        </div>

        <div className="ua-timer-container">
          <div className="ua-timer-bar-wrapper">
            <div className="ua-timer-bar" style={{ width: `${timePercent}%` }} />
          </div>
          <span className="ua-timer-text">
            ⏱️ {Math.floor(timeLeft / 60)}:{String(timeLeft % 60).padStart(2, "0")}
          </span>
        </div>
      </div>

      {/* MAIN */}
      <div className="ua-game-main">
        <div className="ua-grid-container">
          <div
            className="ua-grid"
            style={{ gridTemplateColumns: `repeat(${config.gridSize}, 1fr)` }}
          >
            {grid.map((row, r) =>
              row.map((cell, c) => (
                <div
                  key={`${r}-${c}`}
                  className={`ua-grid-cell
                    ${selected.some(p => p.r === r && p.c === c) ? "selected" : ""}
                    ${foundCells.has(`${r}-${c}`) ? "found" : ""}`}
                  onMouseDown={() => startSelect(r, c)}
                  onMouseEnter={() => moveSelect(r, c)}
                >
                  {cell}
                </div>
              ))
            )}
          </div>
        </div>

        <div className="ua-side-panel">
          <div className="ua-words-panel">
            <div className="ua-words-title">🔎 Find Words</div>
            <div className="ua-words-list">
              {config.words.map(word => (
                <div
                  key={word}
                  className={`ua-word-item ${
                    foundWords.includes(word) ? "found" : ""
                  }`}
                >
                  {word}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* COMPLIMENT */}
      {compliment && (
        <div className="ua-compliment-toast">
          <span>{compliment.emoji}</span>
          <span>{compliment.text}</span>
        </div>
      )}

      {/* VICTORY */}
      {isVictory && (
        <div className="ua-victory-overlay">
          <h2 className="ua-victory-title">Case Solved!</h2>
          <button
            className="ua-victory-btn"
            onClick={() => onComplete(100)}
          >
            Continue
          </button>
        </div>
      )}
    </div>
  );
}
