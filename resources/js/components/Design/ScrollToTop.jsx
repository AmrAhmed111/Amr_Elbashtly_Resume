import React, { useState, useEffect } from 'react';

export default function ScrollToTop() {
    const [showScrollTop, setShowScrollTop] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 300) {
                setShowScrollTop(true);
            } else {
                setShowScrollTop(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    };

    if (!showScrollTop) return null;

    return (
        <button
            onClick={scrollToTop}
            aria-label="Scroll to top"
            className="fixed bottom-6 right-6 z-50 w-11 h-11 rounded-2xl gradient-bg text-white shadow-lg shadow-violet-500/25 flex items-center justify-center text-xs transition-all duration-300 hover:scale-110 cursor-pointer"
        >
            <i className="fas fa-arrow-up"></i>
        </button>
    );
}
