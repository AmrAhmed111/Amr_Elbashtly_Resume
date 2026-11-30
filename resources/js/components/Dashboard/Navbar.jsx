import React from 'react';

export default function Navbar({ isCollapsed, onToggleSidebar, darkMode, onToggleTheme }) {
    return (
        <header className="sticky top-0 z-30 h-20 bg-white/90 dark:bg-[#0B0F19]/90 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 px-4 sm:px-6 flex items-center justify-between">
            <div className="flex items-center gap-3 sm:gap-4 min-w-0">
                <button
                    onClick={onToggleSidebar}
                    aria-label="Toggle Sidebar"
                    className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 flex items-center justify-center transition-all cursor-pointer shadow-sm shrink-0"
                >
                    <i className={`fas ${isCollapsed ? 'fa-indent rotate-180' : 'fa-outdent'} text-sm transition-transform duration-300`}></i>
                </button>
                <h2 className="text-sm sm:text-lg font-extrabold text-slate-900 dark:text-white truncate">
                    Welcome back, Amr! 👋
                </h2>
            </div>

            <div className="flex items-center gap-3 shrink-0">
                <button
                    onClick={onToggleTheme}
                    aria-label="Toggle Theme"
                    className="w-10 h-10 rounded-2xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-600 dark:text-amber-400 hover:scale-105 transition-all shadow-sm cursor-pointer"
                >
                    <i className={`fas ${darkMode ? 'fa-sun' : 'fa-moon'} text-sm`}></i>
                </button>

                <div className="relative">
                    <button className="w-10 h-10 rounded-2xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:scale-105 transition-all shadow-sm cursor-pointer">
                        <i className="fas fa-bell text-sm"></i>
                        <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
                    </button>
                </div>
            </div>
        </header>
    );
}
