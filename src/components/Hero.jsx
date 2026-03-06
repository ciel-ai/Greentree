import { Link } from 'react-router-dom';
import '../styles/Hero.css';
import wind1 from '../assets/wind1.png';
import wind2 from '../assets/wind2.png';
import wind3 from '../assets/wind3.png';
import wind4 from '../assets/wind4.png';

const slides = [wind1, wind2, wind3, wind4];

export default function Hero() {
    return (
        <section className="hero">
            {/* Crossfade Slideshow Background */}
            <div className="hero-bg">
                {slides.map((src, i) => (
                    <div
                        key={i}
                        className="hero-slide"
                        style={{
                            backgroundImage: `url(${src})`,
                            animationDelay: `${i * 6}s`,
                        }}
                    />
                ))}
                {/* Realistic Animated SVG Wind Turbines overlay */}
                <div className="hero-turbines" aria-hidden="true">
                    {/* Turbine 1 - Foreground Left */}
                    <div className="turbine turbine-1">
                        <svg viewBox="0 0 100 300" preserveAspectRatio="xMidYMax meet">
                            <defs>
                                <linearGradient id="towerGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                                    <stop offset="0%" style={{ stopColor: '#ccc', stopOpacity: 0.8 }} />
                                    <stop offset="50%" style={{ stopColor: '#eee', stopOpacity: 0.9 }} />
                                    <stop offset="100%" style={{ stopColor: '#aaa', stopOpacity: 0.7 }} />
                                </linearGradient>
                            </defs>
                            <path d="M45,300 L48,80 L52,80 L55,300 Z" fill="url(#towerGrad)" />

                            {/* Nacelle */}
                            <rect x="42" y="70" width="16" height="12" rx="4" fill="#eee" />

                            {/* Blades group */}
                            <g className="blades" style={{ transformOrigin: '50px 76px' }}>
                                <path d="M50,76 L48,20 C48,15 52,15 52,20 L52,76 Z" fill="#fff" />
                                <path d="M50,76 L98,103 C102,106 100,111 96,110 L50,76 Z" fill="#f0f0f0" />
                                <path d="M50,76 L2,103 C-2,106 0,111 4,110 L50,76 Z" fill="#e0e0e0" />
                                <circle cx="50" cy="76" r="4" fill="#fff" />
                            </g>
                        </svg>
                    </div>

                    {/* Turbine 2 - Midground */}
                    <div className="turbine turbine-2">
                        <svg viewBox="0 0 100 300" preserveAspectRatio="xMidYMax meet">
                            <path d="M46,300 L49,90 L51,90 L54,300 Z" fill="rgba(255,255,255,0.6)" />
                            <rect x="45" y="82" width="10" height="8" rx="2" fill="rgba(255,255,255,0.7)" />
                            <g className="blades" style={{ transformOrigin: '50px 86px' }}>
                                <path d="M50,86 L49,40 C49,37 51,37 51,40 L51,86 Z" fill="#fff" />
                                <path d="M50,86 L88,108 C90,110 89,113 86,112 L50,86 Z" fill="#eee" />
                                <path d="M50,86 L12,108 C10,110 11,113 14,112 L50,86 Z" fill="#ddd" />
                                <circle cx="50" cy="86" r="3" fill="#eee" />
                            </g>
                        </svg>
                    </div>

                    {/* Turbine 3 - Background Right */}
                    <div className="turbine turbine-3">
                        <svg viewBox="0 0 100 300" preserveAspectRatio="xMidYMax meet">
                            <path d="M47,300 L49.5,120 L50.5,120 L53,300 Z" fill="rgba(255,255,255,0.4)" />
                            <g className="blades" style={{ transformOrigin: '50px 120px' }}>
                                <path d="M50,120 L49,85 L51,85 Z" fill="rgba(255,255,255,0.5)" />
                                <path d="M50,120 L80,138 L78,142 Z" fill="rgba(255,255,255,0.4)" />
                                <path d="M50,120 L20,138 L22,142 Z" fill="rgba(255,255,255,0.3)" />
                            </g>
                        </svg>
                    </div>
                </div>
                {/* Dark gradient overlay for text readability */}
                <div className="hero-bg-overlay"></div>
            </div>

            <div className="hero-content">
                <h1>
                    Leading the Way Towards a{' '}
                    <span className="green-italic">Greener</span> Tomorrow
                </h1>

                <p className="hero-description">
                    Green Tree Enviro Energy Pvt Ltd is committed to providing innovative,
                    sustainable, and cost-effective solar power solutions for homes,
                    businesses, and industries across India.
                </p>

                <div className="hero-buttons">
                    <Link to="/services" className="btn-primary">
                        Our Services
                        <span className="material-symbols-outlined">arrow_forward</span>
                    </Link>
                    <Link to="/contact" className="btn-secondary">
                        Contact Us
                    </Link>
                </div>
            </div>
        </section>
    );
}
