import React from 'react';

export default function Resume() {
    return (
        <section
            id="resume"
            className="relative z-10 border-y border-slate-200/80 bg-slate-100/60 py-20 dark:border-slate-800/80 dark:bg-slate-900/40"
        >
            <div className="mx-auto max-w-7xl px-4 sm:px-6">
                {/* Section Header */}
                <div className="reveal mx-auto mb-14 max-w-3xl text-center">
                    <h2 className="mb-2 text-xs font-black tracking-widest text-violet-500 uppercase">
                        Credentials & Background
                    </h2>
                    <h3 className="text-2xl font-extrabold sm:text-4xl">
                        Professional Journey
                    </h3>
                    <p className="mt-2 text-xs text-slate-600 sm:text-sm dark:text-slate-400">
                        A detailed breakdown of my academic background,
                        graduation project, and professional career journey.
                    </p>
                </div>

                {/* Multi-Item Grid */}
                <div className="grid grid-cols-1 items-stretch gap-8 md:grid-cols-2 lg:grid-cols-3">
                    {/* Item 1: Academic Education */}
                    <div className="glass-card reveal flex h-full flex-col justify-between rounded-3xl p-6 sm:p-8">
                        <div>
                            <div className="mb-6 flex items-center gap-3">
                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-dodger-500/10 text-xl text-dodger-500">
                                    <i className="fas fa-graduation-cap"></i>
                                </div>
                                <div>
                                    <h4 className="text-base font-bold">
                                        Education
                                    </h4>
                                    <p className="text-xs text-slate-500">
                                        Bachelor of Computer Science
                                    </p>
                                </div>
                            </div>

                            <div className="ml-2 space-y-4 border-l-2 border-slate-200 pl-4 dark:border-slate-800">
                                <div className="relative">
                                    <span className="absolute top-1.5 -left-[21px] h-3 w-3 rounded-full border-2 border-white bg-dodger-500 dark:border-darkbg"></span>
                                    <span className="text-xs font-extrabold text-dodger-500">
                                        2022 - 2025
                                    </span>
                                    <h5 className="mt-0.5 text-sm font-bold">
                                        Misr Higher Institute For Commerce &
                                        Computers
                                    </h5>
                                    <p className="text-xs text-slate-500">
                                        Bachelor of Computer Science
                                    </p>
                                    <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                                        I hold a Bachelor’s degree in Computer
                                        Science with a strong foundation in
                                        programming, software engineering, and
                                        databases. I aim to apply my academic
                                        and practical skills to develop
                                        innovative software solutions.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Item 2: Graduation Project */}
                    <div
                        className="glass-card reveal flex h-full flex-col justify-between rounded-3xl p-6 sm:p-8"
                        style={{ transitionDelay: '0.1s' }}
                    >
                        <div>
                            <div className="mb-6 flex items-center gap-3">
                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-violet-500/10 text-xl text-violet-500">
                                    <i className="fas fa-laptop-code"></i>
                                </div>
                                <div>
                                    <h4 className="text-base font-bold">
                                        Graduation Project
                                    </h4>
                                    <p className="text-xs text-slate-500">
                                        Backend Developer
                                    </p>
                                </div>
                            </div>

                            <div className="ml-2 space-y-4 border-l-2 border-slate-200 pl-4 dark:border-slate-800">
                                <div className="relative">
                                    <span className="absolute top-1.5 -left-[21px] h-3 w-3 rounded-full border-2 border-white bg-violet-500 dark:border-darkbg"></span>
                                    <span className="text-xs font-extrabold text-violet-500">
                                        4 Months Duration
                                    </span>
                                    <h5 className="mt-0.5 text-sm font-bold">
                                        HealthMate - Hospital Management System
                                    </h5>
                                    <p className="text-xs text-slate-500">
                                        Misr Higher Institute For Commerce &
                                        Computers
                                    </p>
                                    <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                                        Developed the backend of HealthMate, a
                                        hospital management system using Laravel
                                        11 and MySQL. Built secure RESTful APIs
                                        with Laravel Sanctum, optimized database
                                        design, and implemented features like
                                        appointment management, medical tests,
                                        and patient data encryption.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Item 3: Professional Experience at Createivo */}
                    <div
                        className="glass-card reveal flex h-full flex-col justify-between rounded-3xl p-6 sm:p-8"
                        style={{ transitionDelay: '0.2s' }}
                    >
                        <div>
                            <div className="mb-6 flex items-center gap-3">
                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-emerald-500/10 text-xl text-emerald-500">
                                    <i className="fas fa-briefcase"></i>
                                </div>
                                <div>
                                    <h4 className="text-base font-bold">
                                        Professional Experience
                                    </h4>
                                    <p className="text-xs text-slate-500">
                                        Createivo Company, Mansoura
                                    </p>
                                </div>
                            </div>

                            <div className="custom-scrollbar ml-2 max-h-[210px] space-y-6 overflow-y-auto border-l-2 border-slate-200 pr-2 pl-4 dark:border-slate-800">
                                <div className="relative">
                                    <span className="absolute top-1.5 -left-[21px] h-3 w-3 rounded-full border-2 border-white bg-emerald-500 dark:border-darkbg"></span>
                                    <span className="text-xs font-extrabold text-emerald-500">
                                        Sep 2025 - Present
                                    </span>
                                    <h5 className="mt-0.5 text-sm font-bold">
                                        Programming & Web Instructor
                                    </h5>
                                    <p className="text-xs text-slate-500">
                                        Createivo Company
                                    </p>
                                    <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                                        Teaching programming and web
                                        development, and engineered{' '}
                                        <span className="text-emerald-500">
                                            <a
                                                href="https://createivo.com"
                                                target="_blank"
                                            >
                                                createivo.com
                                            </a>
                                        </span>
                                        .
                                    </p>
                                </div>

                                <div className="relative">
                                    <span className="absolute top-1.5 -left-[21px] h-3 w-3 rounded-full border-2 border-white bg-emerald-500 dark:border-darkbg"></span>
                                    <span className="text-xs font-extrabold text-emerald-500">
                                        Aug 2024 - Aug 2025
                                    </span>
                                    <h5 className="mt-0.5 text-sm font-bold">
                                        Full Stack Developer (Internship)
                                    </h5>
                                    <p className="text-xs text-slate-500">
                                        Createivo Company
                                    </p>
                                    <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                                        Trained at Creativo Company as a Full
                                        Stack Developer, working on full web
                                        projects.
                                    </p>
                                </div>

                                <div className="relative">
                                    <span className="absolute top-1.5 -left-[21px] h-3 w-3 rounded-full border-2 border-white bg-emerald-500 dark:border-darkbg"></span>
                                    <span className="text-xs font-extrabold text-emerald-500">
                                        Nov 2023 - May 2024
                                    </span>
                                    <h5 className="mt-0.5 text-sm font-bold">
                                        Full Stack Trainee / Student
                                    </h5>
                                    <p className="text-xs text-slate-500">
                                        Createivo Company
                                    </p>
                                    <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                                        Started as a student in Createivo
                                        Mansoura taking a full stack course.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
