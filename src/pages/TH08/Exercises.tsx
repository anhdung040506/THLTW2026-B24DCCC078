import { Card, Modal } from "antd";
import { useState } from "react";

export default () => {
  const [visible, setVisible] = useState(false);

  return (
    <>
      <Card onClick={()=>setVisible(true)}>Push Up</Card>

      <Modal visible={visible} onCancel={()=>setVisible(false)} footer={null}>

      </Modal>
    </>
  );
};