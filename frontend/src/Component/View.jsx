import axios from "axios";
import React, { useEffect, useState } from "react";
import { MdDelete } from "react-icons/md";
import { MdModeEdit } from "react-icons/md";

const View = () => {
  const API = import.meta.env.VITE_API_URL;
  const [datas,setData]=useState([]);
  const[edit , setEdit]=useState(null)
  const fetchData= async()=>{
    const res  = await axios.get(`${API}`);
    setData(res.data);
  

  };
  useEffect(()=>{
fetchData();
  },[]);

  const handleDelete =async(SubId)=>{
     await axios.delete(`${API}/${SubId}`);
    // window.location.reload()

    fetchData()
  }
  const handleEdit=(user)=>{
    setEdit(user)
    console.log("user",user)
  }
  const handleUpdate= (SubId)=>{
    axios.put(`${API}/${SubId}`,{
subjectName:edit.subjectName
    })
   
   setEdit(null);
   fetchData()

  }
  return (

    <div className=' mt-6 p-7 '>
        <table className='border w-full '>
        <thead>
          <tr className="border font-semibold text-xl ">
       
            <th className="border px-3 py-3 text-center"> Id</th>
            <th className="border px-3 py-3 text-center">Category Name</th>
            <th className="border px-3 py-3 text-center">Action</th>
          </tr>
        </thead>
        <tbody>
          {datas.map((val, i) => (
            <tr key={i}>
              <td className="border px-3 py-3 text-center">{val.SubId}</td>
              <td className="border px-3 py-3 text-center">{val.subjectName}</td>
        <td className="border px-4 py-2">
  <div className="flex justify-center gap-9">
    
      <MdDelete onClick={()=>handleDelete(val.SubId)} className="text-red-500 size-6 hover:text-red-700 text-xl" />
   
      <MdModeEdit 
      onClick={() => {
                    handleEdit(val);
                  }}
      className="text-blue-500 hover:text-blue-700 size-6" />
  
  </div>
</td>

            </tr>
          ))}
          </tbody>
      </table>
      {edit&& <div className="flex flex-col justify-center items-center h-screen">
      <div className=" p-10  border flex items-center   flex-col   font-semibold rounded-sm">
        <h1 className="text-2xl text-amber-800 text-center">Edit Category</h1>
        <form >
          <div className="flex flex-col mt-4 space-y-2">
            <label htmlFor="subjectName">Category Name :</label>
            <input
              type="text"
              name="subjectName"
              value={edit.subjectName}
               onChange={(e) => {
                                    setEdit({ ...edit, subjectName: e.target.value });
                                }}
              className="h-6 w-55 border rounded-sm  focus:outline-none"
            />
          </div>
         
          <div className="flex flex-col space-y-4 mt-4 items-center">
            <button
              type="submit"  
               onClick={() => {
                
                handleUpdate(edit.SubId);
              }}
              className=" cursor-pointer h-8 w-35 rounded-sm p-1 bg-blue-600 text-white text-sm hover:bg-blue-700"
            >
              Update Category
            </button>

        
          </div>
        </form>
           
      </div>
    </div>

}
    </div>
  );
};

export default View;
