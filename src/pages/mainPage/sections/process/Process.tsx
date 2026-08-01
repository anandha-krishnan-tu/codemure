import Button from '../../../../components/buttons/Button';
import ProcessItem from '../../../../components/process/ProcessItem';
import './Process.scss';
import SendIcon from '@mui/icons-material/Send';

const processContents = [
    {
        title: "01. Discover",
        Description: "We understand your idea, goals and target audience."
    },
    {
        title: "02. Design",
        Description: "We design intuitive UI/UX that users love."
    },
    {
        title: "03. Develop",
        Description: "We build scalable and performant software."
    },
    {
        title: "04. Launch",
        Description: "We deploy and launch your product."
    },
    {
        title: "05. Grow",
        Description: "We support, maintain and help you scale."
    }
]

const iconContents = [
    {
        icon: "Blender.svg",
        name: "Blender"
    }, {
        icon: "HTML5.svg",
        name: "HTML"
    }, {
        icon: "JavaScript.svg",
        name: "JavaScript"
    }, {
        icon: "MySQL.svg",
        name: "MySQL"
    }, {
        icon: "Next.js.svg",
        name: "Next.js"
    }, {
        icon: "Node.js.svg",
        name: "Node.js"
    }, {
        icon: "PostgresSQL.svg",
        name: "PostgresSQL"
    }, {
        icon: "React.svg",
        name: "React"
    }, {
        icon: "TailwindCSS.svg",
        name: "Tailwind CSS"
    }, {
        icon: "TypeScript.svg",
        name: "TypeScript"
    }, {
        icon: "React.svg",
        name: "React Native"
    }, {
        icon: "UnrealEngine.svg",
        name: "Unreal Engine"
    }
]

export default function Process() {
    return (
        <div className="process" id="process">
            <div className="title">
                <div className="circle"></div>
                <p>OUR PROCESS</p>
            </div>

            <p className="main-title">
                From idea to impact.
                <br />
                Our proven process.
            </p>

            <div className="flow-container">
                {
                    processContents.map((item) => (
                        <ProcessItem
                            title={item.title}
                            description={item.Description}
                        />
                    ))
                }
            </div>

            <div className="sub-title">
                <div className="circle"></div>
                <p>TRUSTED BY MODERN TECHNOLOGIES</p>
            </div>

            <div className="tech-container">
                <div className="tech-track">
                    {iconContents.map((item, idx) => (
                        <div className="techItem" key={`icon-${idx}`}>
                            <img src={`src/assets/techIcons/${item.icon}`} alt={item.name} />
                            <p>{item.name}</p>
                        </div>
                    ))}

                    {/* duplicate once for seamless loop */}
                    {iconContents.map((item, idx) => (
                        <div className="techItem" key={`icon-dup-${idx}`}>
                            <img src={`src/assets/techIcons/${item.icon}`} alt={item.name} />
                            <p>{item.name}</p>
                        </div>
                    ))}
                </div>
            </div>

            <div className="idea-box">
                <div className="icon-container">
                    <SendIcon className='icon' />
                </div>
                <div className="text">
                    <p className="title">
                        Have an idea?
                    </p>
                    <p className="sub-title">
                        Let's build something amazing together.
                    </p>
                </div>
                <Button
                    text="Let's Talk"
                    bgColor='#ffffff'
                    textColor='var(--purple)'
                    onClick={() => {
                        navigation.navigate('/contact')
                    }}
                />
            </div>
        </div>
    )
}