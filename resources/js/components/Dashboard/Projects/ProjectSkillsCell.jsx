import React from 'react';

const ALLOWED_SKILL_COLORS = new Set([
    'bg-cyan-500/15 text-cyan-600 dark:text-cyan-400',
    'bg-violet-500/15 text-violet-600 dark:text-violet-400',
    'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400',
    'bg-amber-500/15 text-amber-600 dark:text-amber-400',
    'bg-rose-500/15 text-rose-600 dark:text-rose-400',
    'bg-sky-500/15 text-sky-600 dark:text-sky-400',
    'bg-blue-500/15 text-blue-600 dark:text-blue-400',
    'bg-indigo-500/15 text-indigo-600 dark:text-indigo-400',
    'bg-purple-500/15 text-purple-600 dark:text-purple-400',
    'bg-fuchsia-500/15 text-fuchsia-600 dark:text-fuchsia-400',
    'bg-pink-500/15 text-pink-600 dark:text-pink-400',
    'bg-red-500/15 text-red-600 dark:text-red-400',
    'bg-orange-500/15 text-orange-600 dark:text-orange-400',
    'bg-yellow-500/15 text-yellow-600 dark:text-yellow-400',
    'bg-lime-500/15 text-lime-600 dark:text-lime-400',
    'bg-green-500/15 text-green-600 dark:text-green-400',
    'bg-teal-500/15 text-teal-600 dark:text-teal-400',
    'bg-slate-500/15 text-slate-700 dark:text-slate-300',
]);

export function sanitizeSkillColor(color) {
    if (typeof color === 'string' && ALLOWED_SKILL_COLORS.has(color)) {
        return color;
    }
    return 'bg-cyan-500/15 text-cyan-600 dark:text-cyan-400';
}

export default function ProjectSkillsCell({ skills, onOpenAll }) {
    const skillsList = Array.isArray(skills)
        ? skills.filter(
              (skill) =>
                  skill &&
                  typeof skill.name === 'string' &&
                  skill.name.trim() !== '',
          )
        : [];

    if (skillsList.length === 0) {
        return <span className="text-[11px] text-slate-400">—</span>;
    }

    return (
        <div className="flex flex-wrap items-center gap-1.5">
            {skillsList.slice(0, 3).map((skill, idx) => (
                <span
                    key={`${skill.name}-${idx}`}
                    className={`rounded px-2 py-0.5 text-[10px] font-bold whitespace-nowrap ${sanitizeSkillColor(skill.color)}`}
                >
                    {skill.name}
                </span>
            ))}

            {skillsList.length > 3 && (
                <button
                    type="button"
                    onClick={onOpenAll}
                    className="cursor-pointer rounded bg-violet-500/15 px-2 py-0.5 text-[10px] font-extrabold whitespace-nowrap text-violet-600 transition-colors hover:bg-violet-500/25 dark:text-violet-400"
                >
                    +{skillsList.length - 3}
                </button>
            )}
        </div>
    );
}
