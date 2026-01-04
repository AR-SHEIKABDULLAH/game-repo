import { useNavigate } from "react-router-dom";
import "./LandingPage.css";

import bg from "../../assets/bg-office.jpg";
import detective from "../../assets/detective.png";
import title from "../../assets/title-undercover-alpha.png";

export default function LandingPage() {
  const navigate = useNavigate();

  const handlePlay = () => {
    navigate("/levels"); // 👈 LevelSelection route
  };

  return (
    <div
      className="landing-root"
      style={{ backgroundImage: `url(${bg})` }}
    >
      <div className="landing-safe">
        {/* Game Title */}
        <img
          src={title}
          alt="Undercover Alpha"
          className="game-title"
        />

        {/* Detective Character */}
        <img
          src={detective}
          alt="Detective"
          className="character-left"
        />

        {/* Play Button */}
        <button
          className="play-btn"
          onClick={handlePlay}
        >
          ▶ PLAY
        </button>
      </div>
    </div>
  );
}
