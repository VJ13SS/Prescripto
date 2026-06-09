import { useNavigate } from "react-router-dom";
import { doctors } from "../../assets_frontend/assets";
import "./TopDoctors.css";
import { useContext } from "react";
import { AppContext } from "../../context/AppContext";

export default function TopDoctors() {
    const navigate = useNavigate()
    const {doctors,setSection,backendUrl} = useContext(AppContext)
  return (
    <div className="top-doctors">
      <h1>Top Doctors to Book</h1>
      <p>Simply browse through our extensive list of doctors.</p>
      <div className="doctors">
        {doctors.slice(0, 10).map((item, indx) => (
          <div key={indx} className="doctor" onClick={() => {navigate(`/appointment/${item._id}`),setSection(""),scrollTo(0,0)}}>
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
      <button onClick={() => {setSection("Doctors"),navigate('/doctors'),scrollTo(0,0)}}>More</button>
    </div>
  );
}
