import React from 'react';
import { motion } from 'framer-motion';

const Academy = () => {
    return (
        <section id="academy" className="py-20 bg-gray-50 relative">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row gap-12 items-center">

                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="flex-1"
                    >
                        <h2 className="text-4xl md:text-5xl font-bold mb-8 text-black leading-tight">
                            Academy & <br /><span className="text-gold">Leagues</span>
                        </h2>
                        <div className="space-y-6">
                            <div className="bg-white p-6 rounded-lg border-l-4 border-gold shadow-sm">
                                <h3 className="text-xl font-bold text-black mb-2">AIFF Accreditation 2024–25</h3>
                                <p className="text-gray-600">Officially recognized pathway for young talents to enter the national ecosystem.</p>
                            </div>

                            <div className="bg-white p-6 rounded-lg border-l-4 border-black shadow-sm">
                                <h3 className="text-xl font-bold text-black mb-2">AIFF Youth I-League</h3>
                                <p className="text-gray-600">Our teams participate in the premier youth league of the country.</p>
                            </div>

                            <div className="bg-white p-6 rounded-lg border-l-4 border-gold shadow-sm">
                                <h3 className="text-xl font-bold text-black mb-2">Player Opportunities</h3>
                                <p className="text-gray-600">Media exposure, talent scouting, and direct pathways to professional clubs.</p>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="flex-1 bg-white p-2 rounded-2xl shadow-xl"
                    >
                        <div className="bg-white rounded-xl p-8 h-full border border-gray-100">
                            <h3 className="text-2xl font-bold text-black mb-6 border-b-2 border-gold pb-2 inline-block">League Structure</h3>
                            <ul className="space-y-4">
                                {[
                                    'U-13 Youth League',
                                    'U-15 Youth League',
                                    'U-17 Youth League',
                                    'State Level Tournaments',
                                    'District Divisions'
                                ].map((item, i) => (
                                    <li key={i} className="flex items-center text-gray-800 font-medium">
                                        <span className="w-3 h-3 bg-gold rounded-none mr-3" />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
};

export default Academy;
