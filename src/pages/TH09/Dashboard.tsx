import { Card, Row, Col } from "antd";
import { getTasks } from "./utils";

export default () => {
  const tasks = getTasks();

  const done = tasks.filter((t:any)=>t.status==="done").length;
  const overdue = tasks.filter((t:any)=> new Date(t.deadline) < new Date() && t.status!=="done").length;

  return (
    <Row gutter={16}>
      <Col span={8}><Card title="Tổng task">{tasks.length}</Card></Col>
      <Col span={8}><Card title="Hoàn thành">{done}</Card></Col>
      <Col span={8}><Card title="Quá hạn">{overdue}</Card></Col>
    </Row>
  );
};