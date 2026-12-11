import React, { useState } from "react";
import "../ViewAllEmployees/ViewallEmployee.css";
import { useNavigate } from "react-router-dom";

function ViewallEmployees() {
  const [employees, setEmployee] = useState(() =>
    JSON.parse(localStorage.getItem("employees") || "[]"),
  );

  const navigate = useNavigate();

  const employeess = JSON.parse(localStorage.getItem("employees") || "[]");

  const handleDelete = (id) => {
    const updatedEmployees = employees.filter((employee) => employee.id !== id);

    localStorage.setItem("employees", JSON.stringify(updatedEmployees));
    setEmployee(updatedEmployees);
  };

  const handleEdit = (employee) => {
    navigate("/update", {
      state: {
        employee: employee
      }
    });
  };

  return (
    <div className="view-container">
      <div className="all-emp-header">
        <h2>All Employees</h2>
        <div>Total: {employees.length}</div>
      </div>

      <div className="emp-details">
        <div className="emp-table-header">
          <h3>ID</h3>
          <h3>NAME</h3>
          <h3>EMAIL</h3>
          <h3>NUMBER</h3>
          <h3>DEPARTMENT</h3>
          <h3>CITY</h3>
          <h3>ACTIONS</h3>
        </div>

        {employeess.map((employee) => (
          <div key={employee.id} className="emp-data">
            <h4>{employee.id}</h4>
            <h4>{employee.name}</h4>
            <h4>{employee.email}</h4>
            <h4>{employee.number}</h4>
            <h4>{employee.department}</h4>
            <h4>{employee.city}</h4>

            <div className="emp-actions">
              <i
                className="bi bi-pencil-square   edit"
                onClick={() => handleEdit(employee)}
              ></i>

              <hr />

              <i
                className="bi bi-trash    delete"
                onClick={() => handleDelete(employee.id)}
              ></i>
            </div>
          </div>
        ))}
      </div>

      <button onClick={() => navigate("/")}>Home</button>
    </div>
  );
}

export default ViewallEmployees;
