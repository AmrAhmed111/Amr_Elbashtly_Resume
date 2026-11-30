import React from 'react';
import { sanitizeSkillColor } from './ProjectSkillsCell';

export default function ProjectSkillsModal({ project, onClose }) {
    if (!project) return null;

    const skillsList = Array.isArray(project.skills) ? project.skills : [];

    return (
        <div
            onClick={onClose}
            className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-hidden overscroll-contain"
        >
            <div
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-md rounded-2xl bg-white dark:bg-[#131B2E] border border-slate-200 dark:border-slate-800 p-5 shadow-2xl space-y-4 max-h-[85vh] overflow-y-auto overscroll-contain"
            >
                <div className="flex items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-3">
                    <div className="min-w-0">
                        <h3 className="text-sm font-extrabold text-slate-900 dark:text-white truncate">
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
                        className="w-8 h-8 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-slate-800 dark:hover:text-white flex items-center justify-center transition-colors cursor-pointer shrink-0"
                    >
                        <i className="fas fa-xmark text-xs"></i>
                    </button>
                </div>

                <div className="flex flex-wrap gap-2">
                    {skillsList.map((skill, idx) => (
                        <span
                            key={`${skill.name}-${idx}`}
                            className={`text-xs font-bold px-2.5 py-1 rounded-lg ${sanitizeSkillColor(skill.color)}`}
                        >
                            {skill.name}
                        </span>
                    ))}
                </div>
            </div>
        </div>
    );
}
