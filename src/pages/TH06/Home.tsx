import React, { useState } from "react";
import { Card, Row, Col, Select, Rate } from "antd";

const { Option } = Select;

const Home = () => {

  const [type, setType] = useState("");

  const data = [
    { id:1, name:"Đà Lạt", type:"núi", price:150, rating:4, img:"https://picsum.photos/200"},
    { id:2, name:"Phú Quốc", type:"biển", price:200, rating:5, img:"https://picsum.photos/201"},
  ];

  const list = type ? data.filter(i => i.type === type) : data;

  return (

    <div>

      <Select
        placeholder="Lọc loại hình"
        style={{ width:200, marginBottom:20 }}
        onChange={setType}
      >
        <Option value="biển">Biển</Option>
        <Option value="núi">Núi</Option>
        <Option value="thành phố">Thành phố</Option>
      </Select>

      <Row gutter={16}>

        {list.map(i => (

          <Col xs={24} sm={12} md={8} lg={6} key={i.id}>

            <Card cover={<img src={i.img}/>}>
              <h3>{i.name}</h3>
              <p>Giá: {i.price}$</p>
              <Rate disabled defaultValue={i.rating}/>
            </Card>

          </Col>

        ))}

      </Row>

    </div>

  );

};

export default Home;