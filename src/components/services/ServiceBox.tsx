import './ServiceBox.scss'
import WebIcon from '@mui/icons-material/Web';
import PhoneIphoneIcon from '@mui/icons-material/PhoneIphone';
import CloudSyncIcon from '@mui/icons-material/CloudSync';
import LaptopIcon from '@mui/icons-material/Laptop';
import SportsEsportsIcon from '@mui/icons-material/SportsEsports';
import AppsIcon from '@mui/icons-material/Apps';

export default function ServiceBox(props:any){
    return(
        <div className="serviceBox">
            <div className="icon-container">
                {
                    props.heading==="Web Applications" && (
                        <WebIcon className='icon'/>
                    ) ||
                    props.heading==="Mobile Applications" && (
                        <PhoneIphoneIcon className='icon'/>
                    ) ||
                    props.heading==="SaaS Platforms" && (
                        <CloudSyncIcon className='icon'/>
                    ) ||
                    props.heading==="AI-Powered Solutions" && (
                        <LaptopIcon className='icon'/>
                    ) ||
                    props.heading==="Games & Experiences" && (
                        <SportsEsportsIcon className='icon'/>
                    ) ||
                    props.heading==="Internal Software" && (
                        <AppsIcon className='icon'/>
                    )
                }
            </div>
            <p className='heading'>{props.heading}</p>
            <p className='description'>{props.description}</p>
        </div>
    )
}