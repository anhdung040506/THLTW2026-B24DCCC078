import { Table, Input, Button } from "antd";
import { useState } from "react";
import { getTasks, saveTasks } from "./utils";
import TaskForm from "./TaskForm";

export default () => {
  const [data, setData] = useState(getTasks());
  const [search, setSearch] = useState("");
  const [visible, setVisible] = useState(false);

  const add = (v:any) => {
    const newData = [...data, { id: Date.now(), ...v }];
    setData(newData);
    saveTasks(newData);
    setVisible(false);
  };

  const filtered = data.filter((t:any)=>t.title?.includes(search));

  const columns = [
    { title:"Tên", dataIndex:"title"},
    { title:"Deadline", dataIndex:"deadline"},
    { title:"Trạng thái", dataIndex:"status"},
  ];

  return (
    <>
      <Input
        placeholder="Search"
        onChange={e=>setSearch(e.target.value)}
        style={{width:200, marginBottom:10}}
      />

      <Button onClick={()=>setVisible(true)}>Thêm</Button>

      <Table dataSource={filtered} columns={columns} rowKey="id" />

      <TaskForm visible={visible} onCancel={()=>setVisible(false)} onSubmit={add}/>
    </>
  );
};