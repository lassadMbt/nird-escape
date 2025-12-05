// src/routes/AppRoutes.jsx

import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import Lobby from "../pages/lobby";
import GamePage from "../pages/game/gamePage";
import GameOver from "../pages/game/gameOver";
import About from "../pages/about";

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/lobby" element={<Lobby />} />
        <Route path="/game" element={<GamePage />} />
        <Route path="/game-over" element={<GameOver />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </BrowserRouter>
  );
}
