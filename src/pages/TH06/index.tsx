import React from "react";
import { Tabs } from "antd";
import Home from "./Home";
import Itinerary from "./Itinerary";
import Budget from "./Budget";
import Admin from "./Admin";

const { TabPane } = Tabs;

const TH06 = () => {

  return (
    <Tabs defaultActiveKey="1">

      <TabPane tab="Khám phá điểm đến" key="1">
        <Home/>
      </TabPane>

      <TabPane tab="Lịch trình du lịch" key="2">
        <Itinerary/>
      </TabPane>

      <TabPane tab="Ngân sách" key="3">
        <Budget/>
      </TabPane>

      <TabPane tab="Admin" key="4">
        <Admin/>
      </TabPane>

    </Tabs>
  );
};

export default TH06;