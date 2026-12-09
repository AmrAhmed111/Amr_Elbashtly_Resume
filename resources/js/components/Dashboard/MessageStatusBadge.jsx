import React from 'react';

export default function MessageStatusBadge({ readAt }) {
    const isRead = Boolean(readAt);

    if (!isRead) {
        return (
            <span className="inline-flex items-center rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-1 text-[10px] font-bold text-emerald-600 dark:text-emerald-400">
                New
            </span>
        );
    }

    return (
        <span className="inline-flex items-center rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-bold text-slate-500 dark:bg-slate-800 dark:text-slate-400">
            Read
        </span>
    );
}
