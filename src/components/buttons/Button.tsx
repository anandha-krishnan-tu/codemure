
import EastIcon from '@mui/icons-material/East';

interface ButtonProps{
    text: string;
    bgColor?: string;
    textColor?: string;
    borderColor?:string;
    onClick?: () => void;
}

export default function Button({
    text,
    bgColor="purple",
    textColor="white",
    borderColor="white",
    onClick
}:ButtonProps){
    return(
        <button
            className="btn-container"
            style={{
                backgroundColor:bgColor,
                color:textColor,
                border:`solid 1px ${borderColor}`,
                borderRadius:'150px',
                display:'flex',
                alignItems:'center',
                justifyContent:'center',
                gap:'5px',
                padding:'5px 25px',
                fontSize:'1vw',
                minWidth:'10vw',
                height:'5vh',
            }}
            onClick={onClick}
        >
            {text}
            <EastIcon
                style={{
                    fontSize:'1vw'
                }}
            />
        </button>
    )
}