import React from 'react';
import { Link } from 'react-scroll';

const Footer = () => {
    return (
        <footer className="bg-gray-100 border-t border-gray-300 text-gray-600 py-12 text-sm">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row justify-between items-center gap-6">

                    <div className="text-center md:text-left">
                        <h2 className="text-2xl font-bold text-black mb-2">FC TamiLionS</h2>
                        <p>Creating Pathways to Success in Football</p>
                    </div>

                    <div className="flex gap-6">
                        <Link to="hero" smooth={true} className="hover:text-gold cursor-pointer transition-colors text-black font-bold">Home</Link>
                        <Link to="about" smooth={true} className="hover:text-gold cursor-pointer transition-colors text-black font-bold">About</Link>
                        <Link to="academy" smooth={true} className="hover:text-gold cursor-pointer transition-colors text-black font-bold">Academy</Link>
                        <Link to="contact" smooth={true} className="hover:text-gold cursor-pointer transition-colors text-black font-bold">Contact</Link>
                    </div>

                    <div className="text-center md:text-right">
                        <p className="mb-1">© {new Date().getFullYear()} FC TamiLionS. All rights reserved.</p>
                        <p className="text-gray-500 text-xs">Designed with Excellence</p>
                    </div>

                </div>
            </div>
        </footer>
    );
};

export default Footer;
