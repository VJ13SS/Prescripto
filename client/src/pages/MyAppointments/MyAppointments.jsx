import { useContext } from "react";
import "./MyAppointments.css";
import { AppContext } from "../../context/AppContext";
import { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { useEffect } from "react";

export default function MyAppointments() {
  const { backendUrl,token,getDoctorsData } = useContext(AppContext);

  const [appointments,setAppointments] = useState([])
  const months = ["","JAN","FEB","MAR","APR","MAY","JUN","JUL","AUG","SEP","OCT","NOV","DEC"]

  const slotDateFormat = (slotDate) => {
    const dateArray = slotDate.split("_")
    return dateArray[0] + " " + months[Number(dateArray[1])] + " " + dateArray[2]
    }

  const getUserAppointments = async () => {
    try {
      const {data} = await axios.get(backendUrl + '/api/user/list-appointments',{headers:{token}})

      if (data.success) {
        setAppointments(data.appointments.reverse())//new appointments will be added on to the top
        console.log(appointments);
        
      }else{
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.message)
    }
  }

  const cancelAppointment = async (appointmentId) => {
    try {
      const {data} = await axios.post(backendUrl + '/api/user/cancel-appointment',{appointmentId},{headers:{token}})
      if(data.success){
        toast.success(data.message)
        getUserAppointments()
        getDoctorsData()
      }else{
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.message)
    }
  }

  const payAppointmentFee = async (appointmentId) => {
    try {
      const {data} = await axios.post(backendUrl + '/api/user/pay-appointment-fees',{appointmentId},{headers:{token}})
      if(data.success){
        toast.success(data.message)
        getUserAppointments()
      }else{
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.message)
    }
  }

  useEffect(() => {
    window.scrollTo(0,0) 
    if(token){
      
      getUserAppointments()
    }
  },[token])

  return (
    <div className="MyAppointments">
      <p>My Appointments</p>
      <div className="my-appointments-container">
        {appointments.map((item, idx) => (
          <div key={idx} className="my-appointment">
            <div className="my-appointment-doctor-img">
                <img src={`${backendUrl}/images/${item.docData.image}`} alt="" />
            </div>
            <div className="my-appointment-info">
                <p style={{fontWeight:"bold"}}>{item.docData.name}</p>
            <p>{item.docData.speciality}</p>
            <p style={{fontWeight:"bold"}}>Address : </p>
            <p>{item.docData.address.line1}</p>
            <p>{item.docData.address.line2}</p>
            <p><span style={{fontWeight:"bold"}}>Date & Time : </span>{slotDateFormat(item.slotDate)} | {item.slotTime}</p>
            </div>
            <div className="my-appointment-buttons">
              {!item.cancelled && item.payment && !item.isCompleted && <button className="paid">Paid</button>}
                
                {!item.cancelled && !item.payment && !item.isCompleted && <button className="pay" onClick={() => payAppointmentFee(item._id)}>Pay Online</button>}
                {!item.cancelled && !item.isCompleted && 
                <button className="cancel" onClick={() => cancelAppointment(item._id)}>Cancel Appointment</button>}
                {item.cancelled && !item.isCompleted && <button className="cancelled-appointment">Appointment Cancelled</button>}
                {item.isCompleted && <button className="completed">Completed</button>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
