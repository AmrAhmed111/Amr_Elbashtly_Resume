import React from 'react';

function calculateAge(birthDateString) {
    const birthDate = new Date(birthDateString);
    const today = new Date();

    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();

    if (
        monthDiff < 0 ||
        (monthDiff === 0 && today.getDate() < birthDate.getDate())
    ) {
        age--;
    }

    return age;
}

export default function About() {
    return (
        <section id="about" className="py-20 relative z-10 bg-slate-100/60 dark:bg-slate-900/40 border-y border-slate-200/80 dark:border-slate-800/80">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
                {/* Section Header */}
                <div className="text-center max-w-3xl mx-auto mb-14 reveal">
                    <h2 className="text-xs font-black uppercase tracking-widest text-dodger-500 mb-2">Get to Know Me</h2>
                    <h3 className="text-2xl sm:text-4xl font-extrabold">About Me</h3>
                    <p className="text-slate-600 dark:text-slate-400 text-xs sm:text-sm mt-2">
                        Passionate about building web applications, creating helpful content, and mastering modern technologies.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    {/* Left Column: Personal Info Card */}
                    <div className="lg:col-span-5 glass-card p-6 sm:p-8 rounded-3xl reveal">
                        <div className="flex items-center gap-4 mb-6">
                            <div className="flex items-center gap-4 mb-6">
                                <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-dodger-500 to-violet-500 text-white flex items-center justify-center text-2xl shadow-lg">
                                    👨🏻‍💻
                                </div>
                                <div>
                                    <h4 className="text-lg font-black">Full-Stack Software Engineer</h4>
                                    <p className="text-xs text-dodger-500 font-bold">React.js • Inertia.js • Laravel</p>
                                </div>
                            </div>
                        </div>

                        <p className="text-slate-600 dark:text-slate-300 text-xs sm:text-sm leading-relaxed mb-6">
                            I thrive on turning complex problems into smooth, reliable web solutions. Using <strong className="font-semibold text-dodger-500">React.js</strong>, <strong className="font-semibold text-dodger-500">Inertia.js</strong>, and <strong className="font-semibold text-dodger-500">Laravel</strong>, I build fast single-page applications with clean code, responsive interfaces, and solid database architectures always driven by curiosity and continuous growth.
                        </p>

                        {/* Personal Details Grid */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-slate-200 dark:border-slate-800/80 text-xs">
                            <div className="space-y-1">
                                <span className="text-slate-400 font-medium">Birthday:</span>
                                <p className="font-bold text-slate-700 dark:text-slate-200">1 Jan 2004</p>
                            </div>
                            <div className="space-y-1">
                                <span className="text-slate-400 font-medium">Age:</span>
                                <p className="font-bold text-slate-700 dark:text-slate-200">
                                    {calculateAge('2004-01-01')} Years
                                </p>
                            </div>
                            <div className="space-y-1">
                                <span className="text-slate-400 font-medium">Nationality:</span>
                                <p className="font-bold text-slate-700 dark:text-slate-200">Egyptian 🇪🇬</p>
                            </div>
                            <div className="space-y-1">
                                <span className="text-slate-400 font-medium">Degree:</span>
                                <p className="font-bold text-slate-700 dark:text-slate-200">Bachelor's in CS</p>
                            </div>
                            <div className="space-y-1">
                                <span className="text-slate-400 font-medium">Languages:</span>
                                <p className="font-bold text-slate-700 dark:text-slate-200">Arabic, English</p>
                            </div>
                            <div className="space-y-1">
                                <span className="text-slate-400 font-medium">Freelance:</span>
                                <p className="font-bold text-emerald-500 flex items-center gap-1.5">
                                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span> Available
                                </p>
                            </div>
                        </div>

                        <div className="mt-6 pt-4 border-t border-slate-200 dark:border-slate-800/80 space-y-2 text-xs">
                            <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
                                <i className="fas fa-envelope text-dodger-500"></i>
                                <span className="font-medium">amr3ahmed002@gmail.com</span>
                            </div>
                            <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
                                <i className="fas fa-phone-alt text-violet-500 fa-flip-horizontal"></i>
                                <span className="font-medium">(+20) 127 381 7989</span>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Expertise Breakdown (Frontend, Backend, Performance, SEO) */}
                    <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {/* 1. Frontend Excellence */}
                        <div className="glass-card p-6 rounded-3xl reveal flex flex-col justify-between">
                            <div>
                                <div className="w-10 h-10 rounded-xl bg-cyan-500/10 text-cyan-400 flex items-center justify-center text-lg mb-4">
                                    <i className="fab fa-react"></i>
                                </div>
                                <h4 className="text-base font-bold mb-2">Frontend Architecture</h4>
                                <p className="text-slate-600 dark:text-slate-400 text-xs leading-relaxed">
                                    Crafting interactive, modular, and pixel-perfect client interfaces using <strong>React.js</strong> and modern utility-first frameworks like Tailwind CSS & Bootstrap.
                                </p>
                            </div>
                            <div className="mt-4 pt-3 border-t border-slate-200/60 dark:border-slate-800 text-[11px] font-bold text-cyan-400">
                                Component-Driven • Responsive UI
                            </div>
                        </div>

                        {/* 2. Backend Power */}
                        <div className="glass-card p-6 rounded-3xl reveal flex flex-col justify-between" style={{ animationDelay: '0.1s' }}>
                            <div>
                                <div className="w-10 h-10 rounded-xl bg-violet-500/10 text-violet-500 flex items-center justify-center text-lg mb-4">
                                    <i className="fas fa-server"></i>
                                </div>
                                <h4 className="text-base font-bold mb-2">Robust Backend</h4>
                                <p className="text-slate-600 dark:text-slate-400 text-xs leading-relaxed">
                                    Building scale-ready REST APIs and secure business logic leveraging <strong>Laravel (PHP OOP)</strong> and optimized relational MySQL architectures.
                                </p>
                            </div>
                            <div className="mt-4 pt-3 border-t border-slate-200/60 dark:border-slate-800 text-[11px] font-bold text-violet-500">
                                Secure REST APIs • Clean MVC
                            </div>
                        </div>

                        {/* 3. Performance Optimization */}
                        <div className="glass-card p-6 rounded-3xl reveal flex flex-col justify-between" style={{ animationDelay: '0.2s' }}>
                            <div>
                                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center text-lg mb-4">
                                    <i className="fas fa-tachometer-alt"></i>
                                </div>
                                <h4 className="text-base font-bold mb-2">Speed & Performance</h4>
                                <p className="text-slate-600 dark:text-slate-400 text-xs leading-relaxed">
                                    Focusing on ultra-fast load times, lightweight assets, asset compression, and smooth state management to ensure seamless user retention.
                                </p>
                            </div>
                            <div className="mt-4 pt-3 border-t border-slate-200/60 dark:border-slate-800 text-[11px] font-bold text-emerald-500">
                                High Speed • Zero Lag
                            </div>
                        </div>

                        {/* 4. SEO & Best Practices */}
                        <div className="glass-card p-6 rounded-3xl reveal flex flex-col justify-between" style={{ animationDelay: '0.3s' }}>
                            <div>
                                <div className="w-10 h-10 rounded-xl bg-dodger-500/10 text-dodger-500 flex items-center justify-center text-lg mb-4">
                                    <i className="fas fa-search-dollar"></i>
                                </div>
                                <h4 className="text-base font-bold mb-2">SEO & Clean Code</h4>
                                <p className="text-slate-600 dark:text-slate-400 text-xs leading-relaxed">
                                    Implementing semantic HTML5 architecture, meta tags structuring, and search-engine-friendly practices to maximize organic web visibility.
                                </p>
                            </div>
                            <div className="mt-4 pt-3 border-t border-slate-200/60 dark:border-slate-800 text-[11px] font-bold text-dodger-500">
                                Semantic Markup • Discoverability
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
