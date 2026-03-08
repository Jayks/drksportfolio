'use client';

import { motion } from 'framer-motion';
import {
    FiGlobe,
    FiShield,
    FiBookOpen,
    FiTarget,
    FiCheckCircle,
} from 'react-icons/fi';

const reasons = [
    {
        icon: <FiGlobe />,
        title: 'International Fellowships',
        desc: 'Dual fellowship qualifications from the Royal College of Surgeons in Ireland (FFD RCSI) and the Royal College of Surgeons of Glasgow (FDS RCS).',
        color: 'teal',
    },
    {
        icon: <FiShield />,
        title: 'Specialist License in Malaysia',
        desc: 'Fully licensed specialist in Oral & Maxillofacial Surgery, practicing at leading institutions in Malaysia.',
        color: 'gold',
    },
    {
        icon: <FiBookOpen />,
        title: 'Academic Teaching Experience',
        desc: 'Extensive experience in academic surgery and postgraduate teaching, shaping the next generation of surgeons.',
        color: 'blue',
    },
    {
        icon: <FiTarget />,
        title: 'Advanced TMJ Surgical Expertise',
        desc: 'Specialized training and experience in TMJ arthroscopy and advanced temporomandibular joint procedures.',
        color: 'teal',
    },
    {
        icon: <FiCheckCircle />,
        title: 'Evidence-Based Surgical Care',
        desc: 'All treatments and approaches are grounded in the latest scientific evidence and best-practice surgical guidelines.',
        color: 'gold',
    },
];

export default function WhyChooseSection() {
    return (
        <section className="section why-choose" id="about">
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <span className="section-label">
                        <FiCheckCircle /> Why Patients Choose
                    </span>
                    <h2 className="section-title">
                        Why Patients Choose Dr. Karthick
                    </h2>
                    <p className="section-subtitle">
                        International training, specialist expertise, and a commitment to evidence-based care.
                    </p>
                    <div className="section-divider" />
                </motion.div>

                <div className="why-grid">
                    {reasons.map((r, i) => (
                        <motion.div
                            key={r.title}
                            className="glass-card why-card gradient-border"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: i * 0.1 }}
                        >
                            <div className={`icon-box ${r.color}`}>{r.icon}</div>
                            <div className="why-info">
                                <h3>{r.title}</h3>
                                <p>{r.desc}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
