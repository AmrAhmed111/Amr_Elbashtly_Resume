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
        <section
            id="about"
            className="relative z-10 border-y border-slate-200/80 bg-slate-100/60 py-20 dark:border-slate-800/80 dark:bg-slate-900/40"
        >
            <div className="mx-auto max-w-7xl px-4 sm:px-6">
                {/* Section Header */}
                <div className="reveal mx-auto mb-14 max-w-3xl text-center">
                    <h2 className="mb-2 text-xs font-black tracking-widest text-dodger-500 uppercase">
                        Get to Know Me
                    </h2>
                    <h3 className="text-2xl font-extrabold sm:text-4xl">
                        About Me
                    </h3>
                    <p className="mt-2 text-xs text-slate-600 sm:text-sm dark:text-slate-400">
                        Passionate about building web applications, creating
                        helpful content, and mastering modern technologies.
                    </p>
                </div>

                <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
                    {/* Left Column: Personal Info Card */}
                    <div className="glass-card reveal rounded-3xl p-6 sm:p-8 lg:col-span-5">
                        <div className="mb-6 flex items-center gap-4">
                            <div className="mb-6 flex items-center gap-4">
                                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-tr from-dodger-500 to-violet-500 text-2xl text-white shadow-lg">
                                    👨🏻‍💻
                                </div>
                                <div>
                                    <h4 className="text-lg font-black">
                                        Full-Stack Software Engineer
                                    </h4>
                                    <p className="text-xs font-bold text-dodger-500">
                                        React.js • Inertia.js • Laravel
                                    </p>
                                </div>
                            </div>
                        </div>

                        <p className="mb-6 text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-300">
                            I thrive on turning complex problems into smooth,
                            reliable web solutions. Using{' '}
                            <strong className="font-semibold text-dodger-500">
                                React.js
                            </strong>
                            ,{' '}
                            <strong className="font-semibold text-dodger-500">
                                Inertia.js
                            </strong>
                            , and{' '}
                            <strong className="font-semibold text-dodger-500">
                                Laravel
                            </strong>
                            , I build fast single-page applications with clean
                            code, responsive interfaces, and solid database
                            architectures always driven by curiosity and
                            continuous growth.
                        </p>

                        {/* Personal Details Grid */}
                        <div className="grid grid-cols-1 gap-4 border-t border-slate-200 pt-4 text-xs sm:grid-cols-2 dark:border-slate-800/80">
                            <div className="space-y-1">
                                <span className="font-medium text-slate-400">
                                    Birthday:
                                </span>
                                <p className="font-bold text-slate-700 dark:text-slate-200">
                                    1 Jan 2004
                                </p>
                            </div>
                            <div className="space-y-1">
                                <span className="font-medium text-slate-400">
                                    Age:
                                </span>
                                <p className="font-bold text-slate-700 dark:text-slate-200">
                                    {calculateAge('2004-01-01')} Years
                                </p>
                            </div>
                            <div className="space-y-1">
                                <span className="font-medium text-slate-400">
                                    Nationality:
                                </span>
                                <p className="font-bold text-slate-700 dark:text-slate-200">
                                    Egyptian 🇪🇬
                                </p>
                            </div>
                            <div className="space-y-1">
                                <span className="font-medium text-slate-400">
                                    Degree:
                                </span>
                                <p className="font-bold text-slate-700 dark:text-slate-200">
                                    Bachelor's in CS
                                </p>
                            </div>
                            <div className="space-y-1">
                                <span className="font-medium text-slate-400">
                                    Languages:
                                </span>
                                <p className="font-bold text-slate-700 dark:text-slate-200">
                                    Arabic, English
                                </p>
                            </div>
                            <div className="space-y-1">
                                <span className="font-medium text-slate-400">
                                    Freelance:
                                </span>
                                <p className="flex items-center gap-1.5 font-bold text-emerald-500">
                                    <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500"></span>{' '}
                                    Available
                                </p>
                            </div>
                        </div>

                        <div className="mt-6 space-y-2 border-t border-slate-200 pt-4 text-xs dark:border-slate-800/80">
                            <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
                                <i className="fas fa-envelope text-dodger-500"></i>
                                <span className="font-medium">
                                    amr3ahmed002@gmail.com
                                </span>
                            </div>
                            <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
                                <i className="fas fa-phone-alt fa-flip-horizontal text-violet-500"></i>
                                <span className="font-medium">
                                    (+20) 127 381 7989
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Expertise Breakdown (Frontend, Backend, Performance, SEO) */}
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
                        {/* 1. Frontend Excellence */}
                        <div className="glass-card reveal flex flex-col justify-between rounded-3xl p-6">
                            <div>
                                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/10 text-lg text-cyan-400">
                                    <i className="fab fa-react"></i>
                                </div>
                                <h4 className="mb-2 text-base font-bold">
                                    Frontend Architecture
                                </h4>
                                <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                                    Crafting interactive, modular, and
                                    pixel-perfect client interfaces using{' '}
                                    <strong>React.js</strong> and modern
                                    utility-first frameworks like Tailwind CSS &
                                    Bootstrap.
                                </p>
                            </div>
                            <div className="mt-4 border-t border-slate-200/60 pt-3 text-[11px] font-bold text-cyan-400 dark:border-slate-800">
                                Component-Driven • Responsive UI
                            </div>
                        </div>

                        {/* 2. Backend Power */}
                        <div
                            className="glass-card reveal flex flex-col justify-between rounded-3xl p-6"
                            style={{ animationDelay: '0.1s' }}
                        >
                            <div>
                                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500/10 text-lg text-violet-500">
                                    <i className="fas fa-server"></i>
                                </div>
                                <h4 className="mb-2 text-base font-bold">
                                    Robust Backend
                                </h4>
                                <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                                    Building scale-ready REST APIs and secure
                                    business logic leveraging{' '}
                                    <strong>Laravel (PHP OOP)</strong> and
                                    optimized relational MySQL architectures.
                                </p>
                            </div>
                            <div className="mt-4 border-t border-slate-200/60 pt-3 text-[11px] font-bold text-violet-500 dark:border-slate-800">
                                Secure REST APIs • Clean MVC
                            </div>
                        </div>

                        {/* 3. Performance Optimization */}
                        <div
                            className="glass-card reveal flex flex-col justify-between rounded-3xl p-6"
                            style={{ animationDelay: '0.2s' }}
                        >
                            <div>
                                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-lg text-emerald-500">
                                    <i className="fas fa-tachometer-alt"></i>
                                </div>
                                <h4 className="mb-2 text-base font-bold">
                                    Speed & Performance
                                </h4>
                                <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                                    Focusing on ultra-fast load times,
                                    lightweight assets, asset compression, and
                                    smooth state management to ensure seamless
                                    user retention.
                                </p>
                            </div>
                            <div className="mt-4 border-t border-slate-200/60 pt-3 text-[11px] font-bold text-emerald-500 dark:border-slate-800">
                                High Speed • Zero Lag
                            </div>
                        </div>

                        {/* 4. SEO & Best Practices */}
                        <div
                            className="glass-card reveal flex flex-col justify-between rounded-3xl p-6"
                            style={{ animationDelay: '0.3s' }}
                        >
                            <div>
                                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-dodger-500/10 text-lg text-dodger-500">
                                    <i className="fas fa-search-dollar"></i>
                                </div>
                                <h4 className="mb-2 text-base font-bold">
                                    SEO & Clean Code
                                </h4>
                                <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                                    Implementing semantic HTML5 architecture,
                                    meta tags structuring, and
                                    search-engine-friendly practices to maximize
                                    organic web visibility.
                                </p>
                            </div>
                            <div className="mt-4 border-t border-slate-200/60 pt-3 text-[11px] font-bold text-dodger-500 dark:border-slate-800">
                                Semantic Markup • Discoverability
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
