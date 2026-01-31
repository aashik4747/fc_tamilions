import React, { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
    const containerRef = useRef(null);
    const videoRef = useRef(null);

    // Parallax effect using Framer Motion
    const { scrollY } = useScroll();
    const yBackend = useTransform(scrollY, [0, 500], [0, 200]);
    const opacityText = useTransform(scrollY, [0, 300], [1, 0]);

    return (
        <section id="hero" className="relative h-screen flex items-center justify-center overflow-hidden bg-white" ref={containerRef}>
            {/* Background (Clean Light) */}
            <motion.div
                style={{ y: yBackend }}
                className="absolute inset-0 z-0 bg-gray-100 opacity-50"
            />

            {/* Subtle Grid Pattern (Sports Technical feel) */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.05)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none z-0"></div>

            <div className="container relative z-10 text-center px-4">
                <motion.h1
                    initial={{ opacity: 0, scale: 0.9, y: 50 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="text-6xl md:text-9xl font-black mb-4 tracking-tighter text-black uppercase"
                >
                    FC <span className="text-gold">TamiLionS</span>
                </motion.h1>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5, duration: 0.8 }}
                    className="h-2 w-48 bg-gold mx-auto mb-10"
                />

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.8, duration: 1 }}
                    style={{ opacity: opacityText }}
                    className="text-2xl md:text-3xl text-gray-800 font-bold tracking-wide mb-4"
                >
                    Creating Pathways to Success in <span className="text-gold">Football</span>
                </motion.p>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.0, duration: 1 }}
                    style={{ opacity: opacityText }}
                    className="text-sm md:text-base text-gray-600 uppercase tracking-[0.3em] mb-12"
                >
                    Promoting football excellence across Tamil Nadu since 2021
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.2 }}
                    className="flex flex-col md:flex-row gap-6 justify-center"
                >
                    <button className="px-10 py-5 bg-gold text-black font-black uppercase tracking-widest hover:bg-black hover:text-white transition-all duration-300 border-2 border-gold shadow-lg">
                        Join the Academy
                    </button>

                    <button className="px-10 py-5 border-2 border-black text-black font-bold uppercase tracking-widest hover:bg-black hover:text-white transition-all duration-300">
                        Explore Our Vision
                    </button>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
