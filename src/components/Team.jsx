import React from 'react';
import { motion } from 'framer-motion';
import { Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

const team = [
    {
        name: "Cameron Williamson",
        role: "Founder & CEO",
        image: "https://images.unsplash.com/photo-1519085185750-740717273a21?auto=format&fit=crop&q=80&w=400"
    },
    {
        name: "Leslie Alexander",
        role: "IT Consultant",
        image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400"
    },
    {
        name: "Darrell Steward",
        role: "Product Manager",
        image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=400"
    },
    {
        name: "Bessie Cooper",
        role: "Security Expert",
        image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=400"
    }
];

const Team = () => {
    return (
        <section id="team" className="section-padding bg-slate-50">
            <div className="max-w-7xl mx-auto px-6 lg:px-12">
                <div className="text-center max-w-3xl mx-auto mb-20">
                    <span className="text-secondary font-bold uppercase tracking-widest text-sm mb-4 block">Our Team</span>
                    <h2 className="text-4xl lg:text-5xl font-black text-dark mb-6">
                        Our Dedicated Team <br />
                        <span className="text-gradient">Members</span>
                    </h2>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {team.map((member, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-white rounded-[2rem] p-4 shadow-soft hover:shadow-premium transition-all duration-500 group"
                        >
                            <div className="relative aspect-[4/5] rounded-[1.5rem] overflow-hidden mb-6">
                                <img
                                    src={member.image}
                                    alt={member.name}
                                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110"
                                />

                                {/* Social Icons Overlay */}
                                <div className="absolute inset-0 flex items-center justify-center gap-3 bg-primary/20 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                                    {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                                        <motion.button
                                            key={i}
                                            whileHover={{ scale: 1.2, y: -5 }}
                                            className="w-10 h-10 rounded-full bg-white text-secondary flex items-center justify-center hover:bg-secondary hover:text-white transition-colors"
                                        >
                                            <Icon className="w-5 h-5" />
                                        </motion.button>
                                    ))}
                                </div>
                            </div>

                            <div className="text-center pb-4">
                                <h3 className="text-xl font-black text-dark mb-1 group-hover:text-secondary transition-colors">
                                    {member.name}
                                </h3>
                                <p className="text-sm text-slate-500 font-semibold">{member.role}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Team;
