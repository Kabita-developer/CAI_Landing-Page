import React from 'react';
import { motion } from 'framer-motion';
import { PhoneCall } from 'lucide-react';

const CTA = () => {
    return (
        <section className="relative overflow-hidden py-16">
            <div className="absolute inset-0 bg-gradient-to-r from-primary via-secondary to-accent animate-gradient-x"></div>

            <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
                <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-[2.5rem] p-8 lg:p-12 flex flex-col lg:flex-row items-center justify-between gap-8">
                    <div className="flex items-center gap-6">
                        <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center text-secondary shadow-xl animate-pulse">
                            <PhoneCall className="w-8 h-8" />
                        </div>
                        <div className="text-white">
                            <p className="text-sm font-semibold opacity-80 uppercase tracking-widest mb-1">Call Us Now</p>
                            <h3 className="text-2xl lg:text-3xl font-black">+91 8617318068</h3>
                        </div>
                    </div>

                    <div className="text-center lg:text-left flex-1 max-w-xl">
                        <h2 className="text-3xl lg:text-4xl font-black text-white leading-tight">
                            Stay Connected With <br />
                            Cutting Edge IT
                        </h2>
                    </div>

                    <div>
                        <button className="bg-white text-secondary px-10 py-4 rounded-full font-black hover:bg-dark hover:text-white transition-all duration-300 shadow-2xl flex items-center gap-2 group">
                            Take A Quote
                            <motion.span
                                animate={{ x: [0, 5, 0] }}
                                transition={{ repeat: Infinity, duration: 1.5 }}
                            >
                                →
                            </motion.span>
                        </button>
                    </div>
                </div>
            </div>

            <style jsx>{`
        @keyframes gradient-x {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .animate-gradient-x {
          background-size: 200% 200%;
          animation: gradient-x 15s ease infinite;
        }
      `}</style>
        </section>
    );
};

export default CTA;
