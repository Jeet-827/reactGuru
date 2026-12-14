import React, { useState } from 'react'
import { FaEye } from "react-icons/fa";
import './index.css'

import { FaEyeSlash } from "react-icons/fa";

const App = () => {
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPass, setShowPass] = useState(false)
  const handleForm = (e) => {
    try {
      // e.preventDefault()
      console.log(username, email, password)
    } catch (error) {

    }

  }

  return (
    <div>
      <form onSubmit={handleForm}>
        <input onChange={(e) => setUsername(e.target.value)} value={username} type="text" />
        <input onChange={(e) => setEmail(e.target.value)} value={email} type="email" />

        <div className="pass">
          <input id='input' onChange={(e) => setPassword(e.target.value)} value={password} type={showPass ? 'text' : 'password'} />

          <label onClick={() => setShowPass(!showPass)}>{showPass ? <FaEye /> : <FaEyeSlash />
          }</label>

        </div>
        <button type='submit' >Submit</button>
      </form>

    </div>
  )
}

export default App