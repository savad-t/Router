import React from 'react'
import { Routes, Route } from "react-router-dom"
import Registration from './Pages/Registration'
import Login from './Pages/Login'
import Home from './Pages/Home'


function App() {
  return (
    <div>
      <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/register" element={<Registration/>}/>
      <Route path="/login" element={<Login/>}/>
     </Routes>
    </div>
  )
}

export default App