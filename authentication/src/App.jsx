import { useState } from 'react'
import Login from './page/Login'
import Register from './page/Register'
import { Route,Routes } from 'react-router-dom'
import Home from './page/Home'
import Landing from './page/Landing'



function App() {
  

  return (
    <>
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path='/login' element={<Login/>}/>
        <Route path='/register' element={<Register/>}/>
        <Route path='/landing' element={<Landing/>}/>
      </Routes>
    </>
  )
}

export default App
