import { useContext } from "react";
import "./Dashboard.css";
import { AdminContext } from "../../../context/AdminContext";
import { useEffect } from "react";
import { assets } from "../../../assets_admin/assets";
import { AppContext } from "../../../context/AppContext";

export default function Dashboard() {
  const {
    aToken,
    getDashboardData,
    cancelAppointment,
    dashboardData,
    backendUrl,
  } = useContext(AdminContext);

  const {slotDateFormat} = useContext(AppContext)

  useEffect(() => {
    if (aToken) {
      getDashboardData();
    }
  }, [aToken]);

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <div className="dashboard-header-item">
          <img src={assets.doctor_icon} alt="" />
          <div className="item-info">
            <p style={{ fontWeight: "bold" }}>{dashboardData.doctors}</p>
            <p style={{ color: "gray" }}>Dcotors</p>
          </div>
        </div>
        <div className="dashboard-header-item">
          <img src={assets.appointments_icon} alt="" />
          <div className="item-info">
            <p style={{ fontWeight: "bold" }}>{dashboardData.appointments}</p>
            <p style={{ color: "gray" }}>Appointments</p>
          </div>
        </div>
        <div className="dashboard-header-item">
          <img src={assets.patients_icon} alt="" />
          <div className="item-info">
            <p style={{ fontWeight: "bold" }}>{dashboardData.patients}</p>
            <p style={{ color: "gray" }}>Patients</p>
          </div>
        </div>
      </div>
      <div className="dashboard-bookings-container">
        <div className="dashboard-bookings-header">
          <img src={assets.list_icon} alt="" />
          <p style={{fontWeight:"bold"}}>Latest Bookings</p>
        </div>

         <div className="dashboard-bookings">
          {dashboardData?.latestAppointments?.map((item, idx) => (
            <div key={idx} className="dashboard-booking">
                <div className="dashboard-booking-doctor">
                    <img src={`${backendUrl}/images/${item.docData.image}`} alt="" />
              <div>
                <p style={{fontWeight:"bold"}}>{item.docData.name}</p>
                <p>{slotDateFormat(item.slotDate)}</p>
              </div>
                </div>
              
              {item.cancelled ? (
              <p className="cancelled-appointment">Cancelled</p>
            ) : item.isCompleted ? <p className="completed-appointment">Completed</p>: (
              <img
                src={assets.cancel_icon}
                className="cancel-appointment"
                alt=""
                onClick={() => cancelAppointment(item._id)}
              />
            )}
            </div>
          ))}
        </div> 
        
      </div>
    </div>
  );
}
