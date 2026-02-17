import React from 'react';
import { motion } from 'framer-motion';
import { Layout, Code2, BarChart3, ShieldEllipsis, ArrowRight } from 'lucide-react';

const services = [
    {
        title: "IT Consultancy",
        desc: "Strategic guidance to bridge the gap between business and technology.",
        icon: <Layout className="w-8 h-8" />,
        color: "from-blue-500 to-blue-700"
    },
    {
        title: "App Development",
        desc: "Custom web and mobile applications engineered for performance.",
        icon: <Code2 className="w-8 h-8" />,
        color: "from-purple-500 to-purple-700"
    },
    {
        title: "Data Analysis",
        desc: "Turn raw data into actionable insights with our expert analysis tools.",
        icon: <BarChart3 className="w-8 h-8" />,
        color: "from-pink-500 to-pink-700"
    },
    {
        title: "Database Security",
        desc: "Protecting your most valuable assets with enterprise-grade security.",
        icon: <ShieldEllipsis className="w-8 h-8" />,
        color: "from-cyan-500 to-cyan-700"
    }
];

const Services = () => {
    return (
        <section id="services" className="section-padding bg-slate-50/50 relative overflow-hidden">
            {/* Background Decor */}
            <div className="absolute top-0 left-0 w-full h-full opacity-[0.03] pointer-events-none">
                <svg width="100%" height="100%">
                    <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                        <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="1" />
                    </pattern>
                    <rect width="100%" height="100%" fill="url(#grid)" />
                </svg>
            </div>

            <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
                <div className="text-center max-w-3xl mx-auto mb-20">
                    <span className="text-secondary font-bold uppercase tracking-widest text-sm mb-4 block">Our Services</span>
                    <h2 className="text-4xl lg:text-5xl font-black text-dark mb-6">
                        We Solve IT Problems <br />
                        <span className="text-gradient">With Technology</span>
                    </h2>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ y: -10, scale: 1.03 }}
                            className="bg-white p-8 rounded-3xl border border-slate-100 shadow-soft hover:shadow-premium transition-all duration-300 group"
                        >
                            <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center text-white mb-8 shadow-lg transform group-hover:rotate-6 transition-transform`}>
                                {service.icon}
                            </div>
                            <h3 className="text-2xl font-bold text-dark mb-4 group-hover:text-secondary transition-colors">
                                {service.title}
                            </h3>
                            <p className="text-slate-500 mb-8 leading-relaxed">
                                {service.desc}
                            </p>
                            <button className="flex items-center gap-2 text-dark font-bold hover:text-secondary transition-colors group/btn">
                                Read More
                                <ArrowRight className="w-5 h-5 group-hover/btn:translate-x-2 transition-transform" />
                            </button>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
