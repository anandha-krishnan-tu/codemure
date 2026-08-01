import './Footer.scss';
import CopyrightIcon from '@mui/icons-material/Copyright';

export default function Footer(){
    return(
        <div className="footer-container">
            <div className="left">
                <CopyrightIcon className='icon'/>
                <p>2026 Codemure. All Rights Reserved.</p>
            </div>
            <div className="right">
                <p>Privacy Policy</p>
                <p>Terms of Service</p>
            </div>
        </div>
    )
}