import React from 'react';
import { motion } from 'framer-motion';

const coaches = [
    { name: 'D C Nethanieal', role: 'Technical Director' },
    { name: 'Muthumalai', role: 'Technical Lead' },
    { name: 'Bala C', role: 'Head Coach' },
    { name: 'Pandiyan Srinivasan', role: 'Head Coach' }
];

const CoachingTeam = () => {
    return (
        <section id="coaching" className="py-20 bg-white">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-4 text-black">The Coaching Team</h2>
                    <div className="h-2 w-24 bg-gold mx-auto" />
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {coaches.map((coach, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            viewport={{ once: true }}
                            className="bg-white border border-gray-200 rounded-xl overflow-hidden group hover:shadow-xl transition-all duration-300"
                        >
                            <div className="bg-gray-100 h-48 flex items-center justify-center group-hover:bg-gold/20 transition-colors">
                                <span className="text-5xl opacity-50 group-hover:opacity-100 transition-all">⚽</span>
                            </div>
                            <div className="p-6 text-center">
                                <h3 className="text-xl font-bold text-black mb-1 group-hover:text-gold-dark transition-colors">{coach.name}</h3>
                                <p className="text-sm text-gray-600 uppercase tracking-wide">{coach.role}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default CoachingTeam;
