import React from 'react';
import { usePage } from '@inertiajs/react';

function formatTitleCase(name = '') {
    return name
        .trim()
        .split(/\s+/)
        .filter(Boolean)
        .map(
            (word) =>
                word.charAt(0).toUpperCase() + word.slice(1).toLowerCase(),
        )
        .join(' ');
}

export default function Footer() {
    const { props } = usePage();
    const currentYear = new Date().getFullYear();
    const ownerName = formatTitleCase(
        props.auth?.user?.name || 'Amr Elbashtly',
    );

    return (
        <footer className="relative z-10 mt-auto border-t border-slate-200/80 bg-slate-50/50 py-6 backdrop-blur-md transition-all duration-300 dark:border-slate-800/80 dark:bg-darkbg/50">
            <div className="mx-auto max-w-7xl px-4 text-center sm:px-6">
                <p className="text-xs text-slate-500">
                    &copy; {currentYear}{' '}
                    <span className="font-bold text-slate-700 dark:text-slate-300">
                        {ownerName}
                    </span>
                    . All rights reserved.
                </p>
            </div>
        </footer>
    );
}
