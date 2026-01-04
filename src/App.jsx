import { BrowserRouter, Routes, Route } from "react-router-dom";

import LandingPage from "./components/LandingPage/LandingPage";
import LevelSelection from "./components/LevelSelection/LevelSelection";
import GameBoard from "./components/GameBoard/GameBoard";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/levels" element={<LevelSelection />} />
        <Route path="/game/:level" element={<GameBoard />} />
      </Routes>
    </BrowserRouter>
  );
}
