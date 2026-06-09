import { useContext } from "react";
import "./App.css";
import Login from "./pages/Login/Login";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { AdminContext } from "./context/AdminContext";
import Navbar from "./components/Navbar/Navbar";
import Sidebar from "./components/Sidebar/Sidebar";
import { Route, Routes } from "react-router-dom";
import Dashboard from "./pages/Admin/Dashboard/Dashboard";
import AllAppointments from "./pages/Admin/AllAppointments/AllAppointments";
import AddDoctor from "./pages/Admin/AddDoctor/AddDoctor";
import DoctorsList from "./pages/Admin/DoctorsList/DoctorsList";
import { DoctorContext } from "./context/DoctorContext";
import DoctotDashboard from "./pages/Doctor/DoctorDashboard/DoctorDashboard";
import DoctorAppointments from "./pages/Doctor/DoctorAppointments/DoctorAppointments";
import DoctorProfile from "./pages/Doctor/DoctorProfile/DoctorProfile";

export default function App() {
  const { aToken } = useContext(AdminContext);
  const { dToken } = useContext(DoctorContext);

  return aToken || dToken ? (
    <div className="app">
      <ToastContainer />
      <Navbar />
      <div  className="app-content">
        <Sidebar />
        <Routes>
          {/* Admin Route */}
          <Route path="/" element={<></>}/>
          <Route path="/admin-dashboard" element={<Dashboard />} />
          <Route path="/all-appointments" element={<AllAppointments />} />
          <Route path="/add-doctor" element={<AddDoctor />} />
          <Route path="/doctor-list" element={<DoctorsList />} />

          {/* Doctor Route */}
          <Route path="/doctor-dashboard" element={<DoctotDashboard />} />
          <Route path="/doctor-appointments" element={<DoctorAppointments />} />
          <Route path="/doctor-profile" element={<DoctorProfile />} />
        </Routes>
      </div>
    </div>
  ) : (
    <>
    <Login />
      <ToastContainer />
    </>
  );
}
