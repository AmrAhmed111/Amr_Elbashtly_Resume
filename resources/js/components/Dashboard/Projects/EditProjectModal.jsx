import React, { useState, useEffect, useRef } from 'react';
import { router, usePage } from '@inertiajs/react';
import { sanitizeSkillColor } from './ProjectSkillsCell';
import { SKILL_COLOR_OPTIONS } from './AddProjectModal';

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

function resolveExistingImageSrc(path) {
    if (!path || typeof path !== 'string') return null;
    const trimmed = path.trim();
    if (!trimmed) return null;
    if (trimmed.startsWith('https://') || trimmed.startsWith('http://')) {
        return trimmed;
    }
    const normalized = trimmed.replace(/^\/+/, '');
    if (normalized.startsWith('storage/')) {
        return `/${normalized}`;
    }
    return `/storage/${normalized}`;
}

export default function EditProjectModal({
    project,
    isOpen,
    onClose,
    categories,
}) {
    const { errors: pageErrors } = usePage().props;

    const [title, setTitle] = useState('');
    const [categoryId, setCategoryId] = useState('');
    const [description, setDescription] = useState('');
    const [github, setGithub] = useState('');
    const [codepen, setCodepen] = useState('');
    const [liveDemo, setLiveDemo] = useState('');
    const [skills, setSkills] = useState([]);

    const [newImages, setNewImages] = useState([]);
    const [previews, setPreviews] = useState([]);
    const [removedImageIds, setRemovedImageIds] = useState([]);
    const [primaryImageId, setPrimaryImageId] = useState(null);
    const [newThumbnailIndex, setNewThumbnailIndex] = useState(0);

    const [skillName, setSkillName] = useState('');
    const [skillColor, setSkillColor] = useState(SKILL_COLOR_OPTIONS[0].value);
    const [skillInputError, setSkillInputError] = useState('');
    const [isColorMenuOpen, setIsColorMenuOpen] = useState(false);
    const [isDragging, setIsDragging] = useState(false);
    const [isCompressingImages, setIsCompressingImages] = useState(false);
    const [clientErrors, setClientErrors] = useState({});
    const [serverErrors, setServerErrors] = useState({});
    const [processing, setProcessing] = useState(false);

    const fileInputRef = useRef(null);
    const colorMenuRef = useRef(null);

    useEffect(() => {
        if (!project || !isOpen) return;

        const initialSkills = Array.isArray(project.skills)
            ? project.skills
                  .map((s) => {
                      if (typeof s === 'string') {
                          const trimmed = s.trim();
                          return trimmed
                              ? {
                                    name: trimmed.slice(0, 60),
                                    color: SKILL_COLOR_OPTIONS[0].value,
                                }
                              : null;
                      }
                      const name =
                          typeof s?.name === 'string' ? s.name.trim() : '';
                      if (!name) return null;
                      return {
                          name: name.slice(0, 60),
                          color: sanitizeSkillColor(
                              s?.color || SKILL_COLOR_OPTIONS[0].value,
                          ),
                      };
                  })
                  .filter(Boolean)
            : [];

        const existingList = Array.isArray(project.images)
            ? project.images
            : [];
        const currentPrimary =
            existingList.find((img) => Boolean(img.is_primary)) ||
            existingList[0] ||
            null;

        setTitle(project.title || '');
        setCategoryId(project.category_id ? String(project.category_id) : '');
        setDescription(project.description || '');
        setGithub(project.github || '');
        setCodepen(project.codepen || '');
        setLiveDemo(project.live_demo || '');
        setSkills(initialSkills);

        setNewImages([]);
        setRemovedImageIds([]);
        setPrimaryImageId(currentPrimary ? currentPrimary.id : null);
        setNewThumbnailIndex(0);

        setSkillName('');
        setSkillColor(SKILL_COLOR_OPTIONS[0].value);
        setSkillInputError('');
        setIsColorMenuOpen(false);
        setIsDragging(false);
        setIsCompressingImages(false);
        setClientErrors({});
        setServerErrors({});
    }, [project, isOpen]);

    useEffect(() => {
        const nextPreviews = (newImages || []).map((file) => ({
            url: URL.createObjectURL(file),
            name: file.name,
            sizeKb: Math.round(file.size / 1024),
        }));

        setPreviews(nextPreviews);

        return () => {
            nextPreviews.forEach((item) => URL.revokeObjectURL(item.url));
        };
    }, [newImages]);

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

    if (!isOpen || !project) return null;

    const mergedErrors = { ...pageErrors, ...serverErrors };
    const selectedColorOption =
        SKILL_COLOR_OPTIONS.find((opt) => opt.value === skillColor) ||
        SKILL_COLOR_OPTIONS[0];

    const existingImages = Array.isArray(project.images) ? project.images : [];
    const activeExistingImages = existingImages.filter(
        (img) => !removedImageIds.includes(img.id),
    );

    const clearFieldError = (field) => {
        setClientErrors((prev) => {
            if (!prev[field]) return prev;
            const next = { ...prev };
            delete next[field];
            return next;
        });
        setServerErrors((prev) => {
            if (!prev[field]) return prev;
            const next = { ...prev };
            delete next[field];
            return next;
        });
    };

    const handleClose = () => {
        if (processing || isCompressingImages) return;
        setIsColorMenuOpen(false);
        setIsDragging(false);
        setIsCompressingImages(false);
        setClientErrors({});
        setServerErrors({});
        onClose();
    };

    const appendFiles = async (incomingFiles) => {
        const filesArray = Array.from(incomingFiles || []);
        if (filesArray.length === 0) return;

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

                const updatedNewImages = [...newImages, ...processedFiles];
                setNewImages(updatedNewImages);
                clearFieldError('images');

                if (
                    activeExistingImages.length === 0 &&
                    !primaryImageId &&
                    updatedNewImages.length === processedFiles.length
                ) {
                    setNewThumbnailIndex(0);
                }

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

    const handleRemoveNewImage = (indexToRemove) => {
        const updated = newImages.filter((_, idx) => idx !== indexToRemove);
        setNewImages(updated);

        if (updated.length === 0) {
            setNewThumbnailIndex(0);
            if (!primaryImageId && activeExistingImages.length > 0) {
                setPrimaryImageId(activeExistingImages[0].id);
            }
        } else if (newThumbnailIndex === indexToRemove) {
            setNewThumbnailIndex(0);
        } else if (newThumbnailIndex > indexToRemove) {
            setNewThumbnailIndex(newThumbnailIndex - 1);
        }
    };

    const handleToggleRemoveExisting = (imgId) => {
        const isCurrentlyRemoved = removedImageIds.includes(imgId);
        const nextRemoved = isCurrentlyRemoved
            ? removedImageIds.filter((id) => id !== imgId)
            : [...removedImageIds, imgId];

        setRemovedImageIds(nextRemoved);

        if (!isCurrentlyRemoved && primaryImageId === imgId) {
            const remaining = existingImages.filter(
                (img) => !nextRemoved.includes(img.id),
            );
            if (remaining.length > 0) {
                setPrimaryImageId(remaining[0].id);
            } else {
                setPrimaryImageId(null);
                setNewThumbnailIndex(0);
            }
        }
    };

    const handleSelectExistingAsMain = (imgId) => {
        setPrimaryImageId(imgId);
        setNewThumbnailIndex(null);
    };

    const handleSelectNewAsMain = (idx) => {
        setNewThumbnailIndex(idx);
        setPrimaryImageId(null);
    };

    const handleTitleChange = (value) => {
        setTitle(value);
        if (value.trim() !== '') {
            clearFieldError('title');
        }
    };

    const handleCategorySelect = (value) => {
        setCategoryId(value);
        if (value !== '') {
            clearFieldError('category_id');
        } else {
            setClientErrors((prev) => ({
                ...prev,
                category_id: 'Please select a project category.',
            }));
        }
    };

    const handleDescriptionChange = (value) => {
        setDescription(value);
        if (value.trim() !== '') {
            clearFieldError('description');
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

        if (skills.length >= MAX_SKILLS) {
            setSkillInputError(
                `You can add up to ${MAX_SKILLS} skills per project.`,
            );
            return;
        }

        setSkills([
            ...skills,
            {
                name: trimmed.slice(0, 60),
                color: sanitizeSkillColor(skillColor),
            },
        ]);
        setSkillName('');
        setSkillInputError('');
        clearFieldError('skills');
    };

    const handleRemoveSkill = (indexToRemove) => {
        setSkills(skills.filter((_, idx) => idx !== indexToRemove));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (processing || isCompressingImages) return;

        const nextErrors = {};
        if (!title || title.trim() === '') {
            nextErrors.title = 'Please enter a project title.';
        }
        if (!categoryId) {
            nextErrors.category_id = 'Please select a project category.';
        }
        if (!description || description.trim() === '') {
            nextErrors.description = 'Please enter a project description.';
        }

        const remainingExistingCount = existingImages.filter(
            (img) => !removedImageIds.includes(img.id),
        ).length;
        const totalImagesCount =
            remainingExistingCount +
            (Array.isArray(newImages) ? newImages.length : 0);

        if (totalImagesCount === 0) {
            nextErrors.images =
                clientErrors.images ||
                'Please keep or upload at least one project image.';
        } else if (clientErrors.images) {
            nextErrors.images = clientErrors.images;
        }

        if (Object.keys(nextErrors).length > 0) {
            setClientErrors(nextErrors);
            return;
        }

        setClientErrors({});
        setServerErrors({});

        const payload = {
            _method: 'put',
            title: title.trim(),
            category_id: categoryId,
            description: description.trim(),
            github,
            codepen,
            live_demo: liveDemo,
            skills,
            remove_image_ids: removedImageIds,
        };

        if (primaryImageId !== null && primaryImageId !== undefined) {
            payload.primary_image_id = primaryImageId;
        } else if (
            newImages.length > 0 &&
            newThumbnailIndex !== null &&
            newThumbnailIndex !== undefined
        ) {
            payload.new_thumbnail_index = newThumbnailIndex;
        }

        if (newImages.length > 0) {
            payload.images = newImages;
        }

        router.post(`/manage_projects/${project.id}`, payload, {
            forceFormData: true,
            preserveScroll: true,
            onStart: () => setProcessing(true),
            onError: (errs) => setServerErrors(errs || {}),
            onSuccess: () => {
                setClientErrors({});
                setServerErrors({});
                onClose();
            },
            onFinish: () => setProcessing(false),
        });
    };

    const titleError = mergedErrors.title || clientErrors.title;
    const categoryError = mergedErrors.category_id || clientErrors.category_id;
    const descriptionError =
        mergedErrors.description || clientErrors.description;
    const imagesError = mergedErrors.images || clientErrors.images;

    return (
        <div
            onClick={handleClose}
            className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden overscroll-contain bg-slate-950/60 p-3 backdrop-blur-xs sm:p-4"
        >
            <div
                onClick={(e) => e.stopPropagation()}
                className="flex max-h-[90dvh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl sm:max-h-[90vh] sm:rounded-2xl dark:border-slate-800 dark:bg-[#131B2E]"
            >
                <div className="flex shrink-0 items-center justify-between gap-3 border-b border-slate-100 px-5 pt-5 pb-3.5 sm:px-6 dark:border-slate-800">
                    <div>
                        <h2 className="text-base font-extrabold text-slate-900 dark:text-white">
                            Edit Project
                        </h2>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400">
                            Update project details, manage existing or new
                            images, and edit technologies.
                        </p>
                    </div>
                    <button
                        type="button"
                        onClick={handleClose}
                        disabled={processing || isCompressingImages}
                        aria-label="Close edit project modal"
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
                                    value={title}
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
                                        value={categoryId}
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
                                rows="7"
                                value={description}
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

                        {existingImages.length > 0 && (
                            <div className="space-y-2">
                                <div className="flex items-center justify-between gap-2">
                                    <label className="block font-bold text-slate-700 dark:text-slate-200">
                                        Current Project Images
                                    </label>
                                    <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                                        {activeExistingImages.length} active ·{' '}
                                        {removedImageIds.length} marked to
                                        remove
                                    </span>
                                </div>

                                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                                    {existingImages.map((img, idx) => {
                                        const isRemoved =
                                            removedImageIds.includes(img.id);
                                        const isMain =
                                            !isRemoved &&
                                            primaryImageId === img.id;
                                        const src = resolveExistingImageSrc(
                                            img.image_path,
                                        );

                                        return (
                                            <div
                                                key={img.id ?? idx}
                                                className={`group relative overflow-hidden rounded-xl border bg-slate-100 transition-all dark:bg-[#0B1020] ${
                                                    isRemoved
                                                        ? 'border-rose-500/60 opacity-60'
                                                        : isMain
                                                          ? 'border-dodger-500 ring-2 ring-dodger-500/30'
                                                          : 'border-slate-200 dark:border-slate-700/80'
                                                }`}
                                            >
                                                {src ? (
                                                    <img
                                                        src={src}
                                                        alt={`${project.title} - ${idx + 1}`}
                                                        onClick={() =>
                                                            !isRemoved &&
                                                            handleSelectExistingAsMain(
                                                                img.id,
                                                            )
                                                        }
                                                        className={`h-32 w-full object-cover ${!isRemoved ? 'cursor-pointer' : ''}`}
                                                    />
                                                ) : (
                                                    <div className="flex h-32 w-full items-center justify-center text-slate-400">
                                                        <i className="fas fa-image text-lg"></i>
                                                    </div>
                                                )}

                                                {!isRemoved && (
                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            handleSelectExistingAsMain(
                                                                img.id,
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
                                                )}

                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        handleToggleRemoveExisting(
                                                            img.id,
                                                        )
                                                    }
                                                    aria-label={
                                                        isRemoved
                                                            ? 'Restore image'
                                                            : 'Remove image'
                                                    }
                                                    className={`absolute top-2 right-2 flex h-6 cursor-pointer items-center justify-center rounded-lg px-2 text-[10px] font-bold text-white shadow transition-colors ${
                                                        isRemoved
                                                            ? 'bg-emerald-600/95 hover:bg-emerald-600'
                                                            : 'bg-rose-600/90 hover:bg-rose-600'
                                                    }`}
                                                >
                                                    {isRemoved ? (
                                                        'Undo'
                                                    ) : (
                                                        <i className="fas fa-xmark text-[10px]"></i>
                                                    )}
                                                </button>

                                                <div className="flex items-center justify-between gap-2 border-t border-slate-200/80 bg-white/95 px-2.5 py-1.5 text-[10px] dark:border-slate-800 dark:bg-[#131B2E]">
                                                    <span className="truncate font-semibold text-slate-700 dark:text-slate-300">
                                                        {isRemoved
                                                            ? 'Will be removed'
                                                            : `Image #${idx + 1}`}
                                                    </span>
                                                    <span className="shrink-0 text-slate-400">
                                                        Saved
                                                    </span>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        )}

                        <div className="space-y-3">
                            <div className="flex items-center justify-between gap-2">
                                <label className="block font-bold text-slate-700 dark:text-slate-200">
                                    Add Project Images (Drag & Drop)
                                </label>
                                <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                                    {isCompressingImages
                                        ? 'Compressing images...'
                                        : `${newImages.length} new selected · Max ${MAX_FILE_SIZE_MB}MB each`}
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
                                className={`group/drop relative flex min-h-[180px] cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed p-5 text-center transition-all duration-200 select-none sm:p-6 ${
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

                                <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl border border-dodger-500/25 bg-gradient-to-tr from-dodger-500/15 to-violet-600/15 text-dodger-600 shadow-inner transition-transform duration-200 group-hover/drop:scale-105 dark:border-dodger-400/20 dark:from-dodger-500/20 dark:to-violet-600/20 dark:text-dodger-400">
                                    <i
                                        className={`fas ${isCompressingImages ? 'fa-spinner fa-spin' : 'fa-cloud-arrow-up'} text-lg`}
                                    ></i>
                                </div>

                                <p className="text-xs font-extrabold text-slate-800 sm:text-sm dark:text-slate-100">
                                    {isCompressingImages ? (
                                        'Optimizing selected images...'
                                    ) : (
                                        <>
                                            Drag & drop new images here, or{' '}
                                            <span className="text-dodger-600 underline underline-offset-4 dark:text-dodger-400">
                                                browse from device
                                            </span>
                                        </>
                                    )}
                                </p>

                                <p className="mt-1 max-w-md text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
                                    Optional: upload additional images (JPG,
                                    PNG, WEBP, GIF) and set any image as
                                    thumbnail.
                                </p>

                                <div className="mt-3 inline-flex items-center gap-2 rounded-full border border-slate-200/80 bg-white px-3 py-1 text-[10px] font-bold text-slate-600 dark:border-slate-700/80 dark:bg-slate-800/80 dark:text-slate-300">
                                    <i className="fas fa-images text-violet-500"></i>
                                    <span>Multiple selection supported</span>
                                </div>
                            </div>

                            {imagesError && (
                                <p className="text-[11px] font-semibold text-rose-500">
                                    {imagesError}
                                </p>
                            )}
                            {Object.keys(mergedErrors)
                                .filter((key) => key.startsWith('images.'))
                                .map((key) => (
                                    <p
                                        key={key}
                                        className="text-[11px] text-rose-500"
                                    >
                                        {mergedErrors[key]}
                                    </p>
                                ))}

                            {previews.length > 0 && (
                                <div className="grid grid-cols-2 gap-3 pt-1 sm:grid-cols-3">
                                    {previews.map((img, idx) => {
                                        const isMain =
                                            primaryImageId === null &&
                                            newThumbnailIndex === idx;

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
                                                        handleSelectNewAsMain(
                                                            idx,
                                                        )
                                                    }
                                                    className="h-32 w-full cursor-pointer object-cover"
                                                />

                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        handleSelectNewAsMain(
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
                                                        handleRemoveNewImage(
                                                            idx,
                                                        )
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
                                    value={github}
                                    onChange={(e) => {
                                        setGithub(e.target.value);
                                        if (mergedErrors.github)
                                            clearFieldError('github');
                                    }}
                                    placeholder="https://github.com/..."
                                    className={`w-full rounded-xl border bg-slate-50 px-3 py-2 text-slate-900 placeholder:text-slate-400 focus:ring-2 focus:outline-none dark:bg-slate-800/60 dark:text-white ${
                                        mergedErrors.github
                                            ? 'border-rose-500 focus:border-rose-500 focus:ring-rose-500/20'
                                            : 'border-slate-200 focus:border-dodger-500 focus:ring-dodger-500/20 dark:border-slate-700/80'
                                    }`}
                                />
                                {mergedErrors.github && (
                                    <p className="mt-1 text-[11px] font-semibold text-rose-500">
                                        {mergedErrors.github}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label className="mb-1.5 block font-bold text-slate-700 dark:text-slate-200">
                                    CodePen URL
                                </label>
                                <input
                                    type="text"
                                    value={codepen}
                                    onChange={(e) => {
                                        setCodepen(e.target.value);
                                        if (mergedErrors.codepen)
                                            clearFieldError('codepen');
                                    }}
                                    placeholder="https://codepen.io/..."
                                    className={`w-full rounded-xl border bg-slate-50 px-3 py-2 text-slate-900 placeholder:text-slate-400 focus:ring-2 focus:outline-none dark:bg-slate-800/60 dark:text-white ${
                                        mergedErrors.codepen
                                            ? 'border-rose-500 focus:border-rose-500 focus:ring-rose-500/20'
                                            : 'border-slate-200 focus:border-dodger-500 focus:ring-dodger-500/20 dark:border-slate-700/80'
                                    }`}
                                />
                                {mergedErrors.codepen && (
                                    <p className="mt-1 text-[11px] font-semibold text-rose-500">
                                        {mergedErrors.codepen}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label className="mb-1.5 block font-bold text-slate-700 dark:text-slate-200">
                                    Live Demo URL
                                </label>
                                <input
                                    type="text"
                                    value={liveDemo}
                                    onChange={(e) => {
                                        setLiveDemo(e.target.value);
                                        if (mergedErrors.live_demo)
                                            clearFieldError('live_demo');
                                    }}
                                    placeholder="https://..."
                                    className={`w-full rounded-xl border bg-slate-50 px-3 py-2 text-slate-900 placeholder:text-slate-400 focus:ring-2 focus:outline-none dark:bg-slate-800/60 dark:text-white ${
                                        mergedErrors.live_demo
                                            ? 'border-rose-500 focus:border-rose-500 focus:ring-rose-500/20'
                                            : 'border-slate-200 focus:border-dodger-500 focus:ring-dodger-500/20 dark:border-slate-700/80'
                                    }`}
                                />
                                {mergedErrors.live_demo && (
                                    <p className="mt-1 text-[11px] font-semibold text-rose-500">
                                        {mergedErrors.live_demo}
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
                                    {skills.length} / {MAX_SKILLS}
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

                            {skills.length > 0 && (
                                <div className="flex flex-wrap gap-1.5 pt-1">
                                    {skills.map((skill, idx) => (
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

                            {mergedErrors.skills && (
                                <p className="mt-1 text-[11px] font-semibold text-rose-500">
                                    {mergedErrors.skills}
                                </p>
                            )}
                        </div>
                    </div>

                    <div className="flex shrink-0 items-center justify-end gap-2.5 border-t border-slate-100 px-5 py-3.5 sm:px-6 dark:border-slate-800">
                        <button
                            type="button"
                            onClick={handleClose}
                            disabled={processing || isCompressingImages}
                            className="cursor-pointer rounded-xl bg-slate-100 px-4 py-2 font-bold text-slate-700 transition-colors hover:bg-slate-200 disabled:opacity-50 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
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
                                      ? 'Updating...'
                                      : 'Save Changes'}
                            </span>
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
