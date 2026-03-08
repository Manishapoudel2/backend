import axios from 'axios';
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'


const SignUp = () => {
    const API = import.meta.env.VITE_API_URL
   
    const navigate = useNavigate();
    const[signupInfo,setSignupInfo]=useState({
        Username:"",
        Email:"",
        Password:""
    })
    
    const handleSubmit = async(e)=>{
      try {
        e.preventDefault()
          const res = await axios.post(`${API}/signup`,signupInfo)
        alert("Successfull");
        setTimeout(()=>{
          navigate('/homepage')
      },1000)
        setSignupInfo({
          Username:"",
            Email:"",
            Password:""
        })
      
      } catch (error) {
        console.log(error)
        alert("error")
        
      }

    }
    const handleChange=(e)=>{
const{name,value}=e.target
setSignupInfo({...signupInfo,[name]:value})

    }
    
  return (
    <div className="flex h-screen justify-center items-center">
      <div className="flex justify-center items-center flex-col border p-7 rounded-md shadow-md font-semibold">
        <h1 className="text-xl font-semibold mb-4">Sign in</h1>
           
            <form onSubmit={handleSubmit} >
                <div className='mb-5'>
                    <input type="text" name="Username" onChange={handleChange} value={signupInfo.Username} placeholder='Username' className='w-65 px-2 py-1 border rounded-sm' required />
                </div>
                <div className='mb-5'>
                    <input type="text" name="Email" placeholder='Email' onChange={handleChange}  value={signupInfo.Email} className='w-65 px-2 py-1 border rounded-sm' required />
                </div>
                <div className='mb-5'>
                    <input type="text" name="Password" value={signupInfo.Password} onChange={handleChange} placeholder='Password' className='w-65 px-2 py-1 border rounded-sm'  required/>
                </div>
                <div className='mb-5'>
            <button type='submit' className='w-65 bg-blue-600 hover:bg-blue-700 cursor-pointer rounded-sm p-1 text-white font-semibold'>Sign Up</button>
                </div>
                 <div className="text-sm flex justify-center mt-3 text-gray-700 ">
            <p >Already have an account ? <span className=" hover:underline text-blue-700 cursor-pointer" onClick={()=>navigate('/login')}> Login</span> </p>
           </div>
                
            </form>
        </div>
    </div>
  )
}

export default SignUp