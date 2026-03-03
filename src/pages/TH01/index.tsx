import React, { useState } from "react";

const GuessNumberGame: React.FC = () => {
  const [randomNumber, setRandomNumber] = useState<number>(
    Math.floor(Math.random() * 100) + 1
  );
  const [attempts, setAttempts] = useState<number>(10);
  const [message, setMessage] = useState<string>("");
  const [guess, setGuess] = useState<string>("");

  const handleGuess = () => {
    const userGuess = parseInt(guess);

    if (isNaN(userGuess) || userGuess < 1 || userGuess > 100) {
      setMessage("Vui lòng nhập một số hợp lệ từ 1 đến 100.");
      return;
    }

    if (userGuess === randomNumber) {
      setMessage("Chúc mừng! Bạn đã đoán đúng!");
      setAttempts(0); // Kết thúc trò chơi
    } else if (attempts - 1 === 0) {
      setMessage(`Bạn đã hết lượt! Số đúng là ${randomNumber}.`);
      setAttempts(0); // Kết thúc trò chơi
    } else if (userGuess < randomNumber) {
      setMessage(`Bạn đoán quá thấp! Còn ${attempts - 1} lượt đoán.`);
      setAttempts(attempts - 1);
    } else {
      setMessage(`Bạn đoán quá cao! Còn ${attempts - 1} lượt đoán.`);
      setAttempts(attempts - 1);
    }

    setGuess(""); // Reset ô nhập
  };

  const resetGame = () => {
    setRandomNumber(Math.floor(Math.random() * 100) + 1);
    setAttempts(10);
    setMessage("");
    setGuess("");
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Trò chơi đoán số</h1>
      <p>Hệ thống đã chọn một số từ 1 đến 100. Bạn có 10 lượt đoán!</p>
      <input
        type="number"
        value={guess}
        onChange={(e) => setGuess(e.target.value)}
        placeholder="Nhập số bạn đoán"
        disabled={attempts === 0}
        style={{
          padding: "10px",
          width: "200px",
          marginBottom: "10px",
          borderRadius: "4px",
          border: "1px solid #ccc",
        }}
      />
      <br />
      <button
        onClick={handleGuess}
        disabled={attempts === 0}
        style={{
          padding: "10px 20px",
          backgroundColor: "#007bff",
          color: "#fff",
          border: "none",
          borderRadius: "4px",
          cursor: "pointer",
          marginRight: "10px",
        }}
      >
        Đoán
      </button>
      <button
        onClick={resetGame}
        style={{
          padding: "10px 20px",
          backgroundColor: "#28a745",
          color: "#fff",
          border: "none",
          borderRadius: "4px",
          cursor: "pointer",
        }}
      >
        Chơi lại
      </button>
      <div style={{ marginTop: "20px", fontSize: "18px", color: "#555" }}>
        {message}
      </div>
    </div>
  );
};

export default GuessNumberGame;