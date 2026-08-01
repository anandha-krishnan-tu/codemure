import './MainPage.scss';
import Home from './sections/home/Home';
import AboutUs from './sections/aboutUs/AboutUs';
import Products from './sections/products/Products';
import Services from './sections/services/Services';
// import Portfolio from './sections/portfolio/Portfolio';
import Process from './sections/process/Process';
import Bottom from '../../components/bottom/Bottom';

export default function MainPage(){
    return(
        <div className="mainpage-container">
            <Home/>
            <AboutUs/>
            <Products/>
            <Services/>
            {/* <Portfolio/> */}
            <Process/>
            <Bottom/>
        </div>
    )
}