import './Bottom.scss';
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import XIcon from '@mui/icons-material/X';
import InstagramIcon from '@mui/icons-material/Instagram';
import YouTubeIcon from '@mui/icons-material/YouTube';
import SendIcon from '@mui/icons-material/Send';

export default function Bottom() {
    return (
        <div className="bottom">
            <div className="left">
                <div className="logo-container">
                    <img src="/logo/blacktext.svg" alt="" />
                </div>
                <p className="description">
                    We are a product engineering studio building modern, scalable and meaningful digital products.
                </p>
                <div className="icons-container">
                    <div className="icon-box">
                        <GitHubIcon className='icon' />
                    </div>
                    <div className="icon-box">
                        <LinkedInIcon className='icon' />
                    </div>
                    <div className="icon-box">
                        <XIcon className='icon' />
                    </div>
                    <div className="icon-box">
                        <InstagramIcon className='icon' />
                    </div>
                    <div className="icon-box">
                        <YouTubeIcon className='icon' />
                    </div>
                </div>
            </div>

            <div className="center">
                <div className="company-list">
                    <p>Company</p>
                    <ul>
                        <li>
                            <a href="#home">Home</a>
                        </li>
                        <li>
                            <a href="#about-us">About Us</a>
                        </li>
                        <li>
                            <a href="#products">Products</a>
                        </li>
                        <li>
                            <a href="#services">Services</a>
                        </li>
                        <li>
                            <a href="#process">Process</a>
                        </li>
                        <li
                            onClick={() => {
                                navigation.navigate('/contact')
                            }}
                        >Contact Us</li>
                    </ul>
                </div>
                <div className="products-list">
                    <p>Products</p>
                    <ul>
                        <li>NTRL</li>
                        <li>Amara</li>
                        <li>Zelorah</li>
                        <li>Melt & Made</li>
                        <li>Worksy</li>
                    </ul>
                </div>

                <div className="services-list">
                    <p>Services</p>
                    <ul>
                        <li>Web Development</li>
                        <li>Mobile Development</li>
                        <li>SaaS Development</li>
                        <li>AI Solutions</li>
                        <li>Product Design</li>
                    </ul>
                </div>
            </div>

            <div className="right">
                <p className='title'>Newsletter</p>
                <p className="sub-title">Stay updated with our latest products, insights and updates.</p>
                <div className="input-container">
                    <input type="text" placeholder='Enter your email'/>
                    <button>
                            <SendIcon className='icon'/>
                    </button>
                </div>
            </div>
        </div>
    )
}