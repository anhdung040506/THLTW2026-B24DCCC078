import { Table, Button, Popconfirm, message } from "antd";
import { Course } from "../../types/course";

interface Props {
  data: Course[];
  onEdit: (course: Course) => void;
  onDelete: (id: number) => void;
}

const CourseTable = ({ data, onEdit, onDelete }: Props) => {
  const handleDelete = (course: Course) => {
    if (course.students > 0) {
      message.error("Không thể xóa khóa học đã có học viên!");
      return;
    }
    onDelete(course.id);
    message.success("Đã xóa");
  };

  const columns = [
    { title: "ID", dataIndex: "id" },
    { title: "Tên khóa học", dataIndex: "name" },
    { title: "Giảng viên", dataIndex: "instructor" },
    { title: "Học viên", dataIndex: "students" },
    { title: "Trạng thái", dataIndex: "status" },
    {
      title: "Hành động",
      render: (_: any, record: Course) => (
        <>
          <Button onClick={() => onEdit(record)}>Sửa</Button>
          <Popconfirm
            title="Bạn chắc chắn xóa?"
            onConfirm={() => handleDelete(record)}
          >
            <Button danger>Xóa</Button>
          </Popconfirm>
        </>
      ),
    },
  ];

  return <Table columns={columns} dataSource={data} rowKey="id" />;
};

export default CourseTable;