import { assets } from '../../assets_frontend/assets'
import './Contact.css'

export default function Contact(){
    return(
        <div className="contact">
            <h2>CONTACT <span>US</span></h2>
            <div className='contact-details'>
                <img src={assets.contact_image} alt="" />
                <div className='contact-info'>
                    <h3>Our Office</h3>
                    <p>54709 Willms Station <br /> Suite 350, Washington, USA</p>
                    <p>Tel: (415) 555-0132 <br /> Email: prescripto@gmail.com</p>
                    <h3>Careers at Prescripto</h3>
                    <p>Learn more about our teams and job openings</p>
                    <button>Explore Jobs</button>
                </div>
            </div>
        </div>
    )
}