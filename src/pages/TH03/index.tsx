import React from "react";
import { Card, Button, Space } from "antd";
import { Link } from "umi";

const TH03 = (props: any) => {
  return (
    <Card title="Quản lý hệ thống đặt lịch">
      <Space direction="vertical">

        <Link to="/th03/nhan-vien">
          <Button type="primary">Quản lý Nhân viên</Button>
        </Link>

        <Link to="/th03/dich-vu">
          <Button type="primary">Quản lý Dịch vụ</Button>
        </Link>

        <Link to="/th03/lich-hen">
          <Button type="primary">Quản lý Lịch hẹn</Button>
        </Link>

        <Link to="/th03/danh-gia">
          <Button type="primary">Đánh giá</Button>
        </Link>

      </Space>

      
      <div style={{ marginTop: 20 }}>
        {props.children}
      </div>
    </Card>
  );
};

export default TH03;