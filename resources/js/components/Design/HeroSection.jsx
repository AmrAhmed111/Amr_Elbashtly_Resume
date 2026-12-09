import React from 'react';

export default function Hero() {
    return (
        <section
            id="home"
            className="relative z-10 flex min-h-screen items-center justify-center pt-32 pb-20 sm:pt-40"
        >
            <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12">
                {/* Bio Left */}
                <div className="reveal space-y-6 text-center lg:col-span-7 lg:text-left">
                    <div className="glass-card inline-flex items-center gap-2 rounded-full border border-dodger-500/30 px-3.5 py-1.5 text-xs font-bold text-dodger-600 dark:text-dodger-400">
                        <span className="h-2 w-2 animate-ping rounded-full bg-dodger-500"></span>
                        <span>Mid-Level Full-Stack Developer</span>
                    </div>

                    <h1 className="text-3xl leading-tight font-black tracking-tight sm:text-5xl sm:leading-none lg:text-6xl">
                        Hi, I'm{' '}
                        <span className="gradient-text">Amr Elbashtly</span>
                    </h1>

                    <p className="mx-auto max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base lg:mx-0 dark:text-slate-400">
                        Engineering modern web experiences from{' '}
                        <strong className="font-semibold text-dodger-500">
                            database to interface
                        </strong>
                        . Passionate about writing{' '}
                        <strong className="font-semibold text-dodger-500">
                            clean, scalable code
                        </strong>{' '}
                        with{' '}
                        <strong className="font-semibold text-dodger-500">
                            React.js
                        </strong>
                        ,{' '}
                        <strong className="font-semibold text-dodger-500">
                            Laravel
                        </strong>
                        , and modern tools.
                    </p>

                    <div className="flex min-h-[4.5rem] flex-col items-center justify-center gap-1 text-lg font-bold text-slate-600 sm:min-h-10 sm:flex-row sm:gap-2 sm:text-2xl lg:justify-start dark:text-slate-300">
                        <span>Expert in</span>
                        <span
                            id="typing-text"
                            className="inline-flex min-h-[1rem] items-center border-r-2 border-violet-500 pr-1 text-xs leading-none whitespace-nowrap text-dodger-500 sm:min-h-0 sm:text-xl md:text-2xl"
                        ></span>
                    </div>

                    {/* Actions CTA */}
                    <div className="flex flex-wrap items-center justify-center gap-4 pt-2 lg:justify-start">
                        <a
                            href="#contact"
                            className="gradient-bg inline-flex transform items-center gap-2 rounded-xl px-7 py-3.5 text-xs font-bold text-white transition-all hover:-translate-y-0.5 hover:shadow-xl hover:shadow-dodger-500/30 sm:text-sm"
                        >
                            <i className="far fa-envelope text-xs"></i>
                            Contact Me
                        </a>

                        <a
                            href="/Amr_Elbashtly_Resume.pdf"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="glass-card inline-flex transform items-center gap-2 rounded-xl px-7 py-3.5 text-xs font-bold transition-all hover:-translate-y-0.5 hover:border-dodger-500 sm:text-sm"
                        >
                            <i className="far fa-file-alt text-xs"></i>
                            Show My Resume
                        </a>
                    </div>

                    {/* Live Metrics */}
                    <div className="mx-auto grid max-w-md grid-cols-3 gap-4 border-t border-slate-200 pt-6 lg:mx-0 dark:border-slate-800/80">
                        <div>
                            <span className="gradient-text block text-xl font-black sm:text-3xl">
                                2+
                            </span>
                            <span className="text-[11px] font-medium text-slate-500 sm:text-xs dark:text-slate-400">
                                Years Exp.
                            </span>
                        </div>
                        <div>
                            <span className="gradient-text block text-xl font-black sm:text-3xl">
                                10+
                            </span>
                            <span className="text-[11px] font-medium text-slate-500 sm:text-xs dark:text-slate-400">
                                Built Projects
                            </span>
                        </div>
                        <div>
                            <span className="gradient-text block text-xl font-black sm:text-3xl">
                                100%
                            </span>
                            <span className="text-[11px] font-medium text-slate-500 sm:text-xs dark:text-slate-400">
                                Client Success
                            </span>
                        </div>
                    </div>
                </div>

                {/* Profile Photo Box */}
                <div className="relative flex justify-center lg:col-span-5">
                    <div className="relative h-64 w-64 sm:h-80 sm:w-80 md:h-96 md:w-96">
                        <div className="absolute inset-0 animate-pulse-glow rounded-full bg-gradient-to-tr from-[#1E90FF] to-violet-500 opacity-40 blur-3xl"></div>
                        <div className="absolute -inset-2 animate-spin-slow rounded-full border border-dodger-500/30"></div>

                        <div className="glass-card relative z-10 h-full w-full overflow-hidden rounded-3xl border border-white/20 p-3 shadow-2xl">
                            <div className="group relative h-full w-full overflow-hidden rounded-2xl">
                                <img
                                    src="/images/hero-bg.jpg"
                                    alt="Developer Portrait"
                                    width="384"
                                    height="384"
                                    fetchPriority="high"
                                    loading="eager"
                                    decoding="sync"
                                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-darkbg/90 via-transparent to-transparent opacity-60"></div>

                                <div className="glass-panel absolute right-3 bottom-3 left-3 rounded-xl p-3 text-left">
                                    <p className="text-xs font-bold text-sky-950 dark:text-white">
                                        Full-Stack Software Engineer
                                    </p>
                                    <p className="text-[10px] font-medium text-sky-950 dark:text-dodger-400">
                                        React.js & Laravel Specialist
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Floating Badges */}
                        <div className="glass-card absolute -top-3 -right-3 z-20 flex animate-float items-center gap-2.5 rounded-2xl px-3.5 py-2 shadow-xl">
                            <i className="fab fa-react text-xl text-cyan-400"></i>
                            <div className="text-left">
                                <p className="text-xs font-extrabold">
                                    React.js
                                </p>
                                <p className="text-[9px] text-slate-400">
                                    Frontend
                                </p>
                            </div>
                        </div>

                        <div
                            className="glass-card absolute -bottom-3 -left-3 z-20 flex animate-float items-center gap-2.5 rounded-2xl px-3.5 py-2 shadow-xl"
                            style={{ animationDelay: '2s' }}
                        >
                            <i className="fab fa-laravel text-xl text-red-500"></i>
                            <div className="text-left">
                                <p className="text-xs font-extrabold">
                                    Laravel
                                </p>
                                <p className="text-[9px] text-slate-400">
                                    Backend
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
