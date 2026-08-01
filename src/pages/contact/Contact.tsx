import './Contact.scss';
import ArrowRightAltIcon from '@mui/icons-material/ArrowRightAlt';
import EmailIcon from '@mui/icons-material/Email';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import GitHubIcon from '@mui/icons-material/GitHub';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import ArrowRightIcon from '@mui/icons-material/ArrowRight';

type cardProps = {
    title: string
    value: string
    description: string
}

const Card = (props: cardProps) => {
    return (
        <div className="card">
            <div className="icon-container">
                {props.title === "Email" && (
                    <EmailIcon className='icon' />
                ) || props.title === "Linkedin" && (
                    <LinkedInIcon className='icon' />
                ) || props.title === "Github" && (
                    <GitHubIcon className='icon' />
                ) || props.title === "Location" && (
                    <LocationOnIcon className='icon' />
                )}
            </div>

            <div className="text-contents">
                <p className="title">
                    {props.title}
                </p>

                <p className="value">
                    {props.value}
                </p>

                <p className="description">
                    {props.description}
                </p>
            </div>

            <ArrowRightAltIcon className='right-arrow'/>
        </div>
    )
}

export default function Contact() {
    return (
        <div className="contact-us">
            <div className="hero-section">
                <div className="contents">
                    <div className="title">
                        <div className="circle"></div>
                        CONTACT US
                    </div>
                    <div className="main-title">
                        Let's build something
                        <br />
                        amazing <span>together.</span>
                    </div>
                    <div className="sub-title">
                        Have a project in mind, a question, or just want to say hello?
                        <br />
                        We'd love to hear from you.
                    </div>
                </div>
            </div>

            <div className="contact-section">
                <div className="left">
                    <p className="main-title">
                        Send us a message
                    </p>
                    <p className="sub-title">
                        Fill out the form and we'll get back to you as soon as possible.
                    </p>
                    <label>Your Name</label>
                    <input type="text" placeholder='Enter your name' />
                    <label>Email address</label>
                    <input type="email" placeholder='Enter your email' />
                    <label>Subject</label>
                    <input type="text" placeholder='Enter the subject' />
                    <label>Message</label>
                    <textarea name="message" id="message-box" placeholder='Write your message here...'></textarea>
                    <div className="button-container">
                        <button>
                            Send Message
                            <ArrowRightAltIcon className='icon' />
                        </button>
                        <p>
                            We usually respond within 24 hours.
                        </p>
                    </div>
                </div>

                <div className="right">
                    <p className="main-title">
                        Other ways to reach us
                    </p>
                    <p className="sub-title">
                        Choose the way that works best for you.
                    </p>

                    <Card
                        title='Email'
                        value='hello@codemure.com'
                        description="We'll reply within 24 hours"
                    />

                    <Card
                        title='Linkedin'
                        value='linkedin.com/company/codemure'
                        description="Let's connect and collaborate"
                    />

                    <Card
                        title='Github'
                        value='github.com/codemure'
                        description="Checkout our works"
                    />

                    <Card
                        title='Location'
                        value='Ernakulam, Kerala, India'
                        description="Available for remote works globally"
                    />
                </div>
            </div>
        </div>
    )
} 