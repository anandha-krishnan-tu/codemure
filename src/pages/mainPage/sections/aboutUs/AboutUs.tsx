import './AboutUs.scss';
import DiamondIcon from '@mui/icons-material/Diamond';
import CodeIcon from '@mui/icons-material/Code';
import RocketLaunchIcon from '@mui/icons-material/RocketLaunch';
import Button from '../../../../components/buttons/Button';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import PeopleIcon from '@mui/icons-material/People';
import LanguageIcon from '@mui/icons-material/Language';
import LightbulbOutlinedIcon from '@mui/icons-material/LightbulbOutlined';
import DesignServicesOutlinedIcon from '@mui/icons-material/DesignServicesOutlined';
import CachedOutlinedIcon from '@mui/icons-material/CachedOutlined';
import AdsClickIcon from '@mui/icons-material/AdsClick';
import RemoveRedEyeOutlinedIcon from '@mui/icons-material/RemoveRedEyeOutlined';
import FavoriteBorderOutlinedIcon from '@mui/icons-material/FavoriteBorderOutlined';

export default function AboutUs() {
    return (
        <div className="about-us" id="about-us">
            <div className="top-section">
                <div className="left">
                    <div className="title">
                        <div className="circle"></div>
                        ABOUT US
                    </div>
                    <p className="main-title">
                        We're Codemure. <br /> <span>We build for the future.</span>
                    </p>
                    <p className="sub-title">
                        Codemure is an independent product engineering studio focused on designing, developing and scaling digital products that solve real problems and create meaningful impact.
                    </p>
                    <div className="container">
                        <div className="item">
                            <div className="icon">
                                <DiamondIcon className='iconItem'/>
                            </div>
                            <div className="title">
                                Product First
                            </div>
                            <div className="description">
                                We build our own products and partner on meaningful client projects.
                            </div>
                        </div>
                        <div className="item">
                            <div className="icon">
                                <CodeIcon  className='iconItem'/>
                            </div>
                            <div className="title">
                                Engineering Excellence
                            </div>
                            <div className="description">
                                Clean code, scalable architecture and attention to every detail.
                            </div>
                        </div>
                        <div className="item">
                            <div className="icon">
                                <RocketLaunchIcon  className='iconItem'/>
                            </div>
                            <div className="title">
                                Design Driven
                            </div>
                            <div className="description">
                                Thoughtful design and seamless experiences power everything we build.
                            </div>
                        </div>
                    </div>
                </div>
                <div className="right">
                    <div className="left">
                        <div className="icon">

                        </div>
                        <p>
                            Our mission is to craft high-quality software products that empower people and businesses to achieve more every day.
                        </p>
                    </div>
                    <div className="right">
                        <div className="item">
                            <div className="icon">
                                <AdsClickIcon className='iconItem'/>
                            </div>
                            <div className="item-right">
                                <p className="heading">
                                    Our Mission
                                </p>
                                <div className="description">
                                    Build elegant, reliable and scalable software products that solve real  world problems.
                                </div>
                            </div>
                        </div>

                        <div className="item">
                            <div className="icon">
                                <RemoveRedEyeOutlinedIcon className='iconItem'/>
                            </div>
                            <div className="item-right">
                                <p className="heading">
                                    Our Vision
                                </p>
                                <div className="description">
                                    To become a globally recoginzed product studio known for quality, innovation and trust.
                                </div>
                            </div>
                        </div>

                        <div className="item">
                            <div className="icon">
                                <FavoriteBorderOutlinedIcon className='iconItem'/>
                            </div>
                            <div className="item-right">
                                <p className="heading">
                                    Our Values
                                </p>
                                <div className="description">
                                    <ul>
                                        <li>Integrity & Honesty</li>
                                        <li>Quality & Craftsmanship</li>
                                        <li>Continuous Improvement</li>
                                        <li>User Empathy</li>
                                        <li>Long-term Impact</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="bottom-section">
                <div className="left">
                    <div className="title">
                        <div className="circle"></div>
                        OUR STORY
                    </div>
                    <p className="main-title">
                        Buil with passion. <br /> <span>Driven by purpose.</span>
                    </p>
                    <p className="description">
                        Codemure began with a simple belief: thoughtfully crafted software can make a meaningful difference. Built by a passionate team of designers, developers, and creators, we're focused on creating products that combine elegant design, reliable engineering, and long-term value.
                    </p>
                    <Button
                        text='See Our Works'
                        bgColor='transparent'
                        borderColor='#7023cd'
                        textColor='#7023cd'
                    />
                </div>
                <div className="right">
                    <div className="top">
                        <div className="container">
                            <div className="icon">
                                <CalendarMonthIcon className='iconItem'/>
                            </div>
                            <div className="texts">
                                <p className="title">
                                    2026
                                </p>
                                <p className="sub-title">
                                    Founded
                                </p>
                                <p className="description">
                                    Codemure was founded with a vision to build impactful digital products.
                                </p>
                            </div>
                        </div>

                        <div className="container">
                            <div className="icon">
                                <PeopleIcon className='iconItem'/>
                            </div>
                            <div className="texts">
                                <p className="title">
                                    10+
                                </p>
                                <p className="sub-title">
                                    Products
                                </p>
                                <p className="description">
                                    SaaS platform, mobile apps, tools and more in progress.
                                </p>
                            </div>
                        </div>

                        <div className="container">
                            <div className="icon">
                                <LanguageIcon className='iconItem'/>
                            </div>
                            <div className="texts">
                                <p className="title">
                                    Global
                                </p>
                                <p className="sub-title">
                                    Mindset
                                </p>
                                <p className="description">
                                    Building products that can be used and loved anywhere in the world.
                                </p>
                            </div>
                        </div>
                    </div>
                    <div className="bottom">
                        <p className="title">What we do</p>
                        <div className="container">
                            <div className="item">
                                <LightbulbOutlinedIcon className='iconItem'/>
                                <p className="title">Ideate & Validate</p>
                            </div>
                            <div className="line">

                            </div>
                            <div className="item">
                                <DesignServicesOutlinedIcon className='iconItem'/>
                                <p className="title">Design & Prototype</p>
                            </div>
                            <div className="line">
        
                            </div>
                            <div className="item">
                                <CodeIcon className='iconItem'/>
                                <p className="title">Develop & Test</p>
                            </div>
                            <div className="line">
        
                            </div>
                            <div className="item">
                                <RocketLaunchIcon className='iconItem'/>
                                <p className="title">Launch & Scale</p>
                            </div>
                            <div className="line">
        
                            </div>
                            <div className="item">
                                <CachedOutlinedIcon className='iconItem'/>
                                <p className="title">Maintain & Evolve</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
} 