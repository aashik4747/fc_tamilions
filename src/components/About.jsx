import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
    return (
        <section id="about" className="py-20 bg-white text-black relative overflow-hidden">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="max-w-4xl mx-auto text-center"
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-8 text-black uppercase">
                        Our <span className="text-gold">Legacy</span>
                    </h2>

                    <div className="bg-white border-l-4 border-gold p-8 shadow-lg">
                        <p className="text-lg md:text-xl text-gray-700 leading-relaxed mb-6">
                            Established in <span className="text-black font-bold">2021</span>, FC TamiLionS was founded with a singular purpose: to promote football excellence across Tamil Nadu.
                        </p>
                        <p className="text-lg md:text-xl text-gray-700 leading-relaxed">
                            Founded by <span className="text-black font-bold">Mr. Rajarajan Srinivasan</span>, a former National football player, we are dedicated to nurturing young talent and raising football standards across the state.
                        </p>
                    </div>
                </motion.div>
            </div>

            {/* Decorative Elements (Subtle) */}
            <div className="absolute -left-20 top-20 w-64 h-64 bg-gold/5 rounded-full blur-3xl pointer-events-none opacity-50" />
            <div className="absolute -right-20 bottom-20 w-64 h-64 bg-gold/5 rounded-full blur-3xl pointer-events-none opacity-50" />
        </section>
    );
};

export default About;
