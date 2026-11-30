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
                            className="text-xs sm:text-sm font-extrabold text-dodger-600 dark:text-dodger-400 tracking-wide pt-1"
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
                            <h5 className="text-xs sm:text-sm font-extrabold text-dodger-600 dark:text-dodger-400 tracking-wide">
                                {heading}
                            </h5>
                            <div className="space-y-1">
                                {bodyLines.map((line, lineIdx) => (
                                    <p
                                        key={lineIdx}
                                        className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed"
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
                                className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed"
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
        if (name.includes('frontend') || name.includes('react')) return 'bg-cyan-500/80 text-white';
        if (name.includes('backend') || name.includes('php') || name.includes('laravel')) return 'bg-red-500/80 text-white';
        if (name.includes('fullstack') || name.includes('system')) return 'bg-violet-500/80 text-white';
        if (name.includes('tutorial') || name.includes('guide')) return 'bg-amber-500/80 text-white';
        return 'bg-emerald-500/80 text-white';
    };

    const modalSkillsList = Array.isArray(skillsModalProject?.skills)
        ? skillsModalProject.skills
        : [];

    return (
        <>
            <section id="projects" className="py-20 relative z-10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6">
                    {/* Section Header */}
                    <div className="text-center max-w-3xl mx-auto mb-14 reveal">
                        <h2 className="text-xs font-black uppercase tracking-widest text-dodger-500 mb-2">Portfolio Showcase</h2>
                        <h3 className="text-2xl sm:text-4xl font-extrabold">Featured Projects</h3>
                        <p className="text-slate-600 dark:text-slate-400 text-xs sm:text-sm mt-2">
                            Selected works and real-world applications I’ve designed and built
                        </p>
                    </div>

                    {/* If no found projects */}
                    {!hasProjects ? (
                        <div className="w-full glass-card py-20 px-6 rounded-3xl text-center border border-slate-200/80 dark:border-slate-800/80 flex flex-col items-center justify-center space-y-4">
                            <div className="w-20 h-20 rounded-3xl bg-gradient-to-tr from-dodger-500/20 to-violet-500/20 text-dodger-500 dark:text-dodger-400 flex items-center justify-center text-3xl shadow-inner">
                                <i className="fas fa-folder-open animate-pulse"></i>
                            </div>
                            <div className="space-y-1.5 max-w-md mx-auto">
                                <h4 className="text-lg font-extrabold text-slate-800 dark:text-slate-100">No Projects Found</h4>
                                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                                    There are no projects available to display at the moment.
                                </p>
                            </div>
                        </div>
                    ) : (
                        <>
                            {/* Project Cards Grid */}
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
                                {projects.map((project) => {
                                    const primaryImg = project.primary_image || project.primaryImage;
                                    const rawCoverPath =
                                        primaryImg?.image_path ||
                                        project.images?.find((img) => img.is_primary)?.image_path ||
                                        project.images?.[0]?.image_path ||
                                        project.thumbnail;

                                    const imgSrc = resolveImageUrl(rawCoverPath);
                                    const showFallback = !imgSrc || !!failedCards[project.id];
                                    const categoryName = project.category?.name || 'Project';
                                    const skillsList = Array.isArray(project.skills) ? project.skills : [];
                                    const nextSkillColor = sanitizeSkillColor(skillsList[MAX_VISIBLE_SKILLS]?.color);

                                    return (
                                        <div key={project.id} className="project-card glass-card rounded-3xl overflow-hidden reveal group flex flex-col justify-between">
                                            <div>
                                                {/* Project Image & Category Badge / Icon Fallback */}
                                                <div className="relative overflow-hidden h-52 bg-slate-800 flex items-center justify-center">
                                                    {!showFallback ? (
                                                        <img
                                                            src={imgSrc}
                                                            alt={`${project.title} - Cover Image`}
                                                            title={project.title}
                                                            loading="lazy"
                                                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                                            onError={() => {
                                                                setFailedCards((prev) => ({
                                                                    ...prev,
                                                                    [project.id]: true,
                                                                }));
                                                            }}
                                                        />
                                                    ) : (
                                                        <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-900/90 text-slate-400 space-y-2">
                                                            <div className="w-12 h-12 rounded-2xl bg-dodger-500/10 text-dodger-400 flex items-center justify-center text-xl shadow-inner">
                                                                <i className="fas fa-image"></i>
                                                            </div>
                                                            <span className="text-[11px] font-bold tracking-wide text-slate-400">
                                                                No Image Available
                                                            </span>
                                                        </div>
                                                    )}

                                                    <div className="absolute inset-0 bg-gradient-to-t from-darkbg via-darkbg/30 to-transparent opacity-80 pointer-events-none"></div>

                                                    {/* Category with Dynamic Color */}
                                                    <span className={`absolute top-3 left-3 px-3 py-1 rounded-full text-[10px] font-bold backdrop-blur-md z-10 shadow-md ${getCategoryColor(categoryName)}`}>
                                                        {categoryName}
                                                    </span>
                                                </div>

                                                {/* Project Info */}
                                                <div className="p-6 space-y-4">
                                                    <h4 className="text-lg font-bold group-hover:text-dodger-500 transition-colors">{project.title}</h4>
                                                    <p className="text-slate-600 dark:text-slate-400 text-xs leading-relaxed line-clamp-2">
                                                        {project.description}
                                                    </p>

                                                    {/* Skills / Technologies Tags */}
                                                    <div className="flex flex-wrap items-center gap-1.5">
                                                        {skillsList.slice(0, MAX_VISIBLE_SKILLS).map((skill, idx) => (
                                                            <span
                                                                key={`${skill.name}-${idx}`}
                                                                className={`text-[10px] font-bold px-2 py-0.5 rounded whitespace-nowrap ${sanitizeSkillColor(skill.color)}`}
                                                            >
                                                                {skill.name}
                                                            </span>
                                                        ))}

                                                        {skillsList.length > MAX_VISIBLE_SKILLS && (
                                                            <button
                                                                type="button"
                                                                onClick={() => openSkillsModal(project)}
                                                                className={`text-[10px] font-extrabold px-2 py-0.5 rounded whitespace-nowrap hover:opacity-85 transition-opacity cursor-pointer ${nextSkillColor}`}
                                                            >
                                                                +{skillsList.length - MAX_VISIBLE_SKILLS}
                                                            </button>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Card Footer: Details & Links */}
                                            <div className="p-6 pt-0">
                                                <div className="pt-4 flex items-center justify-between border-t border-slate-200 dark:border-slate-800">
                                                    <button onClick={() => openProjectModal(project)} className="text-xs font-bold text-dodger-500 hover:text-dodger-600 flex items-center gap-1 cursor-pointer">
                                                        Details <i className="fas fa-arrow-right text-[10px]"></i>
                                                    </button>

                                                    {/* Action Links with Expanding Hover Effect */}
                                                    <div className="flex items-center gap-1.5">
                                                        {project.github && (
                                                            <a href={project.github} target="_blank" rel="noopener noreferrer" aria-label="Github Repo" className="group/btn relative inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 dark:bg-darkbg/80 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-800 hover:text-white dark:hover:bg-white dark:hover:text-slate-900 transition-all duration-300 overflow-hidden">
                                                                <i className="fab fa-github text-xs shrink-0"></i>
                                                                <span className="max-w-0 overflow-hidden whitespace-nowrap text-[10px] font-bold group-hover/btn:max-w-xs transition-all duration-300 ease-in-out">GitHub</span>
                                                            </a>
                                                        )}
                                                        {project.codepen && (
                                                            <a href={project.codepen} target="_blank" rel="noopener noreferrer" aria-label="CodePen" className="group/btn relative inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 dark:bg-darkbg/80 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-emerald-500 hover:text-white transition-all duration-300 overflow-hidden">
                                                                <i className="fab fa-codepen text-xs shrink-0"></i>
                                                                <span className="max-w-0 overflow-hidden whitespace-nowrap text-[10px] font-bold group-hover/btn:max-w-xs transition-all duration-300 ease-in-out">CodePen</span>
                                                            </a>
                                                        )}
                                                        {project.live_demo && (
                                                            <a href={project.live_demo} target="_blank" rel="noopener noreferrer" aria-label="Live Demo" className="group/btn relative inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 dark:bg-darkbg/80 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-violet-500 hover:text-white transition-all duration-300 overflow-hidden">
                                                                <i className="fas fa-external-link-alt text-xs shrink-0"></i>
                                                                <span className="max-w-0 overflow-hidden whitespace-nowrap text-[10px] font-bold group-hover/btn:max-w-xs transition-all duration-300 ease-in-out">Live</span>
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
                            <div className="text-center reveal">
                                <Link href="/projects" className="inline-flex items-center gap-2 px-8 py-3.5 rounded-2xl gradient-bg text-white text-xs font-bold shadow-lg shadow-violet-500/25 hover:opacity-95 transition-opacity">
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
                <div onClick={closeSkillsModal} className="fixed inset-0 z-[9999] flex items-center justify-center p-4 sm:p-6 bg-slate-950/60 dark:bg-black/80 backdrop-blur-md cursor-pointer overflow-hidden overscroll-contain">
                    <div onClick={(e) => e.stopPropagation()} className="max-w-lg w-full p-5 sm:p-8 rounded-2xl sm:rounded-3xl relative shadow-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/15 text-slate-900 dark:text-white cursor-default my-auto max-h-[85vh] overflow-y-auto overscroll-contain">
                        <button onClick={closeSkillsModal} aria-label="Close skills modal" className="absolute top-4 right-4 sm:top-5 sm:right-5 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-white flex items-center justify-center transition-colors cursor-pointer z-20 shadow-md">
                            <i className="fas fa-times"></i>
                        </button>

                        <h3 className="text-lg sm:text-2xl font-extrabold text-slate-900 dark:text-white pr-11 sm:pr-12">{skillsModalProject.title}</h3>
                        <p className="text-[11px] font-bold text-dodger-600 dark:text-dodger-400 uppercase tracking-wider mt-1 mb-5">
                            All Skills / Technologies ({modalSkillsList.length})
                        </p>

                        <div className="flex flex-wrap gap-2">
                            {modalSkillsList.map((skill, idx) => (
                                <span key={idx} className={`text-xs font-bold px-3 py-1 rounded-lg ${sanitizeSkillColor(skill.color)}`}>
                                    {skill.name}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            )}

            {/* Project Details Modal */}
            {selectedProject && (
                <div onClick={closeProjectModal} className="fixed inset-0 z-[9999] flex items-center justify-center p-4 sm:p-6 bg-slate-950/60 dark:bg-black/80 backdrop-blur-md cursor-pointer overflow-hidden overscroll-contain">
                    <div onClick={(e) => e.stopPropagation()} className="max-w-6xl w-full p-5 sm:p-10 rounded-2xl sm:rounded-3xl relative shadow-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/15 text-slate-900 dark:text-white cursor-default my-auto max-h-[90vh] overflow-y-auto overscroll-contain">
                        <button onClick={closeProjectModal} aria-label="Close modal" className="absolute top-4 right-4 sm:top-5 sm:right-5 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-white flex items-center justify-center transition-colors cursor-pointer z-20 shadow-md">
                            <i className="fas fa-times"></i>
                        </button>

                        <span className="text-[11px] font-bold text-dodger-600 dark:text-dodger-400 uppercase tracking-wider block pr-11 sm:pr-12">{selectedProject.sub_title}</span>
                        <h3 className="text-xl sm:text-3xl font-extrabold mt-1 mb-4 pr-11 sm:pr-12 text-slate-900 dark:text-white leading-snug">{selectedProject.title}</h3>
                        <div className="mb-6">
                            {renderFormattedDescription(selectedProject.description)}
                        </div>

                        {selectedProject.images && selectedProject.images.length > 0 && (
                            <div className="space-y-3 mt-6 border-t border-slate-200 dark:border-slate-800 pt-5 sm:pt-6">
                                <h4 className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-violet-600 dark:text-violet-400">Project Gallery (Click image to open in new tab):</h4>
                                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4">
                                    {selectedProject.images.map((img, idx) => {
                                        const galleryImgSrc = resolveImageUrl(img.image_path);
                                        const previewUrl = img.id
                                            ? `/projects/${selectedProject.id}/gallery/${img.id}`
                                            : galleryImgSrc;
                                        const galleryKey = `${selectedProject.id}-${img.id ?? idx}`;
                                        const showGalleryFallback = !galleryImgSrc || !!failedGallery[galleryKey];

                                        return (
                                            <a
                                                key={galleryKey}
                                                href={previewUrl || '#'}
                                                target={previewUrl ? '_blank' : undefined}
                                                rel={previewUrl ? 'noopener noreferrer' : undefined}
                                                title={selectedProject.title}
                                                className="relative h-28 sm:h-32 rounded-xl sm:rounded-2xl overflow-hidden bg-slate-100 dark:bg-slate-800 cursor-pointer group border border-slate-200 dark:border-white/10 flex items-center justify-center shadow-md block"
                                            >
                                                {!showGalleryFallback ? (
                                                    <img
                                                        src={galleryImgSrc}
                                                        alt={`${selectedProject.title} - Gallery Image ${idx + 1}`}
                                                        title={selectedProject.title}
                                                        loading="lazy"
                                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                                                        onError={() => {
                                                            setFailedGallery((prev) => ({
                                                                ...prev,
                                                                [galleryKey]: true,
                                                            }));
                                                        }}
                                                    />
                                                ) : (
                                                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-100 dark:bg-slate-900 text-slate-500 dark:text-slate-400">
                                                        <i className="fas fa-file-image text-lg mb-1 text-dodger-500 dark:text-dodger-400"></i>
                                                        <span className="text-[9px]">Missing</span>
                                                    </div>
                                                )}

                                                {img.is_primary && (
                                                    <span className="absolute top-2 left-2 px-2 py-0.5 rounded-md bg-dodger-500/90 text-white text-[9px] font-bold z-10">
                                                        Thumbnail
                                                    </span>
                                                )}

                                                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white text-xs gap-1">
                                                    <i className="fas fa-external-link-alt text-xs"></i>
                                                    <span className="text-[10px] font-bold">Open</span>
                                                </div>
                                            </a>
                                        );
                                    })}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </>
    );
}
