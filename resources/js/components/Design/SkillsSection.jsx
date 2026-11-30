import React from 'react';

export default function Skills() {
    const skillCategories = [
        {
            title: 'Frontend Architecture',
            subtitle: 'Interactive & Responsive UI',
            iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg',
            iconColor: 'text-cyan-400',
            iconBg: 'bg-cyan-500/10',
            skills: [
                { name: 'HTML5', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg' },
                { name: 'CSS3', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg' },
                { name: 'Tailwind CSS v4', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg' },
                { name: 'Bootstrap CSS', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg' },
                { name: 'JavaScript (ES6+)', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg' },
                { name: 'React.js', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
                { name: 'Inertia.js', icon: 'fas fa-bolt text-violet-400' },
            ],
        },
        {
            title: 'Backend Engineering',
            subtitle: 'Scalable Server & APIs',
            iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/laravel/laravel-original.svg',
            iconColor: 'text-violet-500',
            iconBg: 'bg-violet-500/10',
            skills: [
                { name: 'PHP (OOP)', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg' },
                { name: 'Laravel Framework', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/laravel/laravel-original.svg' },
                { name: 'MVC Architecture', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg' },
                { name: 'RESTful APIs', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postman/postman-original.svg' },
                { name: 'Sanctum Auth', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/laravel/laravel-original.svg' },
            ],
        },
        {
            title: 'Database & Storage',
            subtitle: 'Relational Data & ORM',
            iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg',
            iconColor: 'text-dodger-500',
            iconBg: 'bg-dodger-500/10',
            skills: [
                { name: 'MySQL Database', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg' },
                { name: 'Eloquent ORM', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/laravel/laravel-original.svg' },
            ],
        },
    ];

    return (
        <section id="skills" className="py-20 relative z-10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
                {/* Section Header */}
                <div className="text-center max-w-3xl mx-auto mb-14 reveal">
                    <h2 className="text-xs font-black uppercase tracking-widest text-violet-500 mb-2">
                        Expertise
                    </h2>
                    <h3 className="text-2xl sm:text-4xl font-extrabold">
                        Skills
                    </h3>
                    <p className="text-slate-600 dark:text-slate-400 text-xs sm:text-sm mt-2">
                        Technologies and tools I use to build scalable web applications.
                    </p>
                </div>

                {/* Skills Cards Grid - items-stretch + h-full guarantees equal height */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
                    {skillCategories.map((category, idx) => (
                        <div
                            key={category.title}
                            className="glass-card p-6 sm:p-8 rounded-3xl reveal flex flex-col justify-between h-full hover:-translate-y-1 transition-transform duration-300"
                            style={{ transitionDelay: `${idx * 0.1}s` }}
                        >
                            <div>
                                {/* Card Header */}
                                <div className="flex items-center gap-4 mb-6">
                                    <div className={`w-12 h-12 rounded-2xl ${category.iconBg} ${category.iconColor} flex items-center justify-center text-xl shrink-0 p-2.5`}>
                                        <img
                                            src={category.iconUrl}
                                            alt={category.title}
                                            className="w-full h-full object-contain"
                                        />
                                    </div>
                                    <div className="min-w-0">
                                        <h4 className="text-base font-bold truncate">{category.title}</h4>
                                        <p className="text-xs text-slate-500 truncate">{category.subtitle}</p>
                                    </div>
                                </div>

                                {/* Direct Skills List with Max-Height & Scrollbar */}
                                <div className="grid grid-cols-1 gap-2.5 max-h-[280px] overflow-y-auto pr-1 custom-scrollbar">
                                    {category.skills.map((skill) => (
                                        <div
                                            key={skill.name}
                                            className="px-3.5 py-2.5 rounded-2xl bg-slate-200/40 dark:bg-slate-800/40 border border-slate-200/60 dark:border-slate-700/50 flex items-center gap-3 hover:border-dodger-500/40 transition-colors"
                                        >
                                            <div className="w-7 h-7 rounded-xl bg-white dark:bg-slate-900 flex items-center justify-center p-1 shadow-xs shrink-0">
                                                {skill.icon ? (
                                                    <i className={`${skill.icon} text-xs`}></i>
                                                ) : (
                                                    <img
                                                        src={skill.iconUrl}
                                                        alt={skill.name}
                                                        className="w-full h-full object-contain"
                                                        onError={(e) => {
                                                            e.target.style.display = 'none';
                                                        }}
                                                    />
                                                )}
                                            </div>
                                            <span className="text-xs font-bold text-slate-800 dark:text-slate-200 truncate">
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
