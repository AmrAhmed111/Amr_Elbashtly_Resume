import React from 'react';

export default function ProjectActionsCell({ project, isDeleting, onEdit, onDelete }) {
    return (
        <div className="inline-flex items-center justify-end gap-2">
            <div className="relative group/btn">
                <button
                    type="button"
                    onClick={() => onEdit?.(project)}
                    aria-label={`Edit ${project.title}`}
                    className="w-8 h-8 rounded-lg bg-dodger-500/10 dark:bg-dodger-500/15 border border-dodger-500/20 text-dodger-600 dark:text-dodger-400 hover:bg-dodger-500 hover:border-dodger-500 hover:text-white flex items-center justify-center shrink-0 transition-all duration-200 cursor-pointer"
                >
                    <i className="fas fa-pen-to-square text-xs leading-none"></i>
                </button>
                <span className="pointer-events-none opacity-0 group-hover/btn:opacity-100 translate-y-1 group-hover/btn:translate-y-0 transition-all duration-200 absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 rounded-md bg-dodger-500 text-white text-[10px] font-bold whitespace-nowrap shadow-lg z-30">
                    Edit
                </span>
            </div>

            <div className="relative group/btn">
                <button
                    type="button"
                    disabled={isDeleting}
                    onClick={() => onDelete(project)}
                    aria-label={`Delete ${project.title}`}
                    className="w-8 h-8 rounded-lg bg-rose-500/10 dark:bg-rose-500/15 border border-rose-500/20 text-rose-600 dark:text-rose-400 hover:bg-rose-600 hover:border-rose-600 hover:text-white disabled:opacity-50 flex items-center justify-center shrink-0 transition-all duration-200 cursor-pointer"
                >
                    <i className={`fas ${isDeleting ? 'fa-spinner fa-spin' : 'fa-trash'} text-xs leading-none`}></i>
                </button>
                <span className="pointer-events-none opacity-0 group-hover/btn:opacity-100 translate-y-1 group-hover/btn:translate-y-0 transition-all duration-200 absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 rounded-md bg-rose-600 text-white text-[10px] font-bold whitespace-nowrap shadow-lg z-30">
                    Delete
                </span>
            </div>
        </div>
    );
}
