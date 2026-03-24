import React,{useState} from "react"

const decisions:any[] = []

const ManageDecision = ()=>{

 const [form,setForm] = useState({
   decisionNumber:"",
   issueDate:"",
   summary:""
 })

 const handleChange = (e:any)=>{
   setForm({
     ...form,
     [e.target.name]:e.target.value
   })
 }

 const handleSubmit = ()=>{

   const decision = {
     id:Date.now(),
     ...form,
     searchCount:0
   }

   decisions.push(decision)

   alert("Thêm quyết định thành công")

 }

 return(

   <div>

     <h2>Quyết định tốt nghiệp</h2>

     <input name="decisionNumber" placeholder="Số QĐ" onChange={handleChange}/>
     <input type="date" name="issueDate" onChange={handleChange}/>
     <input name="summary" placeholder="Trích yếu" onChange={handleChange}/>

     <button onClick={handleSubmit}>
       Thêm quyết định
     </button>

   </div>

 )

}

export default ManageDecision