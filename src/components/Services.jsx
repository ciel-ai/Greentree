import '../styles/Services.css';
import maintenanceImg from '../assets/maintenance.png';

const services = [
    {
        icon: 'solar_power',
        title: 'Solar Rooftop',
        description:
            'Transform your rooftop into a power plant with our premium solar panel installations. Ideal for homes, offices, and commercial buildings to cut electricity costs.',
        image: 'https://images.unsplash.com/photo-1613665813446-82a78c468a1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    },
    {
        icon: 'landscape',
        title: 'Ground Mount Solar',
        description:
            'Large-scale ground-mounted solar systems designed for maximum sun exposure and energy generation. Perfect for open land and industrial applications.',
        image: 'https://images.unsplash.com/photo-1587202372634-32705e3bf49c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    },
    {
        icon: 'electric_bolt',
        title: 'Open Access Solar Power Plant',
        description:
            'Harness solar energy from off-site locations delivered via the grid. A smart solution for industries seeking green power without on-site installations.',
        image: 'https://images.unsplash.com/photo-1497440001374-f26997328c1b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    },
    {
        icon: 'account_balance',
        title: 'Capex & Opex Solar Models',
        description:
            'Flexible investment models — own your solar plant (Capex) or enjoy solar power with zero upfront cost through our Opex model. Choose what suits your budget.',
        image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    },
    {
        icon: 'build',
        title: 'Solar Maintenance Plant',
        description:
            'Comprehensive annual maintenance services to keep your solar panels performing at peak efficiency. Cleaning, monitoring, and repair included.',
        image: maintenanceImg
    },
    {
        icon: 'query_stats',
        title: 'Energy Consultation',
        description:
            'Expert guidance on energy audits, solar feasibility studies, and system design. We help you make informed decisions for a sustainable energy transition.',
        image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    },
];

export default function Services() {
    return (
        <section className="services" id="services">
            <div className="container">


                <div className="services-grid">
                    {services.map((service, index) => (
                        <div className="service-card" key={index}>
                            <div className="service-card-image">
                                <img src={service.image} alt={service.title} loading="lazy" />
                            </div>
                            <div className="service-card-content">
                                <div className="service-card-icon">
                                    <span className="material-symbols-outlined">{service.icon}</span>
                                </div>
                                <h3>{service.title}</h3>
                                <p>{service.description}</p>
                                <a href="#contact" className="service-card-link">
                                    Learn More
                                    <span className="material-symbols-outlined">arrow_forward</span>
                                </a>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
