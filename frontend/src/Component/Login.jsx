import axios from "axios";
import React from "react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../Context/AuthContext";

const Login = () => {
  const {login}= useAuth()

       const API = import.meta.env.VITE_API_URL
    const [form,setForm]=useState({
       
        Email:"",
        Password:""
    })
    const navigate = useNavigate();
    const handleChange=(e)=>{
        const {name,value}=e.target
        setForm({...form , [name]:value})
    }
   
    const handleSubmit=async(e)=>{
        e.preventDefault()
        const res = await axios.post(`${API}/signin`,form);
        // localStorage.setItem("token",(res.data))
        login(res.data) // yo AuthContext bata aako value
       
        setForm({
          
            Email:"",
            Password:""
        })
        navigate('/homepage')
        
    }

  return (
    <div className="flex h-screen justify-center items-center">
      <div className="flex justify-center items-center flex-col border p-7 rounded-md shadow-md font-semibold">
        <h1 className="text-xl font-semibold mb-3">User Login</h1>
        <form onSubmit={handleSubmit} >
              
                    <div className="flex flex-col gap-1 py-1">
                    <label htmlFor="Email">Email :</label>
                    <input type="text" name="Email" value={form.Email} onChange={handleChange}  className="w-65  border rounded-sm px-2 py-1 focus:outline-none focus:ring-1 focus:ring-blue-500" required/>
                </div>
               <div className="flex flex-col py-1 gap-1">
                <label htmlFor="password">Password :</label>
                <input type="text" name="Password" value={form.Password} onChange={handleChange} className="w-65  border rounded-sm px-2 py-1 focus:outline-none focus:ring-1 focus:ring-blue-500" required />
            </div>
           <div className=" flex items-center justify-center mt-3  ">
             <button type="submit" className="bg-blue-600 w-65 p-1 rounded-sm font-semibold text-white text-normal cursor-pointer hover:bg-blue-700">Login</button>
           </div>
           <div className="text-sm flex justify-center mt-3 text-gray-700 ">
            <p >Don't have an account ? <span className=" hover:underline text-blue-700 cursor-pointer" onClick={()=>navigate('/signup')}> SignUp</span> </p>
           </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
