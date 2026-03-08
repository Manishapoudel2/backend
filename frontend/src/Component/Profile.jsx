import axios from 'axios'
import { useEffect,useState } from 'react'
import { useNavigate } from "react-router-dom"
import { useAuth } from '../Context/AuthContext'

const Profile = () => {
    const { token } = useAuth()
    const navigate = useNavigate()
    const API = import.meta.env.VITE_API_URL
    const [userdata,setUserdata]=useState([])

    const fetchData = async () => {
        try {
            const res = await axios.get(`${API}`, {
                headers:{
                    Authorization:`Bearer ${token}`,// yo details get garda if token valid xa vanay details dey navaya nadey vaanara middleware authentication garay ko
                }
            })

            setUserdata(res.data)

        } catch (error) {
            if (error.response.status === 401) { // yo if token invalid xa vanay login page navigate garxa
                navigate("/login")
            }
        }
    }

    useEffect(()=>{
        if(token){
            fetchData()
        }else{
            navigate("/login")
        }
    },[])

    return (
        <div>
            {userdata.map((val,i)=>(
                <div key={i}>
                    {val.Username}
                </div>
            ))}
        </div>
    )
}

export default Profile