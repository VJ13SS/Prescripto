import { useNavigate, useParams } from "react-router-dom";
import "./Doctors.css";
import { useContext, useEffect, useState } from "react";
import { AppContext } from "../../context/AppContext";

export default function Doctors() {
  const { speciality } = useParams();
  const { doctors,setSection,backendUrl } = useContext(AppContext);
  const [filterDoc, setFilterDoc] = useState([]);
  const navigate = useNavigate();

  const applyFilter = () => {
    if (speciality) {
      setFilterDoc(doctors.filter((doc) => doc.speciality == speciality));
    } else {
      setFilterDoc(doctors);
    }
  };

  useEffect(() => {
    applyFilter();
  }, [doctors, speciality]);

  return (
    <div className="doctors-container">
      <p style={{fontSize:"20px"}}>Browse through the doctors specialist.</p>
      <div className="doctors-info">
        <div className="doctors-specialities">
          <p style={{backgroundColor:speciality === "General physician"?"rgb(219, 228, 242)":""}} onClick={()=> {speciality === "General physician" ? navigate("/doctors"):navigate("/doctors/General physician")}}>General Physician</p>
          <p style={{backgroundColor:speciality === "Gynecologist"?"rgb(219, 228, 242)":""}} onClick={()=> {speciality === "Gynecologist" ? navigate("/doctors"):navigate("/doctors/Gynecologist")}}>Gynecologist</p>
          <p style={{backgroundColor:speciality === "Dermatologist"?"rgb(219, 228, 242)":""}} onClick={()=> {speciality === "Dermatologist" ? navigate("/doctors"):navigate("/doctors/Dermatologist")}}>Dermatologist</p>
          <p style={{backgroundColor:speciality === "Pediatricians"?"rgb(219, 228, 242)":""}} onClick={()=> {speciality === "Pediatricians" ? navigate("/doctors"):navigate("/doctors/Pediatricians")}}>Pediatricians</p>
          <p style={{backgroundColor:speciality === "Neurologist"?"rgb(219, 228, 242)":""}} onClick={()=> {speciality === "Neurologist" ? navigate("/doctors"):navigate("/doctors/Neurologist")}}>Neurologist</p>
          <p style={{backgroundColor:speciality === "Gastroenterologist"?"rgb(219, 228, 242)":""}} onClick={()=> {speciality === "Gastroenterologist" ? navigate("/doctors"):navigate("/doctors/Gastroenterologist")}}>Gastroenterologist</p>
        </div>
        <div className="doctors-display">
          {filterDoc.map((item, indx) => (
            <div
              key={indx}
              className="doctor"
              onClick={() => {
                (navigate(`/appointment/${item._id}`), setSection("Doctors"));
              }}
            >
              <img src={`${backendUrl}/images/${item.image}`} alt="" />
              <div className="doctor-details">
                <div
                  className="doctor-status"
                  style={{ display: "flex", gap: "5px", alignItems: "center" }}
                >
                  <p
                    style={{
                      width: "10px",
                      height: "10px",
                      borderRadius: "50%",
                      backgroundColor: `${item.available ? 'green':'red'}`,
                      
                    }}
                  ></p>
                  <p style={{color:`${item.available ? 'green':'red'}`}}>{item.available? 'Available' : "Not Available"}</p>
                
                </div>
                <p className="doctor-name">
                  {item.name}
                </p>
                <p style={{ color: "gray" }}>{item.speciality}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
