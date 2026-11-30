import React, { useState, useEffect } from 'react';
import { Link } from '@inertiajs/react';

export default function Navbar() {
    // --- Navigation Items Configuration ---
    const navItems = [
        { id: 'home', label: 'Home', hash: '#home' },
        { id: 'about', label: 'About', hash: '#about' },
        { id: 'skills', label: 'Skills', hash: '#skills' },
        { id: 'resume', label: 'Resume', hash: '#resume' },
        { id: 'projects', label: 'Projects', hash: '#projects' },
        { id: 'contact', label: 'Contact', hash: '#contact' },
    ];

    // --- Active Section State & Scroll Spy ---
    const [activeSection, setActiveSection] = useState('home');
    const sections = ['home', 'about', 'skills', 'resume', 'projects', 'contact'];

    useEffect(() => {
        const handleScroll = () => {
            const scrollPosition = window.scrollY + 150;

            sections.forEach((sectionId) => {
                const element = document.getElementById(sectionId);
                if (element) {
                    const top = element.offsetTop;
                    const height = element.offsetHeight;

                    if (scrollPosition >= top && scrollPosition < top + height) {
                        setActiveSection(sectionId);
                    }
                }
            });
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // --- Dark / Light Theme Toggle ---
    const [isDark, setIsDark] = useState(() => {
        if (typeof window !== 'undefined') {
            return localStorage.getItem('theme') === 'dark';
        }
        return false;
    });

    useEffect(() => {
        if (isDark) {
            document.documentElement.classList.add('dark');
            localStorage.setItem('theme', 'dark');
        } else {
            document.documentElement.classList.remove('dark');
            localStorage.setItem('theme', 'light');
        }
    }, [isDark]);

    const handleThemeToggle = () => {
        setIsDark(prev => !prev);
    };

    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    return (
        <nav className="fixed top-0 left-0 right-0 w-full z-50 glass-panel border-b border-slate-200/60 dark:border-slate-800/60">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between">
                <Link href="/#home" className="group relative py-2.5 px-3 inline-flex items-center">
                    <div className="absolute inset-0 bg-gradient-to-r from-sky-500/10 via-indigo-500/10 to-purple-500/10 rounded-xl blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                    <span
                        className="relative text-3xl sm:text-4xl font-extrabold tracking-wide font-['Brush_Script_MT',cursive,serif] select-none transform transition-transform duration-300 group-hover:scale-105"
                        style={{
                            background: 'linear-gradient(270deg, #38bdf8, #818cf8, #c084fc, #38bdf8)',
                            backgroundSize: '300% 300%',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            animation: 'gradientShift 6s ease infinite'
                        }}
                    >
                        Amr
                        <span className="inline-block text-sky-400 animate-bounce ml-0.5" style={{ WebkitTextFillColor: '#38bdf8' }}>.</span>
                    </span>

                    <span className="absolute bottom-1 left-3 right-3 h-0.5 bg-gradient-to-r from-sky-400 via-indigo-500 to-purple-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left rounded-full shadow-sm shadow-sky-500/50"></span>
                </Link>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center space-x-8 font-semibold text-sm">
                    {navItems.map((item) => {
                        const isActive = activeSection === item.id;

                        return (
                            <a
                                key={item.id}
                                href={item.hash}
                                className={`relative py-1 transition-colors duration-300 ${
                                    isActive
                                        ? 'text-dodger-500 dark:text-dodger-400 font-bold'
                                        : 'text-slate-700 dark:text-slate-200 hover:text-dodger-500 dark:hover:text-dodger-400'
                                }`}
                            >
                                {item.label}
                                {isActive && (
                                    <span className="absolute bottom-0 left-0 w-full h-0.5 bg-dodger-500 dark:bg-dodger-400 rounded-full animate-fade-in"></span>
                                )}
                            </a>
                        );
                    })}
                </nav>

                <div className="flex items-center gap-3">
                    <button
                        onClick={handleThemeToggle}
                        id="theme-toggle"
                        aria-label="Toggle theme"
                        className="p-2.5 rounded-xl glass-card text-slate-700 dark:text-slate-200 hover:scale-105 active:scale-95 transition-all"
                    >
                        <i
                            id="theme-icon"
                            className={`fas text-lg transition-transform duration-300 ${
                                isDark
                                    ? 'fa-sun text-amber-400 rotate-180'
                                    : 'fa-moon text-violet-500 rotate-0'
                            }`}
                        ></i>
                    </button>

                    <button
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        id="mobile-menu-btn"
                        aria-label="Toggle menu"
                        className="md:hidden p-2.5 rounded-xl glass-card text-slate-800 dark:text-slate-100 focus:outline-none"
                    >
                        <i id="menu-icon" className={`fas ${mobileMenuOpen ? 'fa-times' : 'fa-bars'} text-lg`}></i>
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            <div id="mobile-menu" className={`${mobileMenuOpen ? 'block' : 'hidden'} md:hidden w-full border-t border-slate-200/80 dark:border-slate-800/80 bg-slate-50/95 dark:bg-darkbg/95 backdrop-blur-xl px-6 py-6 transition-all duration-300`}>
                <nav className="flex flex-col space-y-4 font-semibold text-sm text-center">
                    {navItems.map((item, index) => {
                        const isActive = activeSection === item.id;

                        return (
                            <a
                                key={item.id}
                                href={item.hash}
                                onClick={() => setMobileMenuOpen(false)}
                                className={`py-2 transition-colors duration-300 ${
                                    index !== navItems.length - 1 ? 'border-b border-slate-200/50 dark:border-slate-800/50' : ''
                                } ${
                                    isActive
                                        ? 'text-dodger-500 dark:text-dodger-400 font-bold'
                                        : 'text-slate-700 dark:text-slate-200 hover:text-dodger-500'
                                }`}
                            >
                                {item.label}
                            </a>
                        );
                    })}
                </nav>
            </div>
        </nav>
    );
}
