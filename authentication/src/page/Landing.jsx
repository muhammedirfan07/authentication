import React from 'react'
import '../App.css'
import { useNavigate } from 'react-router-dom'
const Landing = () => {
    const navigation =useNavigate()
  return (
    <div><h1 style={{fontSize:"40px",color:"red"}}>Welcome New  USer.....</h1>
    <button onClick={()=>{
        navigation('/')
    }}> back to home</button>
    </div>
    
  )
}

export default Landing