import './SpecialityMenu.css'
import { specialityData } from '../../assets_frontend/assets'
import { Link } from 'react-router-dom'
import { useContext } from 'react'
import { AppContext } from '../../context/AppContext'

export default function SpecialityMenu(){
    const linkStyle = {
        display:"flex",
        flexDirection:"column",
        justifyContent:"center",
        alignItems:"center"
    }

    const {setSection} = useContext(AppContext)
    return(
        <div className="speciality-menu" id='speciality'>
        <h1>Find by Speciality</h1>
        <p>Simply browse through our extensive list of trusted doctors, <br />schedule your appointments hassle-free.</p>
        <div className='specilality-types'>
            {specialityData.map((item,indx) => (
                <Link to={`/doctors/${item.speciality}`} key={indx} style={linkStyle} onClick={() => {scrollTo(0,0),setSection("Doctors")}} className='speciality' >
                <img src={item.image} alt="" />
                <p>{item.speciality}</p>
                </Link>
            ))}
        </div>
    </div>
    )
    
}