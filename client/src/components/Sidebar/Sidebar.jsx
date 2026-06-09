import { useContext } from "react";
import "./Sidebar.css";
import { AppContext } from "../../context/AppContext";
import { assets } from "../../assets_frontend/assets";
import { NavLink, useNavigate } from "react-router-dom";

export default function Sidebar() {
  const { showMenu, setShowMenu,token, setToken,section, setSection } = useContext(AppContext);
  const navigate = useNavigate();

  return (
    <aside
      className="nav-mobile"
      style={{
        transform: showMenu ? "" : "translateX(90%)",
        visibility: !showMenu ? "hidden" : "",
      }}
    >
      <div className="nav-mobile-header">
        <img src={assets.logo} alt="" className="mobile-logo" />
        <img
          src={assets.cross_icon}
          className="close-icon"
          alt=""
          onClick={() => setShowMenu(false)}
        />
      </div>
      {/* Mobile Menu */}
      <ul>
        <NavLink to="/" onClick={() => setShowMenu(false)}>
          HOME
        </NavLink>
        <NavLink to="/doctors" onClick={() => setShowMenu(false)}>
          ALL DOCTORS
        </NavLink>
        <NavLink to="/about" onClick={() => setShowMenu(false)}>
          ABOUT
        </NavLink>
        <NavLink to="/contact" onClick={() => setShowMenu(false)}>
          CONTACT US
        </NavLink>
      </ul>
      {token ? 
      <div className="nav-user-menu">
        <p
          onClick={() => {
            (navigate("/my-profile"), setShowMenu(false));
          }}
        >
          MY Profile
        </p>
        <p
          onClick={() => {
            (navigate("/my-appointments"), setShowMenu(false));
          }}
        >
          My Appointments
        </p>
        <p
          onClick={() => {
            (setToken(false), setSection(""), navigate("/"));
          }}
        >
          LogOut
        </p>
      </div>:
      <button onClick={() => {navigate("/login"),setSection(''),setShowMenu(false)}}>Create Account</button>}
    </aside>
  );
}
