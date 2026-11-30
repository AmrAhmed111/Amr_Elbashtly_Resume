import React from 'react';

export default function TechSlider() {
    const extraTechnologies = [
        // 1. Programming Languages
        {
            name: 'C',
            iconUrl:
                'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/c/c-original.svg',
        },
        {
            name: 'C++',
            iconUrl:
                'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg',
        },
        {
            name: 'C#',
            iconUrl:
                'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/csharp/csharp-original.svg',
        },
        {
            name: 'Python',
            iconUrl:
                'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg',
        },
        {
            name: 'Dart',
            iconUrl:
                'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/dart/dart-original.svg',
        },
        {
            name: 'Visual Basic',
            iconUrl:
                'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/visualstudio/visualstudio-plain.svg',
        },
        {
            name: 'XML',
            iconUrl:
                'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/xml/xml-original.svg',
        },

        // 2. Libraries & Data Science / UI
        {
            name: 'jQuery',
            iconUrl:
                'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jquery/jquery-original.svg',
        },
        {
            name: 'AJAX',
            iconUrl:
                'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg',
        },
        {
            name: 'NumPy',
            iconUrl:
                'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/numpy/numpy-original.svg',
        },
        {
            name: 'Pandas',
            iconUrl:
                'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pandas/pandas-original.svg',
        },
        {
            name: 'Tkinter',
            iconUrl:
                'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg',
        },
        {
            name: 'CLIPS (AI)',
            iconUrl:
                'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg',
        },

        // 3. Frameworks & Environments
        {
            name: 'Vue.js',
            iconUrl:
                'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vuejs/vuejs-original.svg',
        },
        {
            name: 'Node.js',
            iconUrl:
                'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg',
        },
        {
            name: 'Flutter',
            iconUrl:
                'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg',
        },
        {
            name: 'Filament Laravel',
            isCustomSvg: true,
            svgContent: (
                <svg
                    className="h-5 w-5 shrink-0"
                    viewBox="0 0 32 32"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <path
                        d="M9.5 6.5L25.5 6.5L22.5 11.5L6.5 11.5L9.5 6.5Z"
                        fill="#F59E0B"
                    />
                    <path
                        d="M6.5 14.5L20.5 14.5L17.5 19.5L3.5 19.5L6.5 14.5Z"
                        fill="#D97706"
                    />
                    <path
                        d="M9.5 6.5L14.5 6.5L8.5 26.5L3.5 26.5L9.5 6.5Z"
                        fill="#FBBF24"
                    />
                </svg>
            ),
        },
        {
            name: 'OOP & PDO',
            iconUrl:
                'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg',
        },

        // 4. Tools, Databases & IDEs
        {
            name: 'SQL Server',
            iconUrl:
                'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/microsoftsqlserver/microsoftsqlserver-plain.svg',
        },
        {
            name: 'Git',
            iconUrl:
                'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg',
        },
        {
            name: 'GitHub',
            iconUrl:
                'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg',
        },
        {
            name: 'Postman',
            iconUrl:
                'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postman/postman-original.svg',
        },
        {
            name: 'Vite',
            iconUrl:
                'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vitejs/vitejs-original.svg',
        },
        {
            name: 'NPM',
            iconUrl:
                'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/npm/npm-original-wordmark.svg',
        },
        {
            name: 'VS Code',
            iconUrl:
                'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg',
        },
        {
            name: 'Visual Studio',
            iconUrl:
                'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/visualstudio/visualstudio-plain.svg',
        },
    ];

    const duplicatedTechnologies = [...extraTechnologies, ...extraTechnologies];

    return (
        <div className="relative overflow-hidden py-10">
            <div className="mx-auto mb-5 max-w-7xl px-4 text-center sm:px-6">
                <p className="text-xs font-bold tracking-widest text-slate-400 uppercase dark:text-slate-500">
                    Additional Languages, Libraries & Tools
                </p>
            </div>

            {/* Marquee Container */}
            <div className="group relative flex w-full overflow-x-hidden">
                <div className="pointer-events-none absolute top-0 bottom-0 left-0 z-10 w-20 bg-gradient-to-r from-slate-50 to-transparent dark:from-darkbg"></div>
                <div className="pointer-events-none absolute top-0 right-0 bottom-0 z-10 w-20 bg-gradient-to-l from-slate-50 to-transparent dark:from-darkbg"></div>

                {/* Moving Track */}
                <div className="animate-marquee flex space-x-4 py-2">
                    {duplicatedTechnologies.map((tech, index) => (
                        <div
                            key={`tech-${index}`}
                            className="glass-card flex shrink-0 items-center gap-3 rounded-2xl border border-slate-200/60 px-4 py-2.5 shadow-xs select-none dark:border-slate-700/50"
                        >
                            {tech.isCustomSvg ? (
                                tech.svgContent
                            ) : (
                                <img
                                    src={tech.iconUrl}
                                    alt={tech.name}
                                    className={`h-5 w-5 shrink-0 object-contain ${tech.name === 'GitHub' ? 'dark:invert' : ''}`}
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
