import React, { useState, useEffect, useRef } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import Footer from '@/components/Design/Footer';
import ScrollToTop from '@/components/Design/ScrollToTop';
import { sanitizeSkillColor } from '@/components/Dashboard/Projects/ProjectSkillsCell';

const MAX_VISIBLE_SKILLS = 5;

const SECTION_HEADINGS = new Set([
    'overview',
    'my role',
    'key features',
    'outcome',
]);

function renderFormattedDescription(description) {
    if (!description || typeof description !== 'string') return null;

    const blocks = description
        .replace(/\r\n/g, '\n')
        .split(/\n{2,}/)
        .map((block) => block.trim())
        .filter(Boolean);

    return (
        <div className="space-y-4">
            {blocks.map((block, blockIdx) => {
                const lines = block
                    .split('\n')
                    .map((line) => line.trim())
                    .filter(Boolean);

                const isHeadingOnly =
                    lines.length === 1 &&
                    SECTION_HEADINGS.has(lines[0].toLowerCase());

                if (isHeadingOnly) {
                    return (
                        <h5
                            key={blockIdx}
                            className="pt-1 text-xs font-extrabold tracking-wide text-dodger-600 sm:text-sm dark:text-dodger-400"
                        >
                            {lines[0]}
                        </h5>
                    );
                }

                const hasHeadingFirstLine =
                    lines.length > 1 &&
                    SECTION_HEADINGS.has(lines[0].toLowerCase());

                if (hasHeadingFirstLine) {
                    const heading = lines[0];
                    const bodyLines = lines.slice(1);

                    return (
                        <div key={blockIdx} className="space-y-1.5">
                            <h5 className="text-xs font-extrabold tracking-wide text-dodger-600 sm:text-sm dark:text-dodger-400">
                                {heading}
                            </h5>
                            <div className="space-y-1">
                                {bodyLines.map((line, lineIdx) => (
                                    <p
                                        key={lineIdx}
                                        className="text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-300"
                                    >
                                        {line}
                                    </p>
                                ))}
                            </div>
                        </div>
                    );
                }

                return (
                    <div key={blockIdx} className="space-y-1">
                        {lines.map((line, lineIdx) => (
                            <p
                                key={lineIdx}
                                className="text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-300"
                            >
                                {line}
                            </p>
                        ))}
                    </div>
                );
            })}
        </div>
    );
}

function resolveImageSrc(path) {
    if (!path || typeof path !== 'string') return null;
    const trimmed = path.trim();
    if (!trimmed) return null;

    if (trimmed.startsWith('https://') || trimmed.startsWith('http://')) {
        return trimmed;
    }

    if (trimmed.startsWith('/') && !trimmed.startsWith('//')) {
        return trimmed;
    }

    const normalized = trimmed.replace(/^\/+/, '');
    if (normalized.startsWith('storage/')) {
        return `/${normalized}`;
    }

    return `/storage/${normalized}`;
}

export default function AllProjects({
    projects,
    categories,
    selectedCategory,
}) {
    const [selectedProject, setSelectedProject] = useState(null);
    const [skillsModalProject, setSkillsModalProject] = useState(null);
    const [activeImageIndex, setActiveImageIndex] = useState(0);
    const [failedGallery, setFailedGallery] = useState({});

    const touchStartXRef = useRef(null);

    const modalImages = Array.isArray(selectedProject?.images)
        ? selectedProject.images
        : [];
    const totalModalImages = modalImages.length;
    const safeImageIndex =
        totalModalImages > 0
            ? Math.min(Math.max(activeImageIndex, 0), totalModalImages - 1)
            : 0;
    const currentSlide =
        totalModalImages > 0 ? modalImages[safeImageIndex] : null;

    useEffect(() => {
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme === 'dark') {
            document.documentElement.classList.add('dark');
        } else if (savedTheme === 'light') {
            document.documentElement.classList.remove('dark');
        }
    }, []);

    useEffect(() => {
        return () => {
            document.body.classList.remove('modal-active');
        };
    }, []);

    useEffect(() => {
        if (!selectedProject || totalModalImages <= 1) return;

        const handleKeyDown = (e) => {
            const tag = e.target?.tagName?.toLowerCase();
            if (
                tag === 'input' ||
                tag === 'textarea' ||
                tag === 'select' ||
                e.target?.isContentEditable
            ) {
                return;
            }

            if (e.key === 'ArrowLeft') {
                e.preventDefault();
                setActiveImageIndex((prev) =>
                    prev <= 0 ? totalModalImages - 1 : prev - 1,
                );
            } else if (e.key === 'ArrowRight') {
                e.preventDefault();
                setActiveImageIndex((prev) =>
                    prev >= totalModalImages - 1 ? 0 : prev + 1,
                );
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [selectedProject, totalModalImages]);

    const openProjectModal = (project) => {
        const imgs = Array.isArray(project?.images) ? project.images : [];
        const primaryIdx = imgs.findIndex((img) => Boolean(img.is_primary));
        setSkillsModalProject(null);
        setActiveImageIndex(primaryIdx >= 0 ? primaryIdx : 0);
        setSelectedProject(project);
        document.body.classList.add('modal-active');
    };

    const closeProjectModal = () => {
        setSelectedProject(null);
        setActiveImageIndex(0);
        document.body.classList.remove('modal-active');
    };

    const handlePrevImage = (e) => {
        e?.stopPropagation();
        if (totalModalImages <= 1) return;
        setActiveImageIndex((prev) =>
            prev <= 0 ? totalModalImages - 1 : prev - 1,
        );
    };

    const handleNextImage = (e) => {
        e?.stopPropagation();
        if (totalModalImages <= 1) return;
        setActiveImageIndex((prev) =>
            prev >= totalModalImages - 1 ? 0 : prev + 1,
        );
    };

    const handleSlideTouchStart = (e) => {
        if (e.touches && e.touches.length === 1) {
            touchStartXRef.current = e.touches[0].clientX;
        }
    };

    const handleSlideTouchEnd = (e) => {
        if (touchStartXRef.current === null || totalModalImages <= 1) return;
        const endX = e.changedTouches?.[0]?.clientX;
        if (typeof endX !== 'number') {
            touchStartXRef.current = null;
            return;
        }

        const deltaX = endX - touchStartXRef.current;
        touchStartXRef.current = null;

        if (Math.abs(deltaX) > 45) {
            if (deltaX > 0) {
                setActiveImageIndex((prev) =>
                    prev <= 0 ? totalModalImages - 1 : prev - 1,
                );
            } else {
                setActiveImageIndex((prev) =>
                    prev >= totalModalImages - 1 ? 0 : prev + 1,
                );
            }
        }
    };

    const openSkillsModal = (project) => {
        setSelectedProject(null);
        setActiveImageIndex(0);
        setSkillsModalProject(project);
        document.body.classList.add('modal-active');
    };

    const closeSkillsModal = () => {
        setSkillsModalProject(null);
        document.body.classList.remove('modal-active');
    };

    const getCategoryColor = (categoryName) => {
        if (!categoryName) return 'bg-cyan-500/80 text-white';
        const name = categoryName.toLowerCase();
        if (name.includes('frontend') || name.includes('react'))
            return 'bg-cyan-500/80 text-white';
        if (
            name.includes('backend') ||
            name.includes('php') ||
            name.includes('laravel')
        )
            return 'bg-red-500/80 text-white';
        if (name.includes('fullstack') || name.includes('system'))
            return 'bg-violet-500/80 text-white';
        if (name.includes('tutorial') || name.includes('guide'))
            return 'bg-amber-500/80 text-white';
        return 'bg-emerald-500/80 text-white';
    };

    const handleCategoryChange = (slug) => {
        router.get(
            '/projects',
            { category: slug },
            { preserveState: true, replace: true },
        );
    };

    const projectList = projects?.data || [];
    const hasProjects = projectList.length > 0;
    const modalSkillsList = Array.isArray(skillsModalProject?.skills)
        ? skillsModalProject.skills
        : [];

    const activeImgSrc = currentSlide
        ? resolveImageSrc(currentSlide.image_path)
        : null;
    const activePreviewUrl =
        currentSlide && selectedProject
            ? currentSlide.id
                ? `/projects/${selectedProject.id}/gallery/${currentSlide.id}`
                : activeImgSrc
            : null;
    const activeSlideKey = currentSlide
        ? `${selectedProject?.id}-${currentSlide.id ?? safeImageIndex}`
        : '';
    const showActiveSlideFallback =
        !activeImgSrc || !!(activeSlideKey && failedGallery[activeSlideKey]);

    return (
        <div className="flex min-h-screen flex-col justify-between bg-slate-50 text-slate-900 transition-colors duration-300 dark:bg-darkbg dark:text-slate-100">
            <Head title="All Projects" />

            <main className="mx-auto w-full max-w-7xl flex-grow px-4 py-10 sm:px-6 sm:py-14">
                {/* Back Button */}
                <div className="mb-10">
                    <Link
                        href="/"
                        className="dark:hover:text-dodger-300 glass-card inline-flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-xs font-bold text-dodger-500 transition-colors hover:text-dodger-600 dark:border-slate-800 dark:text-dodger-400"
                    >
                        <i className="fas fa-arrow-left text-[10px]"></i>
                        <span>Back to Home</span>
                    </Link>
                </div>

                {/* Page Header */}
                <div className="mb-10">
                    <span className="mb-1 block text-xs font-black tracking-widest text-dodger-500 uppercase">
                        Portfolio Archive
                    </span>
                    <h1 className="text-2xl font-extrabold sm:text-4xl">
                        Explore All Projects
                    </h1>
                    <p className="mt-2 max-w-2xl text-xs text-slate-600 sm:text-sm dark:text-slate-400">
                        Browse applications, backend systems, full-stack
                        platforms, and educational tutorials filtered by
                        category.
                    </p>
                </div>

                {/* Split Layout: Left Categories Sidebar + Right Projects Grid */}
                <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
                    {/* LEFT SIDEBAR: Categories */}
                    <aside className="glass-card rounded-3xl border border-slate-200/80 p-5 lg:sticky lg:top-8 lg:col-span-3 dark:border-slate-800/80">
                        <h2 className="mb-4 px-2 text-xs font-black tracking-wider text-slate-400 uppercase">
                            Categories
                        </h2>

                        <nav className="custom-scrollbar flex flex-row gap-2 overflow-x-auto pb-2 lg:flex-col lg:pb-0">
                            <button
                                type="button"
                                onClick={() => handleCategoryChange('all')}
                                className={`flex cursor-pointer items-center justify-between gap-3 rounded-2xl px-4 py-3 text-xs font-bold whitespace-nowrap transition-all ${
                                    selectedCategory === 'all'
                                        ? 'gradient-bg text-white shadow-md shadow-dodger-500/20'
                                        : 'text-slate-600 hover:bg-slate-200/60 dark:text-slate-300 dark:hover:bg-slate-800/60'
                                }`}
                            >
                                <span className="flex items-center gap-2.5">
                                    <i
                                        className={`fas fa-layer-group w-4 text-center ${selectedCategory === 'all' ? 'text-white' : 'text-dodger-500'}`}
                                    ></i>
                                    All Projects
                                </span>
                            </button>

                            {categories?.map((cat) => {
                                const isActive = selectedCategory === cat.slug;
                                return (
                                    <button
                                        key={cat.id}
                                        type="button"
                                        onClick={() =>
                                            handleCategoryChange(cat.slug)
                                        }
                                        className={`flex cursor-pointer items-center justify-between gap-3 rounded-2xl px-4 py-3 text-xs font-bold whitespace-nowrap transition-all ${
                                            isActive
                                                ? 'gradient-bg text-white shadow-md shadow-dodger-500/20'
                                                : 'text-slate-600 hover:bg-slate-200/60 dark:text-slate-300 dark:hover:bg-slate-800/60'
                                        }`}
                                    >
                                        <span className="flex items-center gap-2.5">
                                            <i
                                                className={`${cat.icon || 'fas fa-folder'} w-4 text-center ${isActive ? 'text-white' : 'text-dodger-500'}`}
                                            ></i>
                                            {cat.name}
                                        </span>
                                        <span
                                            className={`rounded-full px-2 py-0.5 text-[10px] ${
                                                isActive
                                                    ? 'bg-white/20 text-white'
                                                    : 'bg-slate-200 text-slate-600 dark:bg-slate-800 dark:text-slate-400'
                                            }`}
                                        >
                                            {cat.projects_count || 0}
                                        </span>
                                    </button>
                                );
                            })}
                        </nav>
                    </aside>

                    {/* RIGHT CONTENT: Projects Grid + Pagination */}
                    <div className="lg:col-span-9">
                        {!hasProjects ? (
                            <div className="glass-card flex w-full flex-col items-center justify-center space-y-4 rounded-3xl border border-slate-200/80 px-6 py-20 text-center dark:border-slate-800/80">
                                <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-tr from-dodger-500/20 to-violet-500/20 text-3xl text-dodger-500 shadow-inner dark:text-dodger-400">
                                    <i className="fas fa-folder-open animate-pulse"></i>
                                </div>
                                <div className="mx-auto max-w-md space-y-1.5">
                                    <h4 className="text-lg font-extrabold text-slate-800 dark:text-slate-100">
                                        No Projects Found
                                    </h4>
                                    <p className="text-xs leading-relaxed text-slate-500 sm:text-sm dark:text-slate-400">
                                        There are no projects available in this
                                        category at the moment.
                                    </p>
                                </div>
                            </div>
                        ) : (
                            <>
                                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
                                    {projectList.map((project) => {
                                        const primaryImage =
                                            project.images?.find(
                                                (img) => img.is_primary,
                                            ) || project.images?.[0];
                                        const projectImg =
                                            project.primary_image?.image_path ||
                                            primaryImage?.image_path ||
                                            project.thumbnail;
                                        const imgSrc =
                                            resolveImageSrc(projectImg);
                                        const categoryName =
                                            project.category?.name || 'Project';
                                        const skillsList = Array.isArray(
                                            project.skills,
                                        )
                                            ? project.skills
                                            : [];
                                        const nextSkillColor =
                                            sanitizeSkillColor(
                                                skillsList[MAX_VISIBLE_SKILLS]
                                                    ?.color,
                                            );

                                        return (
                                            <div
                                                key={project.id}
                                                className="project-card glass-card group flex flex-col justify-between overflow-hidden rounded-3xl border border-slate-200/80 dark:border-slate-800/80"
                                            >
                                                <div>
                                                    <div className="relative flex h-48 items-center justify-center overflow-hidden bg-slate-200 dark:bg-slate-800">
                                                        {imgSrc ? (
                                                            <img
                                                                src={imgSrc}
                                                                alt={`${project.title} - Cover Image`}
                                                                title={
                                                                    project.title
                                                                }
                                                                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                                                onError={(
                                                                    e,
                                                                ) => {
                                                                    e.currentTarget.style.display =
                                                                        'none';
                                                                    e.currentTarget.nextElementSibling?.classList.remove(
                                                                        'hidden',
                                                                    );
                                                                }}
                                                            />
                                                        ) : null}

                                                        <div
                                                            className={`absolute inset-0 flex flex-col items-center justify-center space-y-2 bg-slate-900/90 text-slate-400 ${imgSrc ? 'hidden' : ''}`}
                                                        >
                                                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-dodger-500/10 text-lg text-dodger-400 shadow-inner">
                                                                <i className="fas fa-image"></i>
                                                            </div>
                                                            <span className="text-[10px] font-bold tracking-wide text-slate-400">
                                                                No Image
                                                                Available
                                                            </span>
                                                        </div>

                                                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent"></div>
                                                        <span
                                                            className={`absolute top-3 left-3 z-10 rounded-full px-3 py-1 text-[10px] font-bold shadow-md backdrop-blur-md ${getCategoryColor(categoryName)}`}
                                                        >
                                                            {categoryName}
                                                        </span>
                                                    </div>

                                                    <div className="space-y-3 p-5">
                                                        <h3 className="text-base font-bold transition-colors group-hover:text-dodger-500">
                                                            {project.title}
                                                        </h3>
                                                        <p className="line-clamp-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                                                            {
                                                                project.description
                                                            }
                                                        </p>
                                                        <div className="flex flex-wrap items-center gap-1.5 pt-1">
                                                            {skillsList
                                                                .slice(
                                                                    0,
                                                                    MAX_VISIBLE_SKILLS,
                                                                )
                                                                .map(
                                                                    (
                                                                        skill,
                                                                        idx,
                                                                    ) => (
                                                                        <span
                                                                            key={`${skill.name}-${idx}`}
                                                                            className={`rounded px-2 py-0.5 text-[10px] font-bold whitespace-nowrap ${sanitizeSkillColor(skill.color)}`}
                                                                        >
                                                                            {
                                                                                skill.name
                                                                            }
                                                                        </span>
                                                                    ),
                                                                )}

                                                            {skillsList.length >
                                                                MAX_VISIBLE_SKILLS && (
                                                                <button
                                                                    type="button"
                                                                    onClick={() =>
                                                                        openSkillsModal(
                                                                            project,
                                                                        )
                                                                    }
                                                                    className={`cursor-pointer rounded px-2 py-0.5 text-[10px] font-extrabold whitespace-nowrap transition-opacity hover:opacity-85 ${nextSkillColor}`}
                                                                >
                                                                    +
                                                                    {skillsList.length -
                                                                        MAX_VISIBLE_SKILLS}
                                                                </button>
                                                            )}
                                                        </div>
                                                    </div>
                                                </div>

                                                <div className="flex items-center justify-between border-t border-slate-200/80 px-5 pt-3 pb-5 dark:border-slate-800/80">
                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            openProjectModal(
                                                                project,
                                                            )
                                                        }
                                                        className="flex cursor-pointer items-center gap-1 text-xs font-bold text-dodger-500 hover:text-dodger-600"
                                                    >
                                                        Details{' '}
                                                        <i className="fas fa-arrow-right text-[10px]"></i>
                                                    </button>

                                                    <div className="flex items-center gap-1.5">
                                                        {project.github && (
                                                            <a
                                                                href={
                                                                    project.github
                                                                }
                                                                target="_blank"
                                                                rel="noopener noreferrer"
                                                                aria-label="Github Repo"
                                                                className="group/btn relative inline-flex items-center justify-center gap-1.5 overflow-hidden rounded-xl border border-slate-200 bg-slate-100 px-3 py-2 text-slate-600 transition-all duration-300 hover:bg-slate-800 hover:text-white dark:border-slate-800 dark:bg-darkbg/80 dark:text-slate-300 dark:hover:bg-white dark:hover:text-slate-900"
                                                            >
                                                                <i className="fab fa-github shrink-0 text-xs"></i>
                                                                <span className="max-w-0 overflow-hidden text-[10px] font-bold whitespace-nowrap transition-all duration-300 ease-in-out group-hover/btn:max-w-xs">
                                                                    GitHub
                                                                </span>
                                                            </a>
                                                        )}
                                                        {project.codepen && (
                                                            <a
                                                                href={
                                                                    project.codepen
                                                                }
                                                                target="_blank"
                                                                rel="noopener noreferrer"
                                                                aria-label="CodePen"
                                                                className="group/btn relative inline-flex items-center justify-center gap-1.5 overflow-hidden rounded-xl border border-slate-200 bg-slate-100 px-3 py-2 text-slate-600 transition-all duration-300 hover:bg-emerald-500 hover:text-white dark:border-slate-800 dark:bg-darkbg/80 dark:text-slate-300"
                                                            >
                                                                <i className="fab fa-codepen shrink-0 text-xs"></i>
                                                                <span className="max-w-0 overflow-hidden text-[10px] font-bold whitespace-nowrap transition-all duration-300 ease-in-out group-hover/btn:max-w-xs">
                                                                    CodePen
                                                                </span>
                                                            </a>
                                                        )}
                                                        {(project.live_demo ||
                                                            project.demo) && (
                                                            <a
                                                                href={
                                                                    project.live_demo ||
                                                                    project.demo
                                                                }
                                                                target="_blank"
                                                                rel="noopener noreferrer"
                                                                aria-label="Live Demo"
                                                                className="group/btn relative inline-flex items-center justify-center gap-1.5 overflow-hidden rounded-xl border border-slate-200 bg-slate-100 px-3 py-2 text-slate-600 transition-all duration-300 hover:bg-violet-500 hover:text-white dark:border-slate-800 dark:bg-darkbg/80 dark:text-slate-300"
                                                            >
                                                                <i className="fas fa-external-link-alt shrink-0 text-xs"></i>
                                                                <span className="max-w-0 overflow-hidden text-[10px] font-bold whitespace-nowrap transition-all duration-300 ease-in-out group-hover/btn:max-w-xs">
                                                                    Live
                                                                </span>
                                                            </a>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>

                                {/* PAGINATION (Laravel Links) */}
                                {projects.links &&
                                    projects.links.length > 3 && (
                                        <div className="mt-10 flex flex-wrap items-center justify-center gap-1.5 px-2">
                                            {projects.links.map(
                                                (link, index) => (
                                                    <Link
                                                        key={index}
                                                        href={link.url || '#'}
                                                        preserveState
                                                        className={`rounded-xl px-3 py-2 text-[11px] font-bold transition-all sm:px-4 sm:py-2.5 sm:text-xs ${
                                                            link.active
                                                                ? 'gradient-bg text-white shadow-md shadow-dodger-500/25'
                                                                : !link.url
                                                                  ? 'glass-card cursor-not-allowed border border-slate-200 text-slate-400 opacity-40 dark:border-slate-800'
                                                                  : 'glass-card border border-slate-200 text-slate-600 hover:border-dodger-500 dark:border-slate-800 dark:text-slate-300'
                                                        }`}
                                                        dangerouslySetInnerHTML={{
                                                            __html: link.label,
                                                        }}
                                                    />
                                                ),
                                            )}
                                        </div>
                                    )}
                            </>
                        )}
                    </div>
                </div>
            </main>

            <Footer />
            <ScrollToTop />

            {/* All Skills Modal */}
            {skillsModalProject && (
                <div
                    onClick={closeSkillsModal}
                    className="fixed inset-0 z-[9999] flex cursor-pointer items-end justify-center overflow-hidden overscroll-contain bg-slate-950/60 p-2.5 backdrop-blur-md sm:items-center sm:p-6 dark:bg-black/80"
                >
                    <div
                        onClick={(e) => e.stopPropagation()}
                        className="relative flex max-h-[86dvh] w-full max-w-lg cursor-default flex-col overflow-hidden rounded-t-3xl rounded-b-none border border-slate-200 bg-white text-slate-900 shadow-2xl sm:my-auto sm:max-h-[85vh] sm:rounded-t-3xl sm:rounded-b-none dark:border-white/15 dark:bg-slate-900 dark:text-white"
                    >
                        <div className="flex shrink-0 items-start justify-between gap-4 border-b border-slate-200/80 px-5 pt-5 pb-4 sm:px-8 sm:pt-7 sm:pb-5 dark:border-slate-800">
                            <div className="min-w-0">
                                <h3 className="truncate text-lg font-extrabold text-slate-900 sm:text-2xl dark:text-white">
                                    {skillsModalProject.title}
                                </h3>
                                <p className="mt-1 text-[11px] font-bold tracking-wider text-dodger-600 uppercase dark:text-dodger-400">
                                    All Skills / Technologies (
                                    {modalSkillsList.length})
                                </p>
                            </div>

                            <button
                                type="button"
                                onClick={closeSkillsModal}
                                aria-label="Close skills modal"
                                className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full bg-slate-100 text-slate-700 shadow-xs transition-colors hover:bg-slate-200 sm:h-10 sm:w-10 dark:bg-slate-800 dark:text-white dark:hover:bg-slate-700"
                            >
                                <i className="fas fa-times"></i>
                            </button>
                        </div>

                        <div className="modal-scrollbar flex-1 overflow-y-auto overscroll-contain px-5 pt-5 pb-7 sm:px-8 sm:pt-6 sm:pb-8">
                            <div className="flex flex-wrap gap-2">
                                {modalSkillsList.map((skill, idx) => (
                                    <span
                                        key={idx}
                                        className={`rounded-lg px-3 py-1.5 text-xs font-bold ${sanitizeSkillColor(skill.color)}`}
                                    >
                                        {skill.name}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Project Details Modal */}
            {selectedProject && (
                <div
                    onClick={closeProjectModal}
                    className="fixed inset-0 z-[9999] flex cursor-pointer items-end justify-center overflow-hidden overscroll-contain bg-slate-950/60 p-2.5 backdrop-blur-md sm:items-center sm:p-6 dark:bg-black/80"
                >
                    <div
                        onClick={(e) => e.stopPropagation()}
                        className="relative flex max-h-[90dvh] w-full max-w-6xl cursor-default flex-col overflow-hidden rounded-t-3xl rounded-b-none border border-slate-200 bg-white text-slate-900 shadow-2xl sm:my-auto sm:max-h-[90vh] sm:rounded-t-3xl sm:rounded-b-none dark:border-white/15 dark:bg-slate-900 dark:text-white"
                    >
                        <div className="flex shrink-0 items-start justify-between gap-4 border-b border-slate-200/80 px-5 pt-5 pb-4 sm:px-10 sm:pt-7 sm:pb-5 dark:border-slate-800">
                            <div className="min-w-0">
                                <span className="block truncate text-[11px] font-bold tracking-wider text-dodger-600 uppercase dark:text-dodger-400">
                                    {selectedProject.sub_title}
                                </span>
                                <h3 className="mt-1 text-lg leading-snug font-extrabold text-slate-900 sm:text-3xl dark:text-white">
                                    {selectedProject.title}
                                </h3>
                            </div>

                            <button
                                type="button"
                                onClick={closeProjectModal}
                                aria-label="Close modal"
                                className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full bg-slate-100 text-slate-700 shadow-xs transition-colors hover:bg-slate-200 sm:h-10 sm:w-10 dark:bg-slate-800 dark:text-white dark:hover:bg-slate-700"
                            >
                                <i className="fas fa-times"></i>
                            </button>
                        </div>

                        <div className="modal-scrollbar flex-1 overflow-y-auto overscroll-contain px-5 pt-5 pb-7 sm:px-10 sm:pt-7 sm:pb-9">
                            <div className="mb-6">
                                {renderFormattedDescription(
                                    selectedProject.description,
                                )}
                            </div>

                            {totalModalImages > 0 && (
                                <div className="mt-6 space-y-3 border-t border-slate-200 pt-5 sm:pt-6 dark:border-slate-800">
                                    <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
                                        <div className="flex flex-wrap items-center gap-2">
                                            <h4 className="text-[11px] font-bold tracking-wider whitespace-nowrap text-violet-600 uppercase sm:text-xs dark:text-violet-400">
                                                Project Gallery
                                            </h4>
                                            {totalModalImages > 1 && (
                                                <span className="shrink-0 rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-bold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                                                    {safeImageIndex + 1} /{' '}
                                                    {totalModalImages}
                                                </span>
                                            )}
                                            {currentSlide?.is_primary && (
                                                <span className="shrink-0 rounded-md bg-dodger-500/15 px-2 py-0.5 text-[10px] font-bold text-dodger-600 dark:text-dodger-400">
                                                    Thumbnail
                                                </span>
                                            )}
                                        </div>

                                        {activePreviewUrl && (
                                            <a
                                                href={activePreviewUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex w-fit shrink-0 cursor-pointer items-center gap-1.5 self-start rounded-xl bg-slate-100 px-3 py-1.5 text-[11px] font-bold whitespace-nowrap text-slate-700 transition-colors hover:bg-dodger-500 hover:text-white sm:self-auto dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-dodger-500 dark:hover:text-white"
                                            >
                                                <i className="fas fa-external-link-alt text-[10px]"></i>
                                                <span>Open in New Tab</span>
                                            </a>
                                        )}
                                    </div>

                                    <div
                                        onTouchStart={handleSlideTouchStart}
                                        onTouchEnd={handleSlideTouchEnd}
                                        className="relative flex h-56 w-full items-center justify-center overflow-hidden rounded-2xl border border-slate-200/90 bg-slate-50/80 p-3 sm:h-64 sm:p-5 md:h-72 dark:border-white/10 dark:bg-slate-950/75"
                                    >
                                        {!showActiveSlideFallback ? (
                                            <a
                                                href={activePreviewUrl || '#'}
                                                target={
                                                    activePreviewUrl
                                                        ? '_blank'
                                                        : undefined
                                                }
                                                rel={
                                                    activePreviewUrl
                                                        ? 'noopener noreferrer'
                                                        : undefined
                                                }
                                                title="Click image to open in new tab"
                                                className="flex h-full w-full cursor-pointer items-center justify-center overflow-hidden rounded-xl"
                                            >
                                                <img
                                                    key={activeSlideKey}
                                                    src={activeImgSrc}
                                                    alt={`${selectedProject.title} - Slide ${safeImageIndex + 1}`}
                                                    className="max-h-full max-w-full rounded-xl object-contain shadow-md transition-opacity duration-300"
                                                    onError={() => {
                                                        if (!activeSlideKey)
                                                            return;
                                                        setFailedGallery(
                                                            (prev) => ({
                                                                ...prev,
                                                                [activeSlideKey]: true,
                                                            }),
                                                        );
                                                    }}
                                                />
                                            </a>
                                        ) : (
                                            <div className="flex flex-col items-center justify-center text-slate-400">
                                                <i className="fas fa-file-image mb-1.5 text-xl text-dodger-500"></i>
                                                <span className="text-xs font-semibold">
                                                    Image unavailable
                                                </span>
                                            </div>
                                        )}

                                        {totalModalImages > 1 && (
                                            <>
                                                <button
                                                    type="button"
                                                    onClick={handlePrevImage}
                                                    aria-label="Previous image"
                                                    className="absolute top-1/2 left-2.5 z-10 flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-slate-200/80 bg-white/90 text-slate-700 shadow-sm backdrop-blur-xs transition-all hover:border-dodger-500 hover:bg-dodger-500 hover:text-white sm:left-3.5 sm:h-9 sm:w-9 dark:border-white/15 dark:bg-slate-900/85 dark:text-slate-200 dark:hover:border-dodger-500 dark:hover:bg-dodger-500"
                                                >
                                                    <i className="fas fa-chevron-left text-xs"></i>
                                                </button>

                                                <button
                                                    type="button"
                                                    onClick={handleNextImage}
                                                    aria-label="Next image"
                                                    className="absolute top-1/2 right-2.5 z-10 flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-slate-200/80 bg-white/90 text-slate-700 shadow-sm backdrop-blur-xs transition-all hover:border-dodger-500 hover:bg-dodger-500 hover:text-white sm:right-3.5 sm:h-9 sm:w-9 dark:border-white/15 dark:bg-slate-900/85 dark:text-slate-200 dark:hover:border-dodger-500 dark:hover:bg-dodger-500"
                                                >
                                                    <i className="fas fa-chevron-right text-xs"></i>
                                                </button>
                                            </>
                                        )}
                                    </div>

                                    {totalModalImages > 1 && (
                                        <div className="flex items-center justify-center gap-1.5 pt-0.5">
                                            {modalImages.map((img, idx) => {
                                                const isDotActive =
                                                    idx === safeImageIndex;
                                                return (
                                                    <button
                                                        key={
                                                            img.id ??
                                                            `dot-${idx}`
                                                        }
                                                        type="button"
                                                        onClick={() =>
                                                            setActiveImageIndex(
                                                                idx,
                                                            )
                                                        }
                                                        aria-label={`Go to image ${idx + 1}`}
                                                        className={`h-2 cursor-pointer rounded-full transition-all ${
                                                            isDotActive
                                                                ? 'w-6 bg-gradient-to-r from-dodger-500 to-violet-600'
                                                                : 'w-2 bg-slate-300 hover:bg-slate-400 dark:bg-slate-700 dark:hover:bg-slate-600'
                                                        }`}
                                                    />
                                                );
                                            })}
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
