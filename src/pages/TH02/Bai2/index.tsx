import React, { useState } from "react";
import { Button, Card, Input, Select, Table, Space, message } from "antd";

const { Option } = Select;

interface Subject {
  code: string;
  name: string;
  credit: number;
}

interface Question {
  id: string;
  subject: string;
  content: string;
  difficulty: string;
  knowledge: string;
}

const Bai2 = () => {
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [exam, setExam] = useState<Question[]>([]);

  const [subject, setSubject] = useState("");
  const [content, setContent] = useState("");
  const [difficulty, setDifficulty] = useState("Dễ");
  const [knowledge, setKnowledge] = useState("Tổng quan");

  const addQuestion = () => {
    if (!subject || !content) {
      message.error("Nhập đầy đủ thông tin");
      return;
    }

    const q: Question = {
      id: Date.now().toString(),
      subject,
      content,
      difficulty,
      knowledge,
    };

    setQuestions([...questions, q]);
    message.success("Đã thêm câu hỏi");
  };

  const generateExam = () => {
    const easy = questions.filter((q) => q.difficulty === "Dễ");
    const medium = questions.filter((q) => q.difficulty === "Trung bình");
    const hard = questions.filter((q) => q.difficulty === "Khó");

    if (easy.length < 1 || medium.length < 1 || hard.length < 1) {
      message.error("Không đủ câu hỏi để tạo đề");
      return;
    }

    const newExam = [easy[0], medium[0], hard[0]];
    setExam(newExam);
  };

  const columns = [
    { title: "Mã", dataIndex: "id" },
    { title: "Môn học", dataIndex: "subject" },
    { title: "Nội dung", dataIndex: "content" },
    { title: "Độ khó", dataIndex: "difficulty" },
    { title: "Khối kiến thức", dataIndex: "knowledge" },
  ];

  return (
    <Card title="Quản lý ngân hàng câu hỏi">
      <Space direction="vertical" style={{ width: "100%" }}>
        
        <Card title="Thêm câu hỏi">
          <Input
            placeholder="Môn học"
            onChange={(e) => setSubject(e.target.value)}
          />

          <Input
            placeholder="Nội dung câu hỏi"
            onChange={(e) => setContent(e.target.value)}
          />

          <Select
            defaultValue="Dễ"
            style={{ width: "100%" }}
            onChange={(v) => setDifficulty(v)}
          >
            <Option value="Dễ">Dễ</Option>
            <Option value="Trung bình">Trung bình</Option>
            <Option value="Khó">Khó</Option>
            <Option value="Rất khó">Rất khó</Option>
          </Select>

          <Select
            defaultValue="Tổng quan"
            style={{ width: "100%" }}
            onChange={(v) => setKnowledge(v)}
          >
            <Option value="Tổng quan">Tổng quan</Option>
            <Option value="Chuyên sâu">Chuyên sâu</Option>
          </Select>

          <Button type="primary" onClick={addQuestion}>
            Thêm câu hỏi
          </Button>
        </Card>

        <Card title="Danh sách câu hỏi">
          <Table dataSource={questions} columns={columns} rowKey="id" />
        </Card>

        <Card title="Tạo đề thi">
          <Button type="primary" onClick={generateExam}>
            Tạo đề
          </Button>

          <Table dataSource={exam} columns={columns} rowKey="id" />
        </Card>

      </Space>
    </Card>
  );
};

export default Bai2;