import "./Navbar.css";
import { assets } from "../../assets_frontend/assets";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { useContext, useEffect, useState } from "react";
import { AppContext } from "../../context/AppContext";

export default function Navbar() {
  const navLinkStyle = {
    textDecoration: "none",
  };
  const sectionStyles = {
    borderBottom: "2px solid black",
  };

  const location = useLocation();
  const pathname = location.pathname;

  const navigate = useNavigate();
  const {
    section,
    setSection,
    showMenu,
    setShowMenu,
    token,
    setToken,
    backendUrl,
    userData,
  } = useContext(AppContext);

  const logOut = () => {
    setToken(false);
    localStorage.removeItem("token");
    navigate("/");
  };

  useEffect(() => {
    setSection(pathname.split("/")[1]);
  }, [pathname]);

  return (
    <nav className="navbar">
      <img
        src={assets.logo}
        alt=""
        onClick={() => {
          (navigate("/"), setSection("Home"));
        }}
      />
      <ul className="nav-links">
        <NavLink to="/" style={navLinkStyle}>
          <li style={section == "" ? sectionStyles : {}}>HOME</li>
        </NavLink>
        <NavLink
          to="/doctors"
          style={navLinkStyle}
          
        >
          <li style={section == "doctors" ? sectionStyles : {}}>ALL DOCTORS</li>
        </NavLink>
        <NavLink
          to="/about"
          style={navLinkStyle}
          
        >
          <li style={section == "about" ? sectionStyles : {}}>ABOUT</li>
        </NavLink>
        <NavLink
          to="/contact"
          style={navLinkStyle}
        
        >
          <li style={section == "contact" ? sectionStyles : {}}>CONTACT</li>
        </NavLink>
      </ul>
      {token ? (
        <div className="nav-user-container">
          <img
            src={
              userData.image !== ""
                ? `${backendUrl}/images/${userData.image}`
                : assets.upload_area
            }
            alt=""
            className="nav-user-img"
          />
          <img
            src={assets.dropdown_icon}
            alt=""
            className="nav-user-dropdown"
          />
          <div className="nav-menu">
            <p onClick={() => navigate("/my-profile")}>MY Profile</p>
            <p onClick={() => navigate("/my-appointments")}>My Appointments</p>
            <p onClick={logOut}>LogOut</p>
          </div>
        </div>
      ) : (
        <button
          onClick={() => {
            (navigate("/login"));
          }}
        >
          Create Account
        </button>
      )}
      <img
        src={assets.menu_icon}
        className="nav-menu-img"
        alt=""
        onClick={() => setShowMenu(true)}
      />
    </nav>
  );
}
