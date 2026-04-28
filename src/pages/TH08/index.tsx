import { Tabs } from "antd";
import Dashboard from "./Dashboard";
import WorkoutLog from "./WorkoutLog";
import HealthLog from "./HealthLog";
import Goals from "./Goals";
import Exercises from "./Exercises";

const { TabPane } = Tabs;

export default () => {
  return (
    <Tabs defaultActiveKey="1">
      <TabPane tab="Dashboard" key="1">
        <Dashboard />
      </TabPane>
      <TabPane tab="Workout" key="2">
        <WorkoutLog />
      </TabPane>
      <TabPane tab="Health" key="3">
        <HealthLog />
      </TabPane>
      <TabPane tab="Goals" key="4">
        <Goals />
      </TabPane>
      <TabPane tab="Exercises" key="5">
        <Exercises />
      </TabPane>
    </Tabs>
  );
};