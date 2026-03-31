import React from "react";
import { Tabs } from "antd";
import ClubTable from "./ClubTable";
import ApplicationTable from "./ApplicationTable";
import MemberTable from "./MemberTable";
import Report from "./Report";

const { TabPane } = Tabs;

const TH05 = () => {

  return (
    <Tabs defaultActiveKey="1">

      <TabPane tab="Câu lạc bộ" key="1">
        <ClubTable />
      </TabPane>

      <TabPane tab="Đơn đăng ký" key="2">
        <ApplicationTable />
      </TabPane>

      <TabPane tab="Thành viên" key="3">
        <MemberTable />
      </TabPane>

      <TabPane tab="Báo cáo" key="4">
        <Report />
      </TabPane>

    </Tabs>
  );
};

export default TH05;