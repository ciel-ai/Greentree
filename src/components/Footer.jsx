import { Link } from 'react-router-dom';
import '../styles/Footer.css';
import logoImgDark from '../assets/logo-dark.png';
import logoImg from '../assets/logo.jpg';

export default function Footer() {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-grid">
                    <div className="footer-brand">
                        <Link to="/" className="footer-logo">
                            <img src={logoImgDark} alt="Greentree Enviro Energy Pvt Ltd" className="footer-logo-img" />
                        </Link>
                        <p>
                            Leading India's transition to clean, sustainable solar energy since
                            establishment. Powering homes, businesses, and communities.
                        </p>

                    </div>

                    <div className="footer-column">
                        <h4>Useful Links</h4>
                        <ul>
                            <li><Link to="/">Home</Link></li>
                            <li><Link to="/about">About Us</Link></li>
                            <li><Link to="/services">Our Services</Link></li>
                            <li><Link to="/projects">Projects</Link></li>
                            <li><Link to="/contact">Contact Us</Link></li>
                        </ul>
                    </div>

                    <div className="footer-column">
                        <h4>Our Services</h4>
                        <ul>
                            <li><Link to="/services">Solar Rooftop</Link></li>
                            <li><Link to="/services">Ground Mount Solar</Link></li>
                            <li><Link to="/services">Open Access Solar</Link></li>
                            <li><Link to="/services">Capex Opex Solar</Link></li>
                            <li><Link to="/services">Solar Maintenance</Link></li>
                        </ul>
                    </div>

                    <div className="footer-column">
                        <h4>Contact</h4>
                        <ul>
                            <li>
                                <a href="tel:+919087113333">+91 90871 13333</a>
                            </li>
                            <li>
                                <a href="mailto:info@greentreeenviro.com">
                                    info@greentreeenviro.com
                                </a>
                            </li>
                            <li>
                                <a href="#">
                                    6 Kodambakkam High Road,<br />
                                    West Mambalam, Chennai 600033
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>© 2024 Greentree Enviro Energy Pvt Ltd. All rights reserved.</p>
                    <div className="footer-bottom-links">
                        <a href="#">Privacy Policy</a>
                        <a href="#">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
