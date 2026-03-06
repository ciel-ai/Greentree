import '../styles/OurClients.css';
import clients1 from '../assets/clients/clients-1.png';
import clients2 from '../assets/clients/clients-2.png';

export default function OurClients() {
    return (
        <section className="our-clients">
            <div className="container">
                <h2 className="clients-title">Our Clients</h2>
            </div>

            <div className="marquee-wrapper">
                <div className="marquee-content">
                    {/* We duplicate the images to create a seamless infinite loop */}
                    <img src={clients1} alt="Clients strip 1" className="client-strip" />
                    <img src={clients2} alt="Clients strip 2" className="client-strip" />

                    {/* Duplicated for smooth scrolling */}
                    <img src={clients1} alt="Clients strip 1" className="client-strip" aria-hidden="true" />
                    <img src={clients2} alt="Clients strip 2" className="client-strip" aria-hidden="true" />
                </div>
            </div>
        </section>
    );
}
