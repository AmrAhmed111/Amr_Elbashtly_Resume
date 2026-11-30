import React from 'react';

export default function StatsGrid({ stats }) {
    const defaultStats = stats || [
        {
            title: 'Total Projects',
            value: '12',
            subtitle: '+2 this month',
            subtitleColor: 'text-emerald-600 dark:text-emerald-400',
            icon: 'fas fa-project-diagram',
            iconBox: 'text-dodger-500 bg-dodger-500/10',
        },
        {
            title: 'Unread Messages',
            value: '5',
            subtitle: '3 pending reply',
            subtitleColor: 'text-amber-600 dark:text-amber-400',
            icon: 'fas fa-envelope',
            iconBox: 'text-amber-500 bg-amber-500/10',
        },
        {
            title: 'Profile Views',
            value: '1,428',
            subtitle: '+18% vs last week',
            subtitleColor: 'text-emerald-600 dark:text-emerald-400',
            icon: 'fas fa-eye',
            iconBox: 'text-emerald-500 bg-emerald-500/10',
        },
        {
            title: 'Task Completion',
            value: '94%',
            subtitle: 'On track',
            subtitleColor: 'text-purple-600 dark:text-purple-400',
            icon: 'fas fa-check-circle',
            iconBox: 'text-purple-500 bg-purple-500/10',
        },
    ];

    return (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
            {defaultStats.map((stat, index) => (
                <div
                    key={index}
                    className="custom-card flex items-center justify-between rounded-3xl p-5 sm:p-6"
                >
                    <div>
                        <span className="text-[11px] font-bold tracking-wider text-slate-400 uppercase">
                            {stat.title}
                        </span>
                        <h3 className="mt-1 mb-1 text-2xl font-black text-slate-900 dark:text-white">
                            {stat.value}
                        </h3>
                        <span
                            className={`text-[11px] font-medium ${stat.subtitleColor}`}
                        >
                            {stat.subtitle}
                        </span>
                    </div>
                    <div
                        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-lg ${stat.iconBox}`}
                    >
                        <i className={stat.icon}></i>
                    </div>
                </div>
            ))}
        </div>
    );
}
