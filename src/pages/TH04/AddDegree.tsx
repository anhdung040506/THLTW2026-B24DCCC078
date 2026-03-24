import React, { useState } from "react"

let bookNumber = 0
const degrees:any[] = []

const AddDegree = () => {

  const [form,setForm] = useState({
    degreeCode:"",
    studentId:"",
    fullName:"",
    birthDate:"",
    decisionId:1
  })

  const handleChange = (e:any)=>{
    setForm({
      ...form,
      [e.target.name]:e.target.value
    })
  }

  const handleSubmit = ()=>{

    bookNumber++

    const degree = {
      id:Date.now(),
      bookNumber,
      ...form
    }

    degrees.push(degree)

    alert("Thêm văn bằng thành công")

  }

  return(

    <div>

      <h2>Thêm văn bằng</h2>

      <input
        name="degreeCode"
        placeholder="Số hiệu văn bằng"
        onChange={handleChange}
      />

      <input
        name="studentId"
        placeholder="Mã sinh viên"
        onChange={handleChange}
      />

      <input
        name="fullName"
        placeholder="Họ tên"
        onChange={handleChange}
      />

      <input
        type="date"
        name="birthDate"
        onChange={handleChange}
      />

      <button onClick={handleSubmit}>
        Thêm
      </button>

    </div>
  )

}

export default AddDegree