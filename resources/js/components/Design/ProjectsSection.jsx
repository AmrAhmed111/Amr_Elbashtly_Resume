import React, { useState, useEffect } from 'react';
import { Link } from '@inertiajs/react';
import { sanitizeSkillColor } from '../Dashboard/Projects/ProjectSkillsCell';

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

export default function ProjectsSection({ projects, categories }) {
    const [selectedProject, setSelectedProject] = useState(null);
    const [skillsModalProject, setSkillsModalProject] = useState(null);
    const [failedCards, setFailedCards] = useState({});
    const [failedGallery, setFailedGallery] = useState({});

    const isAnyModalOpen = Boolean(selectedProject || skillsModalProject);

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

    const openProjectModal = (project) => {
        setSkillsModalProject(null);
        setSelectedProject(project);
    };

    const closeProjectModal = () => {
        setSelectedProject(null);
    };

    const openSkillsModal = (project) => {
        setSelectedProject(null);
        setSkillsModalProject(project);
    };

    const closeSkillsModal = () => {
        setSkillsModalProject(null);
    };

    const hasProjects = projects && projects.length > 0;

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
                            <div className="mb-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                                {projects.map((project) => {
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
                                                        {project.live_demo && (
                                                            <a
                                                                href={
                                                                    project.live_demo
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

                            {/* More Projects Button */}
                            <div className="reveal text-center">
                                <Link
                                    href="/projects"
                                    className="gradient-bg inline-flex items-center gap-2 rounded-2xl px-8 py-3.5 text-xs font-bold text-white shadow-lg shadow-violet-500/25 transition-opacity hover:opacity-95"
                                >
                                    <span>More Projects</span>
                                    <i className="fas fa-arrow-right text-xs"></i>
                                </Link>
                            </div>
                        </>
                    )}
                </div>
            </section>

            {/* All Skills Modal */}
            {skillsModalProject && (
                <div
                    onClick={closeSkillsModal}
                    className="fixed inset-0 z-[9999] flex cursor-pointer items-center justify-center overflow-hidden overscroll-contain bg-slate-950/60 p-4 backdrop-blur-md sm:p-6 dark:bg-black/80"
                >
                    <div
                        onClick={(e) => e.stopPropagation()}
                        className="relative my-auto max-h-[85vh] w-full max-w-lg cursor-default overflow-y-auto overscroll-contain rounded-2xl border border-slate-200 bg-white p-5 text-slate-900 shadow-2xl sm:rounded-3xl sm:p-8 dark:border-white/15 dark:bg-slate-900 dark:text-white"
                    >
                        <button
                            onClick={closeSkillsModal}
                            aria-label="Close skills modal"
                            className="absolute top-4 right-4 z-20 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-slate-100 text-slate-700 shadow-md transition-colors hover:bg-slate-200 sm:top-5 sm:right-5 sm:h-10 sm:w-10 dark:bg-slate-800 dark:text-white dark:hover:bg-slate-700"
                        >
                            <i className="fas fa-times"></i>
                        </button>

                        <h3 className="pr-11 text-lg font-extrabold text-slate-900 sm:pr-12 sm:text-2xl dark:text-white">
                            {skillsModalProject.title}
                        </h3>
                        <p className="mt-1 mb-5 text-[11px] font-bold tracking-wider text-dodger-600 uppercase dark:text-dodger-400">
                            All Skills / Technologies ({modalSkillsList.length})
                        </p>

                        <div className="flex flex-wrap gap-2">
                            {modalSkillsList.map((skill, idx) => (
                                <span
                                    key={idx}
                                    className={`rounded-lg px-3 py-1 text-xs font-bold ${sanitizeSkillColor(skill.color)}`}
                                >
                                    {skill.name}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            )}

            {/* Project Details Modal */}
            {selectedProject && (
                <div
                    onClick={closeProjectModal}
                    className="fixed inset-0 z-[9999] flex cursor-pointer items-center justify-center overflow-hidden overscroll-contain bg-slate-950/60 p-4 backdrop-blur-md sm:p-6 dark:bg-black/80"
                >
                    <div
                        onClick={(e) => e.stopPropagation()}
                        className="relative my-auto max-h-[90vh] w-full max-w-6xl cursor-default overflow-y-auto overscroll-contain rounded-2xl border border-slate-200 bg-white p-5 text-slate-900 shadow-2xl sm:rounded-3xl sm:p-10 dark:border-white/15 dark:bg-slate-900 dark:text-white"
                    >
                        <button
                            onClick={closeProjectModal}
                            aria-label="Close modal"
                            className="absolute top-4 right-4 z-20 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-slate-100 text-slate-700 shadow-md transition-colors hover:bg-slate-200 sm:top-5 sm:right-5 sm:h-10 sm:w-10 dark:bg-slate-800 dark:text-white dark:hover:bg-slate-700"
                        >
                            <i className="fas fa-times"></i>
                        </button>

                        <span className="block pr-11 text-[11px] font-bold tracking-wider text-dodger-600 uppercase sm:pr-12 dark:text-dodger-400">
                            {selectedProject.sub_title}
                        </span>
                        <h3 className="mt-1 mb-4 pr-11 text-xl leading-snug font-extrabold text-slate-900 sm:pr-12 sm:text-3xl dark:text-white">
                            {selectedProject.title}
                        </h3>
                        <div className="mb-6">
                            {renderFormattedDescription(
                                selectedProject.description,
                            )}
                        </div>

                        {selectedProject.images &&
                            selectedProject.images.length > 0 && (
                                <div className="mt-6 space-y-3 border-t border-slate-200 pt-5 sm:pt-6 dark:border-slate-800">
                                    <h4 className="text-[11px] font-bold tracking-wider text-violet-600 uppercase sm:text-xs dark:text-violet-400">
                                        Project Gallery (Click image to open in
                                        new tab):
                                    </h4>
                                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 md:grid-cols-4">
                                        {selectedProject.images.map(
                                            (img, idx) => {
                                                const galleryImgSrc =
                                                    resolveImageUrl(
                                                        img.image_path,
                                                    );
                                                const previewUrl = img.id
                                                    ? `/projects/${selectedProject.id}/gallery/${img.id}`
                                                    : galleryImgSrc;
                                                const galleryKey = `${selectedProject.id}-${img.id ?? idx}`;
                                                const showGalleryFallback =
                                                    !galleryImgSrc ||
                                                    !!failedGallery[galleryKey];

                                                return (
                                                    <a
                                                        key={galleryKey}
                                                        href={previewUrl || '#'}
                                                        target={
                                                            previewUrl
                                                                ? '_blank'
                                                                : undefined
                                                        }
                                                        rel={
                                                            previewUrl
                                                                ? 'noopener noreferrer'
                                                                : undefined
                                                        }
                                                        title={
                                                            selectedProject.title
                                                        }
                                                        className="group relative block flex h-28 cursor-pointer items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-slate-100 shadow-md sm:h-32 sm:rounded-2xl dark:border-white/10 dark:bg-slate-800"
                                                    >
                                                        {!showGalleryFallback ? (
                                                            <img
                                                                src={
                                                                    galleryImgSrc
                                                                }
                                                                alt={`${selectedProject.title} - Gallery Image ${idx + 1}`}
                                                                title={
                                                                    selectedProject.title
                                                                }
                                                                loading="lazy"
                                                                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
                                                                onError={() => {
                                                                    setFailedGallery(
                                                                        (
                                                                            prev,
                                                                        ) => ({
                                                                            ...prev,
                                                                            [galleryKey]: true,
                                                                        }),
                                                                    );
                                                                }}
                                                            />
                                                        ) : (
                                                            <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-100 text-slate-500 dark:bg-slate-900 dark:text-slate-400">
                                                                <i className="fas fa-file-image mb-1 text-lg text-dodger-500 dark:text-dodger-400"></i>
                                                                <span className="text-[9px]">
                                                                    Missing
                                                                </span>
                                                            </div>
                                                        )}

                                                        {img.is_primary && (
                                                            <span className="absolute top-2 left-2 z-10 rounded-md bg-dodger-500/90 px-2 py-0.5 text-[9px] font-bold text-white">
                                                                Thumbnail
                                                            </span>
                                                        )}

                                                        <div className="absolute inset-0 flex items-center justify-center gap-1 bg-black/40 text-xs text-white opacity-0 transition-opacity group-hover:opacity-100">
                                                            <i className="fas fa-external-link-alt text-xs"></i>
                                                            <span className="text-[10px] font-bold">
                                                                Open
                                                            </span>
                                                        </div>
                                                    </a>
                                                );
                                            },
                                        )}
                                    </div>
                                </div>
                            )}
                    </div>
                </div>
            )}
        </>
    );
}
