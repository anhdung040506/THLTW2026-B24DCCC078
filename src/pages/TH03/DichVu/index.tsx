import React, { useState } from "react";
import { Button, Input, Table } from "antd";

const DichVu = () => {
  const [list, setList] = useState<any[]>([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState(0);

  const add = () => {
    setList([...list, { id: Date.now(), name, price }]);
  };

  return (
    <div>
      <h2>Dịch vụ</h2>

      <Input placeholder="Tên dịch vụ" onChange={(e) => setName(e.target.value)} />
      <Input placeholder="Giá" type="number" onChange={(e) => setPrice(Number(e.target.value))} />

      <Button onClick={add}>Thêm</Button>

      <Table
        dataSource={list}
        rowKey="id"
        columns={[
          { title: "Tên", dataIndex: "name" },
          { title: "Giá", dataIndex: "price" },
        ]}
      />
    </div>
  );
};

export default DichVu;