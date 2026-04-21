import React from "react";
import { Tabs } from "antd";
import Home from "./Home";
import About from "./About";
import PostTable from "./Admin/PostTable";
import TagTable from "./Admin/TagTable";

const { TabPane } = Tabs;

export default () => (
  <Tabs>
    <TabPane tab="Trang chủ" key="1">
      <Home />
    </TabPane>

    <TabPane tab="Giới thiệu" key="2">
      <About />
    </TabPane>

    <TabPane tab="Quản lý bài viết" key="3">
      <PostTable />
    </TabPane>

    <TabPane tab="Quản lý tag" key="4">
      <TagTable />
    </TabPane>
  </Tabs>
);