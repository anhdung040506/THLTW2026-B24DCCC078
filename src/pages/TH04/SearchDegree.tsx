import React,{useState} from "react"

const SearchDegree = ()=>{

 const [form,setForm] = useState({
   degreeCode:"",
   studentId:"",
   fullName:"",
   birthDate:""
 })

 const [result,setResult] = useState<any[]>([])

 const handleChange = (e:any)=>{
   setForm({
     ...form,
     [e.target.name]:e.target.value
   })
 }

 const handleSearch = ()=>{

   const params = Object.values(form).filter(v=>v)

   if(params.length < 2){
     alert("Phải nhập ít nhất 2 tham số")
     return
   }

   alert("Tra cứu thành công (demo)")

 }

 return(

   <div>

     <h2>Tra cứu văn bằng</h2>

     <input name="degreeCode" placeholder="Số hiệu văn bằng" onChange={handleChange}/>
     <input name="studentId" placeholder="MSV" onChange={handleChange}/>
     <input name="fullName" placeholder="Họ tên" onChange={handleChange}/>
     <input type="date" name="birthDate" onChange={handleChange}/>

     <button onClick={handleSearch}>
       Tra cứu
     </button>

   </div>

 )

}

export default SearchDegree