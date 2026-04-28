import { Card, Row, Col, Statistic, List } from "antd";

export default () => {
  const workouts = 12;
  const calories = 3200;

  return (
    <>
      <Row gutter={16}>
        <Col span={6}><Card><Statistic title="Buổi tập" value={workouts} /></Card></Col>
        <Col span={6}><Card><Statistic title="Calo" value={calories} /></Card></Col>
        <Col span={6}><Card><Statistic title="Streak" value={5} /></Card></Col>
        <Col span={6}><Card><Statistic title="Hoàn thành %" value={70} /></Card></Col>
      </Row>

      <Card title="Buổi tập gần nhất" style={{ marginTop: 20 }}>
        <List
          dataSource={[{name:"Cardio"}, {name:"Gym"}]}
          renderItem={(item:any)=> <List.Item>{item.name}</List.Item>}
        />
      </Card>
    </>
  );
};