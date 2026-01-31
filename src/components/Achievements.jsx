import React from 'react';
import { motion } from 'framer-motion';

const achievements = [
    { year: '2024/25', title: 'AIFF 1-Star Rating', description: 'Awarded the prestigious 1-Star Academy Rating by the All India Football Federation.' },
    { year: '2023', title: 'TN Santosh Trophy', description: 'Nanda Kumar represented the Tamil Nadu state team in the Santosh Trophy.' },
    { year: '2022', title: 'Madras University Selections', description: 'Multiple players selected for the University team, showcasing our elite training standards.' },
    { year: 'Annual', title: 'League Participation', description: 'Consistent participation and high performance in AIFF Youth Leagues and District Divisions.' },
];

const Achievements = () => {
    return (
        <section id="achievements" className="py-20 bg-white text-black overflow-hidden">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-4">Our Achievements</h2>
                    <div className="h-2 w-24 bg-gold mx-auto mb-6" />
                    <p className="text-gray-600 max-w-2xl mx-auto">Milestones that define our journey towards excellence.</p>
                </motion.div>

                <div className="relative">
                    {/* Timeline Line */}
                    <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gray-200" />

                    <div className="space-y-12">
                        {achievements.map((item, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.6, delay: index * 0.1 }}
                                viewport={{ once: true }}
                                className={`flex items-center justify-between ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}
                            >
                                <div className="w-5/12" />

                                <div className="z-10 bg-white border-4 border-gray-100 rounded-full w-12 h-12 flex items-center justify-center shadow-lg">
                                    <div className="w-4 h-4 bg-gold rounded-full" />
                                </div>

                                <div className="w-5/12 p-6 bg-white border border-gray-100 rounded-xl shadow-md hover:shadow-xl transition-shadow">
                                    <span className="text-gold-dark font-bold text-lg block mb-2">{item.year}</span>
                                    <h3 className="text-xl font-bold text-black mb-2">{item.title}</h3>
                                    <p className="text-gray-600 text-sm">{item.description}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Achievements;
