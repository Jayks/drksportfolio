'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { FiAward, FiStar } from 'react-icons/fi';
import {
    HiOutlineAcademicCap,
} from 'react-icons/hi';
import { TbCertificate, TbMicroscope, TbBooks } from 'react-icons/tb';
import { MdOutlineScience } from 'react-icons/md';

const timelineItems = [
    {
        title: 'Fellow — Royal College of Surgeons in Ireland',
        org: 'FFD RCSI, Dublin, Ireland',
        desc: 'Awarded the Fellowship in Dental Surgery from one of the most prestigious surgical colleges in the world, demonstrating advanced competence in oral and maxillofacial surgery.',
        icon: <TbCertificate />,
    },
    {
        title: 'Fellow — Royal College of Surgeons of Glasgow',
        org: 'FDS RCPSG, Glasgow, United Kingdom',
        desc: 'Achieved the Fellowship in Dental Surgery from the Royal College of Surgeons of Glasgow, further cementing international surgical credentials.',
        icon: <TbCertificate />,
    },
    {
        title: 'Academic Surgeon & Lecturer',
        org: 'University of Malaya, Malaysia',
        desc: 'Combining clinical practice with academic excellence, contributing to surgical education and the training of postgraduate doctors and dental specialists.',
        icon: <HiOutlineAcademicCap />,
    },
    {
        title: 'Research Contributions',
        org: 'Published in International Journals',
        desc: 'Contributor to peer-reviewed research in oral and maxillofacial surgery, with a focus on TMJ disorders and surgical outcomes.',
        icon: <MdOutlineScience />,
    },
    {
        title: 'Teaching & Mentorship',
        org: 'Postgraduate Surgical Training',
        desc: 'Dedicated to teaching and mentoring the next generation of oral surgeons through clinical demonstrations, exam supervision, and curriculum development.',
        icon: <TbBooks />,
    },
];

export default function AcademicProfileSection() {
    return (
        <section className="section academic" id="academic">
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <span className="section-label">
                        <FiAward /> Academic Profile
                    </span>
                    <h2 className="section-title">Academic Credentials</h2>
                    <p className="section-subtitle">
                        A career built on international training, surgical excellence, and academic contribution.
                    </p>
                    <div className="section-divider" />
                </motion.div>

                <div className="academic-layout">
                    <motion.div
                        className="academic-image"
                        initial={{ opacity: 0, x: -40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
                    >
                        <Image
                            src="/images/KS2.jpeg"
                            alt="Academic Profile"
                            width={600}
                            height={400}
                            style={{ width: '100%', height: '400px', objectFit: 'cover', objectPosition: 'top' }}
                        />
                        <div className="overlay" />
                    </motion.div>

                    <div className="timeline">
                        {timelineItems.map((item, i) => (
                            <motion.div
                                key={item.title}
                                className="timeline-item"
                                initial={{ opacity: 0, x: 30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: i * 0.12 }}
                            >
                                <h3>
                                    {item.icon}
                                    {item.title}
                                </h3>
                                <div className="timeline-org">{item.org}</div>
                                <p>{item.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
