import About from '../components/About';
import Impact from '../components/Impact';

export default function AboutPage() {
    return (
        <>
            <div className="page-hero">
                <div className="container">

                    <h1>About Green Tree Enviro</h1>
                    <p>Discover our journey towards a sustainable energy future</p>
                </div>
            </div>
            <About />
            <Impact />
        </>
    );
}
