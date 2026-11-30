import React from 'react';

export default function Resume() {
    return (
        <section id="resume" className="py-20 relative z-10 bg-slate-100/60 dark:bg-slate-900/40 border-y border-slate-200/80 dark:border-slate-800/80">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
                {/* Section Header */}
                <div className="text-center max-w-3xl mx-auto mb-14 reveal">
                    <h2 className="text-xs font-black uppercase tracking-widest text-violet-500 mb-2">
                        Credentials & Background
                    </h2>
                    <h3 className="text-2xl sm:text-4xl font-extrabold">
                        Professional Journey
                    </h3>
                    <p className="text-slate-600 dark:text-slate-400 text-xs sm:text-sm mt-2">
                        A detailed breakdown of my academic background, graduation project, and professional career journey.
                    </p>
                </div>

                {/* Multi-Item Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
                    {/* Item 1: Academic Education */}
                    <div className="glass-card p-6 sm:p-8 rounded-3xl reveal flex flex-col justify-between h-full">
                        <div>
                            <div className="flex items-center gap-3 mb-6">
                                <div className="w-12 h-12 rounded-2xl bg-dodger-500/10 text-dodger-500 flex items-center justify-center text-xl shrink-0">
                                    <i className="fas fa-graduation-cap"></i>
                                </div>
                                <div>
                                    <h4 className="text-base font-bold">Education</h4>
                                    <p className="text-xs text-slate-500">Bachelor of Computer Science</p>
                                </div>
                            </div>

                            <div className="space-y-4 border-l-2 border-slate-200 dark:border-slate-800 pl-4 ml-2">
                                <div className="relative">
                                    <span className="absolute -left-[21px] top-1.5 w-3 h-3 rounded-full bg-dodger-500 border-2 border-white dark:border-darkbg"></span>
                                    <span className="text-xs font-extrabold text-dodger-500">2022 - 2025</span>
                                    <h5 className="text-sm font-bold mt-0.5">Misr Higher Institute For Commerce & Computers</h5>
                                    <p className="text-xs text-slate-500">Bachelor of Computer Science</p>
                                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                                        I hold a Bachelor’s degree in Computer Science with a strong foundation in programming, software engineering, and databases. I aim to apply my academic and practical skills to develop innovative software solutions.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Item 2: Graduation Project */}
                    <div className="glass-card p-6 sm:p-8 rounded-3xl reveal flex flex-col justify-between h-full" style={{ transitionDelay: '0.1s' }}>
                        <div>
                            <div className="flex items-center gap-3 mb-6">
                                <div className="w-12 h-12 rounded-2xl bg-violet-500/10 text-violet-500 flex items-center justify-center text-xl shrink-0">
                                    <i className="fas fa-laptop-code"></i>
                                </div>
                                <div>
                                    <h4 className="text-base font-bold">Graduation Project</h4>
                                    <p className="text-xs text-slate-500">Backend Developer</p>
                                </div>
                            </div>

                            <div className="space-y-4 border-l-2 border-slate-200 dark:border-slate-800 pl-4 ml-2">
                                <div className="relative">
                                    <span className="absolute -left-[21px] top-1.5 w-3 h-3 rounded-full bg-violet-500 border-2 border-white dark:border-darkbg"></span>
                                    <span className="text-xs font-extrabold text-violet-500">4 Months Duration</span>
                                    <h5 className="text-sm font-bold mt-0.5">HealthMate - Hospital Management System</h5>
                                    <p className="text-xs text-slate-500">Misr Higher Institute For Commerce & Computers</p>
                                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                                        Developed the backend of HealthMate, a hospital management system using Laravel 11 and MySQL. Built secure RESTful APIs with Laravel Sanctum, optimized database design, and implemented features like appointment management, medical tests, and patient data encryption.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Item 3: Professional Experience at Createivo */}
                    <div className="glass-card p-6 sm:p-8 rounded-3xl reveal flex flex-col justify-between h-full" style={{ transitionDelay: '0.2s' }}>
                        <div>
                            <div className="flex items-center gap-3 mb-6">
                                <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center text-xl shrink-0">
                                    <i className="fas fa-briefcase"></i>
                                </div>
                                <div>
                                    <h4 className="text-base font-bold">Professional Experience</h4>
                                    <p className="text-xs text-slate-500">Createivo Company, Mansoura</p>
                                </div>
                            </div>

                            <div className="space-y-6 border-l-2 border-slate-200 dark:border-slate-800 pl-4 ml-2 max-h-[210px] overflow-y-auto pr-2 custom-scrollbar">
                                <div className="relative">
                                    <span className="absolute -left-[21px] top-1.5 w-3 h-3 rounded-full bg-emerald-500 border-2 border-white dark:border-darkbg"></span>
                                    <span className="text-xs font-extrabold text-emerald-500">Sep 2025 - Present</span>
                                    <h5 className="text-sm font-bold mt-0.5">Programming & Web Instructor</h5>
                                    <p className="text-xs text-slate-500">Createivo Company</p>
                                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
                                        Teaching programming and web development, and engineered <span className='text-emerald-500'>
                                            <a href="https://createivo.com" target='_blank'>
                                                createivo.com
                                            </a>
                                        </span>.
                                    </p>
                                </div>

                                <div className="relative">
                                    <span className="absolute -left-[21px] top-1.5 w-3 h-3 rounded-full bg-emerald-500 border-2 border-white dark:border-darkbg"></span>
                                    <span className="text-xs font-extrabold text-emerald-500">Aug 2024 - Aug 2025</span>
                                    <h5 className="text-sm font-bold mt-0.5">Full Stack Developer (Internship)</h5>
                                    <p className="text-xs text-slate-500">Createivo Company</p>
                                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
                                        Trained at Creativo Company as a Full Stack Developer, working on full web projects.
                                    </p>
                                </div>

                                <div className="relative">
                                    <span className="absolute -left-[21px] top-1.5 w-3 h-3 rounded-full bg-emerald-500 border-2 border-white dark:border-darkbg"></span>
                                    <span className="text-xs font-extrabold text-emerald-500">Nov 2023 - May 2024</span>
                                    <h5 className="text-sm font-bold mt-0.5">Full Stack Trainee / Student</h5>
                                    <p className="text-xs text-slate-500">Createivo Company</p>
                                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
                                        Started as a student in Createivo Mansoura taking a full stack course.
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
