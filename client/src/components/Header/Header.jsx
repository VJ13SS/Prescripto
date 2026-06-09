import { assets } from '../../assets_frontend/assets'
import './Header.css'

export default function Header(){
    return (
        <div className="header">
            <div className="header-left">
                <h1>
                    Book Appointment <br />With Trusted Doctors
                </h1>
                <div className="header-left-img">
                    <img src={assets.group_profiles} alt="" />
                    <p>Simply browse through our extensive list of trusted doctors, <br />schedule your appointment hassle-free.</p>
                </div>
                <a href="#speciality">
                    Book Appointment <img src={assets.arrow_icon} alt="" />
                </a>
            </div>

            <div className="header-right">
                <img src={assets.header_img} alt="" />
            </div>
        </div>
    )
}