import { useContext, useEffect } from "react";
import "./AllAppointments.css";
import { AdminContext } from "../../../context/AdminContext";
import { AppContext } from "../../../context/AppContext";
import { assets } from "../../../assets_admin/assets";

export default function AllAppointments() {
  const {
    aToken,
    appointments,
    getAllAppointments,
    backendUrl,
    cancelAppointment,
  } = useContext(AdminContext);
  const { calculateAge, slotDateFormat, currency } = useContext(AppContext);

  useEffect(() => {
    if (aToken) {
      getAllAppointments();
    }
  }, [aToken]);

  return (
    <div className="all-appointments">
      <p>All Appointments</p>
      <div className="all-appointments-container">
        <div className="all-appointments-header">
          <p className="appointment-indx">#</p>
          <p>Patient</p>
          <p>Age</p>
          <p>Date & Time</p>
          <p>Doctor</p>
          <p>Fees</p>
          <p>Actions</p>
        </div>
        {appointments.map((item, indx) => (
          <div key={indx} className="appointment">
            <p className="appointment-indx">{indx + 1} </p>

            <div className="appointment-user-details">
              <img src={`${backendUrl}/images/${item.userData.image}`} alt="" />
              <p>{item.userData.name}</p>
            </div>

            <p>{calculateAge(item.userData.dob)}</p>
            <p>
              {slotDateFormat(item.slotDate)}, {item.slotTime}
            </p>
            <div className="appointment-doctor-details">
              <img
                src={`${backendUrl}/images/${item.docData.image}`}
                alt=""
                style={{ background: "gray" }}
              />
              <p>{item.docData.name}</p>
            </div>
            <p>
              {currency} {item.amount}
            </p>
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
  );
}
