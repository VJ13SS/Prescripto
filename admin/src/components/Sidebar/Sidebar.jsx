import { useContext, useState } from "react";
import "./Sidebar.css";
import { AdminContext } from "../../context/AdminContext";
import { NavLink, useLocation } from "react-router-dom";
import { assets } from "../../assets_admin/assets";
import { DoctorContext } from "../../context/DoctorContext";

export default function Sidebar() {
  const { aToken } = useContext(AdminContext);
  const location = useLocation()
    const pathname = location.pathname
  const {dToken} = useContext(DoctorContext)
    
  const [icon, setIcon] = useState(pathname.split('/').pop());

  return (
    <div className="sidebar">
      {aToken && (
        <ul>
          <NavLink
            to={"/admin-dashboard"}
            className={`sidebar-icon ${icon === "admin-dashboard" ? " sidebar-icon-active" : ""}`}
            onClick={() => setIcon(admin-dashboard)}
          >
            <img src={assets.home_icon} alt=""  />
            <p>Dashboard</p>
          </NavLink>
          <NavLink
            to={"/all-appointments"}
            className={`sidebar-icon ${icon === "all-appointments" ? " sidebar-icon-active" : ""}`}
            onClick={() => setIcon(all-appointments)}
          >
            <img src={assets.appointment_icon} alt=""  />
            <p>Appointments</p>
          </NavLink>
          <NavLink
            to={"/add-doctor"}
            className={`sidebar-icon ${icon === "add-doctor" ? " sidebar-icon-active" : ""}`}
            onClick={() => setIcon(add-doctor)}
          >
            <img src={assets.add_icon} alt="" />
            <p>Add Doctor</p>
          </NavLink>
          <NavLink
            to={"/doctor-list "}
            className={`sidebar-icon ${icon === "doctor-list" ? " sidebar-icon-active" : ""}`}
            onClick={() => setIcon(doctor-list)}
          >
            <img src={assets.people_icon} alt=""  />
            <p>Doctors List</p>
          </NavLink>
        </ul>
      )}

      {dToken && (
        <ul>
          <NavLink
            to={"/doctor-dashboard"}
            className={`sidebar-icon ${icon === "doctor-dashboard" ? " sidebar-icon-active" : ""}`}
            onClick={() => setIcon(admin-dashboard)}
          >
            <img src={assets.home_icon} alt=""  />
            <p>Dashboard</p>
          </NavLink>
          <NavLink
            to={"/doctor-appointments"}
            className={`sidebar-icon ${icon === "doctor-appointments" ? " sidebar-icon-active" : ""}`}
            onClick={() => setIcon(all-appointments)}
          >
            <img src={assets.appointment_icon} alt=""  />
            <p>Appointments</p>
          </NavLink>
          <NavLink
            to={"/doctor-profile"}
            className={`sidebar-icon ${icon === "doctor-profile" ? " sidebar-icon-active" : ""}`}
            onClick={() => setIcon(doctor-list)}
          >
            <img src={assets.people_icon} alt=""  />
            <p>Profile</p>
          </NavLink>
        </ul>
      )}

      
    </div>
  );
}
