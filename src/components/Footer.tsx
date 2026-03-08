'use client';

import { FiMail, FiMapPin, FiPhone, FiHeart } from 'react-icons/fi';

const quickLinks = [
    { label: 'About', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Education', href: '#education' },
    { label: 'Academic', href: '#academic' },
    { label: 'Contact', href: '#contact' },
];

const serviceLinks = [
    { label: 'TMJ Disorders', href: '#services' },
    { label: 'TMJ Arthroscopy', href: '#services' },
    { label: 'Oral Surgery', href: '#services' },
    { label: 'Facial Trauma', href: '#services' },
];

export default function Footer() {
    return (
        <footer className="footer">
            <div className="footer-grid">
                <div className="footer-brand">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '4px' }}>
                        <div className="logo-icon">KS</div>
                        <div className="logo-text">
                            Dr. Karthick <span style={{ color: 'var(--accent-teal)' }}>Sekar</span>
                        </div>
                    </div>
                    <p>
                        Oral &amp; Maxillofacial Surgeon and TMJ Specialist. Expert in managing complex facial trauma, head and neck infections, jaw deformities, and TMJ disorders. Fellowship trained in Ireland &amp; UK.
                    </p>
                </div>

                <div className="footer-column">
                    <h4>Quick Links</h4>
                    <ul>
                        {quickLinks.map((l) => (
                            <li key={l.label}>
                                <a href={l.href}>{l.label}</a>
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="footer-column">
                    <h4>Services</h4>
                    <ul>
                        {serviceLinks.map((l) => (
                            <li key={l.label}>
                                <a href={l.href}>{l.label}</a>
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="footer-column">
                    <h4>Contact</h4>
                    <ul>
                        <li>
                            <a href="mailto:dr.karthicksekar@thomsonhospitals.com" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <FiMail size={14} /> Email Us
                            </a>
                        </li>
                        <li>
                            <a href="tel:0362871111" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <FiPhone size={14} /> 03-6287 1111
                            </a>
                        </li>
                        <li>
                            <a href="#contact" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <FiMapPin size={14} /> Petaling Jaya, MY
                            </a>
                        </li>
                    </ul>
                </div>
            </div>

            <div className="footer-bottom">
                <span>© {new Date().getFullYear()} Dr. Karthick Sekar. All rights reserved.</span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    Built with <FiHeart size={14} style={{ color: 'var(--accent-rose)' }} /> for better healthcare
                </span>
            </div>
        </footer>
    );
}
