import Banner from '../../components/Banner/Banner'
import Header from '../../components/Header/Header'
import SpecialityMenu from '../../components/SpecialityMenu/SpecialityMenu'
import TopDoctors from '../../components/TopDoctors/TopDoctors'
import './Home.css'

export default function Home(){
    return(
        <div className="home">
            <Header />
            <SpecialityMenu />
            <TopDoctors />
            <Banner />
        </div>
    )
}