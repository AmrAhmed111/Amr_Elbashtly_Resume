import React, { useState, useEffect, useRef } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import AdminLayout from '../../../layouts/AdminLayout';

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

function getDbIconClass(icon) {
    if (!icon || typeof icon !== 'string') return 'fas fa-tag';
    const tokens = icon
        .trim()
        .split(/\s+/)
        .filter((token) => /^[a-zA-Z0-9_-]+$/.test(token));
    return tokens.length > 0 ? tokens.join(' ') : 'fas fa-tag';
}

function safeExternalUrl(url) {
    if (!url || typeof url !== 'string') return null;
    const trimmed = url.trim();
    if (!trimmed) return null;
    try {
        const parsed = new URL(trimmed);
        if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
            return parsed.toString();
        }
        return null;
    } catch {
        return null;
    }
}

function normalizeSkillsList(skills) {
    if (!Array.isArray(skills)) return [];
    return skills
        .map((item) => {
            if (typeof item === 'string') {
                return { name: item, color: '' };
            }
            if (item && typeof item === 'object' && item.name) {
                return {
                    name: String(item.name),
                    color: typeof item.color === 'string' ? item.color : '',
                };
            }
            return null;
        })
        .filter(Boolean);
}

export default function CategoryProjectsPage({ category, projects, filters }) {
    const [search, setSearch] = useState(filters?.search || '');
    const [isLoading, setIsLoading] = useState(false);

    const perPage = filters?.per_page || 10;
    const isFirstRender = useRef(true);

    const applyFilters = (nextSearch, page = 1) => {
        const query = {};
        if (nextSearch.trim() !== '') query.search = nextSearch.trim();
        if (perPage !== 10) query.per_page = perPage;
        if (page > 1) query.page = page;

        router.get(`/categories/${category.id}/projects`, query, {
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
            applyFilters(search, 1);
        }, 300);

        return () => clearTimeout(timer);
    }, [search]);

    const handlePageClick = (url) => {
        if (!url) return;
        router.visit(url, {
            preserveState: true,
            preserveScroll: true,
            onStart: () => setIsLoading(true),
            onFinish: () => setIsLoading(false),
        });
    };

    const rows = projects?.data || [];
    const links = projects?.links || [];
    const totalProjects = Number(category?.projects_count) || 0;
    const fromIndex = Number(projects?.from) || 1;

    return (
        <div className="space-y-6">
            <Head title={`${category.name} — Projects`} />

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-dodger-500/10 text-dodger-600 dark:bg-dodger-500/15 dark:text-dodger-400">
                        <i
                            className={`${getDbIconClass(category.icon)} text-sm`}
                        ></i>
                    </div>
                    <div>
                        <div className="flex flex-wrap items-center gap-2">
                            <h1 className="text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl dark:text-white">
                                {category.name}
                            </h1>
                            <span className="inline-flex items-center rounded-full bg-dodger-500/10 px-2.5 py-0.5 text-[11px] font-bold text-dodger-600 dark:bg-dodger-500/15 dark:text-dodger-400">
                                {totalProjects}{' '}
                                {totalProjects === 1 ? 'project' : 'projects'}
                            </span>
                        </div>
                        <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                            Dedicated view of projects assigned to this
                            category.
                        </p>
                    </div>
                </div>

                <Link
                    href="/categories"
                    className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-bold text-slate-700 shadow-xs transition-colors hover:bg-slate-50 dark:border-slate-700/80 dark:bg-[#131B2E] dark:text-slate-200 dark:hover:bg-slate-800/60"
                >
                    <i className="fas fa-arrow-left text-xs"></i>
                    <span>Back to Categories</span>
                </Link>
            </div>

            <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-[#131B2E]">
                <div className="relative">
                    <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
                        <i
                            className={`fas ${isLoading ? 'fa-spinner fa-spin text-dodger-500' : 'fa-magnifying-glass'} text-xs`}
                        ></i>
                    </span>
                    <input
                        type="text"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search projects in this category by title or description..."
                        aria-label="Search category projects"
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pr-9 pl-10 text-xs text-slate-900 transition-all placeholder:text-slate-400 focus:border-dodger-500 focus:ring-2 focus:ring-dodger-500/20 focus:outline-none dark:border-slate-700/80 dark:bg-slate-800/60 dark:text-white"
                    />
                    {search && (
                        <button
                            type="button"
                            onClick={() => setSearch('')}
                            aria-label="Clear search"
                            className="absolute inset-y-0 right-0 flex cursor-pointer items-center pr-3 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                        >
                            <i className="fas fa-xmark text-xs"></i>
                        </button>
                    )}
                </div>
            </div>

            <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm sm:p-5 dark:border-slate-800 dark:bg-[#131B2E]">
                {rows.length === 0 ? (
                    <div className="rounded-2xl border border-dashed border-slate-200 py-12 text-center dark:border-slate-800">
                        <i className="fas fa-folder-open mb-2 text-2xl text-slate-400 opacity-70"></i>
                        <p className="text-sm font-bold text-slate-700 dark:text-slate-200">
                            No projects found
                        </p>
                        <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                            Try adjusting your search keyword.
                        </p>
                    </div>
                ) : (
                    <div className="space-y-3.5">
                        {rows.map((project, idx) => {
                            const skills = normalizeSkillsList(project.skills);
                            const githubUrl = safeExternalUrl(project.github);
                            const codepenUrl = safeExternalUrl(project.codepen);
                            const demoUrl = safeExternalUrl(project.live_demo);
                            const created = formatDateAndTime12h(
                                project.created_at,
                            );
                            const itemNumber = String(fromIndex + idx).padStart(
                                2,
                                '0',
                            );

                            return (
                                <div
                                    key={project.id}
                                    className="relative rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-[#0D1424]"
                                >
                                    <span className="absolute top-3 left-3 inline-flex h-6 min-w-7 items-center justify-center rounded-lg bg-gradient-to-tr from-dodger-500 to-violet-600 px-2 text-[10px] font-extrabold tracking-wide text-white shadow-sm shadow-dodger-500/20">
                                        {itemNumber}
                                    </span>

                                    <div className="flex flex-col justify-between gap-2 pl-9 sm:flex-row sm:items-start">
                                        <div className="min-w-0 flex-1">
                                            <h2 className="text-sm font-extrabold text-slate-900 dark:text-white">
                                                {project.title}
                                            </h2>
                                            {project.description && (
                                                <p className="mt-1 text-[11px] leading-relaxed text-slate-600 dark:text-slate-400">
                                                    {project.description}
                                                </p>
                                            )}
                                        </div>

                                        <div className="shrink-0 text-[10px] font-semibold text-slate-400 dark:text-slate-500">
                                            {created.date}
                                            {created.time
                                                ? ` · ${created.time}`
                                                : ''}
                                        </div>
                                    </div>

                                    {skills.length > 0 && (
                                        <div className="mt-3 flex flex-wrap gap-1.5 pl-9">
                                            {skills.map((skill, sIdx) => (
                                                <span
                                                    key={`${project.id}-skill-${sIdx}`}
                                                    className={`inline-flex items-center rounded-lg px-2.5 py-0.5 text-[10px] font-bold ${
                                                        skill.color ||
                                                        'bg-dodger-500/10 text-dodger-600 dark:bg-dodger-500/15 dark:text-dodger-400'
                                                    }`}
                                                >
                                                    {skill.name}
                                                </span>
                                            ))}
                                        </div>
                                    )}

                                    {(githubUrl || codepenUrl || demoUrl) && (
                                        <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-slate-200/70 pt-2.5 pl-9 dark:border-slate-800/80">
                                            {githubUrl && (
                                                <a
                                                    href={githubUrl}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="inline-flex items-center gap-1.5 rounded-lg bg-slate-200/80 px-2.5 py-1 text-[11px] font-bold text-slate-800 transition-colors hover:bg-slate-300 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                                                >
                                                    <i className="fab fa-github text-xs"></i>
                                                    <span>GitHub</span>
                                                </a>
                                            )}
                                            {codepenUrl && (
                                                <a
                                                    href={codepenUrl}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="inline-flex items-center gap-1.5 rounded-lg bg-slate-200/80 px-2.5 py-1 text-[11px] font-bold text-slate-800 transition-colors hover:bg-slate-300 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                                                >
                                                    <i className="fab fa-codepen text-xs"></i>
                                                    <span>CodePen</span>
                                                </a>
                                            )}
                                            {demoUrl && (
                                                <a
                                                    href={demoUrl}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="inline-flex items-center gap-1.5 rounded-lg bg-dodger-500/10 px-2.5 py-1 text-[11px] font-bold text-dodger-600 transition-colors hover:bg-dodger-500 hover:text-white dark:bg-dodger-500/15 dark:text-dodger-400"
                                                >
                                                    <i className="fas fa-arrow-up-right-from-square text-[10px]"></i>
                                                    <span>Live Demo</span>
                                                </a>
                                            )}
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                )}

                {projects?.total > 0 && (
                    <div className="mt-4 flex flex-col items-center justify-between gap-3 border-t border-slate-200/80 pt-3.5 text-xs sm:flex-row dark:border-slate-800">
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
        </div>
    );
}

CategoryProjectsPage.layout = (page) => (
    <AdminLayout title="Category Projects">{page}</AdminLayout>
);
