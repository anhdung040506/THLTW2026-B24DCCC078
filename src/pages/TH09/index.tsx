import { Tabs } from "antd";
import Dashboard from "./Dashboard";
import Kanban from "./Kanban";
import TaskList from "./TaskList";

const { TabPane } = Tabs;

export default () => {
  return (
    <Tabs>
      <TabPane tab="Dashboard" key="1"><Dashboard /></TabPane>
      <TabPane tab="Kanban" key="2"><Kanban /></TabPane>
      <TabPane tab="Danh sách" key="3"><TaskList /></TabPane>
    </Tabs>
  );
};