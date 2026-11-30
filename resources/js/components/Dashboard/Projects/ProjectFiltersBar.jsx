import React from 'react';

export default function ProjectFiltersBar({
    search,
    onSearchChange,
    onClearSearch,
    categoryId,
    onCategoryChange,
    categories,
    isLoading,
}) {
    return (
        <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-[#131B2E]">
            <div className="grid grid-cols-1 items-center gap-3.5 md:grid-cols-12">
                <div className="relative md:col-span-6">
                    <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
                        <i
                            className={`fas ${isLoading ? 'fa-spinner fa-spin text-dodger-500' : 'fa-magnifying-glass'} text-xs`}
                        ></i>
                    </span>
                    <input
                        type="text"
                        value={search}
                        onChange={(e) => onSearchChange(e.target.value)}
                        placeholder="Search by title or description..."
                        aria-label="Search projects"
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pr-9 pl-10 text-xs text-slate-900 transition-all placeholder:text-slate-400 focus:border-dodger-500 focus:ring-2 focus:ring-dodger-500/20 focus:outline-none dark:border-slate-700/80 dark:bg-slate-800/60 dark:text-white"
                    />
                    {search && (
                        <button
                            type="button"
                            onClick={onClearSearch}
                            aria-label="Clear search"
                            className="absolute inset-y-0 right-0 flex cursor-pointer items-center pr-3 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                        >
                            <i className="fas fa-xmark text-xs"></i>
                        </button>
                    )}
                </div>

                <div className="relative md:col-span-6">
                    <select
                        value={categoryId}
                        onChange={(e) => onCategoryChange(e.target.value)}
                        aria-label="Filter by category"
                        className="w-full cursor-pointer appearance-none rounded-xl border border-slate-200 bg-slate-50 py-2.5 pr-10 pl-3.5 text-xs font-semibold text-slate-800 transition-all hover:border-slate-300 focus:border-dodger-500 focus:ring-2 focus:ring-dodger-500/20 focus:outline-none dark:border-slate-700/90 dark:bg-[#0F172A] dark:text-slate-100 dark:hover:border-slate-600"
                    >
                        <option
                            value=""
                            className="bg-white text-slate-800 dark:bg-[#131B2E] dark:text-slate-200"
                        >
                            All Categories
                        </option>
                        {(categories || []).map((cat) => (
                            <option
                                key={cat.id}
                                value={cat.id}
                                className="bg-white text-slate-800 dark:bg-[#131B2E] dark:text-slate-200"
                            >
                                {cat.name}
                            </option>
                        ))}
                    </select>

                    <span className="pointer-events-none absolute inset-y-0 right-3.5 flex items-center text-slate-400">
                        <i className="fas fa-chevron-down text-[11px]"></i>
                    </span>
                </div>
            </div>
        </div>
    );
}
