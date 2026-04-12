import React from 'react';
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin, Send } from 'lucide-react';
import caiLogo from '../assets/ChatGPT Image Feb 10, 2026, 04_37_51 PM.png';

const Footer = () => {
    return (
        <footer className="bg-dark pt-24 pb-12 border-t border-white/5 relative overflow-hidden">
            {/* Decorative Glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[1px] bg-gradient-to-r from-transparent via-secondary to-transparent"></div>

            <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
                    {/* About Column */}
                    <div className="space-y-8">
                        <div className="flex items-center gap-3">
                            <img
                                src={caiLogo}
                                alt="CAI Logo"
                                className="h-12 w-auto"
                            />
                            <span className="text-white font-semibold text-lg tracking-wide capitalize">
                                cripcocode artificial intelligence pvt ltd
                            </span>
                        </div>
                        <p className="text-slate-400 leading-relaxed">
                            We provide cutting-edge IT solutions for modern businesses. From consultancy to development, we've got you covered.
                        </p>
                        <div className="flex gap-4">
                            {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                                <a key={i} href="#" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-secondary hover:border-secondary transition-all">
                                    <Icon className="w-5 h-5" />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-xl font-black text-white mb-8 border-l-4 border-secondary pl-4">Quick Links</h4>
                        <ul className="space-y-4">
                            {["About Us", "Our Services", "Latest Projects", "Team Members", "Pricing Plan"].map((link, i) => (
                                <li key={i}>
                                    <a href="#" className="text-slate-400 hover:text-white hover:translate-x-2 transition-all inline-block">
                                        {link}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Services */}
                    <div>
                        <h4 className="text-xl font-black text-white mb-8 border-l-4 border-secondary pl-4">IT Services</h4>
                        <ul className="space-y-4">
                            {["IT Consultancy", "App Development", "Data Analysis", "Cyber Security", "Cloud Solutions"].map((service, i) => (
                                <li key={i}>
                                    <a href="#" className="text-slate-400 hover:text-white hover:translate-x-2 transition-all inline-block">
                                        {service}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="text-xl font-black text-white mb-8 border-l-4 border-secondary pl-4">Contact Info</h4>
                        <div className="space-y-6">
                            <div className="flex gap-4">
                                <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-secondary shrink-0">
                                    <MapPin className="w-6 h-6" />
                                </div>
                                <div>
                                    <p className="text-sm text-slate-500 font-bold uppercase mb-1">Office Address</p>
                                    <p className="text-white">74/2 Incinerator Road, Lp 81/5/1/1, Dum Dum Cant, Nagerbazar, Kolkata, West Bengal, India, 700028</p>
                                </div>
                            </div>
                            <div className="flex gap-4">
                                <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-secondary shrink-0">
                                    <Phone className="w-6 h-6" />
                                </div>
                                <div>
                                    <p className="text-sm text-slate-500 font-bold uppercase mb-1">Call Us</p>
                                    <p className="text-white">+91 8617318068</p>
                                </div>
                            </div>
                            <div className="mt-8">
                                <div className="relative">
                                    <input
                                        type="email"
                                        placeholder="Email Address"
                                        className="w-full bg-white/5 border border-white/10 rounded-full px-6 py-4 text-white focus:outline-none focus:border-secondary transition-colors"
                                    />
                                    <button className="absolute right-2 top-2 w-10 h-10 rounded-full premium-gradient flex items-center justify-center text-white hover:scale-110 transition-transform">
                                        <Send className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
                    <p className="text-slate-500 text-sm">
                        © 2024 <span className="text-white font-bold">CAI</span>. All rights reserved.
                    </p>
                    <div className="flex gap-8 text-sm font-semibold">
                        <a href="#" className="text-slate-500 hover:text-white transition-colors">Privacy Policy</a>
                        <a href="#" className="text-slate-500 hover:text-white transition-colors">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
