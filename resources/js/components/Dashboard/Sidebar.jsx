import React from 'react';
import { Link, usePage, router } from '@inertiajs/react';

function formatTitleCase(name = '') {
    return name
        .trim()
        .split(/\s+/)
        .filter(Boolean)
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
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
    return currentPath === cleanTarget || currentPath.startsWith(`${cleanTarget}/`);
}

export default function Sidebar({ isCollapsed, isMobileOpen, closeMobileSidebar }) {
    const { url, props } = usePage();
    const currentPath = normalizePath(url);
    const user = props.auth?.user;

    const userName = formatTitleCase(user?.name || 'Admin User');
    const userEmail = user?.email || '';
    const userInitials = getInitials(userName);

    const navItems = [
        { name: 'Overview', href: '/admin', icon: 'fas fa-chart-pie', active: isRouteActive(currentPath, '/admin', true) },
        { name: 'Manage Projects', href: '/manage_projects', icon: 'fas fa-folder-open', active: isRouteActive(currentPath, '/manage_projects') },
        { name: 'Messages', href: '/admin/messages', icon: 'fas fa-comments', badge: 5, active: isRouteActive(currentPath, '/admin/messages') },
        { name: 'Settings', href: '/admin/settings', icon: 'fas fa-cog', active: isRouteActive(currentPath, '/admin/settings') },
    ];

    const handleLogout = (e) => {
        e.preventDefault();
        router.post('/logout');
    };

    return (
        <aside
            className={`fixed inset-y-0 left-0 z-50 bg-white dark:bg-[#131B2E] border-r border-slate-200 dark:border-slate-800 flex flex-col justify-between p-4 shadow-xl lg:shadow-sm transition-all duration-300 ${
                isCollapsed ? 'lg:w-20' : 'lg:w-64'
            } w-64 ${isMobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}
        >
            <div>
                {/* Logo & Brand + Mobile Close Button (X) */}
                <div className="flex items-center justify-between mb-10 px-2">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-dodger-500 to-violet-600 flex items-center justify-center text-white font-black text-lg shadow-lg shadow-dodger-500/25 shrink-0">
                            {userInitials[0]}
                        </div>
                        {!isCollapsed && (
                            <div className="sidebar-text truncate">
                                <h1 className="font-extrabold text-sm tracking-wide">Amr Dashboard</h1>
                                <span className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">Admin Control</span>
                            </div>
                        )}
                    </div>

                    {/* close button for mobile */}
                    <button
                        onClick={closeMobileSidebar}
                        aria-label="Close Sidebar"
                        className="lg:hidden w-8 h-8 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700 flex items-center justify-center transition-colors cursor-pointer shrink-0"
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
                            className={`group relative flex items-center gap-3 px-3 py-3 rounded-2xl font-bold text-xs transition-all ${
                                item.active
                                    ? 'bg-gradient-to-tr from-dodger-500 to-violet-600 text-white shadow-md shadow-dodger-500/25'
                                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/60'
                            }`}
                        >
                            <i className={`${item.icon} text-sm shrink-0 w-6 text-center`}></i>
                            {!isCollapsed && <span className="sidebar-text truncate">{item.name}</span>}
                            {!isCollapsed && item.badge && (
                                <span
                                    className={`sidebar-text ml-auto px-2 py-0.5 rounded-full text-[10px] ${
                                        item.active
                                            ? 'bg-white/20 text-white'
                                            : 'bg-amber-500/15 text-amber-600 dark:text-amber-400'
                                    }`}
                                >
                                    {item.badge}
                                </span>
                            )}
                            {isCollapsed && (
                                <div className="hidden lg:block absolute left-full ml-3 px-2.5 py-1 bg-slate-900 dark:bg-slate-800 text-white text-xs font-semibold rounded-lg shadow-lg opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity whitespace-nowrap z-50">
                                    {item.name}
                                </div>
                            )}
                        </Link>
                    ))}
                </nav>
            </div>

            {/* User Footer & Logout */}
            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-3">
                {/* Back to portfolio */}
                <Link
                    href="/"
                    className="group relative w-full flex items-center gap-3 px-3 py-2.5 rounded-2xl font-bold text-xs text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/60 transition-all"
                >
                    <i className="fas fa-arrow-left text-sm shrink-0 w-6 text-center transition-transform group-hover:-translate-x-1"></i>
                    {!isCollapsed && <span className="sidebar-text truncate">Back to Portfolio</span>}

                    {isCollapsed && (
                        <div className="hidden lg:block absolute left-full ml-3 px-2.5 py-1 bg-slate-900 dark:bg-slate-800 text-white text-xs font-semibold rounded-lg shadow-lg opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity whitespace-nowrap z-50">
                            Back to Portfolio
                        </div>
                    )}
                </Link>

                {/* User Info */}
                <div className="flex items-center gap-3 px-2">
                    <div className="w-9 h-9 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center font-bold text-xs text-slate-700 dark:text-slate-300 shrink-0">
                        {userInitials}
                    </div>
                    {!isCollapsed && (
                        <div className="sidebar-text min-w-0 flex-1 truncate">
                            <h4 className="text-xs font-bold truncate">{userName}</h4>
                            {userEmail && (
                                <span className="text-[10px] text-slate-400 block truncate">{userEmail}</span>
                            )}
                        </div>
                    )}
                </div>

                {/* Logout Button */}
                <button
                    onClick={handleLogout}
                    className="group relative w-full flex items-center gap-3 px-3 py-2.5 rounded-2xl font-bold text-xs text-red-600 dark:text-red-400 hover:bg-red-500/10 transition-all cursor-pointer"
                >
                    <i className="fas fa-right-from-bracket text-sm shrink-0 w-6 text-center"></i>
                    {!isCollapsed && <span className="sidebar-text truncate">Logout</span>}

                    {isCollapsed && (
                        <div className="hidden lg:block absolute left-full ml-3 px-2.5 py-1 bg-slate-900 dark:bg-slate-800 text-white text-xs font-semibold rounded-lg shadow-lg opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity whitespace-nowrap z-50">
                            Logout
                        </div>
                    )}
                </button>
            </div>
        </aside>
    );
}
