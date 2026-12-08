import React, { useEffect, useRef, useState } from 'react';
import { Link, router, usePage } from '@inertiajs/react';

function formatShortTime(value) {
    if (!value || typeof value !== 'string') return '';
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return value;

    return date.toLocaleString([], {
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
    });
}

export default function Navbar({
    isCollapsed,
    onToggleSidebar,
    darkMode,
    onToggleTheme,
}) {
    const { unreadMessagesCount = 0, recentMessages = [] } = usePage().props;
    const [isOpen, setIsOpen] = useState(false);
    const [markingId, setMarkingId] = useState(null);
    const dropdownRef = useRef(null);

    const unreadList = [...recentMessages].sort(
        (a, b) => Number(b.id) - Number(a.id),
    );

    useEffect(() => {
        if (!isOpen) return;

        const handleOutsideClick = (e) => {
            if (
                dropdownRef.current &&
                !dropdownRef.current.contains(e.target)
            ) {
                setIsOpen(false);
            }
        };

        const handleEscape = (e) => {
            if (e.key === 'Escape') {
                setIsOpen(false);
            }
        };

        document.addEventListener('mousedown', handleOutsideClick);
        document.addEventListener('keydown', handleEscape);

        return () => {
            document.removeEventListener('mousedown', handleOutsideClick);
            document.removeEventListener('keydown', handleEscape);
        };
    }, [isOpen]);

    const handleQuickMarkRead = (e, id) => {
        e.preventDefault();
        e.stopPropagation();
        if (!id || markingId) return;

        router.patch(
            `/messages/${id}/read`,
            {},
            {
                preserveScroll: true,
                onStart: () => setMarkingId(id),
                onFinish: () => setMarkingId(null),
            },
        );
    };

    const handleOpenMessage = (msg) => {
        setIsOpen(false);
        if (!msg?.read_at) {
            router.patch(
                `/messages/${msg.id}/read`,
                {},
                {
                    preserveScroll: true,
                    onSuccess: () => router.visit('/messages'),
                },
            );
            return;
        }
        router.visit('/messages');
    };

    const badgeLabel =
        unreadMessagesCount > 99 ? '99+' : String(unreadMessagesCount);

    return (
        <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-slate-200 bg-white/90 px-4 backdrop-blur-md sm:px-6 dark:border-slate-800 dark:bg-[#0B0F19]/90">
            <div className="flex min-w-0 items-center gap-3 sm:gap-4">
                <button
                    type="button"
                    onClick={onToggleSidebar}
                    aria-label="Toggle Sidebar"
                    className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl bg-slate-100 text-slate-600 shadow-sm transition-all hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
                >
                    <i
                        className={`fas ${isCollapsed ? 'fa-indent rotate-180' : 'fa-outdent'} text-sm transition-transform duration-300`}
                    ></i>
                </button>
                <h2 className="truncate text-sm font-extrabold text-slate-900 sm:text-lg dark:text-white">
                    Welcome back, Amr! 👋
                </h2>
            </div>

            <div className="flex shrink-0 items-center gap-3">
                <button
                    type="button"
                    onClick={onToggleTheme}
                    aria-label="Toggle Theme"
                    className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-2xl border border-slate-200 bg-slate-100 text-slate-600 shadow-sm transition-all hover:scale-105 dark:border-slate-700 dark:bg-slate-800 dark:text-amber-400"
                >
                    <i
                        className={`fas ${darkMode ? 'fa-sun' : 'fa-moon'} text-sm`}
                    ></i>
                </button>

                <div ref={dropdownRef} className="relative">
                    <button
                        type="button"
                        onClick={() => setIsOpen((prev) => !prev)}
                        aria-expanded={isOpen}
                        aria-label="Notifications"
                        className="relative flex h-10 w-10 cursor-pointer items-center justify-center rounded-2xl border border-slate-200 bg-slate-100 text-slate-600 shadow-sm transition-all hover:scale-105 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                    >
                        <i className="fas fa-bell text-sm"></i>
                        {unreadMessagesCount > 0 && (
                            <span className="absolute -top-1.5 -right-1.5 flex min-w-5 items-center justify-center rounded-full bg-rose-600 px-1.5 py-0.5 text-[10px] font-extrabold text-white shadow-sm">
                                {badgeLabel}
                            </span>
                        )}
                    </button>

                    {isOpen && (
                        <div className="absolute right-0 z-40 mt-2.5 w-80 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl sm:w-96 dark:border-slate-800 dark:bg-[#131B2E]">
                            <div className="flex items-center justify-between gap-2 border-b border-slate-100 px-4 py-3 dark:border-slate-800">
                                <div className="flex items-center gap-2">
                                    <span className="text-xs font-extrabold text-slate-900 dark:text-white">
                                        Unread Messages
                                    </span>
                                    <span className="rounded-full bg-amber-500/15 px-2 py-0.5 text-[10px] font-bold text-amber-600 dark:text-amber-400">
                                        {unreadMessagesCount}
                                    </span>
                                </div>

                                <Link
                                    href="/messages"
                                    onClick={() => setIsOpen(false)}
                                    className="text-[11px] font-bold text-dodger-600 hover:underline dark:text-dodger-400"
                                >
                                    All messages
                                </Link>
                            </div>

                            <div className="max-h-80 divide-y divide-slate-100 overflow-y-auto dark:divide-slate-800/70">
                                {unreadList.length === 0 ? (
                                    <div className="flex flex-col items-center justify-center gap-1.5 px-4 py-9 text-center">
                                        <i className="fas fa-check-circle text-lg text-emerald-500"></i>
                                        <p className="text-xs font-bold text-slate-600 dark:text-slate-300">
                                            No unread messages
                                        </p>
                                        <p className="text-[11px] text-slate-400">
                                            All caught up! Check all messages
                                            anytime.
                                        </p>
                                    </div>
                                ) : (
                                    unreadList.map((msg) => (
                                        <div
                                            key={msg.id}
                                            onClick={() =>
                                                handleOpenMessage(msg)
                                            }
                                            role="button"
                                            tabIndex={0}
                                            onKeyDown={(e) => {
                                                if (
                                                    e.key === 'Enter' ||
                                                    e.key === ' '
                                                ) {
                                                    e.preventDefault();
                                                    handleOpenMessage(msg);
                                                }
                                            }}
                                            className="group flex cursor-pointer items-start justify-between gap-3 bg-amber-500/[0.04] px-4 py-3 text-left transition-colors hover:bg-slate-50 dark:hover:bg-slate-800/40"
                                        >
                                            <div className="min-w-0 flex-1">
                                                <div className="flex items-center justify-between gap-2">
                                                    <div className="flex min-w-0 items-center gap-1.5">
                                                        <span className="h-2 w-2 shrink-0 rounded-full bg-amber-500"></span>
                                                        <span className="truncate text-xs font-bold text-slate-900 dark:text-white">
                                                            {msg.name}
                                                        </span>
                                                    </div>
                                                    <span className="shrink-0 text-[10px] text-slate-400">
                                                        {formatShortTime(
                                                            msg.created_at,
                                                        )}
                                                    </span>
                                                </div>

                                                <div className="truncate text-[10px] text-slate-400">
                                                    {msg.email}
                                                </div>

                                                <p className="mt-1 line-clamp-2 text-[11px] leading-relaxed text-slate-600 dark:text-slate-300">
                                                    {msg.message}
                                                </p>
                                            </div>

                                            <button
                                                type="button"
                                                disabled={markingId === msg.id}
                                                onClick={(e) =>
                                                    handleQuickMarkRead(
                                                        e,
                                                        msg.id,
                                                    )
                                                }
                                                title="Mark as read"
                                                aria-label={`Mark message from ${msg.name} as read`}
                                                className="mt-0.5 flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-emerald-500/25 bg-emerald-500/10 text-emerald-600 transition-colors hover:bg-emerald-600 hover:text-white disabled:opacity-50 dark:text-emerald-400"
                                            >
                                                <i
                                                    className={`fas ${markingId === msg.id ? 'fa-spinner fa-spin' : 'fa-check'} text-[10px]`}
                                                ></i>
                                            </button>
                                        </div>
                                    ))
                                )}
                            </div>

                            <div className="border-t border-slate-100 bg-slate-50/60 px-4 py-2.5 text-center dark:border-slate-800 dark:bg-slate-800/30">
                                <Link
                                    href="/messages"
                                    onClick={() => setIsOpen(false)}
                                    className="hover:text-dodger-700 inline-flex items-center gap-1.5 text-[11px] font-bold text-dodger-600 transition-colors dark:text-dodger-400"
                                >
                                    <span>Open all messages</span>
                                    <i className="fas fa-arrow-right text-[10px]"></i>
                                </Link>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
}
