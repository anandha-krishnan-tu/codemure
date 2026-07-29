import './ProcessItem.scss'
import LightbulbOutlinedIcon from '@mui/icons-material/LightbulbOutlined';
import DesignServicesOutlinedIcon from '@mui/icons-material/DesignServicesOutlined';
import CodeOutlinedIcon from '@mui/icons-material/CodeOutlined';
import RocketLaunchOutlinedIcon from '@mui/icons-material/RocketLaunchOutlined';
import SignalCellularAltOutlinedIcon from '@mui/icons-material/SignalCellularAltOutlined';

export default function ProcessItem(props: any) {
    return (
        <div className="processItem">
            <div className="icon-container">
                {
                    props.title ==="01. Discover" && (
                        <LightbulbOutlinedIcon className='icon' />
                    ) ||
                    props.title === "02. Design" && (
                        <DesignServicesOutlinedIcon className='icon' />
                    ) ||
                    props.title === "03. Develop" && (
                        <CodeOutlinedIcon className='icon' />
                    ) ||
                    props.title === "04. Launch" && (
                        <RocketLaunchOutlinedIcon className='icon' />
                    ) ||
                    props.title === "05. Grow" && (
                        <SignalCellularAltOutlinedIcon className='icon' />
                    )
                }
            </div>
            <p className="title">
                {props.title}
            </p>
            <p className="description">
                {props.description}
            </p>
        </div>
    )
}