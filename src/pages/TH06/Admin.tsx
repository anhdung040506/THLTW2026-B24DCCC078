import React,{useState} from "react";
import {Table,Button,Modal,Form,Input} from "antd";

const Admin = () => {

  const [data,setData] = useState<any[]>([]);
  const [open,setOpen] = useState(false);
  const [form] = Form.useForm();

  const add = (v:any) => {

    const item = {
      id:Date.now(),
      ...v
    };

    setData([...data,item]);
    setOpen(false);

  };

  const columns = [
    {title:"Tên",dataIndex:"name"},
    {title:"Mô tả",dataIndex:"desc"}
  ];

  return (

    <div>

      <Button type="primary" onClick={()=>setOpen(true)}>
        Thêm điểm đến
      </Button>

      <Table
        columns={columns}
        dataSource={data}
        rowKey="id"
      />

      <Modal
        visible={open}
        footer={null}
        onCancel={()=>setOpen(false)}
      >

        <Form form={form} layout="vertical" onFinish={add}>

          <Form.Item name="name" label="Tên">
            <Input/>
          </Form.Item>

          <Form.Item name="desc" label="Mô tả">
            <Input/>
          </Form.Item>

          <Button type="primary" htmlType="submit">
            Lưu
          </Button>

        </Form>

      </Modal>

    </div>

  );

};

export default Admin;