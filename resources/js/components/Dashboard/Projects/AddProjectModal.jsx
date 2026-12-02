import React, { useState, useEffect, useRef } from 'react';
import { useForm } from '@inertiajs/react';
import { sanitizeSkillColor } from './ProjectSkillsCell';

export const SKILL_COLOR_OPTIONS = [
    {
        label: 'Cyan',
        swatch: 'bg-cyan-500',
        value: 'bg-cyan-500/15 text-cyan-600 dark:text-cyan-400',
    },
    {
        label: 'Violet',
        swatch: 'bg-violet-500',
        value: 'bg-violet-500/15 text-violet-600 dark:text-violet-400',
    },
    {
        label: 'Emerald',
        swatch: 'bg-emerald-500',
        value: 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400',
    },
    {
        label: 'Amber',
        swatch: 'bg-amber-500',
        value: 'bg-amber-500/15 text-amber-600 dark:text-amber-400',
    },
    {
        label: 'Rose',
        swatch: 'bg-rose-500',
        value: 'bg-rose-500/15 text-rose-600 dark:text-rose-400',
    },
    {
        label: 'Sky',
        swatch: 'bg-sky-500',
        value: 'bg-sky-500/15 text-sky-600 dark:text-sky-400',
    },
    {
        label: 'Blue',
        swatch: 'bg-blue-500',
        value: 'bg-blue-500/15 text-blue-600 dark:text-blue-400',
    },
    {
        label: 'Indigo',
        swatch: 'bg-indigo-500',
        value: 'bg-indigo-500/15 text-indigo-600 dark:text-indigo-400',
    },
    {
        label: 'Purple',
        swatch: 'bg-purple-500',
        value: 'bg-purple-500/15 text-purple-600 dark:text-purple-400',
    },
    {
        label: 'Fuchsia',
        swatch: 'bg-fuchsia-500',
        value: 'bg-fuchsia-500/15 text-fuchsia-600 dark:text-fuchsia-400',
    },
    {
        label: 'Pink',
        swatch: 'bg-pink-500',
        value: 'bg-pink-500/15 text-pink-600 dark:text-pink-400',
    },
    {
        label: 'Red',
        swatch: 'bg-red-500',
        value: 'bg-red-500/15 text-red-600 dark:text-rose-400',
    },
    {
        label: 'Orange',
        swatch: 'bg-orange-500',
        value: 'bg-orange-500/15 text-orange-600 dark:text-orange-400',
    },
    {
        label: 'Yellow',
        swatch: 'bg-yellow-400',
        value: 'bg-yellow-500/15 text-yellow-600 dark:text-yellow-400',
    },
    {
        label: 'Lime',
        swatch: 'bg-lime-500',
        value: 'bg-lime-500/15 text-lime-600 dark:text-lime-400',
    },
    {
        label: 'Green',
        swatch: 'bg-green-500',
        value: 'bg-green-500/15 text-green-600 dark:text-green-400',
    },
    {
        label: 'Teal',
        swatch: 'bg-teal-500',
        value: 'bg-teal-500/15 text-teal-600 dark:text-teal-400',
    },
    {
        label: 'Slate',
        swatch: 'bg-slate-500',
        value: 'bg-slate-500/15 text-slate-700 dark:text-slate-300',
    },
];

const MAX_SKILLS = 40;
const MAX_FILE_SIZE_MB = 4;
const ALLOWED_MIME_TYPES = [
    'image/jpeg',
    'image/png',
    'image/webp',
    'image/gif',
];
const MAX_IMAGE_WIDTH = 1600;
const IMAGE_QUALITY = 0.82;

async function compressImageBeforeUpload(file) {
    if (!file || !(file instanceof File)) return file;
    if (file.type === 'image/gif') return file;

    return new Promise((resolve) => {
        const objectUrl = URL.createObjectURL(file);
        const img = new Image();

        img.onload = () => {
            URL.revokeObjectURL(objectUrl);

            let { width, height } = img;
            if (width > MAX_IMAGE_WIDTH) {
                height = Math.round((height * MAX_IMAGE_WIDTH) / width);
                width = MAX_IMAGE_WIDTH;
            }

            const canvas = document.createElement('canvas');
            canvas.width = width;
            canvas.height = height;

            const ctx = canvas.getContext('2d');
            if (!ctx) {
                resolve(file);
                return;
            }

            ctx.drawImage(img, 0, 0, width, height);

            canvas.toBlob(
                (blob) => {
                    if (!blob || blob.size >= file.size) {
                        resolve(file);
                        return;
                    }

                    const baseName = file.name.replace(/\.[^/.]+$/, '');
                    const ext = blob.type === 'image/webp' ? 'webp' : 'jpg';
                    const compressedFile = new File(
                        [blob],
                        `${baseName}.${ext}`,
                        {
                            type: blob.type,
                            lastModified: Date.now(),
                        },
                    );

                    resolve(compressedFile);
                },
                'image/webp',
                IMAGE_QUALITY,
            );
        };

        img.onerror = () => {
            URL.revokeObjectURL(objectUrl);
            resolve(file);
        };

        img.src = objectUrl;
    });
}

export default function AddProjectModal({ isOpen, onClose, categories }) {
    const [skillName, setSkillName] = useState('');
    const [skillColor, setSkillColor] = useState(SKILL_COLOR_OPTIONS[0].value);
    const [skillInputError, setSkillInputError] = useState('');
    const [isColorMenuOpen, setIsColorMenuOpen] = useState(false);
    const [isDragging, setIsDragging] = useState(false);
    const [isCompressingImages, setIsCompressingImages] = useState(false);
    const [clientErrors, setClientErrors] = useState({});
    const [previews, setPreviews] = useState([]);

    const fileInputRef = useRef(null);
    const colorMenuRef = useRef(null);

    const { data, setData, post, processing, errors, reset, clearErrors } =
        useForm({
            title: '',
            category_id: '',
            description: '',
            images: [],
            thumbnail_index: 0,
            github: '',
            codepen: '',
            live_demo: '',
            skills: [],
        });

    useEffect(() => {
        const nextPreviews = (data.images || []).map((file) => ({
            url: URL.createObjectURL(file),
            name: file.name,
            sizeKb: Math.round(file.size / 1024),
        }));

        setPreviews(nextPreviews);

        return () => {
            nextPreviews.forEach((item) => URL.revokeObjectURL(item.url));
        };
    }, [data.images]);

    useEffect(() => {
        if (!isColorMenuOpen) return;

        const handleOutsideClick = (event) => {
            if (
                colorMenuRef.current &&
                !colorMenuRef.current.contains(event.target)
            ) {
                setIsColorMenuOpen(false);
            }
        };

        document.addEventListener('mousedown', handleOutsideClick);
        return () =>
            document.removeEventListener('mousedown', handleOutsideClick);
    }, [isColorMenuOpen]);

    if (!isOpen) return null;

    const selectedColorOption =
        SKILL_COLOR_OPTIONS.find((opt) => opt.value === skillColor) ||
        SKILL_COLOR_OPTIONS[0];

    const clearFieldClientError = (field) => {
        setClientErrors((prev) => {
            if (!prev[field]) return prev;
            const next = { ...prev };
            delete next[field];
            return next;
        });
    };

    const resetAndClose = () => {
        if (processing || isCompressingImages) return;
        setSkillName('');
        setSkillColor(SKILL_COLOR_OPTIONS[0].value);
        setSkillInputError('');
        setIsColorMenuOpen(false);
        setIsDragging(false);
        setIsCompressingImages(false);
        setClientErrors({});
        reset();
        clearErrors();
        onClose();
    };

    const appendFiles = async (incomingFiles) => {
        const filesArray = Array.from(incomingFiles || []);
        if (filesArray.length === 0) return;

        const currentFiles = Array.isArray(data.images) ? data.images : [];
        let formatOrSizeError = '';
        const candidateFiles = [];

        for (const file of filesArray) {
            if (!ALLOWED_MIME_TYPES.includes(file.type)) {
                formatOrSizeError =
                    'Only JPG, PNG, WEBP, and GIF images are allowed.';
                continue;
            }
            if (file.size > MAX_FILE_SIZE_MB * 1024 * 1024) {
                formatOrSizeError = `Each image must be ${MAX_FILE_SIZE_MB}MB or less.`;
                continue;
            }
            candidateFiles.push(file);
        }

        if (candidateFiles.length > 0) {
            setIsCompressingImages(true);
            try {
                const processedFiles = await Promise.all(
                    candidateFiles.map((file) =>
                        compressImageBeforeUpload(file),
                    ),
                );

                const nextImages = [...currentFiles, ...processedFiles];
                setData('images', nextImages);
                clearErrors('images');
                setClientErrors((prev) => {
                    const next = { ...prev };
                    if (formatOrSizeError) {
                        next.images = formatOrSizeError;
                    } else {
                        delete next.images;
                    }
                    return next;
                });
            } finally {
                setIsCompressingImages(false);
            }
        } else if (formatOrSizeError) {
            setClientErrors((prev) => ({ ...prev, images: formatOrSizeError }));
        }
    };

    const handleDrop = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);
        void appendFiles(e.dataTransfer?.files);
    };

    const handleRemoveImage = (indexToRemove) => {
        const updated = data.images.filter((_, idx) => idx !== indexToRemove);
        setData('images', updated);

        if (updated.length === 0) {
            setData('thumbnail_index', 0);
        } else if (data.thumbnail_index === indexToRemove) {
            setData('thumbnail_index', 0);
        } else if (data.thumbnail_index > indexToRemove) {
            setData('thumbnail_index', data.thumbnail_index - 1);
        }
    };

    const handleTitleChange = (value) => {
        setData('title', value);
        if (value.trim() !== '') {
            clearFieldClientError('title');
            clearErrors('title');
        }
    };

    const handleCategorySelect = (value) => {
        setData('category_id', value);
        if (value !== '') {
            clearFieldClientError('category_id');
            clearErrors('category_id');
        } else {
            setClientErrors((prev) => ({
                ...prev,
                category_id: 'Please select a project category.',
            }));
        }
    };

    const handleDescriptionChange = (value) => {
        setData('description', value);
        if (value.trim() !== '') {
            clearFieldClientError('description');
            clearErrors('description');
        }
    };

    const handleAddSkill = () => {
        const trimmed = skillName.trim();

        if (!trimmed) {
            setSkillInputError(
                'Please enter a skill name before clicking Add.',
            );
            return;
        }

        if (data.skills.length >= MAX_SKILLS) {
            setSkillInputError(
                `You can add up to ${MAX_SKILLS} skills per project.`,
            );
            return;
        }

        setData('skills', [
            ...data.skills,
            {
                name: trimmed.slice(0, 60),
                color: sanitizeSkillColor(skillColor),
            },
        ]);
        setSkillName('');
        setSkillInputError('');
        if (errors.skills) clearErrors('skills');
    };

    const handleRemoveSkill = (indexToRemove) => {
        setData(
            'skills',
            data.skills.filter((_, idx) => idx !== indexToRemove),
        );
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (isCompressingImages) return;

        const nextErrors = {};
        if (!data.title || data.title.trim() === '') {
            nextErrors.title = 'Please enter a project title.';
        }
        if (!data.category_id) {
            nextErrors.category_id = 'Please select a project category.';
        }
        if (!data.description || data.description.trim() === '') {
            nextErrors.description = 'Please enter a project description.';
        }
        if (!Array.isArray(data.images) || data.images.length === 0) {
            nextErrors.images =
                clientErrors.images ||
                'Please upload at least one project image.';
        } else if (clientErrors.images) {
            nextErrors.images = clientErrors.images;
        }

        if (Object.keys(nextErrors).length > 0) {
            setClientErrors(nextErrors);
            return;
        }

        setClientErrors({});

        post('/manage_projects', {
            forceFormData: true,
            preserveScroll: true,
            onSuccess: () => {
                setSkillName('');
                setSkillColor(SKILL_COLOR_OPTIONS[0].value);
                setClientErrors({});
                reset();
                onClose();
            },
        });
    };

    const titleError = errors.title || clientErrors.title;
    const categoryError = errors.category_id || clientErrors.category_id;
    const descriptionError = errors.description || clientErrors.description;
    const imagesError = errors.images || clientErrors.images;

    return (
        <div
            onClick={resetAndClose}
            className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden overscroll-contain bg-slate-950/60 p-3 backdrop-blur-xs sm:p-4"
        >
            <div
                onClick={(e) => e.stopPropagation()}
                className="flex max-h-[90dvh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl sm:max-h-[90vh] sm:rounded-2xl dark:border-slate-800 dark:bg-[#131B2E]"
            >
                <div className="flex shrink-0 items-center justify-between gap-3 border-b border-slate-100 px-5 pt-5 pb-3.5 sm:px-6 dark:border-slate-800">
                    <div>
                        <h2 className="text-base font-extrabold text-slate-900 dark:text-white">
                            Add New Project
                        </h2>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400">
                            Fill in the project details, upload images, and add
                            technologies.
                        </p>
                    </div>
                    <button
                        type="button"
                        onClick={resetAndClose}
                        aria-label="Close add project modal"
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
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <div>
                                <label className="mb-1.5 block font-bold text-slate-700 dark:text-slate-200">
                                    Title{' '}
                                    <span className="text-rose-500">*</span>
                                </label>
                                <input
                                    type="text"
                                    value={data.title}
                                    onChange={(e) =>
                                        handleTitleChange(e.target.value)
                                    }
                                    placeholder="e.g. Portfolio Admin Dashboard"
                                    className={`w-full rounded-xl border bg-slate-50 px-3.5 py-2.5 text-slate-900 placeholder:text-slate-400 focus:ring-2 focus:outline-none dark:bg-slate-800/60 dark:text-white ${
                                        titleError
                                            ? 'border-rose-500 focus:border-rose-500 focus:ring-rose-500/20'
                                            : 'border-slate-200 focus:border-dodger-500 focus:ring-dodger-500/20 dark:border-slate-700/80'
                                    }`}
                                />
                                {titleError && (
                                    <p className="mt-1 text-[11px] font-semibold text-rose-500">
                                        {titleError}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label className="mb-1.5 block font-bold text-slate-700 dark:text-slate-200">
                                    Category{' '}
                                    <span className="text-rose-500">*</span>
                                </label>
                                <div className="relative">
                                    <select
                                        value={data.category_id}
                                        onChange={(e) =>
                                            handleCategorySelect(e.target.value)
                                        }
                                        className={`w-full cursor-pointer appearance-none rounded-xl border bg-slate-50 py-2.5 pr-10 pl-3.5 font-semibold text-slate-800 focus:ring-2 focus:outline-none dark:bg-[#0F172A] dark:text-slate-100 ${
                                            categoryError
                                                ? 'border-rose-500 focus:border-rose-500 focus:ring-rose-500/20'
                                                : 'border-slate-200 focus:border-dodger-500 focus:ring-dodger-500/20 dark:border-slate-700/90'
                                        }`}
                                    >
                                        <option value="">
                                            Select Category
                                        </option>
                                        {(categories || []).map((cat) => (
                                            <option key={cat.id} value={cat.id}>
                                                {cat.name}
                                            </option>
                                        ))}
                                    </select>
                                    <span className="pointer-events-none absolute inset-y-0 right-3.5 flex items-center text-slate-400">
                                        <i className="fas fa-chevron-down text-[11px]"></i>
                                    </span>
                                </div>
                                {categoryError && (
                                    <p className="mt-1 text-[11px] font-semibold text-rose-500">
                                        {categoryError}
                                    </p>
                                )}
                            </div>
                        </div>

                        <div>
                            <label className="mb-1.5 block font-bold text-slate-700 dark:text-slate-200">
                                Description{' '}
                                <span className="text-rose-500">*</span>
                            </label>
                            <textarea
                                rows="6"
                                value={data.description}
                                onChange={(e) =>
                                    handleDescriptionChange(e.target.value)
                                }
                                placeholder="Brief summary of the project..."
                                className={`w-full rounded-xl border bg-slate-50 px-3.5 py-2.5 text-slate-900 placeholder:text-slate-400 focus:ring-2 focus:outline-none dark:bg-slate-800/60 dark:text-white ${
                                    descriptionError
                                        ? 'border-rose-500 focus:border-rose-500 focus:ring-rose-500/20'
                                        : 'border-slate-200 focus:border-dodger-500 focus:ring-dodger-500/20 dark:border-slate-700/80'
                                }`}
                            />
                            {descriptionError && (
                                <p className="mt-1 text-[11px] font-semibold text-rose-500">
                                    {descriptionError}
                                </p>
                            )}
                        </div>

                        <div className="space-y-3">
                            <div className="flex items-center justify-between gap-2">
                                <label className="block font-bold text-slate-700 dark:text-slate-200">
                                    Project Images (Drag & Drop){' '}
                                    <span className="text-rose-500">*</span>
                                </label>
                                <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                                    {isCompressingImages
                                        ? 'Compressing images...'
                                        : `${data.images.length} images selected · Max ${MAX_FILE_SIZE_MB}MB each`}
                                </span>
                            </div>

                            <div
                                onDragEnter={(e) => {
                                    e.preventDefault();
                                    e.stopPropagation();
                                    setIsDragging(true);
                                }}
                                onDragOver={(e) => {
                                    e.preventDefault();
                                    e.stopPropagation();
                                    setIsDragging(true);
                                }}
                                onDragLeave={(e) => {
                                    e.preventDefault();
                                    e.stopPropagation();
                                    setIsDragging(false);
                                }}
                                onDrop={handleDrop}
                                onClick={() => fileInputRef.current?.click()}
                                role="button"
                                tabIndex={0}
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter' || e.key === ' ') {
                                        e.preventDefault();
                                        fileInputRef.current?.click();
                                    }
                                }}
                                className={`group/drop relative flex min-h-[210px] cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed p-6 text-center transition-all duration-200 select-none sm:p-8 ${
                                    isDragging
                                        ? 'scale-[1.01] border-dodger-500 bg-dodger-500/10 shadow-xl shadow-dodger-500/15 dark:bg-dodger-500/15'
                                        : imagesError
                                          ? 'border-rose-500/80 bg-rose-500/[0.03] dark:bg-rose-500/[0.05]'
                                          : 'border-slate-300 bg-slate-50/90 hover:border-dodger-500/80 hover:bg-dodger-500/[0.03] dark:border-slate-700/90 dark:bg-[#0B1020] dark:hover:border-dodger-500/70 dark:hover:bg-[#10182C]'
                                }`}
                            >
                                <input
                                    ref={fileInputRef}
                                    type="file"
                                    multiple
                                    accept="image/jpeg,image/png,image/webp,image/gif"
                                    onChange={(e) => {
                                        void appendFiles(e.target.files);
                                        e.target.value = '';
                                    }}
                                    className="hidden"
                                />

                                <div className="mb-3.5 flex h-14 w-14 items-center justify-center rounded-2xl border border-dodger-500/25 bg-gradient-to-tr from-dodger-500/15 to-violet-600/15 text-dodger-600 shadow-inner transition-transform duration-200 group-hover/drop:scale-105 dark:border-dodger-400/20 dark:from-dodger-500/20 dark:to-violet-600/20 dark:text-dodger-400">
                                    <i
                                        className={`fas ${isCompressingImages ? 'fa-spinner fa-spin' : 'fa-cloud-arrow-up'} text-xl`}
                                    ></i>
                                </div>

                                <p className="text-sm font-extrabold text-slate-800 dark:text-slate-100">
                                    {isCompressingImages ? (
                                        'Optimizing selected images...'
                                    ) : (
                                        <>
                                            Drag & drop project images here, or{' '}
                                            <span className="text-dodger-600 underline underline-offset-4 dark:text-dodger-400">
                                                browse from device
                                            </span>
                                        </>
                                    )}
                                </p>

                                <p className="mt-1.5 max-w-md text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
                                    Upload multiple high-resolution screenshots
                                    (JPG, PNG, WEBP, GIF). Click any preview
                                    below to choose the main thumbnail.
                                </p>

                                <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-slate-200/80 bg-white px-3 py-1 text-[10px] font-bold text-slate-600 dark:border-slate-700/80 dark:bg-slate-800/80 dark:text-slate-300">
                                    <i className="fas fa-images text-violet-500"></i>
                                    <span>Multiple selection supported</span>
                                </div>
                            </div>

                            {imagesError && (
                                <p className="text-[11px] font-semibold text-rose-500">
                                    {imagesError}
                                </p>
                            )}
                            {Object.keys(errors)
                                .filter((key) => key.startsWith('images.'))
                                .map((key) => (
                                    <p
                                        key={key}
                                        className="text-[11px] text-rose-500"
                                    >
                                        {errors[key]}
                                    </p>
                                ))}

                            {previews.length > 0 && (
                                <div className="grid grid-cols-2 gap-3 pt-1 sm:grid-cols-3">
                                    {previews.map((img, idx) => {
                                        const isMain =
                                            data.thumbnail_index === idx;

                                        return (
                                            <div
                                                key={`${img.name}-${idx}`}
                                                className={`group relative overflow-hidden rounded-xl border bg-slate-100 transition-all dark:bg-[#0B1020] ${
                                                    isMain
                                                        ? 'border-dodger-500 ring-2 ring-dodger-500/30'
                                                        : 'border-slate-200 dark:border-slate-700/80'
                                                }`}
                                            >
                                                <img
                                                    src={img.url}
                                                    alt={img.name}
                                                    onClick={() =>
                                                        setData(
                                                            'thumbnail_index',
                                                            idx,
                                                        )
                                                    }
                                                    className="h-32 w-full cursor-pointer object-cover"
                                                />

                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        setData(
                                                            'thumbnail_index',
                                                            idx,
                                                        )
                                                    }
                                                    className={`absolute top-2 left-2 cursor-pointer rounded-md px-2 py-0.5 text-[10px] font-bold shadow transition-colors ${
                                                        isMain
                                                            ? 'bg-dodger-500 text-white'
                                                            : 'bg-slate-900/80 text-slate-200 hover:bg-slate-900'
                                                    }`}
                                                >
                                                    {isMain
                                                        ? 'Thumbnail'
                                                        : 'Set Thumb'}
                                                </button>

                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        handleRemoveImage(idx)
                                                    }
                                                    aria-label={`Remove ${img.name}`}
                                                    className="absolute top-2 right-2 flex h-6 w-6 cursor-pointer items-center justify-center rounded-lg bg-rose-600/90 text-white shadow transition-colors hover:bg-rose-600"
                                                >
                                                    <i className="fas fa-xmark text-[10px]"></i>
                                                </button>

                                                <div className="flex items-center justify-between gap-2 border-t border-slate-200/80 bg-white/95 px-2.5 py-1.5 text-[10px] dark:border-slate-800 dark:bg-[#131B2E]">
                                                    <span className="truncate font-semibold text-slate-700 dark:text-slate-300">
                                                        {img.name}
                                                    </span>
                                                    <span className="shrink-0 text-slate-400">
                                                        {img.sizeKb} KB
                                                    </span>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            )}
                        </div>

                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                            <div>
                                <label className="mb-1.5 block font-bold text-slate-700 dark:text-slate-200">
                                    GitHub URL
                                </label>
                                <input
                                    type="text"
                                    value={data.github}
                                    onChange={(e) => {
                                        setData('github', e.target.value);
                                        if (errors.github)
                                            clearErrors('github');
                                    }}
                                    placeholder="https://github.com/..."
                                    className={`w-full rounded-xl border bg-slate-50 px-3 py-2 text-slate-900 placeholder:text-slate-400 focus:ring-2 focus:outline-none dark:bg-slate-800/60 dark:text-white ${
                                        errors.github
                                            ? 'border-rose-500 focus:border-rose-500 focus:ring-rose-500/20'
                                            : 'border-slate-200 focus:border-dodger-500 focus:ring-dodger-500/20 dark:border-slate-700/80'
                                    }`}
                                />
                                {errors.github && (
                                    <p className="mt-1 text-[11px] font-semibold text-rose-500">
                                        {errors.github}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label className="mb-1.5 block font-bold text-slate-700 dark:text-slate-200">
                                    CodePen URL
                                </label>
                                <input
                                    type="text"
                                    value={data.codepen}
                                    onChange={(e) => {
                                        setData('codepen', e.target.value);
                                        if (errors.codepen)
                                            clearErrors('codepen');
                                    }}
                                    placeholder="https://codepen.io/..."
                                    className={`w-full rounded-xl border bg-slate-50 px-3 py-2 text-slate-900 placeholder:text-slate-400 focus:ring-2 focus:outline-none dark:bg-slate-800/60 dark:text-white ${
                                        errors.codepen
                                            ? 'border-rose-500 focus:border-rose-500 focus:ring-rose-500/20'
                                            : 'border-slate-200 focus:border-dodger-500 focus:ring-dodger-500/20 dark:border-slate-700/80'
                                    }`}
                                />
                                {errors.codepen && (
                                    <p className="mt-1 text-[11px] font-semibold text-rose-500">
                                        {errors.codepen}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label className="mb-1.5 block font-bold text-slate-700 dark:text-slate-200">
                                    Live Demo URL
                                </label>
                                <input
                                    type="text"
                                    value={data.live_demo}
                                    onChange={(e) => {
                                        setData('live_demo', e.target.value);
                                        if (errors.live_demo)
                                            clearErrors('live_demo');
                                    }}
                                    placeholder="https://..."
                                    className={`w-full rounded-xl border bg-slate-50 px-3 py-2 text-slate-900 placeholder:text-slate-400 focus:ring-2 focus:outline-none dark:bg-slate-800/60 dark:text-white ${
                                        errors.live_demo
                                            ? 'border-rose-500 focus:border-rose-500 focus:ring-rose-500/20'
                                            : 'border-slate-200 focus:border-dodger-500 focus:ring-dodger-500/20 dark:border-slate-700/80'
                                    }`}
                                />
                                {errors.live_demo && (
                                    <p className="mt-1 text-[11px] font-semibold text-rose-500">
                                        {errors.live_demo}
                                    </p>
                                )}
                            </div>
                        </div>

                        <div className="space-y-2.5">
                            <div className="flex items-center justify-between gap-2">
                                <label className="block font-bold text-slate-700 dark:text-slate-200">
                                    Skills / Technologies
                                </label>
                                <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                                    {data.skills.length} / {MAX_SKILLS}
                                </span>
                            </div>

                            <div className="flex flex-col items-stretch gap-2 sm:flex-row sm:items-center">
                                <input
                                    type="text"
                                    value={skillName}
                                    onChange={(e) => {
                                        setSkillName(e.target.value);
                                        if (
                                            skillInputError &&
                                            e.target.value.trim() !== ''
                                        ) {
                                            setSkillInputError('');
                                        }
                                    }}
                                    onKeyDown={(e) => {
                                        if (e.key === 'Enter') {
                                            e.preventDefault();
                                            handleAddSkill();
                                        }
                                    }}
                                    placeholder="Skill name (e.g. Laravel, React)"
                                    className={`min-w-0 flex-1 rounded-xl border bg-slate-50 px-3 py-2.5 text-slate-900 transition-all placeholder:text-slate-400 focus:ring-2 focus:outline-none dark:bg-slate-800/60 dark:text-white ${
                                        skillInputError
                                            ? 'border-rose-500 focus:border-rose-500 focus:ring-rose-500/20'
                                            : 'border-slate-200 focus:border-dodger-500 focus:ring-dodger-500/20 dark:border-slate-700/80'
                                    }`}
                                />

                                <div
                                    ref={colorMenuRef}
                                    className="relative shrink-0 sm:w-56"
                                >
                                    <button
                                        type="button"
                                        onClick={() =>
                                            setIsColorMenuOpen((prev) => !prev)
                                        }
                                        aria-expanded={isColorMenuOpen}
                                        aria-label="Choose skill badge color"
                                        className="flex w-full cursor-pointer items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 font-semibold text-slate-800 transition-all hover:border-dodger-500/70 focus:border-dodger-500 focus:ring-2 focus:ring-dodger-500/20 focus:outline-none dark:border-slate-700/90 dark:bg-[#0F172A] dark:text-slate-100"
                                    >
                                        <span className="flex min-w-0 items-center gap-2">
                                            <span
                                                className={`h-4 w-4 shrink-0 rounded-full shadow-xs ring-2 ring-white dark:ring-slate-900 ${selectedColorOption.swatch}`}
                                            ></span>
                                            <span className="truncate font-bold">
                                                {selectedColorOption.label}
                                            </span>
                                        </span>
                                        <span className="flex shrink-0 items-center gap-2">
                                            <span
                                                className={`max-w-[72px] truncate rounded-md px-2 py-0.5 text-[10px] font-extrabold ${selectedColorOption.value}`}
                                            >
                                                {skillName.trim() || 'Preview'}
                                            </span>
                                            <i
                                                className={`fas fa-chevron-up text-[10px] text-slate-400 transition-transform duration-150 ${isColorMenuOpen ? 'rotate-180' : ''}`}
                                            ></i>
                                        </span>
                                    </button>

                                    {isColorMenuOpen && (
                                        <div className="modal-scrollbar absolute right-0 bottom-full z-50 mb-1.5 max-h-60 w-80 overflow-y-auto rounded-2xl border border-slate-200 bg-white p-2.5 shadow-2xl sm:w-[23rem] dark:border-slate-700/90 dark:bg-[#131B2E]">
                                            <div className="mb-1.5 flex items-center justify-between border-b border-slate-100 px-1.5 pb-1.5 text-[10px] font-bold tracking-wider text-slate-400 uppercase dark:border-slate-800">
                                                <span>Select Badge Color</span>
                                                <span>
                                                    {SKILL_COLOR_OPTIONS.length}{' '}
                                                    colors
                                                </span>
                                            </div>

                                            <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3">
                                                {SKILL_COLOR_OPTIONS.map(
                                                    (opt) => {
                                                        const isSelected =
                                                            opt.value ===
                                                            skillColor;

                                                        return (
                                                            <button
                                                                key={opt.label}
                                                                type="button"
                                                                onClick={() => {
                                                                    setSkillColor(
                                                                        opt.value,
                                                                    );
                                                                    setIsColorMenuOpen(
                                                                        false,
                                                                    );
                                                                }}
                                                                className={`flex w-full cursor-pointer items-center justify-between gap-1 rounded-xl px-2 py-1.5 text-left transition-all ${
                                                                    isSelected
                                                                        ? 'bg-dodger-500/10 ring-1 ring-dodger-500/40 dark:bg-dodger-500/20'
                                                                        : 'hover:bg-slate-100 dark:hover:bg-slate-800/70'
                                                                }`}
                                                            >
                                                                <span className="flex min-w-0 items-center gap-1.5">
                                                                    <span
                                                                        className={`h-3.5 w-3.5 shrink-0 rounded-full ring-1 ring-black/10 dark:ring-white/15 ${opt.swatch}`}
                                                                    ></span>
                                                                    <span className="truncate text-[11px] font-bold text-slate-800 dark:text-slate-100">
                                                                        {
                                                                            opt.label
                                                                        }
                                                                    </span>
                                                                </span>

                                                                <span
                                                                    className={`shrink-0 rounded px-1.5 py-0.5 text-[9px] font-extrabold ${opt.value}`}
                                                                >
                                                                    Aa
                                                                </span>
                                                            </button>
                                                        );
                                                    },
                                                )}
                                            </div>
                                        </div>
                                    )}
                                </div>

                                <button
                                    type="button"
                                    onClick={handleAddSkill}
                                    className="shrink-0 cursor-pointer rounded-xl bg-slate-100 px-4 py-2.5 font-bold text-slate-700 transition-colors hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                                >
                                    + Add
                                </button>
                            </div>

                            {skillInputError && (
                                <p className="mt-1 text-[11px] font-semibold text-rose-500">
                                    {skillInputError}
                                </p>
                            )}

                            {data.skills.length > 0 && (
                                <div className="flex flex-wrap gap-1.5 pt-1">
                                    {data.skills.map((skill, idx) => (
                                        <span
                                            key={`${skill.name}-${idx}`}
                                            className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-[11px] font-bold ${sanitizeSkillColor(skill.color)}`}
                                        >
                                            <span>{skill.name}</span>
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    handleRemoveSkill(idx)
                                                }
                                                aria-label={`Remove ${skill.name}`}
                                                className="cursor-pointer hover:opacity-75"
                                            >
                                                <i className="fas fa-xmark text-[10px]"></i>
                                            </button>
                                        </span>
                                    ))}
                                </div>
                            )}

                            {errors.skills && (
                                <p className="mt-1 text-[11px] font-semibold text-rose-500">
                                    {errors.skills}
                                </p>
                            )}
                        </div>
                    </div>

                    <div className="flex shrink-0 items-center justify-end gap-2.5 border-t border-slate-100 px-5 py-3.5 sm:px-6 dark:border-slate-800">
                        <button
                            type="button"
                            onClick={resetAndClose}
                            disabled={processing || isCompressingImages}
                            className="cursor-pointer rounded-xl bg-slate-100 px-4 py-2 font-bold text-slate-700 transition-colors hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={processing || isCompressingImages}
                            className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-gradient-to-tr from-dodger-500 to-violet-600 px-4 py-2 font-bold text-white shadow-lg shadow-dodger-500/25 transition-all hover:opacity-95 disabled:opacity-50"
                        >
                            {(processing || isCompressingImages) && (
                                <i className="fas fa-spinner fa-spin text-xs"></i>
                            )}
                            <span>
                                {isCompressingImages
                                    ? 'Optimizing...'
                                    : processing
                                      ? 'Saving...'
                                      : 'Save Project'}
                            </span>
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
