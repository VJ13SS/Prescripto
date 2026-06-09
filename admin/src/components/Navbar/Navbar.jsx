import { useContext } from "react";
import { assets } from "../../assets_admin/assets";
import "./Navbar.css";
import { AdminContext } from "../../context/AdminContext";
import { useNavigate } from "react-router-dom";
import { DoctorContext } from "../../context/DoctorContext";

export default function Navbar() {
  const { aToken, setAtoken } = useContext(AdminContext);
  const { dToken, setDtoken } = useContext(DoctorContext);

  const navigate = useNavigate();

  const logOut = () => {
    navigate("/");
    aToken && setAtoken("");
    aToken && localStorage.removeItem("aToken");
    dToken && setDtoken("")
    dToken && localStorage.removeItem("dToken");
  };

  return (
    <nav>
      <div className="nav-left">
        <img src={assets.admin_logo} alt="" />
        <p>{aToken ? "Admin" : "Doctor"}</p>
      </div>
      <button onClick={logOut}>Logout</button>
    </nav>
  );
}
