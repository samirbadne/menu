import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function EmployeeDisplay(){
  const [data, setData] = useState([]);

  const handleReadData = () => {
    axios.get("http://localhost:3000/read/Employee").then((res) => {
      setData(res.data);
    });
  };

  useEffect(() => {
    handleReadData();
  }, []);

  return (
    <div className="px-20 py-40">
       <Link to="AddEmployee"><button className="bg-blue-500 px-12 py-2 rounded-lg my-6 text-white text-2xl">Add Empolyee</button></Link>
       <Link to="Dashboard"><button className="bg-blue-500">Dashboard</button></Link>
       
      {data.length > 0 ? (
        <table>
          <thead>
            <tr className="bg-blue-500">
              <th className="py-3 px-12 text-4xl">Name</th>
              <th className="py-3 px-12 text-4xl">Address</th>
              <th className="py-3 px-12 text-4xl">Gender</th>
              <th className="py-3 px-12 text-4xl">Salary</th>
              <th className="py-3 px-12 text-4xl">Action</th>


            </tr>
          </thead>
          <tbody>
            {data.map((item, index) => (
              <tr key={index}>
                <td className="py-3 px-12 text-3xl text-start">{item.name}</td>
                <td className="py-3 px-12 text-3xl text-start">{item.address}</td>
                <td className="py-3 px-12 text-3xl text-start">{item.Gender}</td>
                <td className="py-3 px-12 text-3xl text-start">{item.Salary}</td>
                <td className="py-3 px-12 text-3xl text-start">
                    <div>
                       <i class="fa-solid fa-pencil"></i>
                      <i class="fa-solid fa-trash"></i>

                    </div>
                </td>

              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <h1>There is no data</h1>
      )}
    </div>
  )
}

export default EmployeeDisplay
