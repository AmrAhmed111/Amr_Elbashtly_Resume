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
        <div className="bg-white dark:bg-[#131B2E] border border-slate-200/80 dark:border-slate-800 rounded-2xl p-4 shadow-sm">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-3.5 items-center">
                <div className="md:col-span-6 relative">
                    <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                        <i className={`fas ${isLoading ? 'fa-spinner fa-spin text-dodger-500' : 'fa-magnifying-glass'} text-xs`}></i>
                    </span>
                    <input
                        type="text"
                        value={search}
                        onChange={(e) => onSearchChange(e.target.value)}
                        placeholder="Search by title or description..."
                        aria-label="Search projects"
                        className="w-full pl-10 pr-9 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/80 text-xs text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-dodger-500 focus:ring-2 focus:ring-dodger-500/20 transition-all"
                    />
                    {search && (
                        <button
                            type="button"
                            onClick={onClearSearch}
                            aria-label="Clear search"
                            className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
                        >
                            <i className="fas fa-xmark text-xs"></i>
                        </button>
                    )}
                </div>

                <div className="md:col-span-6 relative">
                    <select
                        value={categoryId}
                        onChange={(e) => onCategoryChange(e.target.value)}
                        aria-label="Filter by category"
                        className="w-full appearance-none pl-3.5 pr-10 py-2.5 rounded-xl bg-slate-50 dark:bg-[#0F172A] border border-slate-200 dark:border-slate-700/90 hover:border-slate-300 dark:hover:border-slate-600 text-xs font-semibold text-slate-800 dark:text-slate-100 focus:outline-none focus:border-dodger-500 focus:ring-2 focus:ring-dodger-500/20 transition-all cursor-pointer"
                    >
                        <option value="" className="bg-white dark:bg-[#131B2E] text-slate-800 dark:text-slate-200">
                            All Categories
                        </option>
                        {(categories || []).map((cat) => (
                            <option
                                key={cat.id}
                                value={cat.id}
                                className="bg-white dark:bg-[#131B2E] text-slate-800 dark:text-slate-200"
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
