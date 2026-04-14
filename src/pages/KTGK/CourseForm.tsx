import { Modal, Form, Input, Select, InputNumber, message } from "antd";
import { Course } from "../../types/course";
import { instructors } from "../../data/instructors";
import { useEffect } from "react"; 

interface Props {
  open: boolean;
  onCancel: () => void;
  onSubmit: (data: Course) => void;
  editing: Course | null;
  courses: Course[];
}

const CourseForm = ({
  open,
  onCancel,
  onSubmit,
  editing,
  courses,
}: Props) => {
  const [form] = Form.useForm();

  
  useEffect(() => {
    if (editing) {
      form.setFieldsValue(editing);
    } else {
      form.resetFields();
    }
  }, [editing, form]);

  const handleOk = async () => {
    const values = await form.validateFields();

    const duplicate = courses.find(
      (c) => c.name === values.name && c.id !== editing?.id
    );

    if (duplicate) {
      message.error("Tên khóa học đã tồn tại!");
      return;
    }

    onSubmit({
      id: editing ? editing.id : Date.now(),
      ...values,
    });

    form.resetFields();
  };

  return (
    <Modal
      visible={open}
      onCancel={onCancel}
      onOk={handleOk}
      title={editing ? "Sửa khóa học" : "Thêm khóa học"}
    >
      <Form form={form} layout="vertical">
        <Form.Item
          name="name"
          label="Tên khóa học"
          rules={[{ required: true, max: 100 }]}
        >
          <Input />
        </Form.Item>

        <Form.Item
          name="instructor"
          label="Giảng viên"
          rules={[{ required: true }]}
        >
          <Select>
            {instructors.map((i) => (
              <Select.Option key={i} value={i}>
                {i}
              </Select.Option>
            ))}
          </Select>
        </Form.Item>

        <Form.Item
          name="students"
          label="Số học viên"
          rules={[{ required: true }]}
        >
          <InputNumber style={{ width: "100%" }} />
        </Form.Item>

        <Form.Item name="description" label="Mô tả">
          <Input.TextArea />
        </Form.Item>

        <Form.Item
          name="status"
          label="Trạng thái"
          rules={[{ required: true }]}
        >
          <Select>
            <Select.Option value="OPEN">Đang mở</Select.Option>
            <Select.Option value="CLOSED">Đã kết thúc</Select.Option>
            <Select.Option value="PAUSED">Tạm dừng</Select.Option>
          </Select>
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default CourseForm;