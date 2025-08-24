import React, { useState } from 'react'
import "../App.css"
import { loginApi } from '../server/allApi';
import { useNavigate } from 'react-router-dom';
import Spinner from '../ui/Spinner';
function Login() {
  const [loading, setLoading]=useState(false)
  const [inputs,setInputs]=useState({
    email:"",password:""
  })
  const navigate = useNavigate()

   console.log(inputs);

   
  const loginHandil= async(e)=>{
    e.preventDefault()
    console.log("button clcked");
    const {email,password}=inputs
    if(email&&password){
        try {
          setLoading(true);
          const result = await  loginApi(inputs)
        if(result.status=== 200){
          sessionStorage.setItem("user",JSON.stringify(result.data?.user))
          sessionStorage.setItem("token",result.data?.token)
          alert("login success")
          navigate("/landing")
        }else{
          alert(result.response?.data?.message)
        }
        } catch (error) {
          console.log(error);
          
        }finally{
          setLoading(false)
        }
    }else{
      alert(" full fill the form ")
    }
    
  }
    
  return (
    <div id='conatainer'>
        <div className='subcontainer'>
          <li className='list'><input type="email" value={inputs.email}  placeholder=' your Email' onChange={(e)=>{setInputs({...inputs,email:e.target.value})}} /></li>
          <li className='list'><input type="text" value={inputs.password} placeholder=' password' onChange={(e)=>{setInputs({...inputs,password:e.target.value})}} /></li>
            <button onClick={loginHandil} disabled={loading}>
  {loading ? <Spinner /> : "Login"}
</button>
        </div>
       </div>
  )
}

export default Login