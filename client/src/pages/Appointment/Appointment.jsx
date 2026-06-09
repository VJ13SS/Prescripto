import { useNavigate, useParams } from "react-router-dom";
import "./Appointment.css";
import { useContext, useEffect, useState } from "react";
import { AppContext } from "../../context/AppContext";
import { assets } from "../../assets_frontend/assets";
import RelatedDoctors from "../../components/RelatedDoctors/RelatedDoctors";
import { toast } from "react-toastify";
import axios from "axios";

export default function Appointment() {
  const { docId } = useParams();
  const navigate = useNavigate();

  const { doctors, currencySymbol, backendUrl, token, getDoctorsData,currency } =
    useContext(AppContext);
  const daysOfWeek = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];

  const [docInfo, setDocInfo] = useState({});
  const [docSlots, setDocSlots] = useState([]);
  const [slotIndx, setSlotIndx] = useState(0);
  const [slotTime, setSlotTime] = useState(
    docSlots.length ? docSlots[slotIndx].time : "",
  );

  const getAvailableSlots = async () => {
    //clearaing all the previous slots
    setDocSlots([]);

    //getting current date
    let today = new Date();

    for (let i = 0; i < 7; i++) {
      //getting date with index
      let currDate = new Date(today);
      currDate.setDate(today.getDate() + i); //we will get the future 7 days from now

      //setting end time of date with index
      let endTime = new Date();
      endTime.setDate(today.getDate() + i);
      endTime.setHours(22, 0, 0, 0);

      //setting hours
      if (today.getDate() === currDate.getDate()) {
        currDate.setHours(
          currDate.getHours() > 10 ? currDate.getHours() + 1 : 10,
        );
        //the booking starts at morning 10 am..if the person visit today after 10am then he will be shown the booking time which is the cuurent hour + 1
        currDate.setMinutes(currDate.getMinutes() > 30 ? 30 : 0);
      } else {
        currDate.setHours(10);
        currDate.setMinutes(0);
      }

      let timeSlots = [];

      while (currDate < endTime) {
        //we will be creating slot at every 30 min iterval
        let formattedTime = currDate.toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        });

        let day = currDate.getDay();
        let month = currDate.getMonth() + 1;
        let year = currDate.getFullYear();

        //if the current time slot is already booked we wont display it again
        const slotDate = day + "_" + month + "_" + year;
        const slotTime = formattedTime;

        const isSlotAvailable =
          docInfo.slots_booked[slotDate] &&
          docInfo.slots_booked[slotDate].includes(slotTime)
            ? false
            : true;

        if (isSlotAvailable) {
          //add slot to array
          timeSlots.push({
            dateTime: new Date(currDate),
            time: formattedTime,
          });
        }

        //increment current time by 30 min
        currDate.setMinutes(currDate.getMinutes() + 30);
      }

      setDocSlots((prev) => [...prev, timeSlots]);
    }
  };

  const fetchDocInfo = async () => {
    const doctor = doctors.find((doc) => doc._id === docId);
    setDocInfo(doctor);
  };

  const bookAppointment = async () => {
    if (!token) {
      toast.warn("Login to book appointment");
      return navigate("/login");
    }
    try {
      const date = docSlots[slotIndx][0].dateTime;

      let day = date.getDate();
      let month = date.getMonth() + 1; //getMonth() return jan as 0,feb as 1...so keep months in 1 indexed we add + 1
      let year = date.getFullYear();

      const slotDate = day + "_" + month + "_" + year;

      const { data } = await axios.post(
        backendUrl + "/api/user/book-appointment",
        { docId, slotDate, slotTime },
        { headers: { token } },
      );

      if (data.success) {
        toast.success(data.message);
        getDoctorsData();
        navigate("/my-appointments");
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  useEffect(() => {
    fetchDocInfo();
  }, [doctors, docId]);

  useEffect(() => {
    getAvailableSlots();
  }, [docInfo]);

  return (
    docInfo && (
      <div className="appointment">
        {/* Doctor Details */}
        <div className="appointment-doctor">
          <div className="appointment-doctor-image">
            <img src={`${backendUrl}/images/${docInfo.image}`} alt="" />
          </div>
          <div className="appointment-doctor-info">
            <div className="appointment-doctor-details">
              <p style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                {docInfo.name} <img src={assets.verified_icon} alt="" />
              </p>
              <div className="appointment-doctor-qualifications">
                <p>
                  {docInfo.degree} - {docInfo.speciality}
                </p>
                <button
                  style={{
                    background: "white",
                    padding: "5px",
                    borderRadius: "10%",
                  }}
                >
                  {docInfo.experience}
                </button>
              </div>

              <p style={{ display: "flex", gap: "3px" }}>
                About <img src={assets.info_icon} alt="" />
              </p>
              <p className="appointment-doctor-about">{docInfo.about}</p>
              <p>
                Appointment fee: <span>{currency} {docInfo.fees}</span>
              </p>
            </div>
            {/* Booking Slots */}
            <div className="booking-slots">
              <p>Booking Slots</p>
              <div className="slot-dates">
                {docSlots.length &&
                  docSlots.map((item, indx) => (
                    <div
                      onClick={() => {
                        setSlotIndx(indx);
                        console.log(item);
                      }}
                      key={indx}
                      className="slot-day"
                      style={{
                        backgroundColor:
                          slotIndx === indx ? "rgb(88, 23, 239)" : "white",
                        color: slotIndx === indx ? "white" : "gray",
                      }}
                    >
                      <p>{item[0] && daysOfWeek[item[0].dateTime.getDay()]}</p>
                      <p>{item[0] && item[0].dateTime.getDate()}</p>
                    </div>
                  ))}
              </div>
              <div className="slot-times">
                {docSlots.length &&
                  docSlots[slotIndx].map((item, indx) => (
                    <p
                      onClick={() => setSlotTime(item.time)}
                      className="time"
                      key={indx}
                      style={{
                        backgroundColor:
                          slotTime === item.time ? "rgb(88, 23, 239)" : "white",
                        color: slotTime === item.time ? "white" : "gray",
                      }}
                    >
                      {item.time.toLowerCase()}
                    </p>
                  ))}
              </div>
            </div>

            <button className="appointment-btn" onClick={bookAppointment}>
              Book an Appointment
            </button>
          </div>
        </div>

        {/* Listing Related Doctors */}
        <RelatedDoctors docId={docId} speciality={docInfo.speciality} />
      </div>
    )
  );
}
