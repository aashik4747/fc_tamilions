import React from 'react';
import { motion } from 'framer-motion';
import { FaBullseye, FaEye, FaHandshake } from 'react-icons/fa';

const Card = ({ title, icon, items, delay }) => (
    <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay }}
        viewport={{ once: true }}
        className="bg-white border border-gray-200 p-8 rounded-lg shadow-md hover:shadow-xl hover:border-gold transition-all duration-300 group"
    >
        <div className="text-4xl text-gold mb-6">{icon}</div>
        <h3 className="text-2xl font-bold mb-4 text-black">{title}</h3>
        <ul className="space-y-3">
            {items.map((item, idx) => (
                <li key={idx} className="flex items-start text-gray-700">
                    <span className="mr-2 text-gold font-bold">▸</span>
                    {item}
                </li>
            ))}
        </ul>
    </motion.div>
);

const MissionVision = () => {
    return (
        <section id="mission" className="py-20 bg-gray-50 relative">
            <div className="container mx-auto px-6">
                <div className="grid md:grid-cols-3 gap-8">
                    <Card
                        title="Mission"
                        icon={<FaBullseye />}
                        items={[
                            "Groom young football talent in Tamil Nadu",
                            "Produce 20+ elite players annually",
                            "Build world-class training pathways"
                        ]}
                        delay={0.2}
                    />
                    <Card
                        title="Vision"
                        icon={<FaEye />}
                        items={[
                            "Develop national-level players",
                            "Create professional exposure for youth",
                            "Strengthen India’s football future"
                        ]}
                        delay={0.4}
                    />
                    <Card
                        title="Commitment"
                        icon={<FaHandshake />}
                        items={[
                            "Produce high-quality footballers",
                            "World-class training & opportunities",
                            "Strengthen national football ecosystem"
                        ]}
                        delay={0.6}
                    />
                </div>
            </div>
        </section>
    );
};

export default MissionVision;
