import React, { useState } from "react";
import { Table, Select, Button } from "antd";

const { Option } = Select;

const Itinerary = () => {

  const places = [
    { id:1, name:"Đà Lạt", price:150 },
    { id:2, name:"Phú Quốc", price:200 }
  ];

  const [list, setList] = useState<any[]>([]);

  const add = (id:any) => {

    const place = places.find(i => i.id === id);
    setList([...list, place]);

  };

  const remove = (r:any) => {

    setList(list.filter(i => i !== r));

  };

  const columns = [

    { title:"Địa điểm", dataIndex:"name" },
    { title:"Chi phí", dataIndex:"price" },

    {
      title:"Thao tác",
      render:(r:any)=>(
        <Button danger onClick={()=>remove(r)}>
          Xóa
        </Button>
      )
    }

  ];

  const total = list.reduce((s,i)=>s+i.price,0);

  return (

    <div>

      <Select
        placeholder="Chọn điểm đến"
        style={{ width:200 }}
        onChange={add}
      >

        {places.map(p=>(
          <Option key={p.id} value={p.id}>
            {p.name}
          </Option>
        ))}

      </Select>

      <Table
        style={{ marginTop:20 }}
        columns={columns}
        dataSource={list}
        rowKey="name"
      />

      <h3>Tổng ngân sách: {total}$</h3>

    </div>

  );

};

export default Itinerary;