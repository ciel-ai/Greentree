import Hero from '../components/Hero';
import OurClients from '../components/OurClients';
import Impact from '../components/Impact';

export default function Home() {
    return (
        <>
            <Hero />

            <OurClients />


            {/* Mission Statement — Light */}
            <section style={{
                padding: 'var(--section-py) 0',
                background: 'var(--bg-white)',
                borderBottom: '1px solid var(--border-light)',
            }}>
                <div className="container" style={{ textAlign: 'center' }}>
                    <span className="material-symbols-outlined" style={{
                        fontSize: '3rem',
                        color: 'var(--primary)',
                        marginBottom: '1rem',
                        display: 'block',
                    }}>solar_power</span>
                    <h2 className="section-title" style={{ color: 'var(--text-heading)' }}>Our Mission</h2>
                    <p style={{
                        maxWidth: '700px',
                        margin: '0 auto',
                        fontSize: 'clamp(1.1rem, 2.5vw, 1.5rem)',
                        fontWeight: 300,
                        color: 'var(--text-body)',
                        lineHeight: 1.7,
                    }}>
                        To <span style={{ color: 'var(--text-heading)', fontWeight: 600, fontStyle: 'italic' }}>
                            empower global industries
                        </span> with sustainable practices that preserve our planet for generations to come
                        through innovative solar energy solutions.
                    </p>
                </div>
            </section>

            <Impact />
        </>
    );
}
