import { useContext, useEffect } from "react";
import "./DoctorAppointments.css";
import { DoctorContext } from "../../../context/DoctorContext";
import { AppContext } from "../../../context/AppContext";
import { assets } from "../../../assets_admin/assets";

export default function DoctorAppointments() {
  const {
    dToken,
    appointments,
    setAppointments,
    getAppointmenmts,
    backendUrl,
    cancelAppointment,
    completeAppointment,
  } = useContext(DoctorContext);
  const { calculateAge, slotDateFormat,currency } = useContext(AppContext);

  useEffect(() => {
    if (dToken) {
      getAppointmenmts();
    }
  }, [dToken]);

  return (
    <div className="doctor-appointments">
      <p>All Appointments</p>
      <div className="doctor-appointments-container">
        <div className="doctor-appointments-header">
          <p className="doctor-appointment-idx">#</p>
          <p>Patient</p>
          <p>Payment</p>
          <p>Age</p>
          <p>Date & Time</p>
          <p>Fees</p>
          <p>Action</p>
        </div>

        {appointments.map((item, idx) => (
          <div key={idx} className="doctor-appointment">
            <p className="doctor-appointment-idx">{idx + 1}</p>
            <div className="appointment-patient">
              <img src={`${backendUrl}/images/${item.userData.image}`} alt="" />
              <p>{item.userData.name}</p>
            </div>

            <p className="appointment-payment">
              {item.payment ? "ONLINE" : "CASH"}
            </p>

            <p>{calculateAge(item.userData.dob)}</p>
            <p>
              {slotDateFormat(item.slotDate)} , {item.slotTime}
            </p>
            <p>{currency} {item.amount}</p>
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
  );
}
