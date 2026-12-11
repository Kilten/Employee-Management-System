import React from 'react'
import '../Home/Home.css'
import { useNavigate } from 'react-router-dom'

function Home() {

      const navigate = useNavigate();

  return (
    <div id='card-container'>

      <div className='emp-card'
           onClick={() => navigate('/add')} >
            <i className="bi bi-person-plus-fill"></i>
            <h2>Add Employee</h2>
      </div>

      <div className='emp-card'
           onClick={() => navigate('/view')}>
            <i className="bi bi-people-fill"></i>
            <h2>View All Employees</h2>
      </div>

      <div className='emp-card'
           onClick={() => navigate('/update')}>
            <i className="bi bi-person-fill-gear"></i>
            <h2>Update Employee</h2>
      </div>

      <div className='emp-card'
           onClick={() => navigate('/delete')}>
            <i className="bi bi-person-fill-dash"></i>
            <h2>Delete Employee</h2>
      </div>

      <div className='emp-card'
           onClick={() => navigate('/search')}>
            <i className="bi bi-search"></i>
            <h2>Search Employee</h2>
      </div>
    </div>
  )
}

export default Home
