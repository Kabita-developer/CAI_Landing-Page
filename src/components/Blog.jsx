import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, User, ArrowRight } from 'lucide-react';

const blogs = [
    {
        title: "Optimizing Your IT Infrastructure For Max Growth",
        category: "IT Design",
        date: "March 15, 2024",
        author: "Admin",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800"
    },
    {
        title: "The Future of Cloud Security Trends in 2024",
        category: "Security",
        date: "March 12, 2024",
        author: "Admin",
        image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800"
    },
    {
        title: "How Data Analytics is Changing The Game",
        category: "Data Science",
        date: "March 10, 2024",
        author: "Admin",
        image: "https://images.unsplash.com/photo-1504868584819-f8eec596a77e?auto=format&fit=crop&q=80&w=800"
    }
];

const Blog = () => {
    return (
        <section id="blog" className="section-padding bg-white">
            <div className="max-w-7xl mx-auto px-6 lg:px-12">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
                    <div className="max-w-2xl">
                        <span className="text-secondary font-bold uppercase tracking-widest text-sm mb-4 block">Latest News</span>
                        <h2 className="text-4xl lg:text-5xl font-black text-dark mb-4">
                            Checkout Our Latest <br />
                            <span className="text-gradient">News & Articles</span>
                        </h2>
                    </div>
                    <button className="btn-outline">View All Blog</button>
                </div>

                <div className="grid md:grid-cols-3 gap-10">
                    {blogs.map((blog, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="group cursor-pointer"
                        >
                            <div className="relative aspect-[16/10] rounded-[2rem] overflow-hidden mb-8 shadow-soft">
                                <img
                                    src={blog.image}
                                    alt={blog.title}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                <div className="absolute top-6 left-6 px-4 py-1.5 rounded-full bg-secondary text-white text-xs font-bold uppercase tracking-widest">
                                    {blog.category}
                                </div>
                            </div>

                            <div className="flex items-center gap-6 mb-4 text-slate-500 text-sm font-semibold">
                                <div className="flex items-center gap-2">
                                    <Calendar className="w-4 h-4 text-secondary" />
                                    {blog.date}
                                </div>
                                <div className="flex items-center gap-2">
                                    <User className="w-4 h-4 text-secondary" />
                                    {blog.author}
                                </div>
                            </div>

                            <h3 className="text-2xl font-black text-dark mb-6 leading-tight group-hover:text-secondary transition-colors relative inline-block">
                                {blog.title}
                                <span className="absolute bottom-0 left-0 w-0 h-0.5 premium-gradient group-hover:w-full transition-all duration-300"></span>
                            </h3>

                            <button className="flex items-center gap-2 text-dark font-bold hover:text-secondary transition-colors group-hover:gap-4 duration-300">
                                Read More
                                <ArrowRight className="w-5 h-5" />
                            </button>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Blog;
