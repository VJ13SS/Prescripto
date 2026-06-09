import { useContext, useEffect } from "react";
import "./DoctorsList.css";
import { AdminContext } from "../../../context/AdminContext";

export default function DoctorsList() {
  const { getAllDoctors, doctors, aToken,backendUrl,changeAvailability } = useContext(AdminContext);
  useEffect(() => {
    if (aToken) {
        getAllDoctors()
    }
  }, [aToken]);

  return <div className="doctors-list">
    <p className="title">All Doctors</p>
    <div className="doctors-container">
      {
        doctors.map((item,indx) => (
          <div key={indx} className="doctor-card">
            <img src={`${backendUrl}/images/${item.image}`} alt="" />
            <div className="doctor-details">
              <p style={{fontSize:"16px",fontWeight:"bold"}}>{item.name}</p>
              <p style={{color:"gray"}}>{item.speciality}</p>
              <div className="doctor-availability">
                <input type="checkbox" name="" id="" checked={item.available} onChange={() => changeAvailability(item._id)}/>
                <p>Available</p>
              </div>
            </div>
            </div>
        ))
      }
    </div>
  </div>;
}
