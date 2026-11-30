import React from 'react';

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="relative z-10 border-t border-slate-200/80 bg-slate-50/50 py-8 backdrop-blur-md dark:border-slate-800/80 dark:bg-darkbg/50">
            <div className="mx-auto max-w-7xl px-4 text-center sm:px-6">
                <p className="text-xs text-slate-500">
                    &copy; {currentYear}{' '}
                    <span className="font-bold text-slate-700 dark:text-slate-300">
                        Amr Elbashtly
                    </span>
                    . All rights reserved.
                </p>
            </div>
        </footer>
    );
}
