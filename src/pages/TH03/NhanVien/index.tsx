import React, { useState } from "react";
import { Button, Input, Table, Space } from "antd";

const NhanVien = () => {
  const [list, setList] = useState<any[]>([]);
  const [name, setName] = useState("");
  const [limit, setLimit] = useState(5);

  const add = () => {
    setList([
      ...list,
      { id: Date.now(), name, limit, rating: 0 },
    ]);
  };

  return (
    <div>
      <h2>Nhân viên</h2>

      <Space>
        <Input placeholder="Tên" onChange={(e) => setName(e.target.value)} />
        <Input
          placeholder="Số khách/ngày"
          type="number"
          onChange={(e) => setLimit(Number(e.target.value))}
        />
        <Button onClick={add}>Thêm</Button>
      </Space>

      <Table
        dataSource={list}
        rowKey="id"
        columns={[
          { title: "Tên", dataIndex: "name" },
          { title: "Giới hạn/ngày", dataIndex: "limit" },
          { title: "Đánh giá", dataIndex: "rating" },
        ]}
      />
    </div>
  );
};

export default NhanVien;