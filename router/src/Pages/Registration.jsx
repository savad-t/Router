import React, { useContext } from 'react'
import { useNavigate } from 'react-router-dom'


function Registration() {

  const Navigate=useNavigate()

  return (
    <div>
      <h1>Registration Page</h1>
      <form >
      <input type="text"
      placeholder='enter your name' />
      <input type="password"
      placeholder='enter password' />
      <button onClick={()=> Navigate("/login")}>Register</button>
      </form>
    </div>
  )
}

export default Registration