import React from 'react';
import { motion } from 'framer-motion';
import { FaMapMarkerAlt, FaEnvelope, FaPhone, FaInstagram } from 'react-icons/fa';

const Contact = () => {
    return (
        <section id="contact" className="py-20 bg-white text-black relative overflow-hidden">
            <div className="absolute inset-0 bg-gold/5 skew-y-3 transform origin-bottom-right pointer-events-none" />

            <div className="container mx-auto px-6 relative z-10">
                <div className="max-w-4xl mx-auto bg-white p-8 md:p-12 rounded-2xl border border-gray-200 shadow-2xl">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                        className="text-center mb-12"
                    >
                        <h2 className="text-4xl font-bold mb-4 text-black">Get in Touch</h2>
                        <p className="text-gray-600">Join the movement. Start your journey today.</p>
                    </motion.div>

                    <div className="grid md:grid-cols-2 gap-12">

                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.2 }}
                            viewport={{ once: true }}
                            className="space-y-6"
                        >
                            <div className="flex items-start">
                                <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-gold mr-4 shrink-0">
                                    <FaMapMarkerAlt />
                                </div>
                                <div>
                                    <h4 className="font-bold mb-1 text-black">Visit Us</h4>
                                    <p className="text-gray-600 text-sm">
                                        No.10/14, Second Floor, Thiruvalluvar Salai, JJ Nagar,<br />
                                        Mogappair East, Chennai – 600037
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-center">
                                <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-gold mr-4 shrink-0">
                                    <FaEnvelope />
                                </div>
                                <div>
                                    <h4 className="font-bold mb-1 text-black">Email Us</h4>
                                    <a href="mailto:fctamilions@gmail.com" className="text-gray-600 hover:text-gold transition-colors">fctamilions@gmail.com</a>
                                </div>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.4 }}
                            viewport={{ once: true }}
                            className="space-y-6"
                        >
                            <div className="flex items-center">
                                <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-gold mr-4 shrink-0">
                                    <FaPhone />
                                </div>
                                <div>
                                    <h4 className="font-bold mb-1 text-black">Call Us</h4>
                                    <p className="text-gray-600 hover:text-gold transition-colors">76393 97770 / 63854 41585</p>
                                </div>
                            </div>

                            <div className="flex items-center">
                                <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-gold mr-4 shrink-0">
                                    <FaInstagram />
                                </div>
                                <div>
                                    <h4 className="font-bold mb-1 text-black">Follow Us</h4>
                                    <a href="https://instagram.com/fctamilions" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-gold transition-colors">@fctamilions</a>
                                </div>
                            </div>
                        </motion.div>

                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
