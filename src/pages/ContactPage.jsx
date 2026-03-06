import StayConnected from '../components/StayConnected';
import '../styles/ContactMap.css';

export default function ContactPage() {
    return (
        <>
            <div className="page-hero">
                <div className="container">

                    <h1>Contact Us</h1>
                    <p>Let&apos;s power your future with solar energy</p>
                </div>
            </div>
            <StayConnected />

            {/* Dark map/info section */}
            <section className="contact-map-section">
                <div className="container">
                    <div className="contact-map-grid">
                        <div className="contact-map-info">
                            <h3>Visit Our Office</h3>
                            <p>
                                Our team is available Monday – Saturday, 9:00 AM to 6:00 PM.
                                Walk in or schedule an appointment.
                            </p>
                            <div className="contact-map-details">
                                <div className="contact-detail-item">
                                    <span className="material-symbols-outlined">location_on</span>
                                    <span>6 Kodambakkam High Road, West Mambalam, Chennai 600033</span>
                                </div>
                                <div className="contact-detail-item">
                                    <span className="material-symbols-outlined">schedule</span>
                                    <span>Mon – Sat: 9:00 AM – 6:00 PM</span>
                                </div>
                                <div className="contact-detail-item">
                                    <span className="material-symbols-outlined">call</span>
                                    <span>+91 90871 13333</span>
                                </div>
                                <div className="contact-detail-item">
                                    <span className="material-symbols-outlined">mail</span>
                                    <span>info@greentreeenviro.com</span>
                                </div>
                            </div>
                        </div>
                        <div className="contact-map-embed">
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3886.8!2d80.227!3d13.038!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTPCsDAyJzE3LjIiTiA4MMKwMTMnMzcuMiJF!5e0!3m2!1sen!2sin!4v1234567890"
                                width="100%"
                                height="100%"
                                style={{ border: 0, borderRadius: 'var(--radius-xl)', minHeight: '280px' }}
                                allowFullScreen=""
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                                title="Green Tree Enviro Office Location"
                            ></iframe>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
