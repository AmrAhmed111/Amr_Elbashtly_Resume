import React from 'react';
import { Link, usePage, router } from '@inertiajs/react';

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

function getInitials(name = '') {
    const parts = name.trim().split(/\s+/).filter(Boolean);
    if (parts.length === 0) return 'U';
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function normalizePath(url = '/') {
    const withoutQuery = url.split('?')[0].split('#')[0];
    if (withoutQuery.length > 1 && withoutQuery.endsWith('/')) {
        return withoutQuery.slice(0, -1);
    }
    return withoutQuery || '/';
}

function isRouteActive(currentPath, targetHref, exact = false) {
    const cleanTarget = normalizePath(targetHref);
    if (exact) {
        return currentPath === cleanTarget;
    }
    return (
        currentPath === cleanTarget || currentPath.startsWith(`${cleanTarget}/`)
    );
}

export default function Sidebar({
    isCollapsed,
    isMobileOpen,
    closeMobileSidebar,
}) {
    const { url, props } = usePage();
    const currentPath = normalizePath(url);
    const user = props.auth?.user;

    const userName = formatTitleCase(user?.name || 'Admin User');
    const userEmail = user?.email || '';
    const userInitials = getInitials(userName);

    const navItems = [
        {
            name: 'Overview',
            href: '/admin',
            icon: 'fas fa-chart-pie',
            active: isRouteActive(currentPath, '/admin', true),
        },
        {
            name: 'Manage Projects',
            href: '/manage_projects',
            icon: 'fas fa-folder-open',
            active: isRouteActive(currentPath, '/manage_projects'),
        },
        {
            name: 'Categories',
            href: '/categories',
            icon: 'fas fa-tags',
            active: isRouteActive(currentPath, '/categories'),
        },
        {
            name: 'Messages',
            href: '/messages',
            icon: 'fas fa-comments',
            badge:
                Number(props.unreadMessagesCount) > 0
                    ? Number(props.unreadMessagesCount)
                    : null,
            active: isRouteActive(currentPath, '/messages'),
        },
        {
            name: 'Settings',
            href: '/settings',
            icon: 'fas fa-cog',
            active: isRouteActive(currentPath, '/settings'),
        },
    ];

    const handleLogout = (e) => {
        e.preventDefault();
        router.post('/logout');
    };

    return (
        <aside
            className={`fixed inset-y-0 left-0 z-50 flex flex-col justify-between border-r border-slate-200 bg-white p-4 shadow-xl transition-all duration-300 lg:shadow-sm dark:border-slate-800 dark:bg-[#131B2E] ${
                isCollapsed ? 'lg:w-20' : 'lg:w-64'
            } w-64 ${isMobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}
        >
            <div>
                {/* Logo & Brand + Mobile Close Button (X) */}
                <div className="mb-10 flex items-center justify-between px-2">
                    <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-tr from-dodger-500 to-violet-600 text-lg font-black text-white shadow-lg shadow-dodger-500/25">
                            {userInitials[0]}
                        </div>
                        {!isCollapsed && (
                            <div className="sidebar-text truncate">
                                <h1 className="text-sm font-extrabold tracking-wide">
                                    Amr Dashboard
                                </h1>
                                <span className="text-[10px] font-semibold tracking-wider text-slate-400 uppercase">
                                    Admin Control
                                </span>
                            </div>
                        )}
                    </div>

                    {/* close button for mobile */}
                    <button
                        onClick={closeMobileSidebar}
                        aria-label="Close Sidebar"
                        className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-xl bg-slate-100 text-slate-500 transition-colors hover:bg-slate-200 lg:hidden dark:bg-slate-800 dark:text-slate-400 dark:hover:bg-slate-700"
                    >
                        <i className="fas fa-xmark text-sm"></i>
                    </button>
                </div>

                {/* Nav Links */}
                <nav className="space-y-2">
                    {navItems.map((item) => (
                        <Link
                            key={item.name}
                            href={item.href}
                            onClick={closeMobileSidebar}
                            aria-current={item.active ? 'page' : undefined}
                            className={`group relative flex items-center gap-3 rounded-2xl px-3 py-3 text-xs font-bold transition-all ${
                                item.active
                                    ? 'bg-gradient-to-tr from-dodger-500 to-violet-600 text-white shadow-md shadow-dodger-500/25'
                                    : 'text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800/60'
                            }`}
                        >
                            <i
                                className={`${item.icon} w-6 shrink-0 text-center text-sm`}
                            ></i>
                            {!isCollapsed && (
                                <span className="sidebar-text truncate">
                                    {item.name}
                                </span>
                            )}
                            {!isCollapsed &&
                                item.badge !== null &&
                                item.badge !== undefined && (
                                    <span
                                        className={`sidebar-text ml-auto rounded-full px-2 py-0.5 text-[10px] ${
                                            item.active
                                                ? 'bg-white/20 text-white'
                                                : 'bg-amber-500/15 text-amber-600 dark:text-amber-400'
                                        }`}
                                    >
                                        {item.badge}
                                    </span>
                                )}
                            {isCollapsed && (
                                <div className="pointer-events-none absolute left-full z-50 ml-3 hidden rounded-lg bg-slate-900 px-2.5 py-1 text-xs font-semibold whitespace-nowrap text-white opacity-0 shadow-lg transition-opacity group-hover:opacity-100 lg:block dark:bg-slate-800">
                                    {item.name}
                                </div>
                            )}
                        </Link>
                    ))}
                </nav>
            </div>

            {/* User Footer & Logout */}
            <div className="space-y-3 border-t border-slate-100 pt-4 dark:border-slate-800">
                {/* Back to portfolio */}
                <Link
                    href="/"
                    className="group relative flex w-full items-center gap-3 rounded-2xl px-3 py-2.5 text-xs font-bold text-slate-600 transition-all hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800/60"
                >
                    <i className="fas fa-arrow-left w-6 shrink-0 text-center text-sm transition-transform group-hover:-translate-x-1"></i>
                    {!isCollapsed && (
                        <span className="sidebar-text truncate">
                            Back to Portfolio
                        </span>
                    )}

                    {isCollapsed && (
                        <div className="pointer-events-none absolute left-full z-50 ml-3 hidden rounded-lg bg-slate-900 px-2.5 py-1 text-xs font-semibold whitespace-nowrap text-white opacity-0 shadow-lg transition-opacity group-hover:opacity-100 lg:block dark:bg-slate-800">
                            Back to Portfolio
                        </div>
                    )}
                </Link>

                {/* User Info */}
                <div className="flex items-center gap-3 px-2">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-xs font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                        {userInitials}
                    </div>
                    {!isCollapsed && (
                        <div className="sidebar-text min-w-0 flex-1 truncate">
                            <h4 className="truncate text-xs font-bold">
                                {userName}
                            </h4>
                            {userEmail && (
                                <span className="block truncate text-[10px] text-slate-400">
                                    {userEmail}
                                </span>
                            )}
                        </div>
                    )}
                </div>

                {/* Logout Button */}
                <button
                    onClick={handleLogout}
                    className="group relative flex w-full cursor-pointer items-center gap-3 rounded-2xl px-3 py-2.5 text-xs font-bold text-red-600 transition-all hover:bg-red-500/10 dark:text-red-400"
                >
                    <i className="fas fa-right-from-bracket w-6 shrink-0 text-center text-sm"></i>
                    {!isCollapsed && (
                        <span className="sidebar-text truncate">Logout</span>
                    )}

                    {isCollapsed && (
                        <div className="pointer-events-none absolute left-full z-50 ml-3 hidden rounded-lg bg-slate-900 px-2.5 py-1 text-xs font-semibold whitespace-nowrap text-white opacity-0 shadow-lg transition-opacity group-hover:opacity-100 lg:block dark:bg-slate-800">
                            Logout
                        </div>
                    )}
                </button>
            </div>
        </aside>
    );
}
