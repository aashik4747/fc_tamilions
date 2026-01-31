import React from 'react';
import { motion } from 'framer-motion';
import { FaFutbol, FaGraduationCap, FaSchool, FaUsers, FaClock, FaRunning } from 'react-icons/fa';

const Offerings = () => {
    const offerings = [
        { title: 'Soccer School Programme', icon: <FaFutbol />, desc: 'Grassroots training for beginners.' },
        { title: 'Residential Academy', icon: <FaGraduationCap />, desc: 'Full-time training with accommodation.' },
        { title: 'School / College Teams', icon: <FaSchool />, desc: 'Professional coaching for institution teams.' },
        { title: 'Elite Youth Teams', icon: <FaUsers />, desc: 'Competition-focused squads.' },
        { title: 'Senior Team Training', icon: <FaRunning />, desc: 'Advanced tactical and physical prep.' },
        { title: 'Weekend Coaching', icon: <FaClock />, desc: 'Flexible sessions for students.' },
        { title: 'Daily Coaching', icon: <FaClock />, desc: 'Intensive everyday practice.' },
        { title: 'After-School Coaching', icon: <FaSchool />, desc: 'Convenient evening slots.' },
    ];

    return (
        <section id="offerings" className="py-20 bg-white text-black">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-4">Our Offerings</h2>
                    <div className="h-2 w-24 bg-gold mx-auto" />
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {offerings.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ delay: index * 0.05, duration: 0.4 }}
                            viewport={{ once: true }}
                            className="bg-white border border-gray-200 p-6 rounded-xl hover:shadow-lg hover:border-gold transition-all group cursor-default shadow-sm"
                        >
                            <div className="text-3xl text-gold mb-4 group-hover:scale-110 transition-transform">
                                {item.icon}
                            </div>
                            <h3 className="text-xl font-bold mb-2 text-black group-hover:text-gold-dark transition-colors">{item.title}</h3>
                            <p className="text-gray-600 text-sm">{item.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Offerings;
