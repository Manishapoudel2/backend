import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../Context/AuthContext";

const HomePage = () => {
  
  const navigate = useNavigate();
  const {logout}=useAuth()

  // const handleLogout = () => {
  //   localStorage.removeItem("token");
  //   navigate("/login");
  // };

  return (
    <div className="h-screen items-center flex  justify-center flex-col">
      <h1 className="font-semibold text-3xl text-purple-600">Welcome</h1>
      <div onClick={()=>{
        navigate('/profile')
      }}>Go to Profile</div>
       <button onClick={()=>{
        // localStorage.removeItem("token")
        logout()// AuthContext bata aako value
        navigate("/login")
      }}>Logout</button> 
     
      
    </div>
  );
};

export default HomePage;
