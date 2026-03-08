'use client';

import { motion } from 'framer-motion';
import {
    FiAlertCircle,
    FiArrowRight,
} from 'react-icons/fi';
import {
    TbDental,
    TbLock,
    TbEar,
    TbMoodSad,
    TbHandClick,
} from 'react-icons/tb';
import { RiMentalHealthLine } from 'react-icons/ri';

const symptoms = [
    {
        icon: <TbDental />,
        title: 'Jaw Clicking',
        desc: 'Clicking or popping sounds when opening or closing your mouth may indicate TMJ disc displacement.',
    },
    {
        icon: <TbLock />,
        title: 'Jaw Locking',
        desc: 'Inability to fully open or close your mouth, often requiring manual manipulation to release.',
    },
    {
        icon: <TbEar />,
        title: 'Pain Near Ear',
        desc: 'Persistent pain in or around the ear, especially when chewing or speaking, is a common TMJ symptom.',
    },
    {
        icon: <TbHandClick />,
        title: 'Difficulty Opening Mouth',
        desc: 'Limited mouth opening that affects eating, yawning, or dental procedures could signal joint pathology.',
    },
    {
        icon: <TbMoodSad />,
        title: 'Facial Pain',
        desc: 'Chronic pain in the face, jaw muscles, or temples that worsens with jaw movement or stress.',
    },
    {
        icon: <RiMentalHealthLine />,
        title: 'Headaches & Tension',
        desc: 'Recurrent tension headaches originating from the temples or jaw area, often mistaken for migraines.',
    },
];

export default function SymptomCheckerSection() {
    return (
        <section className="section symptom-checker" id="symptoms">
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <span className="section-label">
                        <FiAlertCircle /> Symptom Checker
                    </span>
                    <h2 className="section-title">
                        Do You Experience These Symptoms?
                    </h2>
                    <p className="section-subtitle">
                        Many patients search for answers to common jaw-related symptoms. Learn what they may indicate.
                    </p>
                    <div className="section-divider" />
                </motion.div>

                <div className="symptom-grid">
                    {symptoms.map((s, i) => (
                        <motion.div
                            key={s.title}
                            className="symptom-card"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: i * 0.08 }}
                            whileHover={{ scale: 1.02 }}
                        >
                            <div className="symptom-icon">{s.icon}</div>
                            <h3>{s.title}</h3>
                            <p>{s.desc}</p>
                        </motion.div>
                    ))}
                </div>

                <motion.div
                    className="symptom-cta"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                >
                    <h3>Recognise These Symptoms?</h3>
                    <p>
                        These symptoms may indicate a TMJ disorder. Early diagnosis and treatment can prevent further complications.
                    </p>
                    <a href="#contact" className="btn btn-primary">
                        Schedule a Consultation <FiArrowRight />
                    </a>
                </motion.div>
            </div>
        </section>
    );
}
