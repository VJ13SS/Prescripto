import { useNavigate } from 'react-router-dom'
import { assets } from '../../assets_frontend/assets'
import './Banner.css'

export default function Banner(){
    const navigate = useNavigate()
    return(
        <div className="banner">
            <div className="banner-left">
                <p>Book Appointment</p>
                <p>With 100+ Trusted Doctors</p>
                <button onClick={() => {navigate('/login'),scrollTo(0,0)}}>Create Account</button>
            </div>
            <div className="banner-right">
                <img src={assets.appointment_img} alt="" />
            </div>
        </div>
    )
}