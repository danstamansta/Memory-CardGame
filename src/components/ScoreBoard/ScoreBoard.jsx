import "./ScoreBoard.css";

export default function ScoreBoard({ score, highScore }) {
  return (
    <div className="score-board">
      <h1>Pokemon Memory Game</h1>
      <h2>Don't click the same button twice</h2>
      <h3>Score: {score}</h3>
      <h3>High Score: {highScore}</h3>
    </div>
  );
}