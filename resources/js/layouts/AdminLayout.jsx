import React, { useState, useEffect } from 'react';

import Sidebar from '../components/Dashboard/Sidebar';
import Navbar from '../components/Dashboard/Navbar';
import Footer from '../components/Dashboard/Footer';
import FlasherNotifications from '../components/FlasherNotifications';

export default function AdminLayout({ children }) {
    const [isCollapsed, setIsCollapsed] = useState(false);
    const [isMobileOpen, setIsMobileOpen] = useState(false);
    const [darkMode, setDarkMode] = useState(false);
    const [hasMounted, setHasMounted] = useState(false);

    useEffect(() => {
        const savedTheme = localStorage.getItem('theme') === 'dark';
        setDarkMode(savedTheme);
        setHasMounted(true);
    }, []);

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
        <div className="min-h-screen bg-slate-50 dark:bg-[#0B0F19] text-slate-900 dark:text-slate-100 flex transition-colors duration-300 w-full relative">
            <FlasherNotifications />

            {isMobileOpen && (
                <div
                    onClick={() => setIsMobileOpen(false)}
                    className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs z-40 lg:hidden transition-opacity"
                />
            )}

            <Sidebar
                isCollapsed={isCollapsed}
                isMobileOpen={isMobileOpen}
                closeMobileSidebar={() => setIsMobileOpen(false)}
            />

            <div
                className={`flex-1 flex flex-col min-w-0 transition-all duration-300 w-full ${
                    isCollapsed ? 'lg:pl-20' : 'lg:pl-64'
                }`}
            >
                <Navbar
                    isCollapsed={isCollapsed}
                    onToggleSidebar={handleToggleSidebar}
                    darkMode={darkMode}
                    onToggleTheme={handleToggleTheme}
                />

                <main className="p-4 sm:p-6 lg:p-8 space-y-6 sm:space-y-8">
                    {children}
                </main>

                <Footer isCollapsed={isCollapsed} />
            </div>
        </div>
    );
}
