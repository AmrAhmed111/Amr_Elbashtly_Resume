import React, { useState, useEffect } from 'react';

import Sidebar from '../components/Dashboard/Sidebar';
import Navbar from '../components/Dashboard/Navbar';
import Footer from '../components/Dashboard/Footer';
import FlasherNotifications from '../components/FlasherNotifications';

export default function AdminLayout({ children }) {
    const [isCollapsed, setIsCollapsed] = useState(() => {
        if (typeof window === 'undefined') return false;
        return localStorage.getItem('sidebar_collapsed') === 'true';
    });
    const [isMobileOpen, setIsMobileOpen] = useState(false);
    const [darkMode, setDarkMode] = useState(() => {
        if (typeof window === 'undefined') return false;
        return localStorage.getItem('theme') === 'dark';
    });
    const [hasMounted, setHasMounted] = useState(false);

    useEffect(() => {
        setHasMounted(true);
    }, []);

    useEffect(() => {
        if (!hasMounted) return;

        localStorage.setItem('sidebar_collapsed', String(isCollapsed));
    }, [isCollapsed, hasMounted]);

    useEffect(() => {
        if (!hasMounted) return;

        if (darkMode) {
            document.documentElement.classList.add('dark');
            localStorage.setItem('theme', 'dark');
        } else {
            document.documentElement.classList.remove('dark');
            localStorage.setItem('theme', 'light');
        }
    }, [darkMode, hasMounted]);

    const handleToggleSidebar = () => {
        if (window.innerWidth < 1024) {
            setIsMobileOpen((prev) => !prev);
        } else {
            setIsCollapsed((prev) => !prev);
        }
    };

    const handleToggleTheme = () => {
        const newMode = !darkMode;

        if (typeof document !== 'undefined' && document.startViewTransition) {
            document.startViewTransition(() => {
                setDarkMode(newMode);
            });
        } else {
            setDarkMode(newMode);
        }
    };

    return (
        <div className="relative flex min-h-screen w-full bg-slate-50 text-slate-900 transition-colors duration-300 dark:bg-[#0B0F19] dark:text-slate-100">
            <FlasherNotifications />

            {isMobileOpen && (
                <div
                    onClick={() => setIsMobileOpen(false)}
                    className="fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-xs transition-opacity lg:hidden"
                />
            )}

            <Sidebar
                isCollapsed={isCollapsed}
                isMobileOpen={isMobileOpen}
                closeMobileSidebar={() => setIsMobileOpen(false)}
            />

            <div
                className={`flex w-full min-w-0 flex-1 flex-col transition-all duration-300 ${
                    isCollapsed ? 'lg:pl-20' : 'lg:pl-64'
                }`}
            >
                <Navbar
                    isCollapsed={isCollapsed}
                    onToggleSidebar={handleToggleSidebar}
                    darkMode={darkMode}
                    onToggleTheme={handleToggleTheme}
                />

                <main className="space-y-6 p-4 sm:space-y-8 sm:p-6 lg:p-8">
                    {children}
                </main>

                <Footer isCollapsed={isCollapsed} />
            </div>
        </div>
    );
}
