import React,{useState} from "react"

const fields:any[] = []

const ManageFields = ()=>{

 const [name,setName] = useState("")
 const [type,setType] = useState("STRING")

 const handleAdd = ()=>{

   const field = {
     id:Date.now(),
     name,
     type
   }

   fields.push(field)

   alert("Thêm field thành công")

 }

 return(

   <div>

     <h2>Cấu hình biểu mẫu</h2>

     <input
       placeholder="Tên trường"
       onChange={(e)=>setName(e.target.value)}
     />

     <select onChange={(e)=>setType(e.target.value)}>

       <option value="STRING">String</option>
       <option value="NUMBER">Number</option>
       <option value="DATE">Date</option>

     </select>

     <button onClick={handleAdd}>
       Thêm
     </button>

   </div>

 )

}

export default ManageFields