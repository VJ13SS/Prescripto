import { useContext, useEffect } from 'react'
import './DoctorDashboard.css'
import { DoctorContext } from '../../../context/DoctorContext'
import { assets } from '../../../assets_admin/assets'
import { AppContext } from '../../../context/AppContext'

export default function DoctotDashboard(){
    const {dToken,dashboardData,setDashboardData,getDashboardData,backendUrl,completeAppointment,cancelAppointment} = useContext(DoctorContext)
      const {slotDateFormat,currency} = useContext(AppContext)

    useEffect(() => {
        if (dToken) {
            getDashboardData()
        }
    },[dToken])

    return dashboardData && (
        <div className="dashboard">
              <div className="dashboard-header">
                <div className="dashboard-header-item">
                  <img src={assets.earning_icon} alt="" />
                  <div className="item-info">
                    <p style={{ fontWeight: "bold" }}>{currency}{dashboardData.earnings}</p>
                    <p style={{ color: "gray" }}>Earnings</p>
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
                            <img src={`${backendUrl}/images/${item.userData.image}`} alt="" />
                      <div>
                        <p style={{fontWeight:"bold"}}>{item.userData.name}</p>
                        <p>{slotDateFormat(item.slotDate)}</p>
                      </div>
                        </div>
                      
                      {item.cancelled ? (
              <p style={{color:'red'}}>Cancelled</p>
            ) : item.isCompleted ? (
              <p style={{color:"rgb(15, 175, 15)"}}>Completed</p>
            ) : (
              <div>
                <img
                  onClick={() => cancelAppointment(item._id)}
                  src={assets.cancel_icon}
                  alt=""
                />
                <img
                  onClick={() => completeAppointment(item._id)}
                  src={assets.tick_icon}
                  alt=""
                />
              </div>
            )}
                    </div>
                  ))}
                </div> 
                
              </div>
            </div>
    )
}