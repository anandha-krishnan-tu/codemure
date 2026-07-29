import { useState } from 'react';
import Button from '../../../../components/buttons/Button';
import './Home.scss';
import MouseIcon from '@mui/icons-material/Mouse';

export default function Home() {

    const [enabled, setEnabled] = useState(false);

    return (
        <div className="home" id="home">
            <div className="content-container">
                <div className="tagline">
                    <label
                        className="switch"
                    >
                        <input
                            type="checkbox"
                            checked={enabled}
                            onChange={() => setEnabled(!enabled)}
                        />
                        <span className="slider"></span>
                    </label>
                    <p
                        className={enabled ? 'active' : 'inactive'}
                    >
                        DESIGN. BUILD. SCALE.
                    </p>
                </div>
                <p className="main-title">
                    We build digital products <span>that make an impact.</span>
                </p>
                <p className="sub-title">
                    Codemure is a project engineering studio crafting modern, scalable and beautifully designed software for the future.
                </p>
                <div className="button-container">
                    <Button
                        text='Explore Our Work'
                        bgColor='#7023cd'
                    />
                    <Button
                        text='Start a Project'
                        bgColor='#00000000'
                    />
                </div>
                <div className="scroll-tag">
                    <MouseIcon />
                    <p>SCROLL TO EXPLORE</p>
                </div>
            </div>
        </div>
    )
}