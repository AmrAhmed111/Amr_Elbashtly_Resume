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
                <div className="group/btn relative">
                    <a
                        href={githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="GitHub repository"
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-300/60 bg-slate-200/70 text-slate-700 transition-all duration-200 hover:border-slate-800 hover:bg-slate-800 hover:text-white dark:border-slate-700/80 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-white dark:hover:bg-white dark:hover:text-slate-900"
                    >
                        <i className="fab fa-github text-xs leading-none"></i>
                    </a>
                    <span className="pointer-events-none absolute -top-8 left-1/2 z-30 -translate-x-1/2 translate-y-1 rounded-md bg-slate-800 px-2 py-1 text-[10px] font-bold whitespace-nowrap text-white opacity-0 shadow-lg transition-all duration-200 group-hover/btn:translate-y-0 group-hover/btn:opacity-100 dark:bg-white dark:text-slate-900">
                        GitHub
                    </span>
                </div>
            )}

            {codepenUrl && (
                <div className="group/btn relative">
                    <a
                        href={codepenUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="CodePen link"
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-emerald-500/20 bg-emerald-500/10 text-emerald-600 transition-all duration-200 hover:border-emerald-500 hover:bg-emerald-500 hover:text-white dark:bg-emerald-500/15 dark:text-emerald-400"
                    >
                        <i className="fab fa-codepen text-xs leading-none"></i>
                    </a>
                    <span className="pointer-events-none absolute -top-8 left-1/2 z-30 -translate-x-1/2 translate-y-1 rounded-md bg-emerald-500 px-2 py-1 text-[10px] font-bold whitespace-nowrap text-white opacity-0 shadow-lg transition-all duration-200 group-hover/btn:translate-y-0 group-hover/btn:opacity-100">
                        CodePen
                    </span>
                </div>
            )}

            {demoUrl && (
                <div className="group/btn relative">
                    <a
                        href={demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Live demo"
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-violet-500/20 bg-violet-500/10 text-violet-600 transition-all duration-200 hover:border-violet-500 hover:bg-violet-500 hover:text-white dark:bg-violet-500/15 dark:text-violet-400"
                    >
                        <i className="fas fa-up-right-from-square text-[11px] leading-none"></i>
                    </a>
                    <span className="pointer-events-none absolute -top-8 left-1/2 z-30 -translate-x-1/2 translate-y-1 rounded-md bg-violet-500 px-2 py-1 text-[10px] font-bold whitespace-nowrap text-white opacity-0 shadow-lg transition-all duration-200 group-hover/btn:translate-y-0 group-hover/btn:opacity-100">
                        Live
                    </span>
                </div>
            )}
        </div>
    );
}
