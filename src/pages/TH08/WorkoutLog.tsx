import { Table, Button, Modal, Form, Input, Select } from "antd";
import { useState } from "react";

export default () => {
  const [data, setData] = useState<any[]>([]);
  const [visible, setVisible] = useState(false);
  const [form] = Form.useForm();

  const add = (v:any) => {
    setData([...data, { id: Date.now(), ...v }]);
    setVisible(false);
    form.resetFields();
  };

  const columns = [
    { title:"Ngày", dataIndex:"date"},
    { title:"Loại", dataIndex:"type"},
    { title:"Calo", dataIndex:"calo"},
    { title:"Trạng thái", dataIndex:"status"}
  ];

  return (
    <>
      <Button type="primary" onClick={()=>setVisible(true)}>Thêm</Button>

      <Table columns={columns} dataSource={data} rowKey="id" />

      <Modal visible={visible} onCancel={()=>setVisible(false)} footer={null}>
        <Form form={form} onFinish={add}>
          <Form.Item name="date" rules={[{ required:true }]}>
            <Input placeholder="Ngày"/>
          </Form.Item>

          <Form.Item name="type">
            <Select options={[
              {value:"Cardio"}, {value:"Gym"}
            ]}/>
          </Form.Item>

          <Form.Item name="calo">
            <Input/>
          </Form.Item>

          <Form.Item name="status">
            <Select options={[
              {value:"Done"}, {value:"Miss"}
            ]}/>
          </Form.Item>

          <Button htmlType="submit" type="primary">Lưu</Button>
        </Form>
      </Modal>
    </>
  );
};