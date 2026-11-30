import React from 'react';

export default function Skills() {
    const skillCategories = [
        {
            title: 'Frontend Architecture',
            subtitle: 'Interactive & Responsive UI',
            iconUrl:
                'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg',
            iconColor: 'text-cyan-400',
            iconBg: 'bg-cyan-500/10',
            skills: [
                {
                    name: 'HTML5',
                    iconUrl:
                        'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg',
                },
                {
                    name: 'CSS3',
                    iconUrl:
                        'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg',
                },
                {
                    name: 'Tailwind CSS v4',
                    iconUrl:
                        'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg',
                },
                {
                    name: 'Bootstrap CSS',
                    iconUrl:
                        'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg',
                },
                {
                    name: 'JavaScript (ES6+)',
                    iconUrl:
                        'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg',
                },
                {
                    name: 'React.js',
                    iconUrl:
                        'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg',
                },
                { name: 'Inertia.js', icon: 'fas fa-bolt text-violet-400' },
            ],
        },
        {
            title: 'Backend Engineering',
            subtitle: 'Scalable Server & APIs',
            iconUrl:
                'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/laravel/laravel-original.svg',
            iconColor: 'text-violet-500',
            iconBg: 'bg-violet-500/10',
            skills: [
                {
                    name: 'PHP (OOP)',
                    iconUrl:
                        'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg',
                },
                {
                    name: 'Laravel Framework',
                    iconUrl:
                        'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/laravel/laravel-original.svg',
                },
                {
                    name: 'MVC Architecture',
                    iconUrl:
                        'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg',
                },
                {
                    name: 'RESTful APIs',
                    iconUrl:
                        'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postman/postman-original.svg',
                },
                {
                    name: 'Sanctum Auth',
                    iconUrl:
                        'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/laravel/laravel-original.svg',
                },
            ],
        },
        {
            title: 'Database & Storage',
            subtitle: 'Relational Data & ORM',
            iconUrl:
                'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg',
            iconColor: 'text-dodger-500',
            iconBg: 'bg-dodger-500/10',
            skills: [
                {
                    name: 'MySQL Database',
                    iconUrl:
                        'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg',
                },
                {
                    name: 'Eloquent ORM',
                    iconUrl:
                        'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/laravel/laravel-original.svg',
                },
            ],
        },
    ];

    return (
        <section id="skills" className="relative z-10 py-20">
            <div className="mx-auto max-w-7xl px-4 sm:px-6">
                {/* Section Header */}
                <div className="reveal mx-auto mb-14 max-w-3xl text-center">
                    <h2 className="mb-2 text-xs font-black tracking-widest text-violet-500 uppercase">
                        Expertise
                    </h2>
                    <h3 className="text-2xl font-extrabold sm:text-4xl">
                        Skills
                    </h3>
                    <p className="mt-2 text-xs text-slate-600 sm:text-sm dark:text-slate-400">
                        Technologies and tools I use to build scalable web
                        applications.
                    </p>
                </div>

                {/* Skills Cards Grid - items-stretch + h-full guarantees equal height */}
                <div className="grid grid-cols-1 items-stretch gap-8 md:grid-cols-2 lg:grid-cols-3">
                    {skillCategories.map((category, idx) => (
                        <div
                            key={category.title}
                            className="glass-card reveal flex h-full flex-col justify-between rounded-3xl p-6 transition-transform duration-300 hover:-translate-y-1 sm:p-8"
                            style={{ transitionDelay: `${idx * 0.1}s` }}
                        >
                            <div>
                                {/* Card Header */}
                                <div className="mb-6 flex items-center gap-4">
                                    <div
                                        className={`h-12 w-12 rounded-2xl ${category.iconBg} ${category.iconColor} flex shrink-0 items-center justify-center p-2.5 text-xl`}
                                    >
                                        <img
                                            src={category.iconUrl}
                                            alt={category.title}
                                            className="h-full w-full object-contain"
                                        />
                                    </div>
                                    <div className="min-w-0">
                                        <h4 className="truncate text-base font-bold">
                                            {category.title}
                                        </h4>
                                        <p className="truncate text-xs text-slate-500">
                                            {category.subtitle}
                                        </p>
                                    </div>
                                </div>

                                {/* Direct Skills List with Max-Height & Scrollbar */}
                                <div className="custom-scrollbar grid max-h-[280px] grid-cols-1 gap-2.5 overflow-y-auto pr-1">
                                    {category.skills.map((skill) => (
                                        <div
                                            key={skill.name}
                                            className="flex items-center gap-3 rounded-2xl border border-slate-200/60 bg-slate-200/40 px-3.5 py-2.5 transition-colors hover:border-dodger-500/40 dark:border-slate-700/50 dark:bg-slate-800/40"
                                        >
                                            <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-white p-1 shadow-xs dark:bg-slate-900">
                                                {skill.icon ? (
                                                    <i
                                                        className={`${skill.icon} text-xs`}
                                                    ></i>
                                                ) : (
                                                    <img
                                                        src={skill.iconUrl}
                                                        alt={skill.name}
                                                        className="h-full w-full object-contain"
                                                        onError={(e) => {
                                                            e.target.style.display =
                                                                'none';
                                                        }}
                                                    />
                                                )}
                                            </div>
                                            <span className="truncate text-xs font-bold text-slate-800 dark:text-slate-200">
                                                {skill.name}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
