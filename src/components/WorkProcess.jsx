import React from 'react';
import { motion } from 'framer-motion';
import { MousePointer2, Settings, Users2, Rocket } from 'lucide-react';

const steps = [
    {
        id: 1,
        title: "Choose A Service",
        desc: "In a free consultation we'll discover which services best fit.",
        icon: <MousePointer2 className="w-6 h-6" />,
    },
    {
        id: 2,
        title: "Define Requirements",
        desc: "We work with you to understand exactly what you need.",
        icon: <Settings className="w-6 h-6" />,
    },
    {
        id: 3,
        title: "Request A Meeting",
        desc: "Schedule a session with our developers and planners.",
        icon: <Users2 className="w-6 h-6" />,
    },
    {
        id: 4,
        title: "Final Solution",
        desc: "Delivery of the final product with full support.",
        icon: <Rocket className="w-6 h-6" />,
    },
];

const WorkProcess = () => {
    return (
        <section className="section-padding bg-white relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 lg:px-12">
                <div className="text-center max-w-3xl mx-auto mb-20">
                    <span className="text-secondary font-bold uppercase tracking-widest text-sm mb-4 block">How It Works</span>
                    <h2 className="text-4xl lg:text-5xl font-black text-dark mb-6">
                        Standard Work Process
                    </h2>
                </div>

                <div className="relative">
                    {/* Connecting Line (Desktop) */}
                    <div className="hidden lg:block absolute top-[45px] left-[10%] right-[10%] h-[2px] bg-slate-100 -z-0">
                        <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: '100%' }}
                            viewport={{ once: true }}
                            transition={{ duration: 2, ease: "easeInOut" }}
                            className="h-full premium-gradient"
                        ></motion.div>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 relative z-10">
                        {steps.map((step, index) => (
                            <motion.div
                                key={step.id}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.2 }}
                                className="text-center group"
                            >
                                <div className="relative mb-8 inline-block">
                                    <motion.div
                                        whileHover={{ scale: 1.1 }}
                                        className="w-24 h-24 rounded-full bg-white border-2 border-slate-100 flex items-center justify-center text-secondary shadow-xl relative z-10 group-hover:border-secondary transition-colors"
                                    >
                                        {step.icon}
                                    </motion.div>
                                    <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full premium-gradient text-white text-xs font-bold flex items-center justify-center shadow-lg border-2 border-white">
                                        {step.id}
                                    </div>
                                    {/* Pulse Effect */}
                                    <div className="absolute inset-0 rounded-full premium-gradient opacity-20 scale-125 animate-ping -z-0 group-hover:opacity-40 transition-opacity"></div>
                                </div>
                                <h3 className="text-xl font-bold text-dark mb-4 group-hover:text-secondary transition-colors">
                                    {step.title}
                                </h3>
                                <p className="text-slate-500 text-sm leading-relaxed px-4">
                                    {step.desc}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default WorkProcess;
