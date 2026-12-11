import React, { useState } from 'react'
import '../SearchEmployee/SearchEmployee.css'
import { useNavigate } from 'react-router-dom';

function SearchEmployee() {

  const navigate = useNavigate();

    const [searchText, setSearchText] =useState("");
    const [employee, setEmployee] =useState(null);
    const [message, setMessage] = useState("");

    const handleSearch = () => {

      

      const employees = JSON.parse(
        localStorage.getItem("employees") || "[]"
      );

      if(searchText.trim() === ""){
        setEmployee(null);
        setMessage("Please enter an employee ID or name.")
        return;
      }

      const foundEmployee = employees.find(
        (emp) => 
          String(emp.id).toLowerCase() === searchText.trim().toLowerCase() ||
          (emp.name || "").toLowerCase().includes(searchText.trim().toLowerCase())
      );

      if(foundEmployee){
        setEmployee(foundEmployee)
        setMessage("Employee found successfully!")
      }else{
        setEmployee(null)
        setMessage("Employee not found")
      }

    }

    const handleCancel = () => {

      setEmployee(null);
      setSearchText("");
      setMessage("");
    }
  

  return (
    <div>

        <button 
        className='home-btn'
        onClick={() => {navigate("/")}}>
          Home
          </button>

      <div className='search-employee'>

      <div className='search-1'>
        
        <h2> <i className="bi bi-search"></i> Search Employee</h2>
        <p>Search by employee ID or name.</p>

        <input 
        type="text"
        placeholder='Enter ID or name...'
        value={searchText}
        onChange={(e) => setSearchText(e.target.value)}
        onKeyDown={(e) => {
          if(e.key === "Enter") handleSearch();
        }} />

        <button onClick={handleSearch}>
          <i className="bi bi-search    btn"></i>
        </button>

        {message && <p style={{color:message.includes("successfully!")? "green" : "red"}}>{message}</p>}

      </div>


      {employee && (
        <div className='search-2'>
        <div className='profile'>
        <i className="bi bi-person-circle"></i>
        <div>
          <h4>{employee.name}</h4>
        <h5>ID: {employee.id} . {employee.department} Department</h5>
        </div>
        </div>

        <h4 className='font-weight'>Email: {employee.email}</h4>
        <h4 className='font-weight'>Number: {employee.number}</h4>
        <h4 className='font-weight'>City: {employee.city}</h4>

        <button onClick={handleCancel}>Cancel</button>

      </div>
      )}
      
    </div>


    </div>
  )
}

export default SearchEmployee
