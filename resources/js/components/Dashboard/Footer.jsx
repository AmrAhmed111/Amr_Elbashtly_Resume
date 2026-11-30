import React from 'react';
import { usePage } from '@inertiajs/react';

function formatTitleCase(name = '') {
    return name
        .trim()
        .split(/\s+/)
        .filter(Boolean)
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
        .join(' ');
}

export default function Footer() {
    const { props } = usePage();
    const currentYear = new Date().getFullYear();
    const ownerName = formatTitleCase(props.auth?.user?.name || 'Amr Elbashtly');

    return (
        <footer className="mt-auto py-6 relative z-10 border-t border-slate-200/80 dark:border-slate-800/80 bg-slate-50/50 dark:bg-darkbg/50 backdrop-blur-md transition-all duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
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
