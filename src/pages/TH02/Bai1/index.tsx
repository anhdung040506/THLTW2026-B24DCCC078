import React, { useState } from "react";
import { Button, Card, Space, List } from "antd";

const choices = ["Kéo", "Búa", "Bao"];

const Bai1 = () => {
  const [history, setHistory] = useState<string[]>([]);

  const playGame = (playerChoice: string) => {
    const computerChoice =
      choices[Math.floor(Math.random() * choices.length)];

    let result = "Hòa";

    if (
      (playerChoice === "Kéo" && computerChoice === "Bao") ||
      (playerChoice === "Búa" && computerChoice === "Kéo") ||
      (playerChoice === "Bao" && computerChoice === "Búa")
    ) {
      result = "Bạn thắng";
    } else if (playerChoice !== computerChoice) {
      result = "Máy thắng";
    }

    const round = `Bạn: ${playerChoice} | Máy: ${computerChoice} → ${result}`;

    setHistory([round, ...history]);
  };

  return (
    <Card title="Trò chơi Oẳn Tù Tì">
      <Space>
        {choices.map((choice) => (
          <Button key={choice} onClick={() => playGame(choice)}>
            {choice}
          </Button>
        ))}
      </Space>

      <h3 style={{ marginTop: 20 }}>Lịch sử</h3>

      <List
        bordered
        dataSource={history}
        renderItem={(item) => <List.Item>{item}</List.Item>}
      />
    </Card>
  );
};

export default Bai1;