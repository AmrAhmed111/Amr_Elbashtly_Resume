import React from 'react';
import { Link } from '@inertiajs/react';

export default function RecentMessagesTable({ messages }) {
    const sampleMessages = messages || [
        { id: 1, name: 'John Doe', email: 'john@example.com', message: 'Interested in working with you on a Laravel project.', time: '10 mins ago', is_read: false },
        { id: 2, name: 'Sarah Smith', email: 'sarah@design.co', message: 'Can we schedule a quick call tomorrow regarding UI/UX?', time: '2 hours ago', is_read: true },
    ];

    return (
        <div className="p-5 sm:p-6 lg:p-8 rounded-3xl custom-card overflow-hidden">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                <div>
                    <h3 className="text-base font-extrabold text-slate-900 dark:text-white">Recent Contact Messages</h3>
                    <p className="text-xs text-slate-400 mt-0.5">Latest inquiries sent through your portfolio contact form.</p>
                </div>
                <Link
                    href="/dashboard/messages"
                    className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-xs font-bold transition-all text-slate-700 dark:text-slate-300 text-center w-full sm:w-auto"
                >
                    View All
                </Link>
            </div>

            <div className="overflow-x-auto -mx-5 sm:mx-0 px-5 sm:px-0">
                <table className="w-full text-left border-collapse min-w-[650px]">
                    <thead>
                        <tr className="border-b border-slate-100 dark:border-slate-800 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                            <th className="py-3 px-4">Sender Name</th>
                            <th className="py-3 px-4">Email</th>
                            <th className="py-3 px-4">Message Snippet</th>
                            <th className="py-3 px-4">Time</th>
                            <th className="py-3 px-4 text-center">Status</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60 text-xs font-medium">
                        {sampleMessages.map((msg) => (
                            <tr key={msg.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors">
                                <td className="py-4 px-4 font-bold flex items-center gap-2.5 text-slate-900 dark:text-white">
                                    <div className="w-7 h-7 rounded-lg bg-dodger-500/10 text-dodger-500 flex items-center justify-center text-[10px] font-extrabold shrink-0">
                                        {msg.name.charAt(0).toUpperCase()}
                                    </div>
                                    {msg.name}
                                </td>
                                <td className="py-4 px-4 text-slate-500 dark:text-slate-400">{msg.email}</td>
                                <td className="py-4 px-4 text-slate-600 dark:text-slate-300 max-w-xs truncate">{msg.message}</td>
                                <td className="py-4 px-4 text-slate-400 whitespace-nowrap">{msg.time}</td>
                                <td className="py-4 px-4 text-center">
                                    {!msg.is_read ? (
                                        <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">New</span>
                                    ) : (
                                        <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400">Read</span>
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
