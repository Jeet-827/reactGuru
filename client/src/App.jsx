import React from 'react'
import { useEffect } from 'react'
import {upload} from 'imagekit'
const App = () => {

  
  const getAuth = async () => {
    try {
      const res = await fetch("http://localhost:3000")
      const data = await res.json()
      console.log(data)
      return data
    } catch (error) {
      console.log(error)
    }
  }


  


  useEffect(() => {
    getAuth()
  })


  return (
    <div>App</div>
  )
}

export default App