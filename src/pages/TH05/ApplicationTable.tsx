import React, { useState } from "react";
import {
  Table,
  Button,
  Modal,
  Form,
  Input,
  Select,
  Tag,
  Space
} from "antd";

const { Option } = Select;

const ApplicationTable = () => {

  const [data,setData] = useState<any[]>([])
  const [open,setOpen] = useState(false)
  const [rejectModal,setRejectModal] = useState(false)
  const [selectedRowKeys,setSelectedRowKeys] = useState<any[]>([])
  const [current,setCurrent] = useState<any>(null)

  const [form] = Form.useForm()
  const [rejectForm] = Form.useForm()

  const addApplication = (values:any)=>{

    const newItem = {
      id:Date.now(),
      status:"Pending",
      history:[],
      ...values
    }

    setData([...data,newItem])
    setOpen(false)
    form.resetFields()
  }

  const approve = (record:any)=>{

    record.status="Approved"

    record.history.push(
      `Admin Approved lúc ${new Date().toLocaleString()}`
    )

    setData([...data])
  }

  const showReject = (record:any)=>{
    setCurrent(record)
    setRejectModal(true)
  }

  const reject = (values:any)=>{

    current.status="Rejected"
    current.note=values.note

    current.history.push(
      `Admin Rejected lúc ${new Date().toLocaleString()} - ${values.note}`
    )

    setData([...data])
    setRejectModal(false)
    rejectForm.resetFields()
  }

  const deleteItem = (record:any)=>{
    setData(data.filter(i=>i.id!==record.id))
  }

  const approveMany = ()=>{

    const newData = data.map(i=>{
      if(selectedRowKeys.includes(i.id)){
        i.status="Approved"
        i.history.push(`Admin Approved lúc ${new Date().toLocaleString()}`)
      }
      return i
    })

    setData(newData)
    setSelectedRowKeys([])
  }

  const columns:any = [

    {title:"Họ tên",dataIndex:"name"},

    {title:"Email",dataIndex:"email"},

    {title:"SĐT",dataIndex:"phone"},

    {title:"Giới tính",dataIndex:"gender"},

    {title:"Địa chỉ",dataIndex:"address"},

    {title:"Sở trường",dataIndex:"skill"},

    {title:"CLB",dataIndex:"club"},

    {title:"Lý do",dataIndex:"reason"},

    {
      title:"Trạng thái",
      dataIndex:"status",
      render:(v:string)=>{

        if(v==="Pending") return <Tag>Pending</Tag>
        if(v==="Approved") return <Tag color="green">Approved</Tag>
        return <Tag color="red">Rejected</Tag>

      }
    },

    {title:"Ghi chú",dataIndex:"note"},

    {
      title:"Thao tác",
      render:(record:any)=>(
        <Space>

          <Button onClick={()=>approve(record)}>
            Duyệt
          </Button>

          <Button danger onClick={()=>showReject(record)}>
            Từ chối
          </Button>

          <Button onClick={()=>deleteItem(record)}>
            Xóa
          </Button>

        </Space>
      )
    }

  ]

  return(

    <div>

      <Space style={{marginBottom:20}}>

        <Button type="primary" onClick={()=>setOpen(true)}>
          Thêm đơn
        </Button>

        <Button onClick={approveMany}>
          Duyệt {selectedRowKeys.length} đơn đã chọn
        </Button>

      </Space>

      <Table
        rowKey="id"
        columns={columns}
        dataSource={data}
        rowSelection={{
          selectedRowKeys,
          onChange:(keys)=>setSelectedRowKeys(keys)
        }}
      />

      {/* Modal thêm */}

      <Modal
        visible={open}
        title="Thêm đơn đăng ký"
        footer={null}
        onCancel={()=>setOpen(false)}
      >

        <Form form={form} layout="vertical" onFinish={addApplication}>

          <Form.Item name="name" label="Họ tên">
            <Input/>
          </Form.Item>

          <Form.Item name="email" label="Email">
            <Input/>
          </Form.Item>

          <Form.Item name="phone" label="SĐT">
            <Input/>
          </Form.Item>

          <Form.Item name="gender" label="Giới tính">
            <Select>
              <Option value="Nam">Nam</Option>
              <Option value="Nữ">Nữ</Option>
            </Select>
          </Form.Item>

          <Form.Item name="address" label="Địa chỉ">
            <Input/>
          </Form.Item>

          <Form.Item name="skill" label="Sở trường">
            <Input/>
          </Form.Item>

          <Form.Item name="club" label="CLB">
            <Select>
              <Option value="IT">IT</Option>
              <Option value="Music">Music</Option>
              <Option value="Football">Football</Option>
            </Select>
          </Form.Item>

          <Form.Item name="reason" label="Lý do đăng ký">
            <Input/>
          </Form.Item>

          <Button type="primary" htmlType="submit">
            Lưu
          </Button>

        </Form>

      </Modal>

      {/* Modal từ chối */}

      <Modal
        visible={rejectModal}
        title="Nhập lý do từ chối"
        footer={null}
        onCancel={()=>setRejectModal(false)}
      >

        <Form form={rejectForm} onFinish={reject} layout="vertical">

          <Form.Item
            name="note"
            label="Lý do"
            rules={[{required:true}]}
          >
            <Input.TextArea/>
          </Form.Item>

          <Button type="primary" htmlType="submit">
            Xác nhận
          </Button>

        </Form>

      </Modal>

    </div>
  )
}

export default ApplicationTable