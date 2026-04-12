import React from 'react';
import { motion } from 'framer-motion';
import { Play, CheckCircle2, Award, Users } from 'lucide-react';

const About = () => {
    return (
        <section id="about" className="section-padding bg-background">
            <div className="max-w-7xl mx-auto px-6 lg:px-12 grid lg:grid-cols-2 gap-20 items-center">
                {/* Left Column - Image */}
                <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="relative"
                >
                    <div className="relative z-10 rounded-[2.5rem] overflow-hidden shadow-2xl skew-y-1">
                        <img
                            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=1000"
                            alt="About Us"
                            className="w-full h-full object-cover aspect-square -skew-y-1 scale-110 hover:scale-105 transition-transform duration-700"
                        />
                    </div>

                    {/* Play Button Overlay */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
                        <button className="w-20 h-20 rounded-full bg-white/30 backdrop-blur-md border border-white/50 flex items-center justify-center text-white hover:scale-110 transition-transform group">
                            <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center text-secondary shadow-xl">
                                <Play className="fill-secondary w-6 h-6 ml-1" />
                            </div>
                        </button>
                    </div>

                    {/* Abstract Shape */}
                    <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-secondary rounded-2xl -z-10 animate-float"></div>
                </motion.div>

                {/* Right Column - Content */}
                <motion.div
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                >
                    <span className="text-secondary font-bold uppercase tracking-widest text-sm mb-4 block">ABOUT Cripcocode Artificial Intelligence Pvt Ltd</span>
                    <h2 className="text-4xl lg:text-5xl font-black text-dark mb-6 leading-tight">
                        Digital & AI-Driven <br />
                        <span className="text-gradient">Solutions</span>
                    </h2>
                    <p className="text-slate-600 mb-8 leading-relaxed text-lg">
                        Cripcocode Artificial Intelligence Pvt Ltd is a forward-thinking IT company providing Web Development, App Development, AI Solutions, Digital Marketing, Graphics Design, E-commerce, SEO and AEO Services. We help businesses build strong digital presence with innovative technology, creative strategy, and performance-focused solutions.
                    </p>

                    <div className="space-y-4 mb-10">
                        {[
                            "Custom Web & App Development",
                            "AI-Powered Smart Solutions",
                            "Result-Driven Digital Marketing",
                            "SEO & AEO Optimization",
                            "Creative Branding & Design"
                        ].map((item, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 10 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                className="flex items-center gap-3 text-dark font-semibold"
                            >
                                <div className="w-6 h-6 rounded-full bg-secondary/10 flex items-center justify-center text-secondary">
                                    <CheckCircle2 className="w-4 h-4" />
                                </div>
                                {item}
                            </motion.div>
                        ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-8 border-t border-slate-100 pt-8">
                        <button className="btn-primary">Explore More</button>
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center text-accent">
                                <Users className="w-6 h-6" />
                            </div>
                            <div>
                                <h4 className="text-xl font-black text-dark">6,561+</h4>
                                <p className="text-sm text-slate-500 font-medium">Happy Clients</p>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default About;
