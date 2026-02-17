import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';

const testimonials = [
    {
        name: "Nathaniel Filip",
        role: "CEO, TechFlow",
        content: "The team at Infotek delivered beyond our expectations. Their IT architecture transformed our digital workflow in ways we didn't think were possible.",
        avatar: "https://i.pravatar.cc/150?u=1",
        rating: 5
    },
    {
        name: "Daria Rya",
        role: "Product Lead, Innovate",
        content: "Security was our main concern, and Infotek provided a robust solution that gives us peace of mind. Truly professional and highly skilled experts.",
        avatar: "https://i.pravatar.cc/150?u=2",
        rating: 5
    },
    {
        name: "Marcus Aurelius",
        role: "Director, Gladius Inc",
        content: "Working with these guys was a breeze. They handled everything from consultancy to final deployment with great attention to detail.",
        avatar: "https://i.pravatar.cc/150?u=3",
        rating: 4
    }
];

const Testimonials = () => {
    const [index, setIndex] = useState(0);

    const next = () => setIndex((prev) => (prev + 1) % testimonials.length);
    const prev = () => setIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

    return (
        <section id="testimonials" className="section-padding bg-dark relative overflow-hidden">
            {/* Background Decor */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-secondary/10 rounded-full blur-[120px] -mr-64 -mt-64"></div>

            <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
                <div className="text-center max-w-3xl mx-auto mb-20">
                    <span className="text-secondary font-bold uppercase tracking-widest text-sm mb-4 block">Testimonial</span>
                    <h2 className="text-4xl lg:text-5xl font-black text-white mb-6">
                        People Who Already <br />
                        <span className="text-gradient">Love Us</span>
                    </h2>
                </div>

                <div className="relative max-w-4xl mx-auto">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.9, x: 20 }}
                            animate={{ opacity: 1, scale: 1, x: 0 }}
                            exit={{ opacity: 0, scale: 0.9, x: -20 }}
                            transition={{ duration: 0.5 }}
                            className="glass-card bg-white/5 border-white/10 p-10 lg:p-16 rounded-[3rem] text-center"
                        >
                            <div className="w-20 h-20 rounded-full premium-gradient flex items-center justify-center text-white mx-auto mb-8 shadow-2xl relative">
                                <Quote className="w-10 h-10" fill="white" />
                            </div>

                            <div className="flex justify-center gap-1 mb-8">
                                {[...Array(testimonials[index].rating)].map((_, i) => (
                                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                                ))}
                            </div>

                            <p className="text-xl lg:text-2xl text-slate-300 italic leading-relaxed mb-10">
                                "{testimonials[index].content}"
                            </p>

                            <div className="flex flex-col items-center">
                                <img
                                    src={testimonials[index].avatar}
                                    alt={testimonials[index].name}
                                    className="w-16 h-16 rounded-full border-2 border-secondary p-1 mb-4"
                                />
                                <h4 className="text-xl font-black text-white">{testimonials[index].name}</h4>
                                <p className="text-sm text-secondary font-bold">{testimonials[index].role}</p>
                            </div>
                        </motion.div>
                    </AnimatePresence>

                    {/* Navigation Controls */}
                    <div className="flex justify-center gap-6 mt-12">
                        <button
                            onClick={prev}
                            className="w-14 h-14 rounded-full border-2 border-white/10 text-white flex items-center justify-center hover:bg-white hover:text-dark transition-all duration-300"
                        >
                            <ChevronLeft />
                        </button>
                        <button
                            onClick={next}
                            className="w-14 h-14 rounded-full border-2 border-white/10 text-white flex items-center justify-center hover:bg-white hover:text-dark transition-all duration-300"
                        >
                            <ChevronRight />
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
