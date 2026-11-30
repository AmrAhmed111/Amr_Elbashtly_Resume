import React from 'react';

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="py-8 relative z-10 border-t border-slate-200/80 dark:border-slate-800/80 bg-slate-50/50 dark:bg-darkbg/50 backdrop-blur-md">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
                <p className="text-xs text-slate-500">
                    &copy; {currentYear} <span className="font-bold text-slate-700 dark:text-slate-300">Amr Elbashtly</span>. All rights reserved.
                </p>
            </div>
        </footer>
    );
}
