import React from 'react';
import { sanitizeSkillColor } from './ProjectSkillsCell';

export default function ProjectSkillsModal({ project, onClose }) {
    if (!project) return null;

    const skillsList = Array.isArray(project.skills) ? project.skills : [];

    return (
        <div
            onClick={onClose}
            className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden overscroll-contain bg-slate-950/60 p-4 backdrop-blur-xs"
        >
            <div
                onClick={(e) => e.stopPropagation()}
                className="max-h-[85vh] w-full max-w-md space-y-4 overflow-y-auto overscroll-contain rounded-2xl border border-slate-200 bg-white p-5 shadow-2xl dark:border-slate-800 dark:bg-[#131B2E]"
            >
                <div className="flex items-center justify-between gap-3 border-b border-slate-100 pb-3 dark:border-slate-800">
                    <div className="min-w-0">
                        <h3 className="truncate text-sm font-extrabold text-slate-900 dark:text-white">
                            {project.title}
                        </h3>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400">
                            All Skills / Technologies ({skillsList.length})
                        </p>
                    </div>
                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Close skills modal"
                        className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-xl bg-slate-100 text-slate-500 transition-colors hover:text-slate-800 dark:bg-slate-800 dark:hover:text-white"
                    >
                        <i className="fas fa-xmark text-xs"></i>
                    </button>
                </div>

                <div className="flex flex-wrap gap-2">
                    {skillsList.map((skill, idx) => (
                        <span
                            key={`${skill.name}-${idx}`}
                            className={`rounded-lg px-2.5 py-1 text-xs font-bold ${sanitizeSkillColor(skill.color)}`}
                        >
                            {skill.name}
                        </span>
                    ))}
                </div>
            </div>
        </div>
    );
}
