import './Services.scss';
import ServiceBox from '../../../../components/services/ServiceBox';

const boxContents = [
    {
        heading: 'Web Applications',
        description: 'Fast, responsive and scalable web apps built with modern technologies.'
    },
    {
        heading: 'Mobile Applications',
        description: 'Cross-Platform mobile apps for iOS and Android using React native.'
    },
    {
        heading: 'SaaS Platforms',
        description: 'Powerful SaaS products with subscription, billing and multi-tenant architecture.'
    },
    {
        heading: 'AI-Powered Solutions',
        description: 'Intelligent software powered by AI to automate and enhance productivity.'
    },
    {
        heading: 'Games & Experiences',
        description: 'Engaing games and Interactive experiences built for all platforms.'
    },
    {
        heading: 'Internal Software',
        description: 'Custom internal tools and dashboards that streamline business operations.'
    }
]

export default function Services() {
    return (
        <div className="services" id="services">
            <div className="title">
                <div className="circle"></div>
                WHAT WE SERVE
            </div>

            <p className="main-title">
                Digital products
                <br />
                <span>for every platform</span>
            </p>
            <div className="box-container">
                {
                    boxContents.map((item) => (
                        <ServiceBox
                            heading={item.heading}
                            description={item.description}
                        />
                    ))
                }
            </div>
        </div>
    )
}