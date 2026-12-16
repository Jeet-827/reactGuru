import React, { lazy } from 'react'
import { Link, Route, Routes, useNavigate } from 'react-router-dom'
import About from './About'
const Home = lazy(() => import('./Home'))
const App = () => {

  const navigate = useNavigate()


  const login = () => {
    navigate('/about')
  }


  return (
    <div>

      <Routes>
        <Route path='/' element={<About />} />
        <Route path='/about' element={<Home />} />
      </Routes>

      <button onClick={login} >Login</button>

      <Link to='/abouts'  >Error</Link>

    </div>
  )
}

export default App