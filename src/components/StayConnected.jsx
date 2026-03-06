import { useState } from 'react';
import '../styles/StayConnected.css';

export default function StayConnected() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        message: '',
    });
    const [status, setStatus] = useState('idle'); // idle | loading | success | error

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('loading');
        try {
            const res = await fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
                body: JSON.stringify({
                    // Replace with your Web3Forms access key from https://web3forms.com
                    access_key: 'YOUR_WEB3FORMS_ACCESS_KEY',
                    name: formData.name,
                    email: formData.email,
                    phone: formData.phone,
                    message: formData.message,
                    subject: 'New Enquiry from Greentree Enviro Website',
                }),
            });
            const data = await res.json();
            if (data.success) {
                setStatus('success');
                setFormData({ name: '', email: '', phone: '', message: '' });
            } else {
                setStatus('error');
            }
        } catch {
            setStatus('error');
        }
    };

    return (
        <section className="stay-connected" id="contact">
            <div className="container">
                <div className="stay-connected-card">
                    <div className="stay-connected-card-bg">
                        <span className="material-symbols-outlined">mail</span>
                    </div>

                    <div className="stay-connected-info">
                        <h2>Reach Out to Us</h2>
                        <p>
                            Exploring solar solutions? Start smart, save smart! Let&apos;s discuss
                            how Green Tree Enviro can help you slash your bills — the intelligent
                            and sustainable way to save.
                        </p>

                        <div className="stay-connected-contact">
                            <div className="stay-connected-contact-item">
                                <span className="material-symbols-outlined">call</span>
                                +91 90871 13333
                            </div>
                            <div className="stay-connected-contact-item">
                                <span className="material-symbols-outlined">mail</span>
                                info@greentreeenviro.com
                            </div>
                            <div className="stay-connected-contact-item">
                                <span className="material-symbols-outlined">location_on</span>
                                6 Kodambakkam High Road, West Mambalam, Chennai 600033
                            </div>
                        </div>
                    </div>

                    <div className="stay-connected-form">
                        <form onSubmit={handleSubmit}>
                            <input
                                type="text"
                                name="name"
                                placeholder="Full Name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                            />
                            <input
                                type="email"
                                name="email"
                                placeholder="Email Address"
                                value={formData.email}
                                onChange={handleChange}
                                required
                            />
                            <input
                                type="tel"
                                name="phone"
                                placeholder="Phone"
                                value={formData.phone}
                                onChange={handleChange}
                            />
                            <textarea
                                name="message"
                                placeholder="Message"
                                value={formData.message}
                                onChange={handleChange}
                                rows={4}
                            />

                            {status === 'success' && (
                                <p className="form-msg form-msg--success">
                                    ✅ Thank you! We'll get back to you shortly.
                                </p>
                            )}
                            {status === 'error' && (
                                <p className="form-msg form-msg--error">
                                    ❌ Something went wrong. Please try again or email us directly.
                                </p>
                            )}

                            <button type="submit" disabled={status === 'loading'}>
                                {status === 'loading' ? 'Sending…' : 'Submit'}
                            </button>
                        </form>
                        <p className="stay-connected-form-note">
                            We respect your privacy. No spam, ever.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}
