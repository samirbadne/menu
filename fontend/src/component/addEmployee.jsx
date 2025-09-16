import axios from "axios"
import { use, useState } from "react"
import { Navigate, useNavigate } from "react-router-dom"

function AddEmployee(){
    const [name,setname] = useState("")
    const [address,setaddress] = useState("")
    const [Gender,setGender] = useState("")
    const [Salary,setSalary] = useState("")
    const Navigate = useNavigate()
    const handlePost =(e) =>{
        e.preventDefault()
        

        axios.post("http://localhost:3000/create/Employee",{
        "name":name,
        "address":address,
        "Gender":Gender,
        "Salary": Salary
        }).then(()=>{
        alert("succes ristration")
        Navigate("/")
        })
    }
    <div>
        <h1>home</h1>
    </div>
return <div className="flex justify-center items-center h-screen">
<form className="bg-blue-500 w-[45%] rounded-2xl p-10">
<input value={name} onChange={(e)=>setname(e.target.value)} className="w-80 h-10 rounded-lg pl-3 text-2xl" type="text" placeholder="enter your name" /> <br /> <br />
<input value={address} onChange={(e)=>setaddress(e.target.value)} className="w-80 h-10 rounded-lg pl-3 text-2xl" type="text" placeholder="enter your address" /> <br /> <br />
<select value={Gender} onChange={(e)=>setGender(e.target.value)} className="w-80 h-10 rounded-lg pl-3 text-2xl">
   <option value="">chose Gender</option> 
   <option value="female">female</option>
   <option value="male">Male</option>
</select> <br/> <br />
<input value={Salary} onChange={(e)=>setSalary(e.target.value)} className="w-80 h-10 rounded-lg pl-3 text-2xl" type="Number" placeholder="enter your salary" /> <br /> <br />
        <button onClick={handlePost} className="bg-white px-12 py-2 rounded-lg my-6 text-black text-2xl">Add Empolyee</button> 


</form>
</div>
} 
export default AddEmployee