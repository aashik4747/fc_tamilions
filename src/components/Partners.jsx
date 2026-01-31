import React from 'react';
import { motion } from 'framer-motion';

const partners = [
    'Nazareth College',
    'Nazareth Matriculation School',
    'Nazareth Academy CBSE',
    'ICF Silver Jubilee School',
    'Biinnggo Sports',
    'Don Bosco School Ground'
];

const Partners = () => {
    return (
        <section id="partners" className="py-20 bg-gray-50 border-t border-gray-200">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="text-center mb-12"
                >
                    <h2 className="text-3xl md:text-4xl font-bold mb-4 text-black">Our Trusted Partners</h2>
                    <div className="h-2 w-24 bg-gold mx-auto" />
                </motion.div>

                <div className="flex flex-wrap justify-center gap-8 md:gap-12 opacity-80">
                    {partners.map((partner, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            viewport={{ once: true }}
                            className="text-xl md:text-2xl font-bold text-gray-500 hover:text-black transition-colors cursor-default"
                        >
                            {partner}
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Partners;
