import React from 'react';

const ScrollingText = () => {
    return (
        <div className="bg-white py-12 overflow-hidden border-y border-slate-100">
            <div className="flex whitespace-nowrap animate-scroll">
                {[...Array(10)].map((_, i) => (
                    <div key={i} className="flex items-center gap-8 px-8">
                        <span className="text-4xl lg:text-5xl font-black text-dark/10 tracking-widest uppercase">Cyber Security</span>
                        <span className="text-secondary text-2xl">★</span>
                        <span className="text-4xl lg:text-5xl font-black text-dark tracking-widest uppercase">IT Solution</span>
                        <span className="text-secondary text-2xl">★</span>
                        <span className="text-4xl lg:text-5xl font-black text-dark/10 tracking-widest uppercase">Technology</span>
                        <span className="text-secondary text-2xl">★</span>
                    </div>
                ))}
            </div>

            <style jsx>{`
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-scroll {
          animation: scroll 30s linear infinite;
        }
      `}</style>
        </div>
    );
};

export default ScrollingText;
