import React from 'react';
import { Link } from '@inertiajs/react';

export default function RecentMessagesTable({ messages }) {
    const sampleMessages = messages || [
        {
            id: 1,
            name: 'John Doe',
            email: 'john@example.com',
            message: 'Interested in working with you on a Laravel project.',
            time: '10 mins ago',
            is_read: false,
        },
        {
            id: 2,
            name: 'Sarah Smith',
            email: 'sarah@design.co',
            message: 'Can we schedule a quick call tomorrow regarding UI/UX?',
            time: '2 hours ago',
            is_read: true,
        },
    ];

    return (
        <div className="custom-card overflow-hidden rounded-3xl p-5 sm:p-6 lg:p-8">
            <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                    <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                        Recent Contact Messages
                    </h3>
                    <p className="mt-0.5 text-xs text-slate-400">
                        Latest inquiries sent through your portfolio contact
                        form.
                    </p>
                </div>
                <Link
                    href="/dashboard/messages"
                    className="w-full rounded-xl bg-slate-100 px-4 py-2 text-center text-xs font-bold text-slate-700 transition-all hover:bg-slate-200 sm:w-auto dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
                >
                    View All
                </Link>
            </div>

            <div className="-mx-5 overflow-x-auto px-5 sm:mx-0 sm:px-0">
                <table className="w-full min-w-[650px] border-collapse text-left">
                    <thead>
                        <tr className="border-b border-slate-100 text-[11px] font-bold tracking-wider text-slate-400 uppercase dark:border-slate-800">
                            <th className="px-4 py-3">Sender Name</th>
                            <th className="px-4 py-3">Email</th>
                            <th className="px-4 py-3">Message Snippet</th>
                            <th className="px-4 py-3">Time</th>
                            <th className="px-4 py-3 text-center">Status</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-xs font-medium dark:divide-slate-800/60">
                        {sampleMessages.map((msg) => (
                            <tr
                                key={msg.id}
                                className="transition-colors hover:bg-slate-50 dark:hover:bg-slate-800/30"
                            >
                                <td className="flex items-center gap-2.5 px-4 py-4 font-bold text-slate-900 dark:text-white">
                                    <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-dodger-500/10 text-[10px] font-extrabold text-dodger-500">
                                        {msg.name.charAt(0).toUpperCase()}
                                    </div>
                                    {msg.name}
                                </td>
                                <td className="px-4 py-4 text-slate-500 dark:text-slate-400">
                                    {msg.email}
                                </td>
                                <td className="max-w-xs truncate px-4 py-4 text-slate-600 dark:text-slate-300">
                                    {msg.message}
                                </td>
                                <td className="px-4 py-4 whitespace-nowrap text-slate-400">
                                    {msg.time}
                                </td>
                                <td className="px-4 py-4 text-center">
                                    {!msg.is_read ? (
                                        <span className="rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-1 text-[10px] font-bold text-emerald-600 dark:text-emerald-400">
                                            New
                                        </span>
                                    ) : (
                                        <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-bold text-slate-500 dark:bg-slate-800 dark:text-slate-400">
                                            Read
                                        </span>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
