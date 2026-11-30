import React from 'react';

export default function Navbar({
    isCollapsed,
    onToggleSidebar,
    darkMode,
    onToggleTheme,
}) {
    return (
        <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-slate-200 bg-white/90 px-4 backdrop-blur-md sm:px-6 dark:border-slate-800 dark:bg-[#0B0F19]/90">
            <div className="flex min-w-0 items-center gap-3 sm:gap-4">
                <button
                    onClick={onToggleSidebar}
                    aria-label="Toggle Sidebar"
                    className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl bg-slate-100 text-slate-600 shadow-sm transition-all hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
                >
                    <i
                        className={`fas ${isCollapsed ? 'fa-indent rotate-180' : 'fa-outdent'} text-sm transition-transform duration-300`}
                    ></i>
                </button>
                <h2 className="truncate text-sm font-extrabold text-slate-900 sm:text-lg dark:text-white">
                    Welcome back, Amr! 👋
                </h2>
            </div>

            <div className="flex shrink-0 items-center gap-3">
                <button
                    onClick={onToggleTheme}
                    aria-label="Toggle Theme"
                    className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-2xl border border-slate-200 bg-slate-100 text-slate-600 shadow-sm transition-all hover:scale-105 dark:border-slate-700 dark:bg-slate-800 dark:text-amber-400"
                >
                    <i
                        className={`fas ${darkMode ? 'fa-sun' : 'fa-moon'} text-sm`}
                    ></i>
                </button>

                <div className="relative">
                    <button className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-2xl border border-slate-200 bg-slate-100 text-slate-600 shadow-sm transition-all hover:scale-105 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
                        <i className="fas fa-bell text-sm"></i>
                        <span className="absolute top-2 right-2 h-2 w-2 animate-pulse rounded-full bg-red-500"></span>
                    </button>
                </div>
            </div>
        </header>
    );
}
