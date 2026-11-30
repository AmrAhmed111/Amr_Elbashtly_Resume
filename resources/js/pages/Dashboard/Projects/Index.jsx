import React, { useState, useEffect, useRef } from 'react';
import { Head, router } from '@inertiajs/react';
import AdminLayout from '../../../layouts/AdminLayout';
import ProjectFiltersBar from '../../../components/Dashboard/Projects/ProjectFiltersBar';
import ProjectLinksCell from '../../../components/Dashboard/Projects/ProjectLinksCell';
import ProjectActionsCell from '../../../components/Dashboard/Projects/ProjectActionsCell';
import ProjectSkillsCell from '../../../components/Dashboard/Projects/ProjectSkillsCell';
import ProjectSkillsModal from '../../../components/Dashboard/Projects/ProjectSkillsModal';
import AddProjectModal from '../../../components/Dashboard/Projects/AddProjectModal';
import EditProjectModal from '../../../components/Dashboard/Projects/EditProjectModal';

function safeThumbnailSrc(src) {
    if (!src || typeof src !== 'string') return null;
    const trimmed = src.trim();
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

function formatDateAndTime12h(value) {
    if (!value || typeof value !== 'string') {
        return { date: '—', time: null };
    }

    const trimmed = value.trim();
    if (!trimmed) {
        return { date: '—', time: null };
    }

    const isoMatch = trimmed.match(
        /^(\d{4})-(\d{2})-(\d{2})(?:[T\s](\d{2}):(\d{2})(?::(\d{2}))?(?:\.\d+)?(Z|[+-]\d{2}:?\d{2})?)?/i,
    );

    if (isoMatch) {
        const [, year, month, day, rawHour, rawMinute, rawSecond, tz] =
            isoMatch;

        if (rawHour !== undefined && rawMinute !== undefined) {
            const parsedWithTz = tz
                ? new Date(
                      `${year}-${month}-${day}T${rawHour}:${rawMinute}:${rawSecond || '00'}${tz}`,
                  )
                : new Date(
                      Number(year),
                      Number(month) - 1,
                      Number(day),
                      Number(rawHour),
                      Number(rawMinute),
                  );

            if (!Number.isNaN(parsedWithTz.getTime())) {
                const y = tz ? parsedWithTz.getFullYear() : year;
                const m = tz
                    ? String(parsedWithTz.getMonth() + 1).padStart(2, '0')
                    : month;
                const d = tz
                    ? String(parsedWithTz.getDate()).padStart(2, '0')
                    : day;

                const hours24 = tz ? parsedWithTz.getHours() : Number(rawHour);
                const minutes = tz
                    ? String(parsedWithTz.getMinutes()).padStart(2, '0')
                    : rawMinute;
                const period = hours24 >= 12 ? 'PM' : 'AM';
                const hours12 = String(hours24 % 12 || 12).padStart(2, '0');

                return {
                    date: `${y}-${m}-${d}`,
                    time: `${hours12}:${minutes} ${period}`,
                };
            }
        }

        return {
            date: `${year}-${month}-${day}`,
            time: null,
        };
    }

    const parsed = new Date(trimmed);
    if (!Number.isNaN(parsed.getTime())) {
        const year = parsed.getFullYear();
        const month = String(parsed.getMonth() + 1).padStart(2, '0');
        const day = String(parsed.getDate()).padStart(2, '0');

        const hours24 = parsed.getHours();
        const minutes = String(parsed.getMinutes()).padStart(2, '0');
        const period = hours24 >= 12 ? 'PM' : 'AM';
        const hours12 = String(hours24 % 12 || 12).padStart(2, '0');

        return {
            date: `${year}-${month}-${day}`,
            time: `${hours12}:${minutes} ${period}`,
        };
    }

    return { date: trimmed, time: null };
}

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

export default function Index({ projects, categories, filters }) {
    const [search, setSearch] = useState(filters?.search || '');
    const [categoryId, setCategoryId] = useState(filters?.category_id || '');
    const [isLoading, setIsLoading] = useState(false);
    const [deletingId, setDeletingId] = useState(null);
    const [projectToDelete, setProjectToDelete] = useState(null);
    const [selectedIds, setSelectedIds] = useState([]);
    const [isBulkDeleting, setIsBulkDeleting] = useState(false);
    const [isBulkDeleteModalOpen, setIsBulkDeleteModalOpen] = useState(false);
    const [activeSkillsProject, setActiveSkillsProject] = useState(null);
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [projectToEdit, setProjectToEdit] = useState(null);

    const perPage = filters?.per_page || 10;
    const isFirstRender = useRef(true);

    const applyFilters = (nextSearch, nextCategory, page = 1) => {
        const query = {};
        if (nextSearch.trim() !== '') query.search = nextSearch.trim();
        if (nextCategory !== '') query.category_id = nextCategory;
        if (perPage !== 10) query.per_page = perPage;
        if (page > 1) query.page = page;

        router.get('/manage_projects', query, {
            preserveState: true,
            preserveScroll: true,
            replace: true,
            onStart: () => setIsLoading(true),
            onFinish: () => setIsLoading(false),
        });
    };

    useEffect(() => {
        if (isFirstRender.current) {
            isFirstRender.current = false;
            return;
        }

        const timer = setTimeout(() => {
            applyFilters(search, categoryId, 1);
        }, 300);

        return () => clearTimeout(timer);
    }, [search]);

    useEffect(() => {
        setSelectedIds([]);
    }, [projects?.current_page, filters?.search, filters?.category_id]);

    const handleCategoryChange = (value) => {
        setCategoryId(value);
        applyFilters(search, value, 1);
    };

    const handlePageClick = (url) => {
        if (!url) return;
        router.visit(url, {
            preserveState: true,
            preserveScroll: true,
            onStart: () => setIsLoading(true),
            onFinish: () => setIsLoading(false),
        });
    };

    const openDeleteModal = (project) => {
        if (!project?.id || deletingId || isBulkDeleting) return;
        setProjectToDelete(project);
    };

    const closeDeleteModal = () => {
        if (deletingId) return;
        setProjectToDelete(null);
    };

    const confirmDelete = () => {
        if (!projectToDelete?.id || deletingId) return;

        const targetId = projectToDelete.id;
        router.delete(`/manage_projects/${targetId}`, {
            preserveScroll: true,
            onStart: () => setDeletingId(targetId),
            onSuccess: () => {
                setProjectToDelete(null);
                setSelectedIds((prev) => prev.filter((id) => id !== targetId));
            },
            onFinish: () => setDeletingId(null),
        });
    };

    const rows = projects?.data || [];
    const links = projects?.links || [];

    const rowIds = rows.map((row) => row.id);
    const allVisibleSelected =
        rowIds.length > 0 && rowIds.every((id) => selectedIds.includes(id));
    const someVisibleSelected =
        rowIds.some((id) => selectedIds.includes(id)) && !allVisibleSelected;

    const toggleSelectAll = () => {
        if (allVisibleSelected) {
            setSelectedIds((prev) => prev.filter((id) => !rowIds.includes(id)));
        } else {
            setSelectedIds((prev) => Array.from(new Set([...prev, ...rowIds])));
        }
    };

    const toggleSelectRow = (id) => {
        setSelectedIds((prev) =>
            prev.includes(id)
                ? prev.filter((item) => item !== id)
                : [...prev, id],
        );
    };

    const confirmBulkDelete = () => {
        if (selectedIds.length === 0 || isBulkDeleting) return;

        router.delete('/manage_projects/bulk-delete', {
            data: { ids: selectedIds },
            preserveScroll: true,
            onStart: () => setIsBulkDeleting(true),
            onSuccess: () => {
                setSelectedIds([]);
                setIsBulkDeleteModalOpen(false);
            },
            onFinish: () => setIsBulkDeleting(false),
        });
    };

    return (
        <div className="space-y-6">
            <Head title="Manage Projects" />

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl dark:text-white">
                        Manage Projects
                    </h1>
                    <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                        Search, filter by category, and browse your portfolio
                        projects.
                    </p>
                </div>

                <div className="flex shrink-0 items-center gap-2.5">
                    {selectedIds.length > 0 && (
                        <button
                            type="button"
                            onClick={() => setIsBulkDeleteModalOpen(true)}
                            className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-rose-600 px-4 py-2.5 text-xs font-bold text-white shadow-lg shadow-rose-600/25 transition-all hover:bg-rose-700"
                        >
                            <i className="fas fa-trash text-xs"></i>
                            <span>Delete Selected ({selectedIds.length})</span>
                        </button>
                    )}

                    <button
                        type="button"
                        onClick={() => setIsAddModalOpen(true)}
                        className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-tr from-dodger-500 to-violet-600 px-4 py-2.5 text-xs font-bold text-white shadow-lg shadow-dodger-500/25 transition-all hover:opacity-95"
                    >
                        <i className="fas fa-plus text-xs"></i>
                        <span>Add Project</span>
                    </button>
                </div>
            </div>

            <ProjectFiltersBar
                search={search}
                onSearchChange={setSearch}
                onClearSearch={() => setSearch('')}
                categoryId={categoryId}
                onCategoryChange={handleCategoryChange}
                categories={categories}
                isLoading={isLoading}
            />

            <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm dark:border-slate-800 dark:bg-[#131B2E]">
                <div className="overflow-x-auto">
                    <table className="w-full border-collapse text-left">
                        <thead>
                            <tr className="border-b border-slate-200/80 bg-slate-50/70 text-[11px] font-extrabold tracking-wider text-slate-500 uppercase dark:border-slate-800 dark:bg-slate-800/40 dark:text-slate-400">
                                <th className="w-10 py-3.5 pr-2 pl-4">
                                    <button
                                        type="button"
                                        role="checkbox"
                                        aria-checked={
                                            someVisibleSelected
                                                ? 'mixed'
                                                : allVisibleSelected
                                        }
                                        aria-label="Select all visible projects"
                                        onClick={toggleSelectAll}
                                        className={`flex h-4 w-4 shrink-0 cursor-pointer items-center justify-center rounded-md border transition-all duration-150 ${
                                            allVisibleSelected ||
                                            someVisibleSelected
                                                ? 'border-dodger-500 bg-gradient-to-tr from-dodger-500 to-violet-600 text-white shadow-xs'
                                                : 'border-slate-300 bg-white hover:border-dodger-500 dark:border-slate-600 dark:bg-slate-900 dark:hover:border-dodger-400'
                                        }`}
                                    >
                                        {allVisibleSelected && (
                                            <i className="fas fa-check text-[9px] leading-none"></i>
                                        )}
                                        {someVisibleSelected && (
                                            <i className="fas fa-minus text-[9px] leading-none"></i>
                                        )}
                                    </button>
                                </th>
                                <th className="px-4 py-3.5">Project</th>
                                <th className="px-4 py-3.5">Category</th>
                                <th className="px-4 py-3.5">Skills</th>
                                <th className="px-4 py-3.5">Links</th>
                                <th className="px-4 py-3.5">Created</th>
                                <th className="px-4 py-3.5">Updated</th>
                                <th className="px-4 py-3.5 text-right">
                                    Actions
                                </th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 text-xs dark:divide-slate-800/70">
                            {rows.length === 0 ? (
                                <tr>
                                    <td
                                        colSpan="8"
                                        className="px-4 py-12 text-center"
                                    >
                                        <div className="inline-flex flex-col items-center gap-2 text-slate-400">
                                            <i className="fas fa-folder-open text-2xl opacity-60"></i>
                                            <p className="text-sm font-bold text-slate-600 dark:text-slate-300">
                                                No projects found
                                            </p>
                                            <p className="text-[11px]">
                                                Try adjusting your search
                                                keyword or category filter.
                                            </p>
                                        </div>
                                    </td>
                                </tr>
                            ) : (
                                rows.map((project) => {
                                    const rawThumb =
                                        project.thumbnail ||
                                        project.primary_image?.image_path ||
                                        project.primaryImage?.image_path ||
                                        project.images?.[0]?.image_path;
                                    const thumbnailSrc =
                                        safeThumbnailSrc(rawThumb);
                                    const categoryName =
                                        project.category?.name ||
                                        'Uncategorized';
                                    const created = formatDateAndTime12h(
                                        project.created_at,
                                    );
                                    const updated = formatDateAndTime12h(
                                        project.updated_at,
                                    );
                                    const isChecked = selectedIds.includes(
                                        project.id,
                                    );

                                    return (
                                        <tr
                                            key={project.id}
                                            className={`transition-colors ${
                                                isChecked
                                                    ? 'bg-dodger-500/5 dark:bg-dodger-500/10'
                                                    : 'hover:bg-slate-50/80 dark:hover:bg-slate-800/30'
                                            }`}
                                        >
                                            <td className="w-10 py-3.5 pr-2 pl-4">
                                                <button
                                                    type="button"
                                                    role="checkbox"
                                                    aria-checked={isChecked}
                                                    aria-label={`Select ${project.title}`}
                                                    onClick={() =>
                                                        toggleSelectRow(
                                                            project.id,
                                                        )
                                                    }
                                                    className={`flex h-4 w-4 shrink-0 cursor-pointer items-center justify-center rounded-md border transition-all duration-150 ${
                                                        isChecked
                                                            ? 'border-dodger-500 bg-gradient-to-tr from-dodger-500 to-violet-600 text-white shadow-xs'
                                                            : 'border-slate-300 bg-white hover:border-dodger-500 dark:border-slate-600 dark:bg-slate-900 dark:hover:border-dodger-400'
                                                    }`}
                                                >
                                                    {isChecked && (
                                                        <i className="fas fa-check text-[9px] leading-none"></i>
                                                    )}
                                                </button>
                                            </td>

                                            <td className="max-w-xs px-4 py-3.5">
                                                <div className="flex items-center gap-3">
                                                    {thumbnailSrc ? (
                                                        <img
                                                            src={thumbnailSrc}
                                                            alt={project.title}
                                                            className="h-11 w-11 shrink-0 rounded-xl border border-slate-200 object-cover dark:border-slate-700"
                                                        />
                                                    ) : (
                                                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-400 dark:bg-slate-800">
                                                            <i className="fas fa-image text-sm"></i>
                                                        </div>
                                                    )}
                                                    <div className="min-w-0">
                                                        <p className="truncate font-bold text-slate-900 dark:text-white">
                                                            {project.title}
                                                        </p>
                                                        <p className="line-clamp-1 text-[11px] text-slate-500 dark:text-slate-400">
                                                            {
                                                                project.description
                                                            }
                                                        </p>
                                                    </div>
                                                </div>
                                            </td>

                                            <td className="px-4 py-3.5 whitespace-nowrap">
                                                <span
                                                    className={`relative z-10 inline-flex items-center rounded-full px-3 py-1 text-[10px] font-bold shadow-md backdrop-blur-md ${getCategoryColor(categoryName)}`}
                                                >
                                                    {categoryName}
                                                </span>
                                            </td>

                                            <td className="max-w-[230px] px-4 py-3.5">
                                                <ProjectSkillsCell
                                                    skills={project.skills}
                                                    onOpenAll={() =>
                                                        setActiveSkillsProject(
                                                            project,
                                                        )
                                                    }
                                                />
                                            </td>

                                            <td className="px-4 py-3.5 whitespace-nowrap">
                                                <ProjectLinksCell
                                                    github={project.github}
                                                    codepen={project.codepen}
                                                    liveDemo={project.live_demo}
                                                />
                                            </td>

                                            <td className="px-4 py-3.5 text-[11px] font-medium whitespace-nowrap">
                                                <div className="text-slate-600 dark:text-slate-300">
                                                    {created.date}
                                                </div>
                                                {created.time && (
                                                    <div className="mt-0.5 text-[10px] text-slate-400 dark:text-slate-500">
                                                        {created.time}
                                                    </div>
                                                )}
                                            </td>

                                            <td className="px-4 py-3.5 text-[11px] font-medium whitespace-nowrap">
                                                <div className="text-slate-600 dark:text-slate-300">
                                                    {updated.date}
                                                </div>
                                                {updated.time && (
                                                    <div className="mt-0.5 text-[10px] text-slate-400 dark:text-slate-500">
                                                        {updated.time}
                                                    </div>
                                                )}
                                            </td>

                                            <td className="px-4 py-3.5 text-right whitespace-nowrap">
                                                <ProjectActionsCell
                                                    project={project}
                                                    isDeleting={
                                                        deletingId ===
                                                        project.id
                                                    }
                                                    onEdit={(proj) =>
                                                        setProjectToEdit(proj)
                                                    }
                                                    onDelete={openDeleteModal}
                                                />
                                            </td>
                                        </tr>
                                    );
                                })
                            )}
                        </tbody>
                    </table>
                </div>

                {projects?.total > 0 && (
                    <div className="flex flex-col items-center justify-between gap-3 border-t border-slate-200/80 px-4 py-3.5 text-xs sm:flex-row dark:border-slate-800">
                        <p className="text-[11px] text-slate-500 dark:text-slate-400">
                            Showing{' '}
                            <span className="font-bold text-slate-700 dark:text-slate-200">
                                {projects.from}
                            </span>{' '}
                            to{' '}
                            <span className="font-bold text-slate-700 dark:text-slate-200">
                                {projects.to}
                            </span>{' '}
                            of{' '}
                            <span className="font-bold text-slate-700 dark:text-slate-200">
                                {projects.total}
                            </span>{' '}
                            projects
                        </p>

                        <div className="flex flex-wrap items-center gap-1">
                            {links.map((link, index) => {
                                const cleanLabel = link.label
                                    .replace(/&laquo;\s*Previous/i, 'Prev')
                                    .replace(/Next\s*&raquo;/i, 'Next')
                                    .replace(/&laquo;|&raquo;/g, '')
                                    .trim();

                                return (
                                    <button
                                        key={index}
                                        type="button"
                                        disabled={!link.url || link.active}
                                        onClick={() =>
                                            handlePageClick(link.url)
                                        }
                                        className={`rounded-lg px-3 py-1.5 text-[11px] font-bold transition-all ${
                                            link.active
                                                ? 'bg-gradient-to-tr from-dodger-500 to-violet-600 text-white shadow-sm'
                                                : link.url
                                                  ? 'cursor-pointer bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                                                  : 'cursor-not-allowed bg-slate-50 text-slate-400 dark:bg-slate-900/40 dark:text-slate-600'
                                        }`}
                                    >
                                        {cleanLabel}
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                )}
            </div>

            {projectToDelete && (
                <div
                    onClick={closeDeleteModal}
                    className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
                >
                    <div
                        onClick={(e) => e.stopPropagation()}
                        className="w-full max-w-md space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-2xl sm:p-6 dark:border-slate-800 dark:bg-[#131B2E]"
                    >
                        <div className="flex items-start gap-3.5">
                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-rose-500/15 text-rose-500">
                                <i className="fas fa-trash text-base"></i>
                            </div>
                            <div className="min-w-0">
                                <h2 className="text-base font-extrabold text-slate-900 dark:text-white">
                                    Delete Project
                                </h2>
                                <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                                    Are you sure you want to delete{' '}
                                    <span className="font-bold text-slate-800 dark:text-slate-200">
                                        &ldquo;{projectToDelete.title}&rdquo;
                                    </span>
                                    ? All associated images will be permanently
                                    removed from storage.
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center justify-end gap-2.5 border-t border-slate-100 pt-3 text-xs dark:border-slate-800">
                            <button
                                type="button"
                                onClick={closeDeleteModal}
                                disabled={Boolean(deletingId)}
                                className="cursor-pointer rounded-xl bg-slate-100 px-4 py-2 font-bold text-slate-700 transition-colors hover:bg-slate-200 disabled:opacity-50 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
                            >
                                Cancel
                            </button>
                            <button
                                type="button"
                                onClick={confirmDelete}
                                disabled={Boolean(deletingId)}
                                className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-rose-600 px-4 py-2 font-bold text-white shadow-lg shadow-rose-600/25 transition-all hover:bg-rose-700 disabled:opacity-50"
                            >
                                {deletingId === projectToDelete.id && (
                                    <i className="fas fa-spinner fa-spin text-xs"></i>
                                )}
                                <span>
                                    {deletingId === projectToDelete.id
                                        ? 'Deleting...'
                                        : 'Delete Project'}
                                </span>
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {isBulkDeleteModalOpen && (
                <div
                    onClick={() =>
                        !isBulkDeleting && setIsBulkDeleteModalOpen(false)
                    }
                    className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
                >
                    <div
                        onClick={(e) => e.stopPropagation()}
                        className="w-full max-w-md space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-2xl sm:p-6 dark:border-slate-800 dark:bg-[#131B2E]"
                    >
                        <div className="flex items-start gap-3.5">
                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-rose-500/15 text-rose-500">
                                <i className="fas fa-trash text-base"></i>
                            </div>
                            <div className="min-w-0">
                                <h2 className="text-base font-extrabold text-slate-900 dark:text-white">
                                    Delete Selected Projects
                                </h2>
                                <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                                    Are you sure you want to delete{' '}
                                    <span className="font-bold text-slate-800 dark:text-slate-200">
                                        {selectedIds.length}
                                    </span>{' '}
                                    selected project(s)? All associated images
                                    will be permanently removed from storage.
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center justify-end gap-2.5 border-t border-slate-100 pt-3 text-xs dark:border-slate-800">
                            <button
                                type="button"
                                onClick={() => setIsBulkDeleteModalOpen(false)}
                                disabled={isBulkDeleting}
                                className="cursor-pointer rounded-xl bg-slate-100 px-4 py-2 font-bold text-slate-700 transition-colors hover:bg-slate-200 disabled:opacity-50 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
                            >
                                Cancel
                            </button>
                            <button
                                type="button"
                                onClick={confirmBulkDelete}
                                disabled={isBulkDeleting}
                                className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-rose-600 px-4 py-2 font-bold text-white shadow-lg shadow-rose-600/25 transition-all hover:bg-rose-700 disabled:opacity-50"
                            >
                                {isBulkDeleting && (
                                    <i className="fas fa-spinner fa-spin text-xs"></i>
                                )}
                                <span>
                                    {isBulkDeleting
                                        ? 'Deleting...'
                                        : `Delete (${selectedIds.length})`}
                                </span>
                            </button>
                        </div>
                    </div>
                </div>
            )}

            <AddProjectModal
                isOpen={isAddModalOpen}
                onClose={() => setIsAddModalOpen(false)}
                categories={categories}
            />

            <ProjectSkillsModal
                project={activeSkillsProject}
                onClose={() => setActiveSkillsProject(null)}
            />

            <EditProjectModal
                project={projectToEdit}
                isOpen={Boolean(projectToEdit)}
                onClose={() => setProjectToEdit(null)}
                categories={categories}
            />
        </div>
    );
}

Index.layout = (page) => (
    <AdminLayout title="Manage Projects">{page}</AdminLayout>
);
