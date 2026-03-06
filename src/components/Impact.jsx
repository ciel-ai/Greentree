import { useEffect, useState, useRef } from 'react';
import '../styles/Impact.css';

function AnimatedCounter({ target, suffix }) {
    const [count, setCount] = useState(0);
    const ref = useRef(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.disconnect(); // Only animate once when seen
                }
            },
            { threshold: 0.2 }
        );

        if (ref.current) {
            observer.observe(ref.current);
        }

        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        if (!isVisible) return;

        let start = 0;
        const duration = 2000;
        const frames = 60;
        const totalFrames = (duration / 1000) * frames;
        const increment = target / totalFrames;
        let currentFrame = 0;

        const timer = setInterval(() => {
            currentFrame++;
            start += increment;

            if (currentFrame >= totalFrames || start >= target) {
                setCount(target);
                clearInterval(timer);
            } else {
                setCount(Math.floor(start));
            }
        }, 1000 / frames);

        return () => clearInterval(timer);
    }, [target, isVisible]);

    return <span ref={ref}>{count}{suffix}</span>;
}

const stats = [
    { targetItem: 35, suffix: ' MW+', label: 'Solar Installed' },
    { targetItem: 57, suffix: ' MW+', label: 'Total Capacity' },
    { targetItem: 15, suffix: '+', label: 'Years Experience' },
    { targetItem: 70, suffix: ' MW+', label: 'Projects Managed' },
    { targetItem: 8, suffix: '+', label: 'Cities Served' },
];

export default function Impact() {
    return (
        <section className="impact">
            <div className="impact-bg">
                <div className="impact-bg-gradient"></div>
                <div className="impact-bg-blob"></div>
            </div>

            <div className="container impact-inner">
                <h2>The Green Tree Advantage</h2>
                <p className="impact-subtitle">
                    Measurable impact powering India&apos;s clean energy revolution.
                </p>

                <div className="impact-grid">
                    {stats.map((stat, index) => (
                        <div className="impact-stat" key={index}>
                            <div className="impact-stat-value">
                                <AnimatedCounter target={stat.targetItem} suffix={stat.suffix} />
                            </div>
                            <div className="impact-stat-label">{stat.label}</div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
