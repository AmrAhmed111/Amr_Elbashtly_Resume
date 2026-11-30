import React from 'react';

export default function ProjectActionsCell({
    project,
    isDeleting,
    onEdit,
    onDelete,
}) {
    return (
        <div className="inline-flex items-center justify-end gap-2">
            <div className="group/btn relative">
                <button
                    type="button"
                    onClick={() => onEdit?.(project)}
                    aria-label={`Edit ${project.title}`}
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
                    disabled={isDeleting}
                    onClick={() => onDelete(project)}
                    aria-label={`Delete ${project.title}`}
                    className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-rose-500/20 bg-rose-500/10 text-rose-600 transition-all duration-200 hover:border-rose-600 hover:bg-rose-600 hover:text-white disabled:opacity-50 dark:bg-rose-500/15 dark:text-rose-400"
                >
                    <i
                        className={`fas ${isDeleting ? 'fa-spinner fa-spin' : 'fa-trash'} text-xs leading-none`}
                    ></i>
                </button>
                <span className="pointer-events-none absolute -top-8 left-1/2 z-30 -translate-x-1/2 translate-y-1 rounded-md bg-rose-600 px-2 py-1 text-[10px] font-bold whitespace-nowrap text-white opacity-0 shadow-lg transition-all duration-200 group-hover/btn:translate-y-0 group-hover/btn:opacity-100">
                    Delete
                </span>
            </div>
        </div>
    );
}
