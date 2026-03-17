import React, { useState } from "react";
import { Button, Input, Table } from "antd";

const DanhGia = () => {
  const [list, setList] = useState<any[]>([]);
  const [name, setName] = useState("");
  const [rate, setRate] = useState(5);

  const add = () => {
    setList([...list, { id: Date.now(), name, rate }]);
  };

  return (
    <div>
      <h2>Đánh giá</h2>

      <Input placeholder="Nhân viên" onChange={(e) => setName(e.target.value)} />
      <Input type="number" onChange={(e) => setRate(Number(e.target.value))} />

      <Button onClick={add}>Đánh giá</Button>

      <Table
        dataSource={list}
        rowKey="id"
        columns={[
          { title: "Nhân viên", dataIndex: "name" },
          { title: "Điểm", dataIndex: "rate" },
        ]}
      />
    </div>
  );
};

export default DanhGia;