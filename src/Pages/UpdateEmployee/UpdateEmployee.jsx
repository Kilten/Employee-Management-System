import React, { useState } from "react";
import "../UpdateEmployee/UpdateEmployee.css";
import { useNavigate , useLocation} from "react-router-dom";

function UpdateEmployee() {

  const navigate = useNavigate();
  const location = useLocation();

  const [searchID, setSearchID] = useState(
    location.state?.employee.id || ""
  );
  const [message, setMessage] = useState("");
  const [employee, setEmployee] = useState(
    location.state?.employee || null
  );

  const handleFind = () => {
    const employees = JSON.parse(
      localStorage.getItem("employees") || "[]"
    );


    const foundEmployee = employees.find(
      (emp) => String(emp.id) === searchID.trim()
      
    );

    if(searchID.trim() === ""){

      setEmployee(null);
      setMessage("Please enter the employee ID.")
      
    }else if(foundEmployee){
      

      setEmployee({
        ...foundEmployee,
        name: foundEmployee.name || "",
        email: foundEmployee.email || "",
        number: foundEmployee.number || "",
        department: foundEmployee.department || "",
        city: foundEmployee.city || ""

      });

      setMessage("Employee found successfully!")
    }else{
      setEmployee(null)
      setMessage(("Employee not found. Please check the ID."))
    }
  };

  const handleChange = (e) => {
    const {name, value} = e.target;

    setEmployee((prev) => ({
      ...prev,
      [name] : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if(!employee) return;

    const employees = JSON.parse(
      localStorage.getItem("employees") || "[]"
    );

    const updatedEmployees = employees.map((emp) => String(emp.id) === String(employee.id)
  ? {...emp, ...employee}
  : emp
);

  localStorage.setItem(
    "employees",
    JSON.stringify(updatedEmployees)
  );

  alert("Employee updated successfully");
  setEmployee(null);
  setMessage("")
  setSearchID("")
  


  };


  return (

    <div>

      <button onClick={() => navigate('/')} className="home-btn">Home</button>

    <div className="upd-container">

      

      <div id="upd-1">
        <h2>Update Employee</h2>
        
        <p>Find an employee and edit their details</p>
        <br />
        <input type="text"
         placeholder="Enter Employee ID"
         value={searchID}
         onChange={(e) => setSearchID(e.target.value)} />

        <button type="button" onClick={handleFind}>Find</button>

        {message && 
        <p style={{color: message.includes("successfully")? "green" : "red"}}>{message}</p>}
      </div>

      <br />

      <div id="upd-2">
        

        <form onSubmit={handleSubmit}>
          <label>Employee Name</label> 
          <br />
          <input type="text" 
          placeholder="Current employee name"
          value={employee?.name || ""}
          onChange={handleChange}
          disabled={!employee}
          name="name"
          required />

          <br />
          <br />
          

          <label>Email Address</label> 
          <br />
          <input type="email" 
          placeholder="Cureent email address"
          value={employee?.email || ""}
          onChange={handleChange}
          disabled={!employee}
          name="email"
          required />

          <br />
          <br />

          <label>Number</label> <br />
          <input type="tel" 
          placeholder="Current number"
          value={employee?.number || ""}
          onChange={handleChange}
          disabled={!employee}
          name="number"
          required />

          <br />
          <br />

          <label>Department</label> <br />
          <input type="text" 
          placeholder="Current department"
          value={employee?.department || ""}
          onChange={handleChange}
          disabled={!employee}
          name="department"
          required />

          <br />
          <br />

          <label>City</label> <br />
          <input type="text" 
          placeholder="Current city"
           value={employee?.city || ""}
           onChange={handleChange}
           disabled={!employee}
           name="city"
           required/>
<br />
          <button type="submit" disabled={!employee}>
            Save Changes
            </button>
        </form>
      </div>
    </div>

    </div>
  );
}

export default UpdateEmployee;
