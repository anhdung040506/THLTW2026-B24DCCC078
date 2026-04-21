import React, { useState } from "react";
import { Table } from "antd";
import { tags } from "../data";

export default () => {

  const [data] = useState(tags.map(t => ({ name: t })));

  return (
    <Table
      dataSource={data}
      columns={[{ title: "Tag", dataIndex: "name" }]}
      rowKey="name"
    />
  );
};