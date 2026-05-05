import { Modal, Form, Input, Select, DatePicker } from "antd";

export default ({visible, onCancel, onSubmit, initial}:any) => {
  const [form] = Form.useForm();

  return (
    <Modal
      visible={visible}
      onCancel={onCancel}
      onOk={()=>form.submit()}
      title="Task"
    >
      <Form form={form} onFinish={onSubmit} initialValues={initial}>
        <Form.Item name="title" rules={[{required:true}]}>
          <Input placeholder="Tên task"/>
        </Form.Item>

        <Form.Item name="description">
          <Input placeholder="Mô tả"/>
        </Form.Item>

        <Form.Item name="deadline">
          <DatePicker style={{width:"100%"}}/>
        </Form.Item>

        <Form.Item name="priority">
          <Select options={[
            {value:"High"}, {value:"Medium"}, {value:"Low"}
          ]}/>
        </Form.Item>

        <Form.Item name="status">
          <Select options={[
            {value:"todo"}, {value:"doing"}, {value:"done"}
          ]}/>
        </Form.Item>
      </Form>
    </Modal>
  );
};