import React, { useState, useEffect, useRef } from 'react';
import { router, usePage } from '@inertiajs/react';
import { sanitizeSkillColor } from './ProjectSkillsCell';
import { SKILL_COLOR_OPTIONS } from './AddProjectModal';

const MAX_SKILLS = 40;
const MAX_FILE_SIZE_MB = 4;
const ALLOWED_MIME_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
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
                    const compressedFile = new File([blob], `${baseName}.${ext}`, {
                        type: blob.type,
                        lastModified: Date.now(),
                    });

                    resolve(compressedFile);
                },
                'image/webp',
                IMAGE_QUALITY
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

export default function EditProjectModal({ project, isOpen, onClose, categories }) {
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
                            return trimmed ? { name: trimmed.slice(0, 60), color: SKILL_COLOR_OPTIONS[0].value } : null;
                        }
                        const name = typeof s?.name === 'string' ? s.name.trim() : '';
                        if (!name) return null;
                        return {
                            name: name.slice(0, 60),
                            color: sanitizeSkillColor(s?.color || SKILL_COLOR_OPTIONS[0].value),
                        };
                    })
                    .filter(Boolean)
            : [];

        const existingList = Array.isArray(project.images) ? project.images : [];
        const currentPrimary =
            existingList.find((img) => Boolean(img.is_primary)) || existingList[0] || null;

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
            if (colorMenuRef.current && !colorMenuRef.current.contains(event.target)) {
                setIsColorMenuOpen(false);
            }
        };

        document.addEventListener('mousedown', handleOutsideClick);
        return () => document.removeEventListener('mousedown', handleOutsideClick);
    }, [isColorMenuOpen]);

    if (!isOpen || !project) return null;

    const mergedErrors = { ...(pageErrors || {}), ...serverErrors };
    const selectedColorOption =
        SKILL_COLOR_OPTIONS.find((opt) => opt.value === skillColor) || SKILL_COLOR_OPTIONS[0];

    const existingImages = Array.isArray(project.images) ? project.images : [];
    const activeExistingImages = existingImages.filter((img) => !removedImageIds.includes(img.id));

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
                formatOrSizeError = 'Only JPG, PNG, WEBP, and GIF images are allowed.';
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
                    candidateFiles.map((file) => compressImageBeforeUpload(file))
                );

                const updatedNewImages = [...newImages, ...processedFiles];
                setNewImages(updatedNewImages);
                clearFieldError('images');

                if (activeExistingImages.length === 0 && !primaryImageId && updatedNewImages.length === processedFiles.length) {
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
        appendFiles(e.dataTransfer?.files);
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
            const remaining = existingImages.filter((img) => !nextRemoved.includes(img.id));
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
            setSkillInputError('Please enter a skill name before clicking Add.');
            return;
        }

        if (skills.length >= MAX_SKILLS) {
            setSkillInputError(`You can add up to ${MAX_SKILLS} skills per project.`);
            return;
        }

        setSkills([
            ...skills,
            { name: trimmed.slice(0, 60), color: sanitizeSkillColor(skillColor) },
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
            (img) => !removedImageIds.includes(img.id)
        ).length;
        const totalImagesCount =
            remainingExistingCount + (Array.isArray(newImages) ? newImages.length : 0);

        if (totalImagesCount === 0) {
            nextErrors.images =
                clientErrors.images || 'Please keep or upload at least one project image.';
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
        } else if (newImages.length > 0 && newThumbnailIndex !== null && newThumbnailIndex !== undefined) {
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
    const descriptionError = mergedErrors.description || clientErrors.description;
    const imagesError = mergedErrors.images || clientErrors.images;

    return (
        <div
            onClick={handleClose}
            className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-hidden overscroll-contain"
        >
            <div
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-4xl rounded-2xl bg-white dark:bg-[#131B2E] border border-slate-200 dark:border-slate-800 p-5 sm:p-6 shadow-2xl space-y-5 max-h-[90vh] overflow-y-auto overscroll-contain"
            >
                <div className="flex items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-3.5">
                    <div>
                        <h2 className="text-base font-extrabold text-slate-900 dark:text-white">
                            Edit Project
                        </h2>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400">
                            Update project details, manage existing or new images, and edit technologies.
                        </p>
                    </div>
                    <button
                        type="button"
                        onClick={handleClose}
                        disabled={processing || isCompressingImages}
                        aria-label="Close edit project modal"
                        className="w-8 h-8 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-slate-800 dark:hover:text-white flex items-center justify-center transition-colors cursor-pointer shrink-0"
                    >
                        <i className="fas fa-xmark text-xs"></i>
                    </button>
                </div>

                <form onSubmit={handleSubmit} noValidate className="space-y-4 text-xs">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label className="block font-bold text-slate-700 dark:text-slate-200 mb-1.5">
                                Title <span className="text-rose-500">*</span>
                            </label>
                            <input
                                type="text"
                                value={title}
                                onChange={(e) => handleTitleChange(e.target.value)}
                                placeholder="e.g. Portfolio Admin Dashboard"
                                className={`w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
                                    titleError
                                        ? 'border-rose-500 focus:border-rose-500 focus:ring-rose-500/20'
                                        : 'border-slate-200 dark:border-slate-700/80 focus:border-dodger-500 focus:ring-dodger-500/20'
                                }`}
                            />
                            {titleError && (
                                <p className="text-[11px] text-rose-500 font-semibold mt-1">
                                    {titleError}
                                </p>
                            )}
                        </div>

                        <div>
                            <label className="block font-bold text-slate-700 dark:text-slate-200 mb-1.5">
                                Category <span className="text-rose-500">*</span>
                            </label>
                            <div className="relative">
                                <select
                                    value={categoryId}
                                    onChange={(e) => handleCategorySelect(e.target.value)}
                                    className={`w-full appearance-none pl-3.5 pr-10 py-2.5 rounded-xl bg-slate-50 dark:bg-[#0F172A] border text-slate-800 dark:text-slate-100 font-semibold focus:outline-none focus:ring-2 cursor-pointer ${
                                        categoryError
                                            ? 'border-rose-500 focus:border-rose-500 focus:ring-rose-500/20'
                                            : 'border-slate-200 dark:border-slate-700/90 focus:border-dodger-500 focus:ring-dodger-500/20'
                                    }`}
                                >
                                    <option value="">Select Category</option>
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
                                <p className="text-[11px] text-rose-500 font-semibold mt-1">
                                    {categoryError}
                                </p>
                            )}
                        </div>
                    </div>

                    <div>
                        <label className="block font-bold text-slate-700 dark:text-slate-200 mb-1.5">
                            Description <span className="text-rose-500">*</span>
                        </label>
                        <textarea
                            rows="7"
                            value={description}
                            onChange={(e) => handleDescriptionChange(e.target.value)}
                            placeholder="Brief summary of the project..."
                            className={`w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
                                descriptionError
                                    ? 'border-rose-500 focus:border-rose-500 focus:ring-rose-500/20'
                                    : 'border-slate-200 dark:border-slate-700/80 focus:border-dodger-500 focus:ring-dodger-500/20'
                            }`}
                        />
                        {descriptionError && (
                            <p className="text-[11px] text-rose-500 font-semibold mt-1">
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
                                    {activeExistingImages.length} active · {removedImageIds.length} marked to remove
                                </span>
                            </div>

                            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                                {existingImages.map((img, idx) => {
                                    const isRemoved = removedImageIds.includes(img.id);
                                    const isMain = !isRemoved && primaryImageId === img.id;
                                    const src = resolveExistingImageSrc(img.image_path);

                                    return (
                                        <div
                                            key={img.id ?? idx}
                                            className={`group relative rounded-xl overflow-hidden border transition-all bg-slate-100 dark:bg-[#0B1020] ${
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
                                                    onClick={() => !isRemoved && handleSelectExistingAsMain(img.id)}
                                                    className={`w-full h-32 object-cover ${!isRemoved ? 'cursor-pointer' : ''}`}
                                                />
                                            ) : (
                                                <div className="w-full h-32 flex items-center justify-center text-slate-400">
                                                    <i className="fas fa-image text-lg"></i>
                                                </div>
                                            )}

                                            {!isRemoved && (
                                                <button
                                                    type="button"
                                                    onClick={() => handleSelectExistingAsMain(img.id)}
                                                    className={`absolute top-2 left-2 px-2 py-0.5 rounded-md text-[10px] font-bold shadow cursor-pointer transition-colors ${
                                                        isMain
                                                            ? 'bg-dodger-500 text-white'
                                                            : 'bg-slate-900/80 text-slate-200 hover:bg-slate-900'
                                                    }`}
                                                >
                                                    {isMain ? 'Thumbnail' : 'Set Thumb'}
                                                </button>
                                            )}

                                            <button
                                                type="button"
                                                onClick={() => handleToggleRemoveExisting(img.id)}
                                                aria-label={isRemoved ? 'Restore image' : 'Remove image'}
                                                className={`absolute top-2 right-2 h-6 px-2 rounded-lg text-[10px] font-bold text-white flex items-center justify-center shadow cursor-pointer transition-colors ${
                                                    isRemoved
                                                        ? 'bg-emerald-600/95 hover:bg-emerald-600'
                                                        : 'bg-rose-600/90 hover:bg-rose-600'
                                                }`}
                                            >
                                                {isRemoved ? 'Undo' : <i className="fas fa-xmark text-[10px]"></i>}
                                            </button>

                                            <div className="px-2.5 py-1.5 bg-white/95 dark:bg-[#131B2E] border-t border-slate-200/80 dark:border-slate-800 flex items-center justify-between gap-2 text-[10px]">
                                                <span className="truncate font-semibold text-slate-700 dark:text-slate-300">
                                                    {isRemoved ? 'Will be removed' : `Image #${idx + 1}`}
                                                </span>
                                                <span className="text-slate-400 shrink-0">Saved</span>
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
                            className={`group/drop relative min-h-[180px] rounded-2xl border-2 border-dashed p-5 sm:p-6 flex flex-col items-center justify-center text-center transition-all duration-200 cursor-pointer select-none ${
                                isDragging
                                    ? 'border-dodger-500 bg-dodger-500/10 dark:bg-dodger-500/15 shadow-xl shadow-dodger-500/15 scale-[1.01]'
                                    : imagesError
                                        ? 'border-rose-500/80 bg-rose-500/[0.03] dark:bg-rose-500/[0.05]'
                                        : 'border-slate-300 dark:border-slate-700/90 bg-slate-50/90 dark:bg-[#0B1020] hover:border-dodger-500/80 dark:hover:border-dodger-500/70 hover:bg-dodger-500/[0.03] dark:hover:bg-[#10182C]'
                            }`}
                        >
                            <input
                                ref={fileInputRef}
                                type="file"
                                multiple
                                accept="image/jpeg,image/png,image/webp,image/gif"
                                onChange={(e) => {
                                    appendFiles(e.target.files);
                                    e.target.value = '';
                                }}
                                className="hidden"
                            />

                            <div className="w-12 h-12 mb-3 rounded-2xl bg-gradient-to-tr from-dodger-500/15 to-violet-600/15 dark:from-dodger-500/20 dark:to-violet-600/20 border border-dodger-500/25 dark:border-dodger-400/20 text-dodger-600 dark:text-dodger-400 flex items-center justify-center shadow-inner group-hover/drop:scale-105 transition-transform duration-200">
                                <i className={`fas ${isCompressingImages ? 'fa-spinner fa-spin' : 'fa-cloud-arrow-up'} text-lg`}></i>
                            </div>

                            <p className="text-xs sm:text-sm font-extrabold text-slate-800 dark:text-slate-100">
                                {isCompressingImages ? (
                                    'Optimizing selected images...'
                                ) : (
                                    <>
                                        Drag & drop new images here, or{' '}
                                        <span className="text-dodger-600 dark:text-dodger-400 underline underline-offset-4">
                                            browse from device
                                        </span>
                                    </>
                                )}
                            </p>

                            <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 max-w-md leading-relaxed">
                                Optional: upload additional images (JPG, PNG, WEBP, GIF) and set any image as thumbnail.
                            </p>

                            <div className="mt-3 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700/80 text-[10px] font-bold text-slate-600 dark:text-slate-300">
                                <i className="fas fa-images text-violet-500"></i>
                                <span>Multiple selection supported</span>
                            </div>
                        </div>

                        {imagesError && (
                            <p className="text-[11px] text-rose-500 font-semibold">
                                {imagesError}
                            </p>
                        )}
                        {Object.keys(mergedErrors)
                            .filter((key) => key.startsWith('images.'))
                            .map((key) => (
                                <p key={key} className="text-[11px] text-rose-500">
                                    {mergedErrors[key]}
                                </p>
                            ))}

                        {previews.length > 0 && (
                            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-1">
                                {previews.map((img, idx) => {
                                    const isMain = primaryImageId === null && newThumbnailIndex === idx;

                                    return (
                                        <div
                                            key={`${img.name}-${idx}`}
                                            className={`group relative rounded-xl overflow-hidden border transition-all bg-slate-100 dark:bg-[#0B1020] ${
                                                isMain
                                                    ? 'border-dodger-500 ring-2 ring-dodger-500/30'
                                                    : 'border-slate-200 dark:border-slate-700/80'
                                            }`}
                                        >
                                            <img
                                                src={img.url}
                                                alt={img.name}
                                                onClick={() => handleSelectNewAsMain(idx)}
                                                className="w-full h-32 object-cover cursor-pointer"
                                            />

                                            <button
                                                type="button"
                                                onClick={() => handleSelectNewAsMain(idx)}
                                                className={`absolute top-2 left-2 px-2 py-0.5 rounded-md text-[10px] font-bold shadow cursor-pointer transition-colors ${
                                                    isMain
                                                        ? 'bg-dodger-500 text-white'
                                                        : 'bg-slate-900/80 text-slate-200 hover:bg-slate-900'
                                                }`}
                                            >
                                                {isMain ? 'Thumbnail' : 'Set Thumb'}
                                            </button>

                                            <button
                                                type="button"
                                                onClick={() => handleRemoveNewImage(idx)}
                                                aria-label={`Remove ${img.name}`}
                                                className="absolute top-2 right-2 w-6 h-6 rounded-lg bg-rose-600/90 hover:bg-rose-600 text-white flex items-center justify-center shadow cursor-pointer transition-colors"
                                            >
                                                <i className="fas fa-xmark text-[10px]"></i>
                                            </button>

                                            <div className="px-2.5 py-1.5 bg-white/95 dark:bg-[#131B2E] border-t border-slate-200/80 dark:border-slate-800 flex items-center justify-between gap-2 text-[10px]">
                                                <span className="truncate font-semibold text-slate-700 dark:text-slate-300">
                                                    {img.name}
                                                </span>
                                                <span className="text-slate-400 shrink-0">
                                                    {img.sizeKb} KB
                                                </span>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        )}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <div>
                            <label className="block font-bold text-slate-700 dark:text-slate-200 mb-1.5">
                                GitHub URL
                            </label>
                            <input
                                type="text"
                                value={github}
                                onChange={(e) => {
                                    setGithub(e.target.value);
                                    if (mergedErrors.github) clearFieldError('github');
                                }}
                                placeholder="https://github.com/..."
                                className={`w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800/60 border text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
                                    mergedErrors.github
                                        ? 'border-rose-500 focus:border-rose-500 focus:ring-rose-500/20'
                                        : 'border-slate-200 dark:border-slate-700/80 focus:border-dodger-500 focus:ring-dodger-500/20'
                                }`}
                            />
                            {mergedErrors.github && (
                                <p className="text-[11px] text-rose-500 font-semibold mt-1">
                                    {mergedErrors.github}
                                </p>
                            )}
                        </div>

                        <div>
                            <label className="block font-bold text-slate-700 dark:text-slate-200 mb-1.5">
                                CodePen URL
                            </label>
                            <input
                                type="text"
                                value={codepen}
                                onChange={(e) => {
                                    setCodepen(e.target.value);
                                    if (mergedErrors.codepen) clearFieldError('codepen');
                                }}
                                placeholder="https://codepen.io/..."
                                className={`w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800/60 border text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
                                    mergedErrors.codepen
                                        ? 'border-rose-500 focus:border-rose-500 focus:ring-rose-500/20'
                                        : 'border-slate-200 dark:border-slate-700/80 focus:border-dodger-500 focus:ring-dodger-500/20'
                                }`}
                            />
                            {mergedErrors.codepen && (
                                <p className="text-[11px] text-rose-500 font-semibold mt-1">
                                    {mergedErrors.codepen}
                                </p>
                            )}
                        </div>

                        <div>
                            <label className="block font-bold text-slate-700 dark:text-slate-200 mb-1.5">
                                Live Demo URL
                            </label>
                            <input
                                type="text"
                                value={liveDemo}
                                onChange={(e) => {
                                    setLiveDemo(e.target.value);
                                    if (mergedErrors.live_demo) clearFieldError('live_demo');
                                }}
                                placeholder="https://..."
                                className={`w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800/60 border text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
                                    mergedErrors.live_demo
                                        ? 'border-rose-500 focus:border-rose-500 focus:ring-rose-500/20'
                                        : 'border-slate-200 dark:border-slate-700/80 focus:border-dodger-500 focus:ring-dodger-500/20'
                                }`}
                            />
                            {mergedErrors.live_demo && (
                                <p className="text-[11px] text-rose-500 font-semibold mt-1">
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

                        <div className="flex flex-col sm:flex-row gap-2 items-stretch sm:items-center">
                            <input
                                type="text"
                                value={skillName}
                                onChange={(e) => {
                                    setSkillName(e.target.value);
                                    if (skillInputError && e.target.value.trim() !== '') {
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
                                className={`flex-1 min-w-0 px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 transition-all ${
                                    skillInputError
                                        ? 'border-rose-500 focus:border-rose-500 focus:ring-rose-500/20'
                                        : 'border-slate-200 dark:border-slate-700/80 focus:border-dodger-500 focus:ring-dodger-500/20'
                                }`}
                            />

                            <div ref={colorMenuRef} className="relative sm:w-56 shrink-0">
                                <button
                                    type="button"
                                    onClick={() => setIsColorMenuOpen((prev) => !prev)}
                                    aria-expanded={isColorMenuOpen}
                                    aria-label="Choose skill badge color"
                                    className="w-full px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-[#0F172A] border border-slate-200 dark:border-slate-700/90 hover:border-dodger-500/70 text-slate-800 dark:text-slate-100 font-semibold flex items-center justify-between gap-2 focus:outline-none focus:border-dodger-500 focus:ring-2 focus:ring-dodger-500/20 transition-all cursor-pointer"
                                >
                                    <span className="flex items-center gap-2 min-w-0">
                                        <span className={`w-4 h-4 rounded-full shrink-0 ring-2 ring-white dark:ring-slate-900 shadow-xs ${selectedColorOption.swatch}`}></span>
                                        <span className="truncate font-bold">{selectedColorOption.label}</span>
                                    </span>
                                    <span className="flex items-center gap-2 shrink-0">
                                        <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded-md max-w-[72px] truncate ${selectedColorOption.value}`}>
                                            {skillName.trim() || 'Preview'}
                                        </span>
                                        <i className={`fas fa-chevron-up text-[10px] text-slate-400 transition-transform duration-150 ${isColorMenuOpen ? 'rotate-180' : ''}`}></i>
                                    </span>
                                </button>

                                {isColorMenuOpen && (
                                    <div className="absolute right-0 bottom-full mb-1.5 w-80 sm:w-[23rem] max-h-60 overflow-y-auto rounded-2xl bg-white dark:bg-[#131B2E] border border-slate-200 dark:border-slate-700/90 shadow-2xl p-2.5 z-50">
                                        <div className="px-1.5 pb-1.5 mb-1.5 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                                            <span>Select Badge Color</span>
                                            <span>{SKILL_COLOR_OPTIONS.length} colors</span>
                                        </div>

                                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
                                            {SKILL_COLOR_OPTIONS.map((opt) => {
                                                const isSelected = opt.value === skillColor;

                                                return (
                                                    <button
                                                        key={opt.label}
                                                        type="button"
                                                        onClick={() => {
                                                            setSkillColor(opt.value);
                                                            setIsColorMenuOpen(false);
                                                        }}
                                                        className={`w-full px-2 py-1.5 rounded-xl flex items-center justify-between gap-1 text-left transition-all cursor-pointer ${
                                                            isSelected
                                                                ? 'bg-dodger-500/10 dark:bg-dodger-500/20 ring-1 ring-dodger-500/40'
                                                                : 'hover:bg-slate-100 dark:hover:bg-slate-800/70'
                                                        }`}
                                                    >
                                                        <span className="flex items-center gap-1.5 min-w-0">
                                                            <span className={`w-3.5 h-3.5 rounded-full shrink-0 ring-1 ring-black/10 dark:ring-white/15 ${opt.swatch}`}></span>
                                                            <span className="font-bold text-[11px] text-slate-800 dark:text-slate-100 truncate">
                                                                {opt.label}
                                                            </span>
                                                        </span>

                                                        <span className={`text-[9px] font-extrabold px-1.5 py-0.5 rounded shrink-0 ${opt.value}`}>
                                                            Aa
                                                        </span>
                                                    </button>
                                                );
                                            })}
                                        </div>
                                    </div>
                                )}
                            </div>

                            <button
                                type="button"
                                onClick={handleAddSkill}
                                className="px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-bold transition-colors cursor-pointer shrink-0"
                            >
                                + Add
                            </button>
                        </div>

                        {skillInputError && (
                            <p className="text-[11px] text-rose-500 font-semibold mt-1">
                                {skillInputError}
                            </p>
                        )}

                        {skills.length > 0 && (
                            <div className="flex flex-wrap gap-1.5 pt-1">
                                {skills.map((skill, idx) => (
                                    <span
                                        key={`${skill.name}-${idx}`}
                                        className={`inline-flex items-center gap-1.5 text-[11px] font-bold px-2.5 py-1 rounded-lg ${sanitizeSkillColor(skill.color)}`}
                                    >
                                        <span>{skill.name}</span>
                                        <button
                                            type="button"
                                            onClick={() => handleRemoveSkill(idx)}
                                            aria-label={`Remove ${skill.name}`}
                                            className="hover:opacity-75 cursor-pointer"
                                        >
                                            <i className="fas fa-xmark text-[10px]"></i>
                                        </button>
                                    </span>
                                ))}
                            </div>
                        )}

                        {mergedErrors.skills && (
                            <p className="text-[11px] text-rose-500 font-semibold mt-1">
                                {mergedErrors.skills}
                            </p>
                        )}
                    </div>

                    <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-slate-100 dark:border-slate-800">
                        <button
                            type="button"
                            onClick={handleClose}
                            disabled={processing || isCompressingImages}
                            className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 font-bold transition-colors cursor-pointer disabled:opacity-50"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={processing || isCompressingImages}
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-tr from-dodger-500 to-violet-600 text-white font-bold shadow-lg shadow-dodger-500/25 hover:opacity-95 transition-all cursor-pointer disabled:opacity-50"
                        >
                            {(processing || isCompressingImages) && <i className="fas fa-spinner fa-spin text-xs"></i>}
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
