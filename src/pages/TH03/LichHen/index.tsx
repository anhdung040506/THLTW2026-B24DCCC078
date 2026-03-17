import React, { useState } from "react";
import { Button, Input, Table, message } from "antd";

const LichHen = () => {
  const [list, setList] = useState<any[]>([]);
  const [name, setName] = useState("");
  const [time, setTime] = useState("");

  const add = () => {
    const isExist = list.find((i) => i.time === time);

    if (isExist) {
      message.error("Trùng lịch!");
      return;
    }

    setList([...list, { id: Date.now(), name, time, status: "Chờ" }]);
  };

  return (
    <div>
      <h2>Lịch hẹn</h2>

      <Input placeholder="Khách hàng" onChange={(e) => setName(e.target.value)} />
      <Input placeholder="Thời gian (vd: 10h)" onChange={(e) => setTime(e.target.value)} />

      <Button onClick={add}>Đặt lịch</Button>

      <Table
        dataSource={list}
        rowKey="id"
        columns={[
          { title: "Khách", dataIndex: "name" },
          { title: "Thời gian", dataIndex: "time" },
          { title: "Trạng thái", dataIndex: "status" },
        ]}
      />
    </div>
  );
};

export default LichHen;