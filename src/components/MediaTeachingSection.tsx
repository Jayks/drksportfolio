'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { FiPlay, FiVideo } from 'react-icons/fi';
import { HiOutlineAcademicCap } from 'react-icons/hi';
import { TbPresentation, TbMicroscope } from 'react-icons/tb';
import { MdOutlineLocalHospital } from 'react-icons/md';

const mediaItems = [
    {
        tag: 'Conference',
        tagIcon: <TbPresentation />,
        title: 'International Conference Lectures',
        desc: 'Invited speaker at national and international conferences covering TMJ disorders, arthroscopy, and maxillofacial surgery advances.',
        image: '/images/teaching-conference.png',
    },
    {
        tag: 'Surgical Demo',
        tagIcon: <MdOutlineLocalHospital />,
        title: 'Surgical Demonstrations',
        desc: 'Live surgical demonstrations of TMJ arthroscopy and advanced oral surgical techniques for postgraduate trainees and fellow surgeons.',
        image: '/images/surgery-service.png',
    },
    {
        tag: 'Teaching',
        tagIcon: <HiOutlineAcademicCap />,
        title: 'Postgraduate Teaching',
        desc: 'Training postgraduate doctors and dental specialists in oral and maxillofacial surgery through structured clinical rotations and lectures.',
        image: '/images/teaching-conference.png',
    },
];

export default function MediaTeachingSection() {
    return (
        <section className="section media-section" id="media">
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <span className="section-label">
                        <FiVideo /> Media &amp; Teaching
                    </span>
                    <h2 className="section-title">Media &amp; Teaching</h2>
                    <p className="section-subtitle">
                        Contributing to the advancement of surgery through conferences, demonstrations, and education.
                    </p>
                    <div className="section-divider" />
                </motion.div>

                <div className="media-grid">
                    {mediaItems.map((item, i) => (
                        <motion.div
                            key={item.title}
                            className="media-card"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: i * 0.12 }}
                        >
                            <div className="media-card-image">
                                <Image
                                    src={item.image}
                                    alt={item.title}
                                    fill
                                    style={{ objectFit: 'cover' }}
                                />
                                <div className="overlay" />
                                <div className="play-icon">
                                    <FiPlay />
                                </div>
                            </div>
                            <div className="media-card-body">
                                <div className="media-tag">
                                    {item.tagIcon} {item.tag}
                                </div>
                                <h3>{item.title}</h3>
                                <p>{item.desc}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
