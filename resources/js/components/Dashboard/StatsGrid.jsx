import React from 'react';
import { Link } from '@inertiajs/react';

function normalizeStats(stats) {
    if (!Array.isArray(stats) || stats.length === 0) {
        return [
            {
                id: 'projects',
                title: 'Total Projects',
                value: 0,
                subtitle: 'No project data yet',
                subtitleColor: 'text-slate-500 dark:text-slate-400',
                icon: 'fas fa-folder-open',
                iconBox: 'text-dodger-500 bg-dodger-500/10',
                href: '/manage_projects',
                highlight: false,
            },
            {
                id: 'categories',
                title: 'Categories',
                value: 0,
                subtitle: 'Organized groups',
                subtitleColor: 'text-violet-600 dark:text-violet-400',
                icon: 'fas fa-tags',
                iconBox: 'text-violet-500 bg-violet-500/10',
                href: '/categories',
                highlight: false,
            },
            {
                id: 'unread_messages',
                title: 'Unread Messages',
                value: 0,
                subtitle: 'All caught up',
                subtitleColor: 'text-emerald-600 dark:text-emerald-400',
                icon: 'fas fa-envelope',
                iconBox: 'text-amber-500 bg-amber-500/10',
                href: '/messages?status=unread',
                highlight: false,
            },
            {
                id: 'total_messages',
                title: 'Total Messages',
                value: 0,
                subtitle: 'Portfolio inquiries',
                subtitleColor: 'text-slate-500 dark:text-slate-400',
                icon: 'fas fa-inbox',
                iconBox: 'text-emerald-500 bg-emerald-500/10',
                href: '/messages',
                highlight: false,
            },
        ];
    }

    return stats.map((item, idx) => ({
        id: item?.id ?? item?.title ?? `stat-${idx}`,
        title: String(item?.title ?? 'Metric'),
        value: item?.value ?? 0,
        subtitle: item?.subtitle ? String(item.subtitle) : '',
        subtitleColor:
            item?.subtitleColor || 'text-slate-500 dark:text-slate-400',
        icon: item?.icon || 'fas fa-chart-simple',
        iconBox:
            item?.iconBox ||
            'text-dodger-500 bg-dodger-500/10 dark:text-dodger-400',
        href:
            typeof item?.href === 'string' && item.href.trim() !== ''
                ? item.href.trim()
                : null,
        highlight: Boolean(item?.highlight),
    }));
}

function StatCardContent({ stat }) {
    return (
        <>
            <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                    <span className="truncate text-[11px] font-bold tracking-wider text-slate-400 uppercase">
                        {stat.title}
                    </span>
                    {stat.highlight && (
                        <span className="h-2 w-2 shrink-0 rounded-full bg-amber-500" />
                    )}
                </div>

                <h3 className="mt-1.5 mb-1 text-2xl font-black tracking-tight text-slate-900 dark:text-white">
                    {stat.value}
                </h3>

                {stat.subtitle && (
                    <span
                        className={`block truncate text-[11px] font-medium ${stat.subtitleColor}`}
                    >
                        {stat.subtitle}
                    </span>
                )}
            </div>

            <div className="flex items-center gap-2.5">
                <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-lg transition-transform duration-200 group-hover:scale-105 ${stat.iconBox}`}
                >
                    <i className={stat.icon}></i>
                </div>
                {stat.href && (
                    <i className="fas fa-chevron-right hidden text-[10px] text-slate-300 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-slate-500 sm:inline-block dark:text-slate-600 dark:group-hover:text-slate-400"></i>
                )}
            </div>
        </>
    );
}

export default function StatsGrid({ stats }) {
    const items = normalizeStats(stats);

    return (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
            {items.map((stat) => {
                const cardClasses = `custom-card group flex items-center justify-between gap-3 rounded-3xl p-5 text-left transition-all duration-200 sm:p-6 ${
                    stat.href
                        ? 'cursor-pointer hover:-translate-y-0.5 hover:border-dodger-500/40 hover:shadow-md'
                        : ''
                } ${
                    stat.highlight
                        ? 'ring-1 ring-amber-500/30 dark:ring-amber-400/25'
                        : ''
                }`;

                if (stat.href) {
                    return (
                        <Link
                            key={stat.id}
                            href={stat.href}
                            className={cardClasses}
                        >
                            <StatCardContent stat={stat} />
                        </Link>
                    );
                }

                return (
                    <div key={stat.id} className={cardClasses}>
                        <StatCardContent stat={stat} />
                    </div>
                );
            })}
        </div>
    );
}
