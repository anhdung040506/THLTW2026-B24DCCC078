import React, { useState } from "react";
import { Table, Button, Popconfirm } from "antd";
import { posts } from "../data";

export default () => {

  const [data, setData] = useState(posts);

  const remove = (id: number) => {
    setData(data.filter(i => i.id !== id));
  };

  const columns = [
    { title: "Tiêu đề", dataIndex: "title" },
    { title: "Trạng thái", dataIndex: "status" },
    { title: "Views", dataIndex: "views" },
    {
      title: "Action",
      render: (r: any) => (
        <Popconfirm
          title="Xóa?"
          onConfirm={() => remove(r.id)}
        >
          <Button danger>Xóa</Button>
        </Popconfirm>
      )
    }
  ];

  return <Table columns={columns} dataSource={data} rowKey="id" />;
};