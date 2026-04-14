import React, { useState } from "react";
import { Input, Select, Button } from "antd";
import { Course } from "../../types/course";
import CourseTable from "./CourseTable";
import CourseForm from "./CourseForm";

const { Search } = Input;

const KTGK = () => {
  const [courses, setCourses] = useState<Course[]>([]);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Course | null>(null);

  
  const handleSubmit = (course: Course) => {
    if (editing) {
      setCourses((prev) =>
        prev.map((c) => (c.id === course.id ? course : c))
      );
    } else {
      setCourses([...courses, course]);
    }

    setOpen(false);
    setEditing(null);
  };

  
  const handleDelete = (id: number) => {
    setCourses(courses.filter((c) => c.id !== id));
  };

  
  const filtered = courses
    .filter((c) =>
      c.name.toLowerCase().includes(search.toLowerCase())
    )
    .filter((c) => (status ? c.status === status : true))
    .sort((a, b) => b.students - a.students);

  return (
    <div style={{ padding: 20 }}>
      <h2>Quản lý khóa học</h2>

      <Search
        placeholder="Tìm kiếm"
        onChange={(e) => setSearch(e.target.value)}
        style={{ width: 200, marginRight: 10 }}
      />

      <Select
        placeholder="Trạng thái"
        style={{ width: 200, marginRight: 10 }}
        onChange={setStatus}
        allowClear
      >
        <Select.Option value="OPEN">Đang mở</Select.Option>
        <Select.Option value="CLOSED">Đã kết thúc</Select.Option>
        <Select.Option value="PAUSED">Tạm dừng</Select.Option>
      </Select>

      <Button
        type="primary"
        onClick={() => {
          setOpen(true);
          setEditing(null);
        }}
      >
        Thêm khóa học
      </Button>

      <CourseTable
        data={filtered}
        onEdit={(c) => {
          setEditing(c);
          setOpen(true);
        }}
        onDelete={handleDelete}
      />

      <CourseForm
        open={open}
        onCancel={() => setOpen(false)}
        onSubmit={handleSubmit}
        editing={editing}
        courses={courses}
      />
    </div>
  );
};

export default KTGK;