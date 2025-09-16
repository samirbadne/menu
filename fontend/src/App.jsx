import {Routes,Route} from "react-router-dom"
import EmployeeDisplay from "./component/EmployeeDisplay"
import AddEmployee from "./component/addEmployee"
import Dashboard from "./component/Dashboard"
function App(){
  return <Routes>
   <Route path="/EmployeeDisplay" element ={<EmployeeDisplay/>}/>
   <Route path="/AddEmployee" element ={<AddEmployee/>}/>
   <Route path="/Dashboard" element ={<Dashboard/>}/>

  </Routes>
}
export default App