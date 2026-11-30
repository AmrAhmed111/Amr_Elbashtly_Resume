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
    const sections = [
        'home',
        'about',
        'skills',
        'resume',
        'projects',
        'contact',
    ];

    useEffect(() => {
        const handleScroll = () => {
            const scrollPosition = window.scrollY + 150;

            sections.forEach((sectionId) => {
                const element = document.getElementById(sectionId);
                if (element) {
                    const top = element.offsetTop;
                    const height = element.offsetHeight;

                    if (
                        scrollPosition >= top &&
                        scrollPosition < top + height
                    ) {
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
        setIsDark((prev) => !prev);
    };

    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    return (
        <nav className="glass-panel fixed top-0 right-0 left-0 z-50 w-full border-b border-slate-200/60 dark:border-slate-800/60">
            <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6">
                <Link
                    href="/#home"
                    className="group relative inline-flex items-center px-3 py-2.5"
                >
                    <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-sky-500/10 via-indigo-500/10 to-purple-500/10 opacity-0 blur-md transition-opacity duration-500 group-hover:opacity-100"></div>

                    <span
                        className="relative transform font-['Brush_Script_MT',cursive,serif] text-3xl font-extrabold tracking-wide transition-transform duration-300 select-none group-hover:scale-105 sm:text-4xl"
                        style={{
                            background:
                                'linear-gradient(270deg, #38bdf8, #818cf8, #c084fc, #38bdf8)',
                            backgroundSize: '300% 300%',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            animation: 'gradientShift 6s ease infinite',
                        }}
                    >
                        Amr
                        <span
                            className="ml-0.5 inline-block animate-bounce text-sky-400"
                            style={{ WebkitTextFillColor: '#38bdf8' }}
                        >
                            .
                        </span>
                    </span>

                    <span className="absolute right-3 bottom-1 left-3 h-0.5 origin-left scale-x-0 rounded-full bg-gradient-to-r from-sky-400 via-indigo-500 to-purple-500 shadow-sm shadow-sky-500/50 transition-transform duration-500 group-hover:scale-x-100"></span>
                </Link>

                {/* Desktop Nav */}
                <nav className="hidden items-center space-x-8 text-sm font-semibold md:flex">
                    {navItems.map((item) => {
                        const isActive = activeSection === item.id;

                        return (
                            <a
                                key={item.id}
                                href={item.hash}
                                className={`relative py-1 transition-colors duration-300 ${
                                    isActive
                                        ? 'font-bold text-dodger-500 dark:text-dodger-400'
                                        : 'text-slate-700 hover:text-dodger-500 dark:text-slate-200 dark:hover:text-dodger-400'
                                }`}
                            >
                                {item.label}
                                {isActive && (
                                    <span className="animate-fade-in absolute bottom-0 left-0 h-0.5 w-full rounded-full bg-dodger-500 dark:bg-dodger-400"></span>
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
                        className="glass-card rounded-xl p-2.5 text-slate-700 transition-all hover:scale-105 active:scale-95 dark:text-slate-200"
                    >
                        <i
                            id="theme-icon"
                            className={`fas text-lg transition-transform duration-300 ${
                                isDark
                                    ? 'fa-sun rotate-180 text-amber-400'
                                    : 'fa-moon rotate-0 text-violet-500'
                            }`}
                        ></i>
                    </button>

                    <button
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        id="mobile-menu-btn"
                        aria-label="Toggle menu"
                        className="glass-card rounded-xl p-2.5 text-slate-800 focus:outline-none md:hidden dark:text-slate-100"
                    >
                        <i
                            id="menu-icon"
                            className={`fas ${mobileMenuOpen ? 'fa-times' : 'fa-bars'} text-lg`}
                        ></i>
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            <div
                id="mobile-menu"
                className={`${mobileMenuOpen ? 'block' : 'hidden'} w-full border-t border-slate-200/80 bg-slate-50/95 px-6 py-6 backdrop-blur-xl transition-all duration-300 md:hidden dark:border-slate-800/80 dark:bg-darkbg/95`}
            >
                <nav className="flex flex-col space-y-4 text-center text-sm font-semibold">
                    {navItems.map((item, index) => {
                        const isActive = activeSection === item.id;

                        return (
                            <a
                                key={item.id}
                                href={item.hash}
                                onClick={() => setMobileMenuOpen(false)}
                                className={`py-2 transition-colors duration-300 ${
                                    index !== navItems.length - 1
                                        ? 'border-b border-slate-200/50 dark:border-slate-800/50'
                                        : ''
                                } ${
                                    isActive
                                        ? 'font-bold text-dodger-500 dark:text-dodger-400'
                                        : 'text-slate-700 hover:text-dodger-500 dark:text-slate-200'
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
