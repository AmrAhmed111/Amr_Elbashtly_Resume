import React from 'react';

export default function TechSlider() {
    const extraTechnologies = [
        // 1. Programming Languages
        { name: 'C', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/c/c-original.svg' },
        { name: 'C++', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg' },
        { name: 'C#', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/csharp/csharp-original.svg' },
        { name: 'Python', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg' },
        { name: 'Dart', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/dart/dart-original.svg' },
        { name: 'Visual Basic', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/visualstudio/visualstudio-plain.svg' },
        { name: 'XML', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/xml/xml-original.svg' },

        // 2. Libraries & Data Science / UI
        { name: 'jQuery', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jquery/jquery-original.svg' },
        { name: 'AJAX', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg' },
        { name: 'NumPy', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/numpy/numpy-original.svg' },
        { name: 'Pandas', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pandas/pandas-original.svg' },
        { name: 'Tkinter', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg' },
        { name: 'CLIPS (AI)', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg' },

        // 3. Frameworks & Environments
        { name: 'Vue.js', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vuejs/vuejs-original.svg' },
        { name: 'Node.js', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg' },
        { name: 'Flutter', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg' },
        {
            name: 'Filament Laravel',
            isCustomSvg: true,
            svgContent: (
                <svg className="w-5 h-5 shrink-0" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M9.5 6.5L25.5 6.5L22.5 11.5L6.5 11.5L9.5 6.5Z" fill="#F59E0B"/>
                    <path d="M6.5 14.5L20.5 14.5L17.5 19.5L3.5 19.5L6.5 14.5Z" fill="#D97706"/>
                    <path d="M9.5 6.5L14.5 6.5L8.5 26.5L3.5 26.5L9.5 6.5Z" fill="#FBBF24"/>
                </svg>
            )
        },
        { name: 'OOP & PDO', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg' },

        // 4. Tools, Databases & IDEs
        { name: 'SQL Server', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/microsoftsqlserver/microsoftsqlserver-plain.svg' },
        { name: 'Git', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg' },
        { name: 'GitHub', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg' },
        { name: 'Postman', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postman/postman-original.svg' },
        { name: 'Vite', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vitejs/vitejs-original.svg' },
        { name: 'NPM', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/npm/npm-original-wordmark.svg' },
        { name: 'VS Code', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg' },
        { name: 'Visual Studio', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/visualstudio/visualstudio-plain.svg' },
    ];

    const duplicatedTechnologies = [...extraTechnologies, ...extraTechnologies];

    return (
        <div className="py-10 relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-5 text-center">
                <p className="text-xs font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
                    Additional Languages, Libraries & Tools
                </p>
            </div>

            {/* Marquee Container */}
            <div className="relative w-full flex overflow-x-hidden group">
                <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-slate-50 dark:from-darkbg to-transparent z-10 pointer-events-none"></div>
                <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-slate-50 dark:from-darkbg to-transparent z-10 pointer-events-none"></div>

                {/* Moving Track */}
                <div className="flex animate-marquee space-x-4 py-2">
                    {duplicatedTechnologies.map((tech, index) => (
                        <div
                            key={`tech-${index}`}
                            className="glass-card px-4 py-2.5 rounded-2xl flex items-center gap-3 shrink-0 border border-slate-200/60 dark:border-slate-700/50 shadow-xs select-none"
                        >
                            {tech.isCustomSvg ? (
                                tech.svgContent
                            ) : (
                                <img
                                    src={tech.iconUrl}
                                    alt={tech.name}
                                    className={`w-5 h-5 object-contain shrink-0 ${tech.name === 'GitHub' ? 'dark:invert' : ''}`}
                                    onError={(e) => {
                                        e.target.style.display = 'none';
                                    }}
                                />
                            )}
                            <span className="text-xs font-bold text-slate-700 dark:text-slate-200">
                                {tech.name}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
