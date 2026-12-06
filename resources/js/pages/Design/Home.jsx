import Navbar from '@/components/Design/Navbar';
import HeroSection from '@/components/Design/HeroSection';
import AboutSection from '@/components/Design/AboutSection';
import SkillsSection from '@/components/Design/SkillsSection';
import TechSlider from '@/components/Design/TechSlider';
import ResumeSection from '@/components/Design/ResumeSection';
import ProjectsSection from '@/components/Design/ProjectsSection';
import ContactSection from '@/components/Design/ContactSection';
import Footer from '@/components/Design/Footer';
import ScrollToTop from '@/components/Design/ScrollToTop';
import FlasherNotifications from '@/components/FlasherNotifications';
import { useEffect } from 'react';

export default function Home({ projects, categories, hasMoreProjects }) {
    useEffect(() => {
        // --- 1. Dynamic Footer Year ---
        const yearEl = document.getElementById('year');
        if (yearEl) {
            yearEl.textContent = new Date().getFullYear();
        }

        // --- 2. Dark / Light Theme Toggle ---
        const themeToggleBtn = document.getElementById('theme-toggle');
        const themeIcon = document.getElementById('theme-icon');

        if (themeToggleBtn && themeIcon) {
            themeToggleBtn.addEventListener('click', () => {
                if (document.documentElement.classList.contains('dark')) {
                    document.documentElement.classList.remove('dark');
                    themeIcon.classList.remove('fa-sun', 'text-amber-400');
                    themeIcon.classList.add('fa-moon', 'text-violet-500');
                } else {
                    document.documentElement.classList.add('dark');
                    themeIcon.classList.remove('fa-moon', 'text-violet-500');
                    themeIcon.classList.add('fa-sun', 'text-amber-400');
                }
            });
        }

        // --- 3. Mobile Menu Toggle ---
        const mobileMenuBtn = document.getElementById('mobile-menu-btn');
        const mobileMenu = document.getElementById('mobile-menu');
        const menuIcon = document.getElementById('menu-icon');

        if (mobileMenuBtn && mobileMenu && menuIcon) {
            mobileMenuBtn.addEventListener('click', () => {
                const isHidden = mobileMenu.classList.contains('hidden');
                if (isHidden) {
                    mobileMenu.classList.remove('hidden');
                    menuIcon.classList.remove('fa-bars');
                    menuIcon.classList.add('fa-times');
                } else {
                    mobileMenu.classList.add('hidden');
                    menuIcon.classList.remove('fa-times');
                    menuIcon.classList.add('fa-bars');
                }
            });

            document.querySelectorAll('.mobile-link').forEach((link) => {
                link.addEventListener('click', () => {
                    mobileMenu.classList.add('hidden');
                    menuIcon.classList.remove('fa-times');
                    menuIcon.classList.add('fa-bars');
                });
            });
        }

        // --- 4. Typing Effect Loop ---
        const typingText = document.getElementById('typing-text');
        let typingTimeout;
        if (typingText) {
            const skillsArray = [
                'React.js (Hooks & Context API).',
                'Inertia.js (Monolithic SPA Architecture).',
                'Laravel & PHP (OOP & RESTful APIs).',
                'MySQL (Database Design & Relations).',
                'Tailwind CSS & Bootstrap (Responsive UI).',
                'JavaScript (ES6+ & DOM Manipulation).',
                'Git & GitHub (Version Control).',
                'HTML5 & CSS3 (Semantic & Modern Layouts).',
            ];
            let wordIdx = 0,
                charIdx = 0,
                isDeleting = false;

            function typeLoop() {
                if (!typingText) return;
                const current = skillsArray[wordIdx];
                if (isDeleting) {
                    typingText.textContent = current.substring(0, charIdx - 1);
                    charIdx--;
                } else {
                    typingText.textContent = current.substring(0, charIdx + 1);
                    charIdx++;
                }

                if (!isDeleting && charIdx === current.length) {
                    isDeleting = true;
                    typingTimeout = setTimeout(typeLoop, 1800);
                } else if (isDeleting && charIdx === 0) {
                    isDeleting = false;
                    wordIdx = (wordIdx + 1) % skillsArray.length;
                    typingTimeout = setTimeout(typeLoop, 400);
                } else {
                    typingTimeout = setTimeout(typeLoop, isDeleting ? 40 : 80);
                }
            }
            typeLoop();
        }

        // --- 5. Intersection Observer Scroll Animations ---
        const observerElements = document.querySelectorAll(
            '.reveal, .reveal-right',
        );
        if (observerElements.length > 0) {
            const observer = new IntersectionObserver(
                (entries) => {
                    entries.forEach((entry) => {
                        if (entry.isIntersecting) {
                            entry.target.classList.add('active');
                            entry.target
                                .querySelectorAll('.progress-bar')
                                .forEach((bar) => {
                                    bar.style.width =
                                        bar.getAttribute('data-width');
                                });
                            observer.unobserve(entry.target);
                        }
                    });
                },
                { threshold: 0.1 },
            );

            observerElements.forEach((el) => observer.observe(el));
        }

        // --- 6. Filter Projects ---
        const filterBtns = document.querySelectorAll('.filter-btn');
        const projectCards = document.querySelectorAll('.project-card');

        if (filterBtns.length > 0) {
            filterBtns.forEach((btn) => {
                btn.addEventListener('click', () => {
                    filterBtns.forEach((b) => {
                        b.classList.remove(
                            'active',
                            'gradient-bg',
                            'text-white',
                        );
                        b.classList.add('glass-card');
                    });
                    btn.classList.add('active', 'gradient-bg', 'text-white');
                    btn.classList.remove('glass-card');

                    const filter = btn.getAttribute('data-filter');
                    projectCards.forEach((card) => {
                        if (
                            filter === 'all' ||
                            card.getAttribute('data-category').includes(filter)
                        ) {
                            card.style.display = 'block';
                        } else {
                            card.style.display = 'none';
                        }
                    });
                });
            });
        }

        return () => {
            clearTimeout(typingTimeout);
        };
    }, []);

    return (
        <>
            <FlasherNotifications />

            {/* Ambient Background Glows */}
            <div className="pointer-events-none fixed top-0 left-1/4 z-0 h-72 w-72 animate-pulse-glow rounded-full bg-dodger-500/20 blur-[120px] filter sm:h-96 sm:w-96"></div>
            <div
                className="pointer-events-none fixed top-1/3 right-5 z-0 h-80 w-80 animate-pulse-glow rounded-full bg-violet-500/15 blur-[140px] filter sm:h-[30rem] sm:w-[30rem]"
                style={{ animationDelay: '2s' }}
            ></div>

            {/* Navbar */}
            <Navbar />

            {/* Departments */}
            <HeroSection />
            <AboutSection />

            <div>
                <SkillsSection />
                <TechSlider />
            </div>

            <ResumeSection />
            <ProjectsSection
                projects={projects}
                categories={categories}
                hasMoreProjects={hasMoreProjects}
            />

            <ContactSection />

            {/* Footer */}
            <Footer />
            <ScrollToTop />
        </>
    );
}
