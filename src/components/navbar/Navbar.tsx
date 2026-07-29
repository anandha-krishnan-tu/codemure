import './Navbar.scss';
import Button from '../buttons/Button';

export default function Navbar(){
    return(
        <div className="navbar-container">
            <div
                className="logo-container"
                onClick={()=>{
                    navigation.navigate('/')
                }}
            >
                <img src="/logo/whitetext.png" alt="" />
            </div>
            <div className="links-container">
                <li className="link"><a href="#home">Home</a></li>
                <li className="link"><a href="#about-us">About Us</a></li>
                <li className="link"><a href="#products">Products</a></li>
                <li className="link"><a href="#services">Services</a></li>
                {/* <li className="link"><a href="#portfolio">Portfolio</a></li> */}
                <li className="link"><a href="#process">Process</a></li>
            </div>
            <Button
                text='Contact Us'
                bgColor='white'
                textColor='#7023cd'
                onClick={()=>{
                    navigation.navigate('/contact')
                }}
            />
        </div>
    )
}