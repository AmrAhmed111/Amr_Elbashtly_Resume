import React from 'react';

export default function Hero() {
    return (
        <section id="home" className="pt-32 sm:pt-40 pb-20 flex items-center justify-center relative z-10 min-h-screen">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                {/* Bio Left */}
                <div className="lg:col-span-7 space-y-6 text-center lg:text-left reveal">
                    <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-card text-xs font-bold border border-dodger-500/30 text-dodger-600 dark:text-dodger-400">
                        <span className="w-2 h-2 rounded-full bg-dodger-500 animate-ping"></span>
                        <span>Mid-Level Full-Stack Developer</span>
                    </div>

                    <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight sm:leading-none">
                        Hi, I'm <span className="gradient-text">Amr Elbashtly</span>
                    </h1>

                    <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                        Engineering modern web experiences from <strong className="font-semibold text-dodger-500">database to interface</strong>. Passionate about writing <strong className="font-semibold text-dodger-500">clean, scalable code</strong> with <strong className="font-semibold text-dodger-500">React.js</strong>, <strong className="font-semibold text-dodger-500">Laravel</strong>, and modern tools.
                    </p>

                    <div className="text-lg sm:text-2xl font-bold text-slate-600 dark:text-slate-300 min-h-[4.5rem] sm:min-h-10 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-1 sm:gap-2">
                        <span>Expert in</span>
                        <span
                            id="typing-text"
                            className="text-xs sm:text-xl md:text-2xl leading-none text-dodger-500 border-r-2 border-violet-500 pr-1 min-h-[1rem] sm:min-h-0 whitespace-nowrap inline-flex items-center"
                        ></span>
                    </div>

                    {/* Actions CTA */}
                    <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
                        <a href="#contact" className="px-7 py-3.5 rounded-xl text-xs sm:text-sm font-bold text-white gradient-bg hover:shadow-xl hover:shadow-dodger-500/30 transition-all transform hover:-translate-y-0.5 inline-flex items-center gap-2">
                            <i className="far fa-envelope text-xs"></i>
                            Contact Me
                        </a>

                        <a
                            href="/Amr_Elbashtly_Resume.pdf"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-7 py-3.5 rounded-xl text-xs sm:text-sm font-bold glass-card hover:border-dodger-500 transition-all transform hover:-translate-y-0.5 inline-flex items-center gap-2"
                        >
                            <i className="far fa-file-alt text-xs"></i>
                            Show My Resume
                        </a>
                    </div>

                    {/* Live Metrics */}
                    <div className="grid grid-cols-3 gap-4 pt-6 border-t border-slate-200 dark:border-slate-800/80 max-w-md mx-auto lg:mx-0">
                        <div>
                            <span className="block text-xl sm:text-3xl font-black gradient-text">2+</span>
                            <span className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 font-medium">Years Exp.</span>
                        </div>
                        <div>
                            <span className="block text-xl sm:text-3xl font-black gradient-text">10+</span>
                            <span className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 font-medium">Built Projects</span>
                        </div>
                        <div>
                            <span className="block text-xl sm:text-3xl font-black gradient-text">100%</span>
                            <span className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 font-medium">Client Success</span>
                        </div>
                    </div>
                </div>

                {/* Profile Photo Box */}
                <div className="lg:col-span-5 flex justify-center relative reveal-right">
                    <div className="relative w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96">
                        <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-[#1E90FF] to-violet-500 opacity-40 blur-3xl animate-pulse-glow"></div>
                        <div className="absolute -inset-2 rounded-full border border-dodger-500/30 animate-spin-slow"></div>

                        <div className="w-full h-full rounded-3xl glass-card p-3 shadow-2xl relative z-10 overflow-hidden border border-white/20">
                            <div className="w-full h-full rounded-2xl overflow-hidden relative group">
                                <img src="/images/hero-bg.jpg"
                                        alt="Developer Portrait"
                                        className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500" />
                                <div className="absolute inset-0 bg-gradient-to-t from-darkbg/90 via-transparent to-transparent opacity-60"></div>

                                <div className="absolute bottom-3 left-3 right-3 p-3 rounded-xl glass-panel text-left">
                                    <p className="text-xs font-bold text-sky-950 dark:text-white">Full-Stack Software Engineer</p>
                                    <p className="text-[10px] text-sky-950 dark:text-dodger-400 font-medium">React.js & Laravel Specialist</p>
                                </div>
                            </div>
                        </div>

                        {/* Floating Badges */}
                        <div className="absolute -top-3 -right-3 glass-card px-3.5 py-2 rounded-2xl shadow-xl flex items-center gap-2.5 animate-float z-20">
                            <i className="fab fa-react text-xl text-cyan-400"></i>
                            <div className="text-left">
                                <p className="text-xs font-extrabold">React.js</p>
                                <p className="text-[9px] text-slate-400">Frontend</p>
                            </div>
                        </div>

                        <div className="absolute -bottom-3 -left-3 glass-card px-3.5 py-2 rounded-2xl shadow-xl flex items-center gap-2.5 animate-float z-20" style={{ animationDelay: '2s' }}>
                            <i className="fab fa-laravel text-xl text-red-500"></i>
                            <div className="text-left">
                                <p className="text-xs font-extrabold">Laravel</p>
                                <p className="text-[9px] text-slate-400">Backend</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
