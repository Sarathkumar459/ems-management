import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Helloworld from './helloworld'
import ListemployeeComponent from './Component/ListemployeeComponent'
import HeaderComponent from './Component/HeaderComponent'
import Footercomponent from './Component/Footercomponent'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import EmployeeComponent from './Component/EmployeeComponent'

function App() {

  return (
    <>
      <BrowserRouter>
        <HeaderComponent />
        <Routes>
          {/* //http://localhost:3000 */}
          <Route path='/' element={<ListemployeeComponent />} />
          {/* //http://localhost:3000/api/employees */}
          <Route path='/employees' element={<ListemployeeComponent />} />
          {/* //http://localhost:3000/add-employee */}
          <Route path='/add-employee' element={<EmployeeComponent/>}/>
          {/* //http://localhost:3000/update-employee/:id */}
          <Route path='/update-employee/:id' element={<EmployeeComponent/>}/>
        </Routes>
        <br />
        <Footercomponent />


      </BrowserRouter >

    </>
  )
}

export default App;
