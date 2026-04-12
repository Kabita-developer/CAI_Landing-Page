import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown } from 'lucide-react';
import { cn } from '../lib/utils';
import caiLogo from '../assets/ChatGPT Image Feb 10, 2026, 04_37_51 PM.png';

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const location = useLocation();
    const isHomePage = location.pathname === '/';

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const menuItems = [
        { name: 'Home', href: '/' },
        { name: 'About Us', href: isHomePage ? '#about' : '/#about', isAnchor: true },
        { name: 'Services', href: isHomePage ? '#services' : '/#services', isAnchor: true },
        { name: 'Pages', href: '#', hasDropdown: true },
        { name: 'Blog', href: isHomePage ? '#blog' : '/#blog', isAnchor: true },
        { name: 'Contact', href: '/contact' },
    ];

    return (
        <nav
            className={cn(
                'fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 lg:px-12',
                isScrolled
                    ? 'py-4 bg-white/80 backdrop-blur-md shadow-lg shadow-black/5'
                    : 'py-6 bg-transparent'
            )}
        >
            <div className="max-w-7xl mx-auto flex items-center justify-between">
                <Link to="/" className="flex items-center gap-3">
                    <img
                        src={caiLogo}
                        alt="CAI Logo"
                        className="h-16 w-auto transition-opacity duration-300 hover:opacity-80"
                    />
                    <div className="relative py-1">
                        <span className={cn(
                            "font-semibold tracking-wide transition-all duration-300",
                            isScrolled ? "text-dark" : "text-white"
                        )}>
                            Cripcocode
                        </span>
                        <span className="absolute bottom-0 h-0.5 premium-gradient animate-underline-expand"></span>
                    </div>
                </Link>

                {/* Desktop Menu */}
                <div className="hidden lg:flex items-center gap-8">
                    {menuItems.map((item) => (
                        <div key={item.name} className="relative group">
                            {item.isAnchor ? (
                                <a
                                    href={item.href}
                                    className={cn(
                                        'text-sm font-semibold flex items-center gap-1 transition-colors relative py-2',
                                        isScrolled ? 'text-text-main hover:text-secondary' : 'text-white/90 hover:text-white'
                                    )}
                                >
                                    {item.name}
                                    {item.hasDropdown && <ChevronDown className="w-4 h-4" />}
                                    <span className="absolute bottom-0 left-0 w-0 h-0.5 premium-gradient transition-all duration-300 group-hover:w-full"></span>
                                </a>
                            ) : (
                                <Link
                                    to={item.href}
                                    className={cn(
                                        'text-sm font-semibold flex items-center gap-1 transition-colors relative py-2',
                                        isScrolled ? 'text-text-main hover:text-secondary' : 'text-white/90 hover:text-white'
                                    )}
                                >
                                    {item.name}
                                    {item.hasDropdown && <ChevronDown className="w-4 h-4" />}
                                    <span className="absolute bottom-0 left-0 w-0 h-0.5 premium-gradient transition-all duration-300 group-hover:w-full"></span>
                                </Link>
                            )}
                        </div>
                    ))}
                </div>

                {/* Call to Action */}
                <div className="hidden lg:flex items-center gap-6">
                    <Link to="/contact" className="btn-primary flex items-center gap-2 group">
                        Get A Quote
                        <motion.span
                            animate={{ x: [0, 5, 0] }}
                            transition={{ repeat: Infinity, duration: 1.5 }}
                        >
                            →
                        </motion.span>
                    </Link>
                </div>

                {/* Mobile Menu Toggle */}
                <button
                    className={cn(
                        "lg:hidden p-2 rounded-lg",
                        isScrolled ? "text-dark" : "text-white"
                    )}
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                >
                    {isMobileMenuOpen ? <X /> : <Menu />}
                </button>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="lg:hidden absolute top-full left-0 right-0 bg-white border-t border-slate-100 overflow-hidden shadow-2xl"
                    >
                        <div className="flex flex-col p-6 gap-4">
                            {menuItems.map((item) => (
                                item.isAnchor ? (
                                    <a
                                        key={item.name}
                                        href={item.href}
                                        className="text-lg font-semibold text-text-main py-2 border-b border-slate-50 last:border-0"
                                        onClick={() => setIsMobileMenuOpen(false)}
                                    >
                                        {item.name}
                                    </a>
                                ) : (
                                    <Link
                                        key={item.name}
                                        to={item.href}
                                        className="text-lg font-semibold text-text-main py-2 border-b border-slate-50 last:border-0"
                                        onClick={() => setIsMobileMenuOpen(false)}
                                    >
                                        {item.name}
                                    </Link>
                                )
                            ))}
                            <Link to="/contact" onClick={() => setIsMobileMenuOpen(false)} className="btn-primary w-full mt-4 text-center">
                                Get A Quote
                            </Link>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
