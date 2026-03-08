import React from "react";
import { useState } from "react";
import axios from "axios"
import { useNavigate } from "react-router-dom";

const CategoryForm = () => {
      const API = import.meta.env.VITE_API_URL;
  const navigate = useNavigate();
  const [form , setForm]= useState({
    subjectName:""
  })
  const handleChange=(e)=>{
const {name,value}=e.target
setForm({
  [name]:value
})
  }
  const handleSubmit =async(e)=>{
e.preventDefault()
const res = await axios.post(`${API}`,form)

alert("data posted ");
setForm({
  subjectName:""
})
  }
  

  
  return (
    <div className="flex flex-col justify-center items-center h-screen">
      <div className=" p-10  border flex items-center   flex-col   font-semibold rounded-sm">
        <h1 className="text-2xl text-amber-800 text-center">Create Category</h1>
        <form onSubmit={handleSubmit}>
          <div className="flex flex-col mt-4 space-y-2">
            <label htmlFor="subjectName">Category Name :</label>
            <input
              type="text"
              name="subjectName"
              value={form.subjectName}
              onChange={handleChange}
              className="h-6 w-55 border rounded-sm  focus:outline-none"
            />
          </div>
         
          <div className="flex flex-col space-y-4 mt-4 items-center">
            <button
              type="submit "
              className=" cursor-pointer h-8 w-35 rounded-sm p-1 bg-blue-600 text-white text-sm hover:bg-blue-700"
            >
              Save Category
            </button>

        
          </div>
        </form>
            <button  onClick={()=> navigate("/View ")}
             
              className="  mt-3 cursor-pointer h-8 w-35 rounded-sm p-1 bg-green-600 text-white text-sm hover:bg-green-700"
            >
              View Category
            </button>
      </div>
    </div>
  );
};

export default CategoryForm;
