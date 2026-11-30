import React, { useState, useEffect } from 'react';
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

export default function AllProjects({ projects, categories, selectedCategory }) {
    const [selectedProject, setSelectedProject] = useState(null);
    const [skillsModalProject, setSkillsModalProject] = useState(null);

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

    const openProjectModal = (project) => {
        setSkillsModalProject(null);
        setSelectedProject(project);
        document.body.classList.add('modal-active');
    };

    const closeProjectModal = () => {
        setSelectedProject(null);
        document.body.classList.remove('modal-active');
    };

    const openSkillsModal = (project) => {
        setSelectedProject(null);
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
        if (name.includes('frontend') || name.includes('react')) return 'bg-cyan-500/80 text-white';
        if (name.includes('backend') || name.includes('php') || name.includes('laravel')) return 'bg-red-500/80 text-white';
        if (name.includes('fullstack') || name.includes('system')) return 'bg-violet-500/80 text-white';
        if (name.includes('tutorial') || name.includes('guide')) return 'bg-amber-500/80 text-white';
        return 'bg-emerald-500/80 text-white';
    };

    const handleCategoryChange = (slug) => {
        router.get('/projects', { category: slug }, { preserveState: true, replace: true });
    };

    const projectList = projects?.data || [];
    const hasProjects = projectList.length > 0;
    const modalSkillsList = Array.isArray(skillsModalProject?.skills)
        ? skillsModalProject.skills
        : [];

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-darkbg text-slate-900 dark:text-slate-100 flex flex-col justify-between transition-colors duration-300">
            <Head title="All Projects" />

            <main className="py-10 sm:py-14 px-4 sm:px-6 max-w-7xl mx-auto w-full flex-grow">
                {/* Back Button */}
                <div className="mb-10">
                    <Link
                        href="/"
                        className="inline-flex items-center gap-2 text-xs font-bold text-dodger-500 dark:text-dodger-400 hover:text-dodger-600 dark:hover:text-dodger-300 transition-colors glass-card px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800"
                    >
                        <i className="fas fa-arrow-left text-[10px]"></i>
                        <span>Back to Home</span>
                    </Link>
                </div>

                {/* Page Header */}
                <div className="mb-10">
                    <span className="text-xs font-black uppercase tracking-widest text-dodger-500 block mb-1">
                        Portfolio Archive
                    </span>
                    <h1 className="text-2xl sm:text-4xl font-extrabold">
                        Explore All Projects
                    </h1>
                    <p className="text-slate-600 dark:text-slate-400 text-xs sm:text-sm mt-2 max-w-2xl">
                        Browse applications, backend systems, full-stack platforms, and educational tutorials filtered by category.
                    </p>
                </div>

                {/* Split Layout: Left Categories Sidebar + Right Projects Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    {/* LEFT SIDEBAR: Categories */}
                    <aside className="lg:col-span-3 glass-card p-5 rounded-3xl border border-slate-200/80 dark:border-slate-800/80 lg:sticky lg:top-8">
                        <h2 className="text-xs font-black uppercase tracking-wider text-slate-400 mb-4 px-2">
                            Categories
                        </h2>

                        <nav className="flex flex-row lg:flex-col gap-2 overflow-x-auto pb-2 lg:pb-0">
                            <button
                                type="button"
                                onClick={() => handleCategoryChange('all')}
                                className={`flex items-center justify-between gap-3 px-4 py-3 rounded-2xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                                    selectedCategory === 'all'
                                        ? 'gradient-bg text-white shadow-md shadow-dodger-500/20'
                                        : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200/60 dark:hover:bg-slate-800/60'
                                }`}
                            >
                                <span className="flex items-center gap-2.5">
                                    <i className={`fas fa-layer-group w-4 text-center ${selectedCategory === 'all' ? 'text-white' : 'text-dodger-500'}`}></i>
                                    All Projects
                                </span>
                            </button>

                            {categories?.map((cat) => {
                                const isActive = selectedCategory === cat.slug;
                                return (
                                    <button
                                        key={cat.id}
                                        type="button"
                                        onClick={() => handleCategoryChange(cat.slug)}
                                        className={`flex items-center justify-between gap-3 px-4 py-3 rounded-2xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                                            isActive
                                                ? 'gradient-bg text-white shadow-md shadow-dodger-500/20'
                                                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200/60 dark:hover:bg-slate-800/60'
                                        }`}
                                    >
                                        <span className="flex items-center gap-2.5">
                                            <i className={`${cat.icon || 'fas fa-folder'} w-4 text-center ${isActive ? 'text-white' : 'text-dodger-500'}`}></i>
                                            {cat.name}
                                        </span>
                                        <span className={`px-2 py-0.5 rounded-full text-[10px] ${
                                            isActive ? 'bg-white/20 text-white' : 'bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                                        }`}>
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
                            <div className="w-full glass-card py-20 px-6 rounded-3xl text-center border border-slate-200/80 dark:border-slate-800/80 flex flex-col items-center justify-center space-y-4">
                                <div className="w-20 h-20 rounded-3xl bg-gradient-to-tr from-dodger-500/20 to-violet-500/20 text-dodger-500 dark:text-dodger-400 flex items-center justify-center text-3xl shadow-inner">
                                    <i className="fas fa-folder-open animate-pulse"></i>
                                </div>
                                <div className="space-y-1.5 max-w-md mx-auto">
                                    <h4 className="text-lg font-extrabold text-slate-800 dark:text-slate-100">No Projects Found</h4>
                                    <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                                        There are no projects available in this category at the moment.
                                    </p>
                                </div>
                            </div>
                        ) : (
                            <>
                                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                                    {projectList.map((project) => {
                                        const primaryImage = project.images?.find((img) => img.is_primary) || project.images?.[0];
                                        const projectImg = project.primary_image?.image_path || primaryImage?.image_path || project.thumbnail;
                                        const imgSrc = resolveImageSrc(projectImg);
                                        const categoryName = project.category?.name || 'Project';
                                        const skillsList = Array.isArray(project.skills) ? project.skills : [];
                                        const nextSkillColor = sanitizeSkillColor(skillsList[MAX_VISIBLE_SKILLS]?.color);

                                        return (
                                            <div
                                                key={project.id}
                                                className="project-card glass-card rounded-3xl overflow-hidden group border border-slate-200/80 dark:border-slate-800/80 flex flex-col justify-between"
                                            >
                                                <div>
                                                    <div className="relative overflow-hidden h-48 bg-slate-200 dark:bg-slate-800 flex items-center justify-center">
                                                        {imgSrc ? (
                                                            <img
                                                                src={imgSrc}
                                                                alt={`${project.title} - Cover Image`}
                                                                title={project.title}
                                                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                                                onError={(e) => {
                                                                    e.currentTarget.style.display = 'none';
                                                                    e.currentTarget.nextElementSibling?.classList.remove('hidden');
                                                                }}
                                                            />
                                                        ) : null}

                                                        <div className={`absolute inset-0 flex flex-col items-center justify-center bg-slate-900/90 text-slate-400 space-y-2 ${imgSrc ? 'hidden' : ''}`}>
                                                            <div className="w-10 h-10 rounded-xl bg-dodger-500/10 text-dodger-400 flex items-center justify-center text-lg shadow-inner">
                                                                <i className="fas fa-image"></i>
                                                            </div>
                                                            <span className="text-[10px] font-bold tracking-wide text-slate-400">No Image Available</span>
                                                        </div>

                                                        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent pointer-events-none"></div>
                                                        <span className={`absolute top-3 left-3 px-3 py-1 rounded-full text-[10px] font-bold backdrop-blur-md z-10 shadow-md ${getCategoryColor(categoryName)}`}>
                                                            {categoryName}
                                                        </span>
                                                    </div>

                                                    <div className="p-5 space-y-3">
                                                        <h3 className="text-base font-bold group-hover:text-dodger-500 transition-colors">
                                                            {project.title}
                                                        </h3>
                                                        <p className="text-slate-600 dark:text-slate-400 text-xs leading-relaxed line-clamp-2">
                                                            {project.description}
                                                        </p>
                                                        <div className="flex flex-wrap items-center gap-1.5 pt-1">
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

                                                <div className="px-5 pb-5 pt-3 flex items-center justify-between border-t border-slate-200/80 dark:border-slate-800/80">
                                                    <button
                                                        type="button"
                                                        onClick={() => openProjectModal(project)}
                                                        className="text-xs font-bold text-dodger-500 hover:text-dodger-600 flex items-center gap-1 cursor-pointer"
                                                    >
                                                        Details <i className="fas fa-arrow-right text-[10px]"></i>
                                                    </button>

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
                                                        {(project.live_demo || project.demo) && (
                                                            <a href={project.live_demo || project.demo} target="_blank" rel="noopener noreferrer" aria-label="Live Demo" className="group/btn relative inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 dark:bg-darkbg/80 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-violet-500 hover:text-white transition-all duration-300 overflow-hidden">
                                                                <i className="fas fa-external-link-alt text-xs shrink-0"></i>
                                                                <span className="max-w-0 overflow-hidden whitespace-nowrap text-[10px] font-bold group-hover/btn:max-w-xs transition-all duration-300 ease-in-out">Live</span>
                                                            </a>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>

                                {/* PAGINATION (Laravel Links) */}
                                {projects.links && projects.links.length > 3 && (
                                    <div className="mt-10 flex flex-wrap items-center justify-center gap-1.5 px-2">
                                        {projects.links.map((link, index) => (
                                            <Link
                                                key={index}
                                                href={link.url || '#'}
                                                preserveState
                                                className={`px-3 py-2 sm:px-4 sm:py-2.5 rounded-xl text-[11px] sm:text-xs font-bold transition-all ${
                                                    link.active
                                                        ? 'gradient-bg text-white shadow-md shadow-dodger-500/25'
                                                        : !link.url
                                                        ? 'opacity-40 cursor-not-allowed glass-card border border-slate-200 dark:border-slate-800 text-slate-400'
                                                        : 'glass-card border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-dodger-500'
                                                }`}
                                                dangerouslySetInnerHTML={{ __html: link.label }}
                                            />
                                        ))}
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
                <div onClick={closeSkillsModal} className="fixed inset-0 z-[9999] flex items-center justify-center p-4 sm:p-6 bg-slate-950/60 dark:bg-black/80 backdrop-blur-md cursor-pointer overflow-hidden overscroll-contain">
                    <div onClick={(e) => e.stopPropagation()} className="max-w-lg w-full p-5 sm:p-8 rounded-2xl sm:rounded-3xl relative shadow-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/15 text-slate-900 dark:text-white cursor-default my-auto max-h-[85vh] overflow-y-auto overscroll-contain">
                        <button type="button" onClick={closeSkillsModal} aria-label="Close skills modal" className="absolute top-4 right-4 sm:top-5 sm:right-5 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-white flex items-center justify-center transition-colors cursor-pointer z-20 shadow-md">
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
                        <button type="button" onClick={closeProjectModal} aria-label="Close modal" className="absolute top-4 right-4 sm:top-5 sm:right-5 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-white flex items-center justify-center transition-colors cursor-pointer z-20 shadow-md">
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
                                        const galleryImgSrc = resolveImageSrc(img.image_path);
                                        const previewHref = img.id
                                            ? `/projects/${selectedProject.id}/gallery/${img.id}`
                                            : galleryImgSrc;

                                        return (
                                            <a
                                                key={img.id || idx}
                                                href={previewHref}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                title={selectedProject.title}
                                                className="relative h-28 sm:h-32 rounded-xl sm:rounded-2xl overflow-hidden bg-slate-100 dark:bg-slate-800 cursor-pointer group border border-slate-200 dark:border-white/10 flex items-center justify-center shadow-md block"
                                            >
                                                {galleryImgSrc ? (
                                                    <img
                                                        src={galleryImgSrc}
                                                        alt={`${selectedProject.title} - Gallery Image ${idx + 1}`}
                                                        title={selectedProject.title}
                                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                                                        onError={(e) => {
                                                            e.currentTarget.style.display = 'none';
                                                            e.currentTarget.nextElementSibling?.classList.remove('hidden');
                                                        }}
                                                    />
                                                ) : null}

                                                <div className={`${galleryImgSrc ? 'hidden' : ''} absolute inset-0 flex flex-col items-center justify-center bg-slate-100 dark:bg-slate-900 text-slate-500 dark:text-slate-400`}>
                                                    <i className="fas fa-file-image text-lg mb-1 text-dodger-500 dark:text-dodger-400"></i>
                                                    <span className="text-[9px]">Missing</span>
                                                </div>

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
        </div>
    );
}
