import React from "react";
import { Card, Progress } from "antd";

const Budget = () => {

  const data = [
    { type: "Ăn uống", value: 300 },
    { type: "Di chuyển", value: 200 },
    { type: "Lưu trú", value: 400 }
  ];

  const total = data.reduce((sum, item) => sum + item.value, 0);

  return (
    <div style={{ padding: 20 }}>

      <h2>Quản lý ngân sách</h2>

      {data.map((item, index) => {

        const percent = Math.round((item.value / total) * 100);

        return (
          <Card key={index} style={{ marginBottom: 15 }}>
            
            <h4>{item.type}</h4>

            <Progress percent={percent} />

            <p>
              {item.value} VNĐ ({percent}%)
            </p>

          </Card>
        );

      })}

      <Card>
        <h3>Tổng ngân sách: {total} VNĐ</h3>
      </Card>

    </div>
  );

};

export default Budget;