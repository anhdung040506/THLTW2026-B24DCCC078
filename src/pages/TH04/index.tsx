import React, { useState } from "react";
import { Card, Form, Input, Button, Table, Select, DatePicker } from "antd";

const { Option } = Select;

const TH04 = () => {

  const [degrees, setDegrees] = useState<any[]>([]);
  const [decisions, setDecisions] = useState<any[]>([]);
  const [fields, setFields] = useState<any[]>([]);
  const [searchResult, setSearchResult] = useState<any[]>([]);

  const [bookNumber, setBookNumber] = useState(1);

  const [degreeForm] = Form.useForm();
  const [decisionForm] = Form.useForm();
  const [fieldForm] = Form.useForm();
  const [searchForm] = Form.useForm();

  // thêm quyết định
  const addDecision = (values: any) => {
    const newDecision = {
      id: Date.now(),
      ...values,
      searchCount: 0,
    };

    setDecisions([...decisions, newDecision]);
    decisionForm.resetFields();
  };

  // thêm field
  const addField = (values: any) => {
    const newField = {
      id: Date.now(),
      ...values,
    };

    setFields([...fields, newField]);
    fieldForm.resetFields();
  };

  // thêm văn bằng
  const addDegree = (values: any) => {

    const newDegree = {
      id: Date.now(),
      bookNumber: bookNumber,
      ...values,
    };

    setDegrees([...degrees, newDegree]);
    setBookNumber(bookNumber + 1);

    degreeForm.resetFields();
  };

  // tra cứu
  const searchDegree = (values: any) => {

    const filled = Object.values(values).filter(v => v);

    if (filled.length < 2) {
      alert("Phải nhập ít nhất 2 tham số");
      return;
    }

    const result = degrees.filter(d =>
      (!values.degreeCode || d.degreeCode === values.degreeCode) &&
      (!values.studentId || d.studentId === values.studentId) &&
      (!values.fullName || d.fullName === values.fullName)
    );

    setSearchResult(result);
  };

  const columns = [
    {
      title: "Số vào sổ",
      dataIndex: "bookNumber",
    },
    {
      title: "Số hiệu văn bằng",
      dataIndex: "degreeCode",
    },
    {
      title: "Mã SV",
      dataIndex: "studentId",
    },
    {
      title: "Họ tên",
      dataIndex: "fullName",
    },
  ];

  return (
    <div style={{ padding: 20 }}>

      <Card title="Quyết định tốt nghiệp" style={{ marginBottom: 20 }}>
        <Form form={decisionForm} layout="inline" onFinish={addDecision}>

          <Form.Item
            name="decisionNumber"
            rules={[{ required: true, message: "Nhập số quyết định" }]}
          >
            <Input placeholder="Số QĐ" />
          </Form.Item>

          <Form.Item name="date">
            <DatePicker placeholder="Ngày ban hành" />
          </Form.Item>

          <Form.Item name="summary">
            <Input placeholder="Trích yếu" />
          </Form.Item>

          <Button type="primary" htmlType="submit">
            Thêm
          </Button>

        </Form>
      </Card>


      <Card title="Cấu hình biểu mẫu" style={{ marginBottom: 20 }}>
        <Form form={fieldForm} layout="inline" onFinish={addField}>

          <Form.Item
            name="name"
            rules={[{ required: true, message: "Nhập tên trường" }]}
          >
            <Input placeholder="Tên trường" />
          </Form.Item>

          <Form.Item name="type">
            <Select style={{ width: 120 }}>
              <Option value="string">String</Option>
              <Option value="number">Number</Option>
              <Option value="date">Date</Option>
            </Select>
          </Form.Item>

          <Button type="primary" htmlType="submit">
            Thêm
          </Button>

        </Form>
      </Card>


      <Card title="Thêm văn bằng" style={{ marginBottom: 20 }}>
        <Form form={degreeForm} layout="inline" onFinish={addDegree}>

          <Form.Item
            name="degreeCode"
            rules={[{ required: true, message: "Nhập số hiệu văn bằng" }]}
          >
            <Input placeholder="Số hiệu văn bằng" />
          </Form.Item>

          <Form.Item name="studentId">
            <Input placeholder="Mã sinh viên" />
          </Form.Item>

          <Form.Item name="fullName">
            <Input placeholder="Họ tên" />
          </Form.Item>

          <Form.Item name="birthDate">
            <DatePicker placeholder="Ngày sinh" />
          </Form.Item>

          <Form.Item name="decisionId">
            <Select style={{ width: 150 }} placeholder="Quyết định">

              {decisions.map(d => (
                <Option key={d.id} value={d.id}>
                  {d.decisionNumber}
                </Option>
              ))}

            </Select>
          </Form.Item>

          <Button type="primary" htmlType="submit">
            Thêm
          </Button>

        </Form>
      </Card>


      <Card title="Tra cứu văn bằng">

        <Form form={searchForm} layout="inline" onFinish={searchDegree}>

          <Form.Item name="degreeCode">
            <Input placeholder="Số hiệu VB" />
          </Form.Item>

          <Form.Item name="studentId">
            <Input placeholder="MSV" />
          </Form.Item>

          <Form.Item name="fullName">
            <Input placeholder="Họ tên" />
          </Form.Item>

          <Button type="primary" htmlType="submit">
            Tra cứu
          </Button>

        </Form>

        <Table
          style={{ marginTop: 20 }}
          columns={columns}
          dataSource={searchResult.length ? searchResult : degrees}
          rowKey="id"
        />

      </Card>

    </div>
  );
};

export default TH04;