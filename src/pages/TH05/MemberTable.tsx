import React, { useState } from "react";
import { Table, Button, Modal, Select, Space } from "antd";

const { Option } = Select;

const MemberTable = () => {

  const [members,setMembers] = useState<any[]>([
    {
      id:1,
      name:"Nguyễn Văn A",
      email:"a@gmail.com",
      phone:"012345",
      club:"IT",
      status:"Approved"
    },
    {
      id:2,
      name:"Trần Văn B",
      email:"b@gmail.com",
      phone:"098765",
      club:"Music",
      status:"Approved"
    }
  ])

  const [selectedRowKeys,setSelectedRowKeys] = useState<any[]>([])
  const [open,setOpen] = useState(false)
  const [newClub,setNewClub] = useState("")

  const approvedMembers = members.filter(i=>i.status==="Approved")

  const changeClub = ()=>{

    const newData = members.map(m=>{
      if(selectedRowKeys.includes(m.id)){
        return {...m,club:newClub}
      }
      return m
    })

    setMembers(newData)
    setOpen(false)
    setSelectedRowKeys([])
  }

  const columns = [

    {title:"Họ tên",dataIndex:"name"},

    {title:"Email",dataIndex:"email"},

    {title:"SĐT",dataIndex:"phone"},

    {title:"CLB",dataIndex:"club"}

  ]

  return(

    <div>

      <Space style={{marginBottom:20}}>

        <Button
          type="primary"
          disabled={selectedRowKeys.length===0}
          onClick={()=>setOpen(true)}
        >
          Đổi CLB cho {selectedRowKeys.length} thành viên
        </Button>

      </Space>

      <Table
        rowKey="id"
        columns={columns}
        dataSource={approvedMembers}
        rowSelection={{
          selectedRowKeys,
          onChange:(keys)=>setSelectedRowKeys(keys)
        }}
      />

      <Modal
        visible={open}
        title={`Đổi CLB cho ${selectedRowKeys.length} thành viên`}
        onCancel={()=>setOpen(false)}
        onOk={changeClub}
      >

        <Select
          style={{width:"100%"}}
          placeholder="Chọn CLB mới"
          onChange={(v)=>setNewClub(v)}
        >

          <Option value="IT">IT</Option>
          <Option value="Music">Music</Option>
          <Option value="Football">Football</Option>

        </Select>

      </Modal>

    </div>
  )
}

export default MemberTable