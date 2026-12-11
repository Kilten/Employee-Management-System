import React, { useState } from 'react'
import "../DeleteEmployee/DeleteEmployee.css"
import { useNavigate } from 'react-router-dom'

function DeleteEmployee() {

  const navigate = useNavigate();

  const [searchID, setSearchId] = useState("");
  const [employee, setEmployee] = useState(null);
  const [message, setMessage] = useState("");

  const handleSearch = () => {
    const employees = JSON.parse(
      localStorage.getItem("employees") || "[]"
    )

    if(searchID.trim() === ""){
      setEmployee(null);
      setMessage("Please enter id");
      return;
  };

    const foundEmployee = employees.find(
      (emp) => String(emp.id) === searchID.trim() )

      if(foundEmployee){
      setEmployee(foundEmployee);
      setMessage("")
    }else{
      setEmployee(null);
      setMessage("Employee not found")
    }

};

    

    const handleDelete = () => {
      if(!employee)return;

      const employees = JSON.parse(
        localStorage.getItem("employees") || "[]"
      )

      const updatedEmployees = employees.filter(
        (emp) => String(emp.id) !== String(employee.id))

        localStorage.setItem(
          "employees",
          JSON.stringify(updatedEmployees)
        );

        setEmployee(null);
        setSearchId("")
        setMessage("")
        alert("Employee deleted successfully!")

    };

    const handleCancel = () => {
      setEmployee(null);
      setMessage("");
      setSearchId("")
  
    }


  return (
    <div>

      <button onClick={() => navigate("/")}   className='home-btn'>Home</button>

      <div className='search-emp'
      style={{display: employee? "none" : "block"}}>
        <h2>Delete Employee
          <i className="bi bi-trash3-fill"></i>
        </h2>
        <p>Search an employee using ID</p>

        <input type="text"
        placeholder='Enter employee id'
        value={searchID}
        onChange={(e) => setSearchId(e.target.value)} />

        <button onClick={handleSearch}>Search</button>

        {message && <p style={{color:"red"}}>{message}</p>}
      </div>


      
        {employee && (
          <div className='del-emp-details'
          style={{display: employee? "block" : "none"}}>

        <i className="bi bi-trash3-fill"></i>
        <br />
        <br />
        <h3>Delete Employee?</h3>
        
        <p>Are you sure you want to delete this employee </p>
        <p>record? This action cannot be undone.</p>

        <div>

          <br />
          <br />

          <h3>{employee.id}  — {employee.name}</h3>
          <h4>Department: {employee.department}</h4>
        </div>

        <button 
        className='cancel-btn'
        onClick={handleCancel}
        >Cancel
        </button>

        <button 
        className='delete-btn'
        onClick={handleDelete}
        >Delete
        </button>
        
      </div>
        )}
      

    </div>
  )
}

export default DeleteEmployee
