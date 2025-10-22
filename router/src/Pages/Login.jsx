import React from 'react'
import { useNavigate } from 'react-router-dom'

function Login() {

  const Navigate=useNavigate()

  return (
    <div>
      <h1>Login Page</h1>
      <form action="">
        <input type="text"
        placeholder='enter login details' />
        <button onClick={()=> Navigate("/")}>Login</button>
      </form>
    </div>
  )
}

export default Login