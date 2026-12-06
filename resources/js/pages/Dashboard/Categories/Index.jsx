import React, { useState, useEffect, useRef } from 'react';
import { Head, Link, router, useForm } from '@inertiajs/react';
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
    if (!icon || typeof icon !== 'string') return 'fas fa-folder';
    const tokens = icon
        .trim()
        .split(/\s+/)
        .filter((token) => /^[a-zA-Z0-9_-]+$/.test(token));
    return tokens.length > 0 ? tokens.join(' ') : 'fas fa-folder';
}

function AddCategoryModal({ isOpen, onClose }) {
    const [clientErrors, setClientErrors] = useState({});

    const { data, setData, post, processing, errors, reset, clearErrors } =
        useForm({
            name: '',
            icon: '',
        });

    useEffect(() => {
        if (!isOpen) {
            setClientErrors({});
            reset();
            clearErrors();
        }
    }, [isOpen, reset, clearErrors]);

    if (!isOpen) return null;

    const resetAndClose = () => {
        if (processing) return;
        setClientErrors({});
        reset();
        clearErrors();
        onClose();
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (processing) return;

        const nextErrors = {};
        if (!data.name || data.name.trim() === '') {
            nextErrors.name = 'Please enter a category name.';
        }

        if (Object.keys(nextErrors).length > 0) {
            setClientErrors(nextErrors);
            return;
        }

        setClientErrors({});

        post('/categories', {
            preserveScroll: true,
            onSuccess: () => {
                setClientErrors({});
                reset();
                clearErrors();
                onClose();
            },
        });
    };

    const nameError = errors.name || clientErrors.name;

    return (
        <div
            onClick={resetAndClose}
            className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden overscroll-contain bg-slate-950/60 p-3 backdrop-blur-xs sm:p-4"
        >
            <div
                onClick={(e) => e.stopPropagation()}
                className="flex max-h-[90dvh] w-full max-w-xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl sm:max-h-[90vh] dark:border-slate-800 dark:bg-[#131B2E]"
            >
                <div className="flex shrink-0 items-center justify-between gap-3 border-b border-slate-100 px-5 pt-5 pb-3.5 sm:px-6 dark:border-slate-800">
                    <div>
                        <h2 className="text-base font-extrabold text-slate-900 dark:text-white">
                            Add New Category
                        </h2>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400">
                            Create a category with a name and icon for your
                            portfolio projects.
                        </p>
                    </div>
                    <button
                        type="button"
                        onClick={resetAndClose}
                        aria-label="Close add category modal"
                        className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-xl bg-slate-100 text-slate-500 transition-colors hover:text-slate-800 dark:bg-slate-800 dark:hover:text-white"
                    >
                        <i className="fas fa-xmark text-xs"></i>
                    </button>
                </div>

                <form
                    onSubmit={handleSubmit}
                    noValidate
                    className="flex min-h-0 flex-1 flex-col text-xs"
                >
                    <div className="modal-scrollbar flex-1 space-y-4 overflow-y-auto overscroll-contain px-5 pt-4 pb-6 sm:px-6 sm:pt-5 sm:pb-7">
                        <div>
                            <label className="mb-1.5 block font-bold text-slate-700 dark:text-slate-200">
                                Name <span className="text-rose-500">*</span>
                            </label>
                            <input
                                type="text"
                                value={data.name}
                                onChange={(e) => {
                                    setData('name', e.target.value);
                                    if (e.target.value.trim() !== '') {
                                        setClientErrors((prev) => {
                                            const next = { ...prev };
                                            delete next.name;
                                            return next;
                                        });
                                        clearErrors('name');
                                    }
                                }}
                                placeholder="e.g. Full Stack, Laravel, UI/UX"
                                className={`w-full rounded-xl border bg-slate-50 px-3.5 py-2.5 text-slate-900 placeholder:text-slate-400 focus:ring-2 focus:outline-none dark:bg-slate-800/60 dark:text-white ${
                                    nameError
                                        ? 'border-rose-500 focus:border-rose-500 focus:ring-rose-500/20'
                                        : 'border-slate-200 focus:border-dodger-500 focus:ring-dodger-500/20 dark:border-slate-700/80'
                                }`}
                            />
                            {nameError && (
                                <p className="mt-1 text-[11px] font-semibold text-rose-500">
                                    {nameError}
                                </p>
                            )}
                        </div>

                        <div>
                            <label className="mb-1.5 block font-bold text-slate-700 dark:text-slate-200">
                                Icon Class
                            </label>
                            <div className="flex items-center gap-2.5">
                                <input
                                    type="text"
                                    value={data.icon}
                                    onChange={(e) => {
                                        setData('icon', e.target.value);
                                        if (errors.icon) clearErrors('icon');
                                    }}
                                    placeholder="e.g. fas fa-code"
                                    className={`w-full rounded-xl border bg-slate-50 px-3.5 py-2.5 text-slate-900 placeholder:text-slate-400 focus:ring-2 focus:outline-none dark:bg-slate-800/60 dark:text-white ${
                                        errors.icon
                                            ? 'border-rose-500 focus:border-rose-500 focus:ring-rose-500/20'
                                            : 'border-slate-200 focus:border-dodger-500 focus:ring-dodger-500/20 dark:border-slate-700/80'
                                    }`}
                                />
                                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-dodger-600 dark:border-slate-700/80 dark:bg-slate-800/60 dark:text-dodger-400">
                                    <i
                                        className={`${getDbIconClass(data.icon)} text-xs`}
                                    ></i>
                                </div>
                            </div>
                            {errors.icon && (
                                <p className="mt-1 text-[11px] font-semibold text-rose-500">
                                    {errors.icon}
                                </p>
                            )}
                        </div>
                    </div>

                    <div className="flex shrink-0 items-center justify-end gap-2.5 border-t border-slate-100 px-5 py-3.5 sm:px-6 dark:border-slate-800">
                        <button
                            type="button"
                            onClick={resetAndClose}
                            disabled={processing}
                            className="cursor-pointer rounded-xl bg-slate-100 px-4 py-2 font-bold text-slate-700 transition-colors hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={processing}
                            className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-gradient-to-tr from-dodger-500 to-violet-600 px-4 py-2 font-bold text-white shadow-lg shadow-dodger-500/25 transition-all hover:opacity-95 disabled:opacity-50"
                        >
                            {processing && (
                                <i className="fas fa-spinner fa-spin text-xs"></i>
                            )}
                            <span>
                                {processing ? 'Saving...' : 'Save Category'}
                            </span>
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

function EditCategoryModal({ category, isOpen, onClose }) {
    const [clientErrors, setClientErrors] = useState({});

    const { data, setData, put, processing, errors, reset, clearErrors } =
        useForm({
            name: category?.name || '',
            icon: category?.icon || '',
        });

    useEffect(() => {
        if (isOpen && category) {
            setData({
                name: category.name || '',
                icon: category.icon || '',
            });
            setClientErrors({});
            clearErrors();
        }
    }, [isOpen, category, setData, clearErrors]);

    if (!isOpen || !category) return null;

    const handleClose = () => {
        if (processing) return;
        setClientErrors({});
        reset();
        clearErrors();
        onClose();
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (processing || !category?.id) return;

        const nextErrors = {};
        if (!data.name || data.name.trim() === '') {
            nextErrors.name = 'Please enter a category name.';
        }

        if (Object.keys(nextErrors).length > 0) {
            setClientErrors(nextErrors);
            return;
        }

        setClientErrors({});

        put(`/categories/${category.id}`, {
            preserveScroll: true,
            onSuccess: () => {
                setClientErrors({});
                reset();
                clearErrors();
                onClose();
            },
        });
    };

    const nameError = errors.name || clientErrors.name;

    return (
        <div
            onClick={handleClose}
            className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden overscroll-contain bg-slate-950/60 p-3 backdrop-blur-xs sm:p-4"
        >
            <div
                onClick={(e) => e.stopPropagation()}
                className="flex max-h-[90dvh] w-full max-w-xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl sm:max-h-[90vh] dark:border-slate-800 dark:bg-[#131B2E]"
            >
                <div className="flex shrink-0 items-center justify-between gap-3 border-b border-slate-100 px-5 pt-5 pb-3.5 sm:px-6 dark:border-slate-800">
                    <div>
                        <h2 className="text-base font-extrabold text-slate-900 dark:text-white">
                            Edit Category
                        </h2>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400">
                            Update &ldquo;{category.name}&rdquo; details and
                            icon.
                        </p>
                    </div>
                    <button
                        type="button"
                        onClick={handleClose}
                        aria-label="Close edit category modal"
                        className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-xl bg-slate-100 text-slate-500 transition-colors hover:text-slate-800 dark:bg-slate-800 dark:hover:text-white"
                    >
                        <i className="fas fa-xmark text-xs"></i>
                    </button>
                </div>

                <form
                    onSubmit={handleSubmit}
                    noValidate
                    className="flex min-h-0 flex-1 flex-col text-xs"
                >
                    <div className="modal-scrollbar flex-1 space-y-4 overflow-y-auto overscroll-contain px-5 pt-4 pb-6 sm:px-6 sm:pt-5 sm:pb-7">
                        <div>
                            <label className="mb-1.5 block font-bold text-slate-700 dark:text-slate-200">
                                Name <span className="text-rose-500">*</span>
                            </label>
                            <input
                                type="text"
                                value={data.name}
                                onChange={(e) => {
                                    setData('name', e.target.value);
                                    if (e.target.value.trim() !== '') {
                                        setClientErrors((prev) => {
                                            const next = { ...prev };
                                            delete next.name;
                                            return next;
                                        });
                                        clearErrors('name');
                                    }
                                }}
                                placeholder="e.g. Full Stack, Laravel, UI/UX"
                                className={`w-full rounded-xl border bg-slate-50 px-3.5 py-2.5 text-slate-900 placeholder:text-slate-400 focus:ring-2 focus:outline-none dark:bg-slate-800/60 dark:text-white ${
                                    nameError
                                        ? 'border-rose-500 focus:border-rose-500 focus:ring-rose-500/20'
                                        : 'border-slate-200 focus:border-dodger-500 focus:ring-dodger-500/20 dark:border-slate-700/80'
                                }`}
                            />
                            {nameError && (
                                <p className="mt-1 text-[11px] font-semibold text-rose-500">
                                    {nameError}
                                </p>
                            )}
                        </div>

                        <div>
                            <label className="mb-1.5 block font-bold text-slate-700 dark:text-slate-200">
                                Icon Class
                            </label>
                            <div className="flex items-center gap-2.5">
                                <input
                                    type="text"
                                    value={data.icon}
                                    onChange={(e) => {
                                        setData('icon', e.target.value);
                                        if (errors.icon) clearErrors('icon');
                                    }}
                                    placeholder="e.g. fas fa-code"
                                    className={`w-full rounded-xl border bg-slate-50 px-3.5 py-2.5 text-slate-900 placeholder:text-slate-400 focus:ring-2 focus:outline-none dark:bg-slate-800/60 dark:text-white ${
                                        errors.icon
                                            ? 'border-rose-500 focus:border-rose-500 focus:ring-rose-500/20'
                                            : 'border-slate-200 focus:border-dodger-500 focus:ring-dodger-500/20 dark:border-slate-700/80'
                                    }`}
                                />
                                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-dodger-600 dark:border-slate-700/80 dark:bg-slate-800/60 dark:text-dodger-400">
                                    <i
                                        className={`${getDbIconClass(data.icon)} text-xs`}
                                    ></i>
                                </div>
                            </div>
                            {errors.icon && (
                                <p className="mt-1 text-[11px] font-semibold text-rose-500">
                                    {errors.icon}
                                </p>
                            )}
                        </div>
                    </div>

                    <div className="flex shrink-0 items-center justify-end gap-2.5 border-t border-slate-100 px-5 py-3.5 sm:px-6 dark:border-slate-800">
                        <button
                            type="button"
                            onClick={handleClose}
                            disabled={processing}
                            className="cursor-pointer rounded-xl bg-slate-100 px-4 py-2 font-bold text-slate-700 transition-colors hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={processing}
                            className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-gradient-to-tr from-dodger-500 to-violet-600 px-4 py-2 font-bold text-white shadow-lg shadow-dodger-500/25 transition-all hover:opacity-95 disabled:opacity-50"
                        >
                            {processing && (
                                <i className="fas fa-spinner fa-spin text-xs"></i>
                            )}
                            <span>
                                {processing ? 'Saving...' : 'Save Changes'}
                            </span>
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default function Index({ categories, filters }) {
    const [search, setSearch] = useState(filters?.search || '');
    const [isLoading, setIsLoading] = useState(false);
    const [deletingId, setDeletingId] = useState(null);
    const [categoryToDelete, setCategoryToDelete] = useState(null);
    const [selectedIds, setSelectedIds] = useState([]);
    const [isBulkDeleting, setIsBulkDeleting] = useState(false);
    const [isBulkDeleteModalOpen, setIsBulkDeleteModalOpen] = useState(false);
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [categoryToEdit, setCategoryToEdit] = useState(null);

    const perPage = filters?.per_page || 10;
    const isFirstRender = useRef(true);

    const applyFilters = (nextSearch, page = 1) => {
        const query = {};
        if (nextSearch.trim() !== '') query.search = nextSearch.trim();
        if (perPage !== 10) query.per_page = perPage;
        if (page > 1) query.page = page;

        router.get('/categories', query, {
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

    useEffect(() => {
        setSelectedIds([]);
    }, [categories?.current_page, filters?.search]);

    const handlePageClick = (url) => {
        if (!url) return;
        router.visit(url, {
            preserveState: true,
            preserveScroll: true,
            onStart: () => setIsLoading(true),
            onFinish: () => setIsLoading(false),
        });
    };

    const openDeleteModal = (category) => {
        if (!category?.id || deletingId || isBulkDeleting) return;
        setCategoryToDelete(category);
    };

    const closeDeleteModal = () => {
        if (deletingId) return;
        setCategoryToDelete(null);
    };

    const confirmDelete = () => {
        if (!categoryToDelete?.id || deletingId) return;

        const targetId = categoryToDelete.id;
        router.delete(`/categories/${targetId}`, {
            preserveScroll: true,
            onStart: () => setDeletingId(targetId),
            onSuccess: () => {
                setCategoryToDelete(null);
                setSelectedIds((prev) => prev.filter((id) => id !== targetId));
            },
            onFinish: () => setDeletingId(null),
        });
    };

    const rows = categories?.data || [];
    const links = categories?.links || [];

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

        router.delete('/categories/bulk-delete', {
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
            <Head title="Manage Categories" />

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl dark:text-white">
                        Manage Categories
                    </h1>
                    <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                        Search, organize, and manage your portfolio project
                        categories.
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
                        <span>Add Category</span>
                    </button>
                </div>
            </div>

            <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-[#131B2E]">
                <div className="grid grid-cols-1 items-center gap-3.5 md:grid-cols-12">
                    <div className="relative md:col-span-12">
                        <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
                            <i
                                className={`fas ${isLoading ? 'fa-spinner fa-spin text-dodger-500' : 'fa-magnifying-glass'} text-xs`}
                            ></i>
                        </span>
                        <input
                            type="text"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Search categories by name..."
                            aria-label="Search categories"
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
            </div>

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
                                        aria-label="Select all visible categories"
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
                                <th className="px-4 py-3.5">Category</th>
                                <th className="px-4 py-3.5">Projects</th>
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
                                        colSpan="6"
                                        className="px-4 py-12 text-center"
                                    >
                                        <div className="inline-flex flex-col items-center gap-2 text-slate-400">
                                            <i className="fas fa-tags text-2xl opacity-60"></i>
                                            <p className="text-sm font-bold text-slate-600 dark:text-slate-300">
                                                No categories found
                                            </p>
                                            <p className="text-[11px]">
                                                Try adjusting your search
                                                keyword.
                                            </p>
                                        </div>
                                    </td>
                                </tr>
                            ) : (
                                rows.map((category) => {
                                    const created = formatDateAndTime12h(
                                        category.created_at,
                                    );
                                    const updated = formatDateAndTime12h(
                                        category.updated_at,
                                    );
                                    const isChecked = selectedIds.includes(
                                        category.id,
                                    );
                                    const projectsCount =
                                        Number(category.projects_count) || 0;
                                    const hasProjects = projectsCount > 0;

                                    return (
                                        <tr
                                            key={category.id}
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
                                                    aria-label={`Select ${category.name}`}
                                                    onClick={() =>
                                                        toggleSelectRow(
                                                            category.id,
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

                                            <td className="px-4 py-3.5">
                                                <div className="flex items-center gap-3">
                                                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-dodger-500/10 text-dodger-600 dark:bg-dodger-500/15 dark:text-dodger-400">
                                                        <i
                                                            className={`${getDbIconClass(category.icon)} text-xs`}
                                                        ></i>
                                                    </div>
                                                    <span className="font-bold text-slate-900 dark:text-white">
                                                        {category.name}
                                                    </span>
                                                </div>
                                            </td>

                                            <td className="px-4 py-3.5 whitespace-nowrap">
                                                {hasProjects ? (
                                                    <Link
                                                        href={`/categories/${category.id}/projects`}
                                                        title={`View projects in ${category.name}`}
                                                        className="inline-flex items-center gap-1.5 rounded-full bg-dodger-500/10 px-2.5 py-1 text-[11px] font-bold text-dodger-600 transition-all hover:bg-dodger-500 hover:text-white dark:bg-dodger-500/15 dark:text-dodger-400 dark:hover:bg-dodger-500 dark:hover:text-white"
                                                    >
                                                        <span>
                                                            {projectsCount}{' '}
                                                            {projectsCount === 1
                                                                ? 'project'
                                                                : 'projects'}
                                                        </span>
                                                        <i className="fas fa-arrow-up-right-from-square text-[9px]"></i>
                                                    </Link>
                                                ) : (
                                                    <span className="inline-flex items-center rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-bold text-slate-500 dark:bg-slate-800 dark:text-slate-400">
                                                        0 projects
                                                    </span>
                                                )}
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
                                                <div className="inline-flex items-center justify-end gap-2">
                                                    <div className="group/btn relative">
                                                        <button
                                                            type="button"
                                                            onClick={() =>
                                                                setCategoryToEdit(
                                                                    category,
                                                                )
                                                            }
                                                            aria-label={`Edit ${category.name}`}
                                                            className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-dodger-500/20 bg-dodger-500/10 text-dodger-600 transition-all duration-200 hover:border-dodger-500 hover:bg-dodger-500 hover:text-white dark:bg-dodger-500/15 dark:text-dodger-400"
                                                        >
                                                            <i className="fas fa-pen-to-square text-xs leading-none"></i>
                                                        </button>
                                                        <span className="pointer-events-none absolute -top-8 left-1/2 z-30 -translate-x-1/2 translate-y-1 rounded-md bg-dodger-500 px-2 py-1 text-[10px] font-bold whitespace-nowrap text-white opacity-0 shadow-lg transition-all duration-200 group-hover/btn:translate-y-0 group-hover/btn:opacity-100">
                                                            Edit
                                                        </span>
                                                    </div>

                                                    <div className="group/btn relative">
                                                        <button
                                                            type="button"
                                                            disabled={
                                                                deletingId ===
                                                                category.id
                                                            }
                                                            onClick={() =>
                                                                openDeleteModal(
                                                                    category,
                                                                )
                                                            }
                                                            aria-label={`Delete ${category.name}`}
                                                            className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-rose-500/20 bg-rose-500/10 text-rose-600 transition-all duration-200 hover:border-rose-600 hover:bg-rose-600 hover:text-white disabled:opacity-50 dark:bg-rose-500/15 dark:text-rose-400"
                                                        >
                                                            <i
                                                                className={`fas ${deletingId === category.id ? 'fa-spinner fa-spin' : 'fa-trash'} text-xs leading-none`}
                                                            ></i>
                                                        </button>
                                                        <span className="pointer-events-none absolute -top-8 left-1/2 z-30 -translate-x-1/2 translate-y-1 rounded-md bg-rose-600 px-2 py-1 text-[10px] font-bold whitespace-nowrap text-white opacity-0 shadow-lg transition-all duration-200 group-hover/btn:translate-y-0 group-hover/btn:opacity-100">
                                                            Delete
                                                        </span>
                                                    </div>
                                                </div>
                                            </td>
                                        </tr>
                                    );
                                })
                            )}
                        </tbody>
                    </table>
                </div>

                {categories?.total > 0 && (
                    <div className="flex flex-col items-center justify-between gap-3 border-t border-slate-200/80 px-4 py-3.5 text-xs sm:flex-row dark:border-slate-800">
                        <p className="text-[11px] text-slate-500 dark:text-slate-400">
                            Showing{' '}
                            <span className="font-bold text-slate-700 dark:text-slate-200">
                                {categories.from}
                            </span>{' '}
                            to{' '}
                            <span className="font-bold text-slate-700 dark:text-slate-200">
                                {categories.to}
                            </span>{' '}
                            of{' '}
                            <span className="font-bold text-slate-700 dark:text-slate-200">
                                {categories.total}
                            </span>{' '}
                            categories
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

            {categoryToDelete && (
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
                                    Delete Category
                                </h2>
                                <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                                    Are you sure you want to delete{' '}
                                    <span className="font-bold text-slate-800 dark:text-slate-200">
                                        &ldquo;{categoryToDelete.name}&rdquo;
                                    </span>
                                    ? This action cannot be undone.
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
                                {deletingId === categoryToDelete.id && (
                                    <i className="fas fa-spinner fa-spin text-xs"></i>
                                )}
                                <span>
                                    {deletingId === categoryToDelete.id
                                        ? 'Deleting...'
                                        : 'Delete Category'}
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
                                    Delete Selected Categories
                                </h2>
                                <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                                    Are you sure you want to delete{' '}
                                    <span className="font-bold text-slate-800 dark:text-slate-200">
                                        {selectedIds.length}
                                    </span>{' '}
                                    selected category(ies)? This action cannot
                                    be undone.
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

            <AddCategoryModal
                isOpen={isAddModalOpen}
                onClose={() => setIsAddModalOpen(false)}
            />

            <EditCategoryModal
                category={categoryToEdit}
                isOpen={Boolean(categoryToEdit)}
                onClose={() => setCategoryToEdit(null)}
            />
        </div>
    );
}

Index.layout = (page) => (
    <AdminLayout title="Manage Categories">{page}</AdminLayout>
);
