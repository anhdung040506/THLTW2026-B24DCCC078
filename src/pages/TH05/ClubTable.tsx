import React, { useState } from "react";
import { Table, Button, Modal, Form, Input, Switch } from "antd";

const ClubTable = () => {

  const [clubs, setClubs] = useState<any[]>([]);
  const [open, setOpen] = useState(false);
  const [form] = Form.useForm();

  const addClub = (values:any) => {

    const newClub = {
      id: Date.now(),
      ...values
    };

    setClubs([...clubs, newClub]);
    setOpen(false);
    form.resetFields();
  };

  const columns = [
    { title:"Tên CLB", dataIndex:"name"},
    { title:"Ngày thành lập", dataIndex:"date"},
    { title:"Chủ nhiệm", dataIndex:"leader"},
    {
      title:"Hoạt động",
      dataIndex:"active",
      render:(v:boolean)=> v ? "Có" : "Không"
    }
  ];

  return(
    <div>

      <Button type="primary" onClick={()=>setOpen(true)}>
        Thêm CLB
      </Button>

      <Table
        columns={columns}
        dataSource={clubs}
        rowKey="id"
      />

      <Modal
        visible={open}
        title="Thêm CLB"
        onCancel={()=>setOpen(false)}
        footer={null}
      >

        <Form form={form} layout="vertical" onFinish={addClub}>

          <Form.Item name="name" label="Tên CLB">
            <Input/>
          </Form.Item>

          <Form.Item name="date" label="Ngày thành lập">
            <Input/>
          </Form.Item>

          <Form.Item name="leader" label="Chủ nhiệm">
            <Input/>
          </Form.Item>

          <Form.Item
            name="active"
            label="Hoạt động"
            valuePropName="checked"
          >
            <Switch/>
          </Form.Item>

          <Button type="primary" htmlType="submit">
            Lưu
          </Button>

        </Form>

      </Modal>

    </div>
  )
}

export default ClubTable;