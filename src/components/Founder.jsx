import React from 'react';
import { motion } from 'framer-motion';

const Founder = () => {
    return (
        <section id="founder" className="py-24 bg-white relative overflow-hidden">
            <div className="container mx-auto px-6 flex flex-col md:flex-row items-center gap-12">

                {/* Text Content */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="flex-1 z-10"
                >
                    <div className="inline-block px-4 py-1 mb-4 border border-gold rounded-full bg-gold/10 text-gold text-sm uppercase tracking-wider font-bold">
                        The Visionary
                    </div>
                    <h2 className="text-4xl md:text-6xl font-black mb-2 text-black uppercase italic">
                        Rajarajan <span className="text-gold">Srinivasan</span>
                    </h2>
                    <h3 className="text-xl md:text-2xl text-gray-600 mb-6 font-semibold">
                        AIFF ‘C’ Licensed Coach | MBA
                    </h3>

                    <div className="space-y-6 text-gray-700 text-lg">
                        <p className="border-l-4 border-black pl-4 py-1">
                            Former <strong className="text-black">Indian Bank & National Football Player</strong>
                        </p>
                        <p>
                            With a career built on discipline and passion, Rajarajan Srinivasan established FC TamiLionS to bridge the gap between raw talent and professional success. His experience at the national level provides the Academy with a roadmap for developing the next generation of Indian football stars.
                        </p>
                    </div>
                </motion.div>

                {/* Image Placeholder / Visual */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="flex-1 relative"
                >
                    {/* Abstract geometric frame */}
                    <div className="relative w-full aspect-[4/5] max-w-md mx-auto">
                        <div className="absolute inset-0 border-2 border-gold rounded-lg transform rotate-3 z-0"></div>
                        <div className="relative w-full h-full bg-gray-100 rounded-lg overflow-hidden flex items-center justify-center border border-gray-300 shadow-xl z-10">
                            <div className="text-center p-8">
                                <div className="w-32 h-32 bg-white rounded-full mx-auto mb-6 flex items-center justify-center border-4 border-gold text-6xl">
                                    👑
                                </div>
                                <p className="text-sm text-gray-500 uppercase tracking-widest font-bold">Founder Profile</p>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Founder;
