import React from 'react';
import { motion } from 'framer-motion';

const brands = [
    "envato", "envato", "envato", "envato", "envato"
];

const Brands = () => {
    return (
        <div className="py-12 bg-white border-b border-slate-100">
            <div className="max-w-7xl mx-auto px-6 lg:px-12">
                <div className="flex flex-wrap justify-center items-center gap-12 lg:gap-24 opacity-30">
                    {brands.map((brand, i) => (
                        <motion.div
                            key={i}
                            whileHover={{ opacity: 1, scale: 1.1 }}
                            className="text-3xl font-black text-dark tracking-tighter cursor-pointer transition-all"
                        >
                            {brand}
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Brands;
