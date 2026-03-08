'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
    FiMail,
    FiPhone,
    FiMapPin,
    FiClock,
    FiSend,
    FiUser,
    FiCalendar,
} from 'react-icons/fi';

export default function ContactSection() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        service: '',
        message: '',
    });
    const [submitted, setSubmitted] = useState(false);

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
    ) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitted(true);
        setTimeout(() => setSubmitted(false), 4000);
    };

    return (
        <section className="section contact" id="contact">
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <span className="section-label">
                        <FiCalendar /> Book Appointment
                    </span>
                    <h2 className="section-title">Get In Touch</h2>
                    <p className="section-subtitle">
                        Schedule a consultation or reach out with any questions about your condition.
                    </p>
                    <div className="section-divider" />
                </motion.div>

                <div className="contact-layout">
                    <motion.div
                        className="contact-info"
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className="contact-info-card">
                            <div className="contact-icon icon-box teal">
                                <FiMail />
                            </div>
                            <div>
                                <h4>Email</h4>
                                <p>dr.karthicksekar@clinic.com</p>
                            </div>
                        </div>

                        <div className="contact-info-card">
                            <div className="contact-icon icon-box gold">
                                <FiPhone />
                            </div>
                            <div>
                                <h4>Phone</h4>
                                <p>+60 12-345 6789</p>
                            </div>
                        </div>

                        <div className="contact-info-card">
                            <div className="contact-icon icon-box blue">
                                <FiMapPin />
                            </div>
                            <div>
                                <h4>Clinic Location</h4>
                                <p>Kuala Lumpur, Malaysia</p>
                            </div>
                        </div>

                        <div className="contact-info-card">
                            <div className="contact-icon icon-box teal">
                                <FiClock />
                            </div>
                            <div>
                                <h4>Working Hours</h4>
                                <p>Mon – Fri: 9:00 AM – 5:00 PM</p>
                                <p>Sat: 9:00 AM – 1:00 PM</p>
                            </div>
                        </div>

                        <div className="contact-map">
                            <div className="map-placeholder">
                                <FiMapPin size={32} />
                                <span>Clinic Location Map</span>
                                <span style={{ fontSize: '0.75rem' }}>Kuala Lumpur, Malaysia</span>
                            </div>
                        </div>
                    </motion.div>

                    <motion.form
                        className="contact-form"
                        onSubmit={handleSubmit}
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <h3>
                            <FiSend style={{ marginRight: '10px', color: 'var(--accent-teal)' }} />
                            Request an Appointment
                        </h3>

                        <div className="form-row">
                            <div className="form-group">
                                <label htmlFor="name">Full Name</label>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    placeholder="Your full name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label htmlFor="email">Email Address</label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    placeholder="your@email.com"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                        </div>

                        <div className="form-row">
                            <div className="form-group">
                                <label htmlFor="phone">Phone Number</label>
                                <input
                                    type="tel"
                                    id="phone"
                                    name="phone"
                                    placeholder="+60 12-345 6789"
                                    value={formData.phone}
                                    onChange={handleChange}
                                />
                            </div>
                            <div className="form-group">
                                <label htmlFor="service">Service Required</label>
                                <select
                                    id="service"
                                    name="service"
                                    value={formData.service}
                                    onChange={handleChange}
                                >
                                    <option value="">Select a service</option>
                                    <option value="tmj">TMJ Disorders</option>
                                    <option value="arthroscopy">TMJ Arthroscopy</option>
                                    <option value="oral">Oral Surgery</option>
                                    <option value="trauma">Facial Trauma</option>
                                    <option value="other">Other</option>
                                </select>
                            </div>
                        </div>

                        <div className="form-group">
                            <label htmlFor="message">Your Message</label>
                            <textarea
                                id="message"
                                name="message"
                                placeholder="Tell us about your symptoms or questions..."
                                value={formData.message}
                                onChange={handleChange}
                                rows={5}
                            />
                        </div>

                        <button
                            type="submit"
                            className="btn btn-primary"
                            style={{ width: '100%', justifyContent: 'center' }}
                        >
                            {submitted ? (
                                <>✓ Thank You! We&apos;ll Contact You Soon</>
                            ) : (
                                <>
                                    <FiSend /> Send Appointment Request
                                </>
                            )}
                        </button>
                    </motion.form>
                </div>
            </div>
        </section>
    );
}
