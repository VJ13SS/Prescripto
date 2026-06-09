import { useContext, useEffect, useState } from 'react'
import './RelatedDoctors.css'
import { AppContext } from '../../context/AppContext'
import { useNavigate } from 'react-router-dom'

export default function RelatedDoctors({docId,speciality}){
    const {doctors,backendUrl} = useContext(AppContext)

    const [relDoc,setRelDoc] = useState([])
    const navigate = useNavigate()

    useEffect(() => {
        if(doctors.length > 0 && speciality){
            const doctorsData = doctors.filter((doc) => (doc.speciality == speciality && doc._id !== docId))
            setRelDoc(doctorsData)
        }
    },[doctors,speciality,docId])
    return(
        relDoc.length > 0 ?
        (<div className="related-doctors">
            <h1>Top Doctors to Book</h1>
      <p>Simply browse through our extensive list of doctors.</p>
      <div className="doctors">
        {relDoc.slice(0, 5).map((item, indx) => (
          <div key={indx} className="doctor" onClick={() => {navigate(`/appointment/${item._id}`),setSection(""),window.scrollTo({top:0,behavior:"smooth"})}}>
            <img src={`${backendUrl}/images/${item.image}`} alt="" />
            <div className="doctor-details">
                <div className="doctor-status" style={{display:"flex",gap:'5px',alignItems:"center"}}>
                    <p style={{width:"10px",height:"10px",borderRadius:"50%",backgroundColor:`${item.available ? 'green':'red'}`}}></p><p style={{color:`${item.available ? 'green':'red'}`}}>{item.available? 'Available' : "Not Available"}</p>
                </div>
                <p style={{fontSize:'20px',fontWeight:'bold'}}>{item.name}</p>
                <p style={{color:"gray"}}>{item.speciality}</p>
            </div>
          </div>
        ))}
        
      </div>
        </div>):<div></div>
    )
}