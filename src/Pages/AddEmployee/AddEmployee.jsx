import React from 'react'
import '../AddEmployee/AddEmployee.css'
import { useNavigate } from 'react-router-dom'
import { useState } from 'react';

function AddEmployee() {

    const navigate = useNavigate();

    const [employee, setEmployee] = useState({
        id:"",
        name:'',
        email:"",
        number:"",
        department:"",
        city:""
    })

    const handleChange = (e) => {
        setEmployee({
            ...employee,
            [e.target.name]: e.target.value
        });
    };

    const  handleSubmit = (e) => {
        e.preventDefault();

        const employees = JSON.parse(
            localStorage.getItem("employees") || "[]"
        );

            const newEmployee = {
        ...employee,
        id:Number(employee.id),
        number:Number(employee.number)
    };

    employees.push(newEmployee);

    localStorage.setItem(
        "employees",
        JSON.stringify(employees)
    );

    alert("Employee Added Successfully!");

    setEmployee({
        id:"",
        name:'',
        email:"",
        number:"",
        department:"",
        city:""
    });

    };



  return (
    <div className='add-container'>

        <button id='home-btn' onClick={() => navigate('/')}>Home</button>

      <div id='add-employee'>
            <h2>Add Employee</h2>
            <p>Enter employee information below</p>

            <form onSubmit={handleSubmit}>
                <label htmlFor="id">Employee ID</label>
                <input type="text" 
                       name='id'
                       value={employee.id}
                       onChange={handleChange}
                       required
                       placeholder='Enter employee id' />

                <br />

                <label htmlFor="name">Employee Name</label>
                <input type="text"
                       placeholder='Enter employee name'
                       name='name'
                       value={employee.name}
                       onChange={handleChange}
                       required />

                <br />

                <label htmlFor="email">Email Address</label>
                <input type="email" 
                       placeholder='Enter email address'
                       name='email'
                       onChange={handleChange}
                       value={employee.email}
                        />

                <br />

                <label htmlFor="phone">Phone Number</label>
                <input type="text" 
                       placeholder='Enter phone number'
                       value={employee.number}
                       onChange={handleChange}
                       name='number'
                       required
                        />

                <br />

                <label htmlFor="dept">Department</label>
                <input type="text" 
                       placeholder='Enter department'
                       name='department'
                       onChange={handleChange}
                       value={employee.department}
                       required />

                <br />

                <label htmlFor="city">City</label>
                <input type="text" 
                       placeholder='Enter city'
                       name='city'
                       value={employee.city}
                       onChange={handleChange}
                       required />
                       

                <br />

                <button type='submit'>Add Employee</button>
            </form>
      </div>

      

    </div>
  )
}

export default AddEmployee
