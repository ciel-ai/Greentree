import '../styles/About.css';

export default function About() {
    return (
        <>
            <section className="about" id="about">
                <div className="container">


                    <div className="about-mission-quote">
                        <p>
                            Green Tree Enviro Energy Pvt Ltd (GTEE) is a leading solar energy company
                            committed to providing <strong>cutting-edge environmental solutions</strong> that
                            protect our natural resources and empower communities to embrace clean,
                            sustainable energy.
                        </p>
                        <div className="about-divider"></div>
                    </div>

                    <div className="about-content">
                        <div className="about-text">
                            <h3>Expanding Horizons</h3>
                            <p>
                                Green Tree Enviro is leading India's charge towards a sustainable energy future.
                                Together, we harness the power of solar to create cleaner, more affordable energy
                                solutions for every community. Our commitment to innovation drives us to explore
                                the latest solar power technologies to deliver maximum efficiency for our clients.
                            </p>
                            <p>
                                With years of experience spanning residential, commercial, and industrial sectors,
                                GTEE has earned recognition as a trusted partner in India&apos;s green energy
                                revolution. Our expert team combines deep technical expertise with a passion for
                                sustainability to deliver solutions that truly make a difference.
                            </p>
                        </div>
                        <div className="about-image">
                            <img
                                src="https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
                                alt="Large-scale solar farm installation"
                            />
                        </div>
                    </div>
                </div>
            </section>

            <section className="why-choose">
                <div className="container">
                    <div className="why-choose-header">
                        <h2 className="section-title">Why Choose Green Tree Enviro</h2>
                        <p className="section-subtitle" style={{ margin: '0 auto' }}>
                            Trusted expertise, cutting-edge technology, and a commitment to your sustainable future.
                        </p>
                    </div>

                    <div className="why-choose-grid">
                        <div className="why-choose-card">
                            <div className="why-choose-card-icon">
                                <span className="material-symbols-outlined">verified</span>
                            </div>
                            <h4>Enduring Performance</h4>
                            <p>
                                Best-in-class solar panels and equipment, backed by rigorous quality standards
                                to ensure reliable, long-term energy production.
                            </p>
                        </div>

                        <div className="why-choose-card">
                            <div className="why-choose-card-icon">
                                <span className="material-symbols-outlined">settings_suggest</span>
                            </div>
                            <h4>Leading-Edge Technology</h4>
                            <p>
                                We leverage the latest innovations in solar engineering to deliver projects
                                that maximise energy yield and return on investment.
                            </p>
                        </div>

                        <div className="why-choose-card">
                            <div className="why-choose-card-icon">
                                <span className="material-symbols-outlined">eco</span>
                            </div>
                            <h4>Sustainable Future</h4>
                            <p>
                                Choose green technology that transforms how you consume energy, reducing
                                carbon emissions and making a lasting positive impact.
                            </p>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
