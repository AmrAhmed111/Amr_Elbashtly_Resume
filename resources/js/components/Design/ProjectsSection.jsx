import React, { useState, useEffect, useRef } from 'react';
import { Link } from '@inertiajs/react';
import { sanitizeSkillColor } from '../Dashboard/Projects/ProjectSkillsCell';

const MAX_VISIBLE_SKILLS = 5;
const MAX_FEATURED_PROJECTS = 6;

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

function resolveImageUrl(path) {
    if (!path || typeof path !== 'string') return null;

    const trimmed = path.trim();
    if (trimmed === '') return null;

    if (trimmed.startsWith('https://') || trimmed.startsWith('http://')) {
        return trimmed;
    }

    const normalized = trimmed.replace(/^\/+/, '');

    if (normalized.startsWith('storage/')) {
        return `/${normalized}`;
    }

    return `/storage/${normalized}`;
}

function resolveExternalUrl(url) {
    if (!url || typeof url !== 'string') return null;

    const trimmed = url.trim();
    if (trimmed === '') return null;

    if (/^javascript:/i.test(trimmed)) return null;

    const withProtocol = /^https?:\/\//i.test(trimmed)
        ? trimmed
        : `https://${trimmed}`;

    try {
        const parsed = new URL(withProtocol);
        return parsed.protocol === 'http:' || parsed.protocol === 'https:'
            ? parsed.href
            : null;
    } catch {
        return null;
    }
}

export default function ProjectsSection({ projects, hasMoreProjects = false }) {
    const [selectedProject, setSelectedProject] = useState(null);
    const [skillsModalProject, setSkillsModalProject] = useState(null);
    const [activeImageIndex, setActiveImageIndex] = useState(0);
    const [failedCards, setFailedCards] = useState({});
    const [failedGallery, setFailedGallery] = useState({});

    const touchStartXRef = useRef(null);

    const isAnyModalOpen = Boolean(selectedProject || skillsModalProject);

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
        if (!isAnyModalOpen) {
            document.body.style.overflow = '';
            document.body.classList.remove('modal-active');
            return;
        }

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        document.body.classList.add('modal-active');

        return () => {
            document.body.style.overflow = previousOverflow;
            document.body.classList.remove('modal-active');
        };
    }, [isAnyModalOpen]);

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
    };

    const closeProjectModal = () => {
        setSelectedProject(null);
        setActiveImageIndex(0);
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
        setSkillsModalProject(project);
    };

    const closeSkillsModal = () => {
        setSkillsModalProject(null);
    };

    const allProjects = Array.isArray(projects) ? projects : [];
    const hasProjects = allProjects.length > 0;
    const showMoreButton = Boolean(hasMoreProjects);
    const displayedProjects = allProjects.slice(0, MAX_FEATURED_PROJECTS);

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

    const modalSkillsList = Array.isArray(skillsModalProject?.skills)
        ? skillsModalProject.skills
        : [];

    const activeImgSrc = currentSlide
        ? resolveImageUrl(currentSlide.image_path)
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
        <>
            <section id="projects" className="relative z-10 py-20">
                <div className="mx-auto max-w-7xl px-4 sm:px-6">
                    {/* Section Header */}
                    <div className="reveal mx-auto mb-14 max-w-3xl text-center">
                        <h2 className="mb-2 text-xs font-black tracking-widest text-dodger-500 uppercase">
                            Portfolio Showcase
                        </h2>
                        <h3 className="text-2xl font-extrabold sm:text-4xl">
                            Featured Projects
                        </h3>
                        <p className="mt-2 text-xs text-slate-600 sm:text-sm dark:text-slate-400">
                            Selected works and real-world applications I’ve
                            designed and built
                        </p>
                    </div>

                    {/* If no found projects */}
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
                                    There are no projects available to display
                                    at the moment.
                                </p>
                            </div>
                        </div>
                    ) : (
                        <>
                            {/* Project Cards Grid */}
                            <div
                                className={`grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3 ${showMoreButton ? 'mb-12' : ''}`}
                            >
                                {displayedProjects.map((project) => {
                                    const primaryImg =
                                        project.primary_image ||
                                        project.primaryImage;
                                    const rawCoverPath =
                                        primaryImg?.image_path ||
                                        project.images?.find(
                                            (img) => img.is_primary,
                                        )?.image_path ||
                                        project.images?.[0]?.image_path ||
                                        project.thumbnail;

                                    const imgSrc =
                                        resolveImageUrl(rawCoverPath);
                                    const showFallback =
                                        !imgSrc || !!failedCards[project.id];
                                    const categoryName =
                                        project.category?.name || 'Project';
                                    const skillsList = Array.isArray(
                                        project.skills,
                                    )
                                        ? project.skills
                                        : [];
                                    const nextSkillColor = sanitizeSkillColor(
                                        skillsList[MAX_VISIBLE_SKILLS]?.color,
                                    );

                                    const githubUrl = resolveExternalUrl(
                                        project.github,
                                    );
                                    const codepenUrl = resolveExternalUrl(
                                        project.codepen,
                                    );
                                    const liveDemoUrl = resolveExternalUrl(
                                        project.live_demo,
                                    );

                                    return (
                                        <div
                                            key={project.id}
                                            className="project-card glass-card reveal group flex flex-col justify-between overflow-hidden rounded-3xl"
                                        >
                                            <div>
                                                {/* Project Image & Category Badge / Icon Fallback */}
                                                <div className="relative flex h-52 items-center justify-center overflow-hidden bg-slate-800">
                                                    {!showFallback ? (
                                                        <img
                                                            src={imgSrc}
                                                            alt={`${project.title} - Cover Image`}
                                                            title={
                                                                project.title
                                                            }
                                                            loading="lazy"
                                                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                                            onError={() => {
                                                                setFailedCards(
                                                                    (prev) => ({
                                                                        ...prev,
                                                                        [project.id]: true,
                                                                    }),
                                                                );
                                                            }}
                                                        />
                                                    ) : (
                                                        <div className="absolute inset-0 flex flex-col items-center justify-center space-y-2 bg-slate-900/90 text-slate-400">
                                                            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-dodger-500/10 text-xl text-dodger-400 shadow-inner">
                                                                <i className="fas fa-image"></i>
                                                            </div>
                                                            <span className="text-[11px] font-bold tracking-wide text-slate-400">
                                                                No Image
                                                                Available
                                                            </span>
                                                        </div>
                                                    )}
                                                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-darkbg via-darkbg/30 to-transparent opacity-80"></div>

                                                    {/* Category with Dynamic Color */}
                                                    <span
                                                        className={`absolute top-3 left-3 z-10 rounded-full px-3 py-1 text-[10px] font-bold shadow-md backdrop-blur-md ${getCategoryColor(categoryName)}`}
                                                    >
                                                        {categoryName}
                                                    </span>
                                                </div>

                                                {/* Project Info */}
                                                <div className="space-y-4 p-6">
                                                    <h4 className="text-lg font-bold transition-colors group-hover:text-dodger-500">
                                                        {project.title}
                                                    </h4>
                                                    <p className="line-clamp-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                                                        {project.description}
                                                    </p>

                                                    {/* Skills / Technologies Tags */}
                                                    <div className="flex flex-wrap items-center gap-1.5">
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

                                            {/* Card Footer: Details & Links */}
                                            <div className="p-6 pt-0">
                                                <div className="flex items-center justify-between border-t border-slate-200 pt-4 dark:border-slate-800">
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

                                                    {/* Action Links with Expanding Hover Effect */}
                                                    <div className="flex items-center gap-1.5">
                                                        {githubUrl && (
                                                            <a
                                                                href={githubUrl}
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
                                                        {codepenUrl && (
                                                            <a
                                                                href={
                                                                    codepenUrl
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
                                                        {liveDemoUrl && (
                                                            <a
                                                                href={
                                                                    liveDemoUrl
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
                                        </div>
                                    );
                                })}
                            </div>

                            {/* More Projects Button - Only when more than 6 projects exist */}
                            {showMoreButton && (
                                <div className="reveal text-center">
                                    <Link
                                        href="/projects"
                                        className="gradient-bg inline-flex items-center gap-2 rounded-2xl px-8 py-3.5 text-xs font-bold text-white shadow-lg shadow-violet-500/25 transition-opacity hover:opacity-95"
                                    >
                                        <span>More Projects</span>
                                        <i className="fas fa-arrow-right text-xs"></i>
                                    </Link>
                                </div>
                            )}
                        </>
                    )}
                </div>
            </section>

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
        </>
    );
}
