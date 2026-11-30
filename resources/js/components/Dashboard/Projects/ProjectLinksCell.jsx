import React from 'react';

function safeExternalUrl(url) {
    if (!url || typeof url !== 'string') return null;
    const trimmed = url.trim();
    if (trimmed.startsWith('https://') || trimmed.startsWith('http://')) {
        return trimmed;
    }
    return null;
}

export default function ProjectLinksCell({ github, codepen, liveDemo }) {
    const githubUrl = safeExternalUrl(github);
    const codepenUrl = safeExternalUrl(codepen);
    const demoUrl = safeExternalUrl(liveDemo);

    if (!githubUrl && !codepenUrl && !demoUrl) {
        return <span className="text-[11px] text-slate-400">—</span>;
    }

    return (
        <div className="flex items-center gap-2">
            {githubUrl && (
                <div className="relative group/btn">
                    <a
                        href={githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="GitHub repository"
                        className="w-8 h-8 rounded-lg bg-slate-200/70 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-300/60 dark:border-slate-700/80 hover:bg-slate-800 hover:border-slate-800 hover:text-white dark:hover:bg-white dark:hover:border-white dark:hover:text-slate-900 flex items-center justify-center shrink-0 transition-all duration-200"
                    >
                        <i className="fab fa-github text-xs leading-none"></i>
                    </a>
                    <span className="pointer-events-none opacity-0 group-hover/btn:opacity-100 translate-y-1 group-hover/btn:translate-y-0 transition-all duration-200 absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 rounded-md bg-slate-800 dark:bg-white text-white dark:text-slate-900 text-[10px] font-bold whitespace-nowrap shadow-lg z-30">
                        GitHub
                    </span>
                </div>
            )}

            {codepenUrl && (
                <div className="relative group/btn">
                    <a
                        href={codepenUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="CodePen link"
                        className="w-8 h-8 rounded-lg bg-emerald-500/10 dark:bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 hover:bg-emerald-500 hover:border-emerald-500 hover:text-white flex items-center justify-center shrink-0 transition-all duration-200"
                    >
                        <i className="fab fa-codepen text-xs leading-none"></i>
                    </a>
                    <span className="pointer-events-none opacity-0 group-hover/btn:opacity-100 translate-y-1 group-hover/btn:translate-y-0 transition-all duration-200 absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 rounded-md bg-emerald-500 text-white text-[10px] font-bold whitespace-nowrap shadow-lg z-30">
                        CodePen
                    </span>
                </div>
            )}

            {demoUrl && (
                <div className="relative group/btn">
                    <a
                        href={demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Live demo"
                        className="w-8 h-8 rounded-lg bg-violet-500/10 dark:bg-violet-500/15 text-violet-600 dark:text-violet-400 border border-violet-500/20 hover:bg-violet-500 hover:border-violet-500 hover:text-white flex items-center justify-center shrink-0 transition-all duration-200"
                    >
                        <i className="fas fa-up-right-from-square text-[11px] leading-none"></i>
                    </a>
                    <span className="pointer-events-none opacity-0 group-hover/btn:opacity-100 translate-y-1 group-hover/btn:translate-y-0 transition-all duration-200 absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 rounded-md bg-violet-500 text-white text-[10px] font-bold whitespace-nowrap shadow-lg z-30">
                        Live
                    </span>
                </div>
            )}
        </div>
    );
}
