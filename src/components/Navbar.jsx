import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-scroll';
import { FaBars, FaTimes } from 'react-icons/fa';

const navLinks = [
    { name: 'Home', to: 'hero' },
    { name: 'About Us', to: 'about' },
    { name: 'Founder', to: 'founder' },
    { name: 'Coaching Team', to: 'coaching' },
    { name: 'Academy & Leagues', to: 'academy' },
    { name: 'Achievements', to: 'achievements' },
    { name: 'Offerings', to: 'offerings' },
    { name: 'Partners', to: 'partners' },
    { name: 'Contact', to: 'contact' },
];

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'py-4 bg-black/90 backdrop-blur-md border-b border-gold/20' : 'py-6 bg-gradient-to-b from-black/80 to-transparent'}`}>
            <div className="container mx-auto px-6 flex justify-between items-center">
                {/* Logo */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="flex items-center gap-3 cursor-pointer"
                >
                    <img src="/logo.jpg" alt="Logo" className="h-10 md:h-12 w-auto object-contain rounded-full border border-gold/30" />
                    <div className="text-2xl font-black text-white uppercase tracking-tighter filter drop-shadow-md">
                        <span className="text-gold">FC</span> TamiLionS
                    </div>
                </motion.div>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center gap-6 xl:gap-8">
                    {navLinks.map((link, index) => (
                        <motion.div
                            key={link.name}
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 + index * 0.1, duration: 0.5, ease: "easeOut" }}
                        >
                            <Link
                                to={link.to}
                                smooth={true}
                                duration={800}
                                offset={-80}
                                className="text-gray-300 hover:text-gold cursor-pointer text-xs lg:text-sm font-bold transition-all duration-300 uppercase tracking-widest relative group py-2 whitespace-nowrap"
                            >
                                {link.name}
                                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gold transition-all duration-300 ease-out group-hover:w-full"></span>
                            </Link>
                        </motion.div>
                    ))}
                </div>

                {/* Secondary Logo (Right) */}
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="hidden md:block" // Show only on desktop for now, or remove hidden if needed on mobile
                >
                    <img src="/logo.jpg" alt="TamiLionS Logo" className="h-12 w-auto object-contain rounded-full border-2 border-gold/50" />
                </motion.div>

                {/* Mobile Toggle */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="md:hidden text-white text-2xl cursor-pointer hover:text-gold transition-colors"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? <FaTimes /> : <FaBars />}
                </motion.div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: '100vh' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.4, ease: "easeInOut" }}
                        className="md:hidden fixed inset-0 bg-black/95 backdrop-blur-xl z-40 flex flex-col items-center justify-center"
                    >
                        <div className="flex flex-col items-center gap-8">
                            {navLinks.map((link, index) => (
                                <motion.div
                                    key={link.name}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.2 + index * 0.1 }}
                                >
                                    <Link
                                        to={link.to}
                                        smooth={true}
                                        duration={800}
                                        onClick={() => setIsOpen(false)}
                                        className="text-white hover:text-gold text-2xl font-black uppercase tracking-widest transition-colors"
                                    >
                                        {link.name}
                                    </Link>
                                </motion.div>
                            ))}
                        </div>

                        <div className="absolute bottom-10">
                            <div className="w-12 h-1 bg-gold rounded-full opacity-50"></div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
