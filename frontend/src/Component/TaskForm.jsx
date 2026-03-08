import axios from 'axios'
import { useState } from 'react'

const TaskForm = () => {
    const [tasks,setTask]=useState({
        title:"",
        description:""

})
const handleChange=(e)=>{
    const {name,value}=e.target
    setTask({
        ...tasks,
        [name]:value
    })
}
const handleSubmit =async(e)=>{
e.preventDefault();
const res = await axios.post(`http://localhost:3000/task`,tasks)
alert("data posted ");
setTask({
    title:"",
    description:""
})

  }
  return (
    <div className='flex items-center justify-center h-screen text-xl font-semibold' >
        <div  className='border p-7 rounded-sm' >
            <form onSubmit={handleSubmit} >
                <div className='flex px-3 py-3 flex-col'>
                    <label htmlFor="title">Title :</label>
                    <input type="text" name='title' value={tasks.title} className='w-65 border rounded-sm' onChange={handleChange} />
                </div>
                <div className='flex px-3 py-3 flex-col'>
                    <label htmlFor="description">Description :</label>
                    <input  type="text" name='description' value={tasks.description} onChange={handleChange} className='w-65 border rounded-sm' />
                </div>
                <div className='flex justify-center items-center py-3' >
                <button type='submit' className='w-25 h-8 bg-blue-600 text-white rounded-sm font-bold'>Save</button>
                </div>
            </form>
        </div>
    </div>
  )
}

export default TaskForm