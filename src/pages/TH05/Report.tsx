import React from "react"
import {Card,Statistic,Row,Col} from "antd"

const Report = ()=>{

 return(

   <Row gutter={20}>

     <Col span={6}>
       <Card>
         <Statistic title="Số CLB" value={5}/>
       </Card>
     </Col>

     <Col span={6}>
       <Card>
         <Statistic title="Pending" value={10}/>
       </Card>
     </Col>

     <Col span={6}>
       <Card>
         <Statistic title="Approved" value={20}/>
       </Card>
     </Col>

     <Col span={6}>
       <Card>
         <Statistic title="Rejected" value={3}/>
       </Card>
     </Col>

   </Row>

 )

}

export default Report