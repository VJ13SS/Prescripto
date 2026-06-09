import './Login.css'
import { assets } from "../../assets_admin/assets";
import { useContext, useState } from 'react';
import { AdminContext } from '../../context/AdminContext';
import axios from "axios"
import { toast } from 'react-toastify';
import { DoctorContext } from '../../context/DoctorContext';

export default function Login(){
    const [state,setState] = useState("Admin")
    const [email,setEmail] = useState("")
    const [password,setPassword] = useState("")

    const {setAtoken,backendUrl} = useContext(AdminContext)
    const {setDtoken} = useContext(DoctorContext)

    const onSubmitHandler = async (e) => {
        e.preventDefault()
        try {
            if(state === "Admin"){
                const {data} = await axios.post(backendUrl + '/api/admin/login',{email,password})
                
                if(data.success){
                    setAtoken(data.token)
                    localStorage.setItem('aToken',data.token)
                }
                else{
                    toast.error(data.message)
                }
            } else{
                const {data} = await axios.post(backendUrl + '/api/doctor/login',{email,password})
                
                if(data.success){
                    setDtoken(data.token)
                    localStorage.setItem('dToken',data.token)
                }
                else{
                    toast.error(data.message)
                }
            }

            setEmail("")
            setPassword("")
        } catch (error) {
            toast.error(error.message)
        }
    }


    return(
        <div className="login">
            <form action="" onSubmit={onSubmitHandler}>
                <p style={{fontSize:"24px",width:"100%",textAlign:"center",fontWeight:"bold"}}><span style={{color:"#2339fa"}}>{state}</span> Login</p>
                <label htmlFor='email'>
                    <p>Email</p>
                    <input type="email" name="" id="email" required onChange={(e) => setEmail(e.target.value)} value={email}/>
                </label >
                <label htmlFor='password'>
                    <p>Password</p>
                    <input type="password" name="" id="password" onChange={(e) => setPassword(e.target.value)} required value={password}/>
                </label >
                <button>Login</button>

                {state === "Admin" ?<p>Doctor Login? <span onClick={() => setState("Doctor")} style={{color:"#2338f5",cursor:"pointer"}}>Click Here</span></p>:<p>Admin login? <span onClick={() => setState("Admin")} style={{color:"#2036fc",cursor:"pointer"}}>Click Here</span></p>}
            </form>
        </div>
    )
}