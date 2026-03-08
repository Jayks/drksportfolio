'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { FiActivity } from 'react-icons/fi';
import { TbDental, TbMicroscope } from 'react-icons/tb';
import { GiSkullCrossedBones, GiBrain } from 'react-icons/gi';
import { MdOutlineLocalHospital } from 'react-icons/md';

const services = [
    {
        icon: <GiBrain />,
        title: 'TMJ Disorders',
        desc: 'Comprehensive diagnosis and management of temporomandibular joint dysfunction, including imaging evaluation, conservative management, and surgical planning for complex cases.',
        image: '/images/tmj-service.png',
        features: ['Joint Assessment', 'Pain Management', 'Bite Analysis', 'Treatment Planning'],
        color: 'teal',
    },
    {
        icon: <TbMicroscope />,
        title: 'TMJ Arthroscopy',
        desc: 'Minimally invasive arthroscopic surgery to diagnose and treat internal joint pathology. This advanced technique reduces recovery time and provides direct visualization of joint structures.',
        image: '/images/surgery-service.png',
        features: ['Minimally Invasive', 'Joint Visualization', 'Disc Repair', 'Quick Recovery'],
        color: 'gold',
    },
    {
        icon: <TbDental />,
        title: 'Oral Surgery',
        desc: 'Expert management of impacted teeth, oral pathology, cysts, and other surgical conditions. All procedures performed with precision using the latest surgical techniques and equipment.',
        image: '/images/tmj-service.png',
        features: ['Wisdom Teeth', 'Cyst Removal', 'Biopsies', 'Pre-prosthetic Surgery'],
        color: 'blue',
    },
    {
        icon: <GiSkullCrossedBones />,
        title: 'Facial Trauma',
        desc: 'Emergency and elective management of facial fractures and soft tissue injuries. Comprehensive treatment of maxillofacial injuries using advanced fixation techniques.',
        image: '/images/surgery-service.png',
        features: ['Fracture Repair', 'Soft Tissue Care', 'Reconstruction', 'Emergency Surgery'],
        color: 'teal',
    },
];

export default function ServicesSection() {
    return (
        <section className="section services" id="services">
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <span className="section-label">
                        <FiActivity /> Clinical Services
                    </span>
                    <h2 className="section-title">Specialized Clinical Services</h2>
                    <p className="section-subtitle">
                        Comprehensive surgical care backed by international training and evidence-based practice.
                    </p>
                    <div className="section-divider" />
                </motion.div>

                <div className="services-grid">
                    {services.map((s, i) => (
                        <motion.div
                            key={s.title}
                            className="service-card gradient-border"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: i * 0.1 }}
                        >
                            <div className="service-card-image">
                                <Image
                                    src={s.image}
                                    alt={s.title}
                                    fill
                                    style={{ objectFit: 'cover' }}
                                />
                                <div className="overlay" />
                            </div>
                            <div className="service-card-body">
                                <h3>
                                    <span className={`service-icon icon-box ${s.color}`}>
                                        {s.icon}
                                    </span>
                                    {s.title}
                                </h3>
                                <p>{s.desc}</p>
                                <div className="service-features">
                                    {s.features.map((f) => (
                                        <span key={f} className="feature-tag">
                                            {f}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
