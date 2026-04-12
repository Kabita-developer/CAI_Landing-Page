import React from 'react';
import { motion } from 'framer-motion';
import { MousePointerClick, ShieldCheck, Zap } from 'lucide-react';
import { Typewriter } from 'react-simple-typewriter';
import NetworkBackground from './NetworkBackground';

const TypingText = () => {
    const staticText = 'Empowering the Future with';
    const animatedText = 'Smart Technology';
    const typeSpeed = 100;

    return (
        <span>
            {staticText}
            <br />
            <span className="text-gradient">
                <Typewriter
                    words={[animatedText]}
                    loop={false}
                    typeSpeed={typeSpeed}
                    deleteSpeed={50}
                    delaySpeed={1000}
                    cursor
                    cursorStyle="|"
                    cursorBlinking
                    cursorColor="#ffffff"
                />
            </span>
        </span>
    );
};

const Hero = () => {
    return (
        <section className="relative min-h-screen pt-32 pb-20 overflow-hidden flex items-center bg-dark">
            {/* Animated Network Background */}
            <NetworkBackground />

            {/* Background Shapes */}
            <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-secondary/20 rounded-full blur-[120px] animate-pulse-soft"></div>
            <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-accent/20 rounded-full blur-[100px] animate-float"></div>

            <div className="max-w-7xl mx-auto px-6 lg:px-12 grid lg:grid-cols-2 gap-16 items-center relative z-10">
                {/* Left Column */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="text-white"
                >
                    <motion.span
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="inline-block px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-secondary font-bold text-sm mb-6"
                    >
                        Best IT Company
                    </motion.span>

                    <h1 className="text-4xl lg:text-6xl font-black mb-6 leading-[1.1]">
                        <TypingText />
                    </h1>

                    <p className="text-slate-400 text-lg mb-10 max-w-xl leading-relaxed">
                        Consistently delivering innovative technology solutions to help your business grow. We solve complex problems with modern IT architecture and design.
                    </p>

                    <div className="flex flex-wrap gap-4">
                        <button className="btn-primary">Explore More</button>
                        <button className="btn-outline border-white/20 text-white hover:bg-white hover:text-dark">Contact Us</button>
                    </div>
                </motion.div>

                {/* Right Column */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="relative"
                >
                    {/* Main Image Container */}
                    <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-secondary/20 group">
                        <div className="absolute inset-0 bg-blue-900/40 mix-blend-multiply group-hover:bg-blue-900/20 transition-all duration-500"></div>
                        <img
                            src="https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?auto=format&fit=crop&q=80&w=1000"
                            alt="IT Solution Business"
                            className="w-full h-full object-cover aspect-[4/5] lg:aspect-auto"
                        />
                    </div>

                    {/* Floating Cards */}
                    <motion.div
                        animate={{ y: [0, -15, 0] }}
                        transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                        className="absolute top-10 -left-8 lg:-left-12 glass-card p-4 rounded-2xl flex items-center gap-4 animate-float"
                    >
                        <div className="w-12 h-12 rounded-xl premium-gradient flex items-center justify-center text-white">
                            <ShieldCheck className="w-6 h-6" />
                        </div>
                        <div>
                            <p className="text-xs text-slate-500 font-bold uppercase">Security</p>
                            <p className="text-dark font-bold">100% Protection</p>
                        </div>
                    </motion.div>

                    <motion.div
                        animate={{ y: [0, 15, 0] }}
                        transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
                        className="absolute bottom-20 -right-8 lg:-right-12 glass-card p-4 rounded-2xl flex items-center gap-4"
                    >
                        <div className="w-12 h-12 rounded-xl bg-orange-500 flex items-center justify-center text-white">
                            <Zap className="w-6 h-6" />
                        </div>
                        <div>
                            <p className="text-xs text-slate-500 font-bold uppercase">Speed</p>
                            <p className="text-dark font-bold">Ultra Fast Server</p>
                        </div>
                    </motion.div>
                </motion.div>
            </div>

            {/* Wave Divider */}
            <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0]">
                <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-full h-[60px] lg:h-[100px] fill-background">
                    <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C57.21,103.6,114.45,110.1,172.56,101,228.45,92.31,273.43,65.29,321.39,56.44Z"></path>
                </svg>
            </div>
        </section>
    );
};

export default Hero;
