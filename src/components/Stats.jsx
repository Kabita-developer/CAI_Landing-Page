import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView, useSpring, useTransform } from 'framer-motion';

const Counter = ({ value, label }) => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true });

    const spring = useSpring(0, {
        mass: 1,
        tension: 20,
        friction: 10,
    });

    const displayValue = useTransform(spring, (current) =>
        Math.round(current).toLocaleString() + "+"
    );

    useEffect(() => {
        if (isInView) {
            spring.set(parseInt(value.replace(/,/g, '')));
        }
    }, [isInView, spring, value]);

    return (
        <div ref={ref} className="text-center">
            <motion.h2 className="text-5xl lg:text-6xl font-black text-white mb-4 drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]">
                {displayValue}
            </motion.h2>
            <p className="text-slate-400 font-semibold uppercase tracking-widest text-sm">
                {label}
            </p>
        </div>
    );
};

const Stats = () => {
    const stats = [
        { value: "6,561", label: "Happy Clients" },
        { value: "600", label: "Finished Projects" },
        { value: "250", label: "Skilled Experts" },
        { value: "1,001", label: "Media Posts" }
    ];

    return (
        <section className="relative py-24 bg-dark overflow-hidden">
            {/* Background Glows */}
            <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 bg-secondary/10 rounded-full blur-[100px]"></div>
            <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-96 h-96 bg-accent/10 rounded-full blur-[100px]"></div>

            <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
                    {stats.map((stat, index) => (
                        <Counter key={index} value={stat.value} label={stat.label} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Stats;
