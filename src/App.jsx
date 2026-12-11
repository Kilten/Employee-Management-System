import React from 'react'
import Home from './Componentes/Home/Home.jsx'
import Navbar from './Componentes/Navbar/Navbar.jsx'
import Add from './Pages/AddEmployee/AddEmployee.jsx'
import View from './Pages/ViewAllEmployees/ViewallEmployees.jsx'
import Update from './Pages/UpdateEmployee/UpdateEmployee.jsx'
import Delete from './Pages/DeleteEmployee/DeleteEmployee.jsx'
import Search from './Pages/SearchEmployee/SearchEmployee.jsx'
import { BrowserRouter, Routes, Route } from "react-router-dom";

function App() {
  return (
    <div>

      <BrowserRouter>

      <Navbar/>

        <Routes>
          <Route path='/' element={<Home />}/>

          <Route path='/add' element={<Add />}/>

          <Route path='/view' element={<View />}/>

          <Route path='/update' element={<Update />}/>

          <Route path='/delete' element={<Delete />}/>

          <Route path='/search' element={<Search />}/>

        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App
