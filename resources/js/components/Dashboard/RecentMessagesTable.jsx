import React from 'react';
import { Link } from '@inertiajs/react';
import MessageStatusBadge from './MessageStatusBadge';

function formatDateAndTime12h(value) {
    if (!value || typeof value !== 'string') {
        return { date: '—', time: null };
    }

    const trimmed = value.trim();
    if (!trimmed) {
        return { date: '—', time: null };
    }

    const isoMatch = trimmed.match(
        /^(\d{4})-(\d{2})-(\d{2})(?:[T\s](\d{2}):(\d{2})(?::(\d{2}))?(?:\.\d+)?(Z|[+-]\d{2}:?\d{2})?)?/i,
    );

    if (isoMatch) {
        const [, year, month, day, rawHour, rawMinute, rawSecond, tz] =
            isoMatch;

        if (rawHour !== undefined && rawMinute !== undefined) {
            const parsedWithTz = tz
                ? new Date(
                      `${year}-${month}-${day}T${rawHour}:${rawMinute}:${rawSecond || '00'}${tz}`,
                  )
                : new Date(
                      Number(year),
                      Number(month) - 1,
                      Number(day),
                      Number(rawHour),
                      Number(rawMinute),
                  );

            if (!Number.isNaN(parsedWithTz.getTime())) {
                const y = tz ? parsedWithTz.getFullYear() : year;
                const m = tz
                    ? String(parsedWithTz.getMonth() + 1).padStart(2, '0')
                    : month;
                const d = tz
                    ? String(parsedWithTz.getDate()).padStart(2, '0')
                    : day;

                const hours24 = tz ? parsedWithTz.getHours() : Number(rawHour);
                const minutes = tz
                    ? String(parsedWithTz.getMinutes()).padStart(2, '0')
                    : rawMinute;
                const period = hours24 >= 12 ? 'PM' : 'AM';
                const hours12 = String(hours24 % 12 || 12).padStart(2, '0');

                return {
                    date: `${y}-${m}-${d}`,
                    time: `${hours12}:${minutes} ${period}`,
                };
            }
        }

        return {
            date: `${year}-${month}-${day}`,
            time: null,
        };
    }

    const parsed = new Date(trimmed);
    if (!Number.isNaN(parsed.getTime())) {
        const year = parsed.getFullYear();
        const month = String(parsed.getMonth() + 1).padStart(2, '0');
        const day = String(parsed.getDate()).padStart(2, '0');

        const hours24 = parsed.getHours();
        const minutes = String(parsed.getMinutes()).padStart(2, '0');
        const period = hours24 >= 12 ? 'PM' : 'AM';
        const hours12 = String(hours24 % 12 || 12).padStart(2, '0');

        return {
            date: `${year}-${month}-${day}`,
            time: `${hours12}:${minutes} ${period}`,
        };
    }

    return { date: trimmed, time: null };
}

export default function RecentMessagesTable({ messages }) {
    const rows = Array.isArray(messages) ? messages : [];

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
                    href="/messages"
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
                        {rows.length === 0 ? (
                            <tr>
                                <td
                                    colSpan="5"
                                    className="px-4 py-10 text-center text-xs text-slate-400"
                                >
                                    No recent messages yet.
                                </td>
                            </tr>
                        ) : (
                            rows.map((msg) => {
                                const created = formatDateAndTime12h(
                                    msg.created_at,
                                );
                                const senderName = msg.name || 'Visitor';

                                return (
                                    <tr
                                        key={msg.id}
                                        className="transition-colors hover:bg-slate-50 dark:hover:bg-slate-800/30"
                                    >
                                        <td className="flex items-center gap-2.5 px-4 py-4 font-bold text-slate-900 dark:text-white">
                                            <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-dodger-500/10 text-[10px] font-extrabold text-dodger-500">
                                                {senderName
                                                    .charAt(0)
                                                    .toUpperCase()}
                                            </div>
                                            <span>{senderName}</span>
                                        </td>
                                        <td className="px-4 py-4 text-slate-500 dark:text-slate-400">
                                            {msg.email}
                                        </td>
                                        <td className="max-w-xs truncate px-4 py-4 text-slate-600 dark:text-slate-300">
                                            {msg.message}
                                        </td>
                                        <td className="px-4 py-4 whitespace-nowrap text-slate-400">
                                            <span>{created.date}</span>
                                            {created.time && (
                                                <span className="ml-1.5 text-[10px] text-slate-400/80">
                                                    {created.time}
                                                </span>
                                            )}
                                        </td>
                                        <td className="px-4 py-4 text-center">
                                            <MessageStatusBadge
                                                readAt={msg.read_at}
                                            />
                                        </td>
                                    </tr>
                                );
                            })
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
