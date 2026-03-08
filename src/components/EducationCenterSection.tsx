'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiBookOpen, FiChevronDown } from 'react-icons/fi';
import {
    TbDental,
    TbClick,
    TbLock,
    TbScissors,
    TbHeartbeat,
} from 'react-icons/tb';

const topics = [
    {
        icon: <TbDental />,
        title: 'What is TMJ Disorder?',
        content:
            'TMJ disorder (temporomandibular joint dysfunction) refers to a group of conditions affecting the jaw joint and surrounding muscles. The TMJ connects your lower jawbone to the skull and is one of the most complex joints in the body. Disorders can arise from injury, arthritis, habitual grinding or clenching, disc displacement, or degenerative joint disease. Symptoms can range from mild discomfort to severe pain and functional limitation.',
    },
    {
        icon: <TbClick />,
        title: 'Causes of Jaw Clicking',
        content:
            'Jaw clicking is commonly caused by displacement of the articular disc within the TMJ. The disc acts as a cushion between the bones, and when it shifts out of position, it can produce clicking, popping, or snapping sounds during jaw movement. While occasional clicking without pain may not require treatment, persistent clicking accompanied by pain, locking, or limited mouth opening should be evaluated by a specialist.',
    },
    {
        icon: <TbLock />,
        title: 'When Jaw Locking Becomes Serious',
        content:
            'Jaw locking occurs when the articular disc becomes fully displaced, preventing normal jaw movement. This can manifest as "closed lock" (inability to open the mouth fully) or "open lock" (difficulty closing the mouth). While some episodes resolve spontaneously, recurrent locking episodes, especially those accompanied by increasing pain and progressive limitation of movement, indicate a worsening condition that may require surgical intervention such as arthrocentesis or arthroscopy.',
    },
    {
        icon: <TbScissors />,
        title: 'Arthrocentesis vs Arthroscopy',
        content:
            'Arthrocentesis is a minimally invasive office-based procedure involving joint lavage (washing out) with sterile fluid to remove inflammatory byproducts and improve joint mobility. Arthroscopy is a key-hole surgical technique using a small camera to visualize and treat internal joint pathology directly. While arthrocentesis is suitable for early-stage conditions, arthroscopy allows for disc repositioning, adhesion release, and direct treatment of structural abnormalities. Both have significantly shorter recovery times than open joint surgery.',
    },
    {
        icon: <TbHeartbeat />,
        title: 'When Surgery is Needed',
        content:
            'Surgical intervention for TMJ disorders is considered when conservative treatments (medication, physical therapy, splint therapy) fail to provide adequate relief, or when imaging reveals significant structural abnormalities. Indications include persistent disc displacement with locking, degenerative joint disease causing functional impairment, failed previous non-surgical treatments, and severe pain impacting quality of life. Modern techniques like arthroscopy offer minimally invasive options with excellent outcomes.',
    },
];

export default function EducationCenterSection() {
    const [activeIndex, setActiveIndex] = useState<number | null>(0);

    return (
        <section className="section education" id="education">
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <span className="section-label">
                        <FiBookOpen /> TMJ Education Center
                    </span>
                    <h2 className="section-title">Patient Education Center</h2>
                    <p className="section-subtitle">
                        Understanding your condition is the first step toward effective treatment.
                    </p>
                    <div className="section-divider" />
                </motion.div>

                <div className="education-grid">
                    {topics.map((topic, i) => (
                        <motion.div
                            key={topic.title}
                            className={`accordion-item ${activeIndex === i ? 'active' : ''}`}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.4, delay: i * 0.08 }}
                        >
                            <button
                                className="accordion-header"
                                onClick={() => setActiveIndex(activeIndex === i ? null : i)}
                            >
                                <span className="acc-left">
                                    <span className="acc-icon">{topic.icon}</span>
                                    {topic.title}
                                </span>
                                <FiChevronDown className="chevron" />
                            </button>
                            <div className="accordion-body">
                                <div className="accordion-content">{topic.content}</div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
