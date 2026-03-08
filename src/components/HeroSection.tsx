'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { FiAward, FiShield, FiCalendar, FiBookOpen } from 'react-icons/fi';
import { HiOutlineAcademicCap } from 'react-icons/hi';
import { TbDental, TbStethoscope } from 'react-icons/tb';
import { MdOutlineScience } from 'react-icons/md';

const specialties = [
    'TMJ Disorders',
    'TMJ Arthroscopy',
    'Facial Trauma Surgery',
    'Advanced Oral Surgery',
];

const stats = [
    {
        icon: <TbStethoscope />,
        number: '15+',
        label: 'Years Experience',
        color: 'teal',
    },
    {
        icon: <FiAward />,
        number: '2',
        label: 'International Fellowships',
        color: 'gold',
    },
    {
        icon: <HiOutlineAcademicCap />,
        number: '500+',
        label: 'Procedures Performed',
        color: 'blue',
    },
    {
        icon: <MdOutlineScience />,
        number: '10+',
        label: 'Research Publications',
        color: 'teal',
    },
];

export default function HeroSection() {
    return (
        <>
            <section className="hero" id="hero">
                <div className="hero-bg-image">
                    <Image
                        src="/images/hero-bg.png"
                        alt="Medical background"
                        fill
                        style={{ objectFit: 'cover' }}
                        priority
                    />
                </div>
                <div className="hero-grid-overlay" />
                <div className="hero-glow teal" />
                <div className="hero-glow gold" />

                <div className="hero-content">
                    <motion.div
                        className="hero-text"
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
                    >
                        <div className="hero-badge">
                            <span className="dot" />
                            TMJ Specialist — Malaysia
                        </div>

                        <h1 className="hero-name">
                            Dr. Karthick{' '}
                            <span className="highlight">Sekar</span>
                        </h1>
                        <p className="hero-title">Oral &amp; Maxillofacial Surgeon</p>

                        <div className="hero-credentials">
                            <span className="credential">
                                <FiAward /> FFD RCSI (Ireland)
                            </span>
                            <span className="credential">
                                <FiShield /> FDS RCS (Glasgow)
                            </span>
                        </div>

                        <div className="hero-specialties">
                            {specialties.map((s) => (
                                <span key={s} className="specialty-tag">
                                    {s}
                                </span>
                            ))}
                        </div>

                        <div className="hero-buttons">
                            <a href="#contact" className="btn btn-primary">
                                <FiCalendar /> Book Consultation
                            </a>
                            <a href="#education" className="btn btn-secondary">
                                <FiBookOpen /> Learn About TMJ
                            </a>
                        </div>
                    </motion.div>

                    <motion.div
                        className="hero-image-wrapper"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1, delay: 0.3, ease: [0.4, 0, 0.2, 1] }}
                    >
                        <div className="hero-image-container">
                            <Image
                                src="/images/hero-doctor.png"
                                alt="Dr. Karthick Sekar"
                                fill
                                style={{ objectFit: 'cover' }}
                                priority
                            />
                            <div className="hero-image-glow" />
                        </div>

                        <motion.div
                            className="hero-float-card top-right"
                            animate={{ y: [0, -12, 0] }}
                            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                        >
                            <div className="card-icon teal">
                                <TbDental />
                            </div>
                            <div className="card-text">
                                <strong>TMJ Specialist</strong>
                                <span>Advanced Joint Surgery</span>
                            </div>
                        </motion.div>

                        <motion.div
                            className="hero-float-card bottom-left"
                            animate={{ y: [0, -12, 0] }}
                            transition={{
                                duration: 4,
                                repeat: Infinity,
                                ease: 'easeInOut',
                                delay: 1,
                            }}
                        >
                            <div className="card-icon gold">
                                <FiAward />
                            </div>
                            <div className="card-text">
                                <strong>Fellowship Trained</strong>
                                <span>Ireland &amp; UK</span>
                            </div>
                        </motion.div>
                    </motion.div>
                </div>
            </section>

            {/* Stats Bar */}
            <div className="hero-stats">
                <motion.div
                    className="hero-stats-grid"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    {stats.map((stat, i) => (
                        <motion.div
                            key={stat.label}
                            className="stat-card"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: i * 0.1 }}
                        >
                            <div className={`stat-icon icon-box ${stat.color}`}>
                                {stat.icon}
                            </div>
                            <div className="stat-number">{stat.number}</div>
                            <div className="stat-label">{stat.label}</div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </>
    );
}
