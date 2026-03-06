import { Link } from 'react-router-dom';
import Services from '../components/Services';
import '../styles/ServicesCta.css';

export default function ServicesPage() {
    return (
        <>
            <div className="page-hero">
                <div className="container">

                    <h1>Our Solar Services</h1>
                    <p>Comprehensive solar solutions tailored to every energy need</p>
                </div>
            </div>
            <Services />

            {/* Dark CTA section at bottom */}
            <section className="services-cta">
                <div className="container">
                    <div className="services-cta-card">
                        <div className="services-cta-bg">
                            <span className="material-symbols-outlined">solar_power</span>
                        </div>
                        <h2>Ready to Go Solar?</h2>
                        <p>
                            Let our experts help you find the perfect solar solution for your
                            home, business, or industry. Get a free consultation today.
                        </p>
                        <Link to="/contact" className="btn-primary">
                            Get in Touch
                            <span className="material-symbols-outlined">arrow_forward</span>
                        </Link>
                    </div>
                </div>
            </section>
        </>
    );
}
