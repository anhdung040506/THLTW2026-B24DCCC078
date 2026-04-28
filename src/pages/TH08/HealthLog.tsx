import { Table, Input, Button } from "antd";
import { useState } from "react";

export default () => {
  const [data, setData] = useState<any[]>([]);

  const add = () => {
    const weight = 60;
    const height = 1.7;

    const bmi = weight / (height * height);

    setData([...data, {
      id: Date.now(),
      weight,
      height,
      bmi: bmi.toFixed(2)
    }]);
  };

  return (
    <>
      <Button onClick={add}>Thêm</Button>

      <Table
        dataSource={data}
        rowKey="id"
        columns={[
          {title:"Cân nặng", dataIndex:"weight"},
          {title:"Chiều cao", dataIndex:"height"},
          {title:"BMI", dataIndex:"bmi"},
        ]}
      />
    </>
  );
};