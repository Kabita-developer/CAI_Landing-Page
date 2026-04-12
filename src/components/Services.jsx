import React from 'react';
import { motion } from 'framer-motion';
import { Brain, Smartphone, Code2, Megaphone, ShoppingCart, Palette, TrendingUp, ArrowRight } from 'lucide-react';
import digitalMarketingBg from '../assets/digital-marketing-bg.mp4';
import aiSolutionsBg from '../assets/ai-solutions-bg.mp4';
import webDevBg from '../assets/web-development-bg.mp4';
import appDevBg from '../assets/app-development-bg.mp4';
import ecommerceBg from '../assets/ecommerce-bg.mp4';
import graphicsDesignBg from '../assets/graphics-design-bg.mp4';
import graphicsBg from '../assets/graphics-bg.mp4';
import seoAeoBg from '../assets/seo-aeo-bg.mp4';
import ecommerceAnalyticsBg from '../assets/ecommerce-analytics-bg.mp4';
import socialMediaBg from '../assets/social-media-growth-bg.mp4';

const services = [
    {
        title: "AI Solutions",
        desc: "Smart AI automation and machine learning solutions.",
        icon: <Brain className="w-8 h-8" />,
        color: "from-blue-500 to-blue-700",
        video: aiSolutionsBg
    },
    {
        title: "App Development",
        desc: "High-performance Android and iOS apps with seamless user experience.",
        icon: <Smartphone className="w-8 h-8" />,
        color: "from-purple-500 to-purple-700",
        video: appDevBg
    },
    {
        title: "Web Development",
        desc: "We build fast, secure, and scalable websites tailored to your business.",
        icon: <Code2 className="w-8 h-8" />,
        color: "from-pink-500 to-pink-700",
        video: webDevBg
    },
    {
        title: "Digital Marketing",
        desc: "Social media, paid ads, and branding strategies that drive growth.",
        icon: <Megaphone className="w-8 h-8" />,
        color: "from-cyan-500 to-cyan-700",
        video: digitalMarketingBg
    },
    {
        title: "E-commerce Development",
        desc: "Secure and scalable eCommerce solutions with seamless payment integration.",
        icon: <ShoppingCart className="w-8 h-8" />,
        color: "from-red-500 to-red-700",
        video: ecommerceAnalyticsBg
    },
    {
        title: "Graphics Design",
        desc: "Logo design and visual branding for a strong identity.",
        icon: <Palette className="w-8 h-8" />,
        color: "from-green-500 to-green-700",
        video: graphicsBg
    },
    {
        title: "SEO & AEO Services",
        desc: "SEO and AEO solutions to rank higher and drive organic traffic.",
        icon: <TrendingUp className="w-8 h-8" />,
        color: "from-teal-500 to-teal-700",
        video: socialMediaBg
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
                            className="relative bg-white p-8 rounded-3xl border border-slate-100 shadow-soft hover:shadow-premium transition-all duration-300 group overflow-hidden"
                        >
                            {service.video && (
                                <video
                                    autoPlay
                                    loop
                                    muted
                                    playsInline
                                    className="absolute inset-0 w-full h-full object-cover"
                                >
                                    <source src={service.video} type="video/mp4" />
                                </video>
                            )}

                            <div className="relative z-10">
                                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center text-white mb-8 shadow-lg transform group-hover:rotate-6 transition-transform`}>
                                    {service.icon}
                                </div>
                                <h3 className={`text-2xl font-bold mb-4 transition-colors ${service.darkText ? 'text-dark' : (service.video ? 'text-white' : 'text-dark group-hover:text-secondary')}`}>
                                    {service.title}
                                </h3>
                                <p className={`mb-8 leading-relaxed transition-colors ${service.darkText ? 'text-slate-800' : (service.video ? 'text-white/90' : 'text-slate-500')}`}>
                                    {service.desc}
                                </p>
                                <button className={`flex items-center gap-2 font-bold transition-colors group/btn ${service.darkText ? 'text-dark hover:text-secondary' : (service.video ? 'text-white hover:text-white/80' : 'text-dark hover:text-secondary')}`}>
                                    Read More
                                    <ArrowRight className="w-5 h-5 group-hover/btn:translate-x-2 transition-transform" />
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;

