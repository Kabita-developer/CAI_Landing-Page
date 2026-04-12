import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Plus } from 'lucide-react';

const projects = [
    {
        title: "Backup & Recovery",
        category: "Security",
        image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=100&w=1600&h=1200",
    },
    {
        title: "Data Analysis",
        category: "Cloud",
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800",
    },
    {
        title: "Cloud Computing",
        category: "Network",
        image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800",
    }
];

const Projects = () => {
    return (
        <section id="projects" className="section-padding bg-background">
            <div className="max-w-7xl mx-auto px-6 lg:px-12">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
                    <div className="max-w-2xl">
                        <span className="text-secondary font-bold uppercase tracking-widest text-sm mb-4 block">Our Projects</span>
                        <h2 className="text-4xl lg:text-5xl font-black text-dark mb-4">
                            Our Latest Incredible <br />
                            <span className="text-gradient">Client's Projects</span>
                        </h2>
                    </div>
                    <button className="btn-primary">View All Projects</button>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="group relative h-[450px] rounded-3xl overflow-hidden cursor-pointer shadow-xl"
                        >
                            {/* Image */}
                            <img
                                src={project.image}
                                alt={project.title}
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                            />

                            {/* Gradient Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-dark/90 via-dark/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500"></div>

                            {/* Content Overlay */}
                            <div className="absolute inset-0 p-8 flex flex-col justify-end">
                                <motion.div
                                    initial={{ y: 20, opacity: 0 }}
                                    whileInView={{ y: 0, opacity: 1 }}
                                    transition={{ delay: 0.2 }}
                                    className="translate-y-4 group-hover:translate-y-0 transition-transform duration-500"
                                >
                                    <p className="text-secondary font-bold text-sm uppercase mb-2">{project.category}</p>
                                    <h3 className="text-2xl font-black text-white mb-6">{project.title}</h3>

                                    <div className="flex items-center justify-between">
                                        <button className="w-12 h-12 rounded-full premium-gradient flex items-center justify-center text-white scale-0 group-hover:scale-100 transition-transform duration-500 delay-100">
                                            <Plus className="w-6 h-6" />
                                        </button>
                                        <div className="h-[2px] w-0 group-hover:w-full bg-secondary/50 transition-all duration-700 ml-4"></div>
                                    </div>
                                </motion.div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
