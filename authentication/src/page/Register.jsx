
import React, { useState } from 'react'
import { registerAPI } from '../server/allApi';
import { useNavigate } from 'react-router-dom';
import Spinner from '../ui/Spinner';

const Register = () => {
  const [islogin,setIslogin]=useState(false)
  const [inputData, setInputData] = useState({
    name: "", email: "", password: ""
  })
  const navigation =useNavigate()
  console.log(inputData);


  const registerHandile = async (e) => {

    e.preventDefault()
    console.log(" register button clicked ");
    console.log(inputData);
    const { name, email, password } = inputData
    if (name && email && password) {
      try {
         setIslogin(true)
        const result = await registerAPI(inputData)
        if(result.status === 200){
            alert("register successfull...") 
             navigation("/login")
        }else{
          alert(result.response?.data?.message)
        }
        
      } catch (error) {
      console.log(error);
      
      }finally{
        setIslogin(false)
      }

    }else{
      alert("fill the form ...")
    }

  }
  return (
    <>
      <div id='conatainer'>
        <div className='subcontainer'>
          <li className='list'><input type="text" value={inputData.name} onChange={(e) => { setInputData({ ...inputData, name: e.target.value }) }} placeholder=' your Name' /></li>
          <li className='list'><input type="email" value={inputData.email} onChange={(e) => { setInputData({ ...inputData, email: e.target.value }) }} placeholder=' your Email' /></li>
          <li className='list'><input type="text" value={inputData.password} onChange={(e) => { setInputData({ ...inputData, password: e.target.value }) }} placeholder=' password' /></li>

          <button onClick={registerHandile}> {islogin? <Spinner/>:"Register"} </button>

        </div>
      </div>
    </>
  )
}

export default Register