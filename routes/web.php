<?php

use App\Http\Controllers\Dashboard\Auth\AuthenticatedSessionController;
use App\Http\Controllers\Dashboard\CategoryController;
use App\Http\Controllers\Dashboard\ContactController as DashboardContactController;
use App\Http\Controllers\Dashboard\DashboardController;
use App\Http\Controllers\Dashboard\ManageProjectController;
use App\Http\Controllers\Dashboard\SettingsController;
use App\Http\Controllers\Design\ContactController;
use App\Http\Controllers\Design\HomeController;
use App\Http\Controllers\Design\ProjectController as DesignProjectController;
use App\Models\Project;
use App\Models\ProjectImage;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

// Design / Portfolio
Route::get('/', [HomeController::class, 'index'])->name('home');
Route::get('/projects', [DesignProjectController::class, 'index'])->name('projects.index');

// Public contact submission with rate limiting against spam
Route::post('/contact', [ContactController::class, 'store'])
    ->middleware('throttle:6,1')
    ->name('contact.store');

Route::get('/projects/{project}/gallery/{image}', function (Project $project, ProjectImage $image) {
    abort_unless($image->project_id === $project->id, 404);

    $resolveUrl = function (?string $path): ?string {
        if (! $path) {
            return null;
        }
        $trimmed = trim($path);
        if ($trimmed === '') {
            return null;
        }
        if (str_starts_with($trimmed, 'https://') || str_starts_with($trimmed, 'http://')) {
            return $trimmed;
        }
        $normalized = ltrim($trimmed, '/');
        if (str_starts_with($normalized, 'storage/')) {
            return '/'.$normalized;
        }

        return '/storage/'.$normalized;
    };

    /** @var string|null $rawImagePath */
    $rawImagePath = $image->image_path;
    $imageUrl = $resolveUrl($rawImagePath);
    abort_if(! $imageUrl, 404);

    /** @var ProjectImage|null $primaryImage */
    $primaryImage = $project->images->firstWhere('is_primary', true) ?? $project->images->first();
    /** @var string|null $faviconCandidate */
    $faviconCandidate = $project->getAttribute('favicon') ?? ($primaryImage->image_path ?? $rawImagePath);
    $faviconUrl = $resolveUrl($faviconCandidate);

    $filename = basename(parse_url($imageUrl, PHP_URL_PATH) ?: 'project-image.webp');
    $title = e($project->title);
    $safeImageUrl = e($imageUrl);
    $safeFaviconUrl = e($faviconUrl);
    $safeFilename = e($filename);

    $html = <<<HTML
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
    <title>{$title} — Preview</title>
    <link rel="icon" href="{$safeFaviconUrl}">
    <style>
        * { box-sizing: border-box; margin: 0; padding: 0; }
        html, body {
            width: 100%;
            height: 100%;
            background: #0b0f19;
            overflow: hidden;
            font-family: system-ui, -apple-system, sans-serif;
        }
        .scroll-area {
            width: 100%;
            height: 100%;
            overflow: auto;
            -webkit-overflow-scrolling: touch;
            touch-action: pan-x pan-y;
            display: flex;
            padding: 74px 24px 24px;
            cursor: grab;
        }
        .scroll-area.is-dragging {
            cursor: grabbing;
            user-select: none;
        }
        .canvas-box {
            margin: auto;
            display: flex;
            align-items: center;
            justify-content: center;
            flex-shrink: 0;
        }
        img {
            display: block;
            object-fit: contain;
            border-radius: 14px;
            box-shadow: 0 25px 60px rgba(0, 0, 0, 0.55);
            user-select: none;
            -webkit-user-drag: none;
        }
        .toolbar {
            position: fixed;
            top: 18px;
            right: 18px;
            display: flex;
            align-items: center;
            gap: 8px;
            z-index: 20;
            max-width: calc(100vw - 36px);
        }
        .zoom-group {
            display: inline-flex;
            align-items: center;
            gap: 4px;
            padding: 4px 6px;
            border-radius: 12px;
            background: rgba(19, 27, 46, 0.92);
            border: 1px solid rgba(148, 163, 184, 0.25);
            backdrop-filter: blur(8px);
        }
        .zoom-btn {
            height: 30px;
            min-width: 30px;
            padding: 0 8px;
            border: none;
            border-radius: 8px;
            background: transparent;
            color: #f8fafc;
            font-size: 12px;
            font-weight: 700;
            cursor: pointer;
            transition: background 0.15s ease;
        }
        .zoom-btn:hover:not(:disabled) {
            background: rgba(148, 163, 184, 0.18);
        }
        .zoom-btn:disabled {
            opacity: 0.4;
            cursor: not-allowed;
        }
        .zoom-label {
            min-width: 44px;
            text-align: center;
            color: #cbd5e1;
            font-size: 11px;
            font-weight: 700;
        }
        .download-btn {
            padding: 10px 16px;
            border-radius: 12px;
            background: rgba(19, 27, 46, 0.92);
            color: #f8fafc;
            border: 1px solid rgba(148, 163, 184, 0.25);
            text-decoration: none;
            font-size: 12px;
            font-weight: 700;
            white-space: nowrap;
            backdrop-filter: blur(8px);
            transition: background 0.2s ease, transform 0.2s ease;
        }
        .download-btn:hover {
            background: #2563eb;
            transform: translateY(-1px);
        }

        @media (max-width: 639px) {
            .scroll-area {
                padding: 66px 12px 16px;
            }
            img {
                border-radius: 10px;
            }
            .toolbar {
                top: 12px;
                right: 12px;
                left: 12px;
                max-width: none;
                justify-content: space-between;
                gap: 6px;
            }
            .zoom-group {
                padding: 3px 4px;
                gap: 2px;
            }
            .zoom-btn {
                height: 28px;
                min-width: 28px;
                padding: 0 6px;
                font-size: 12px;
            }
            .zoom-label {
                min-width: 38px;
                font-size: 10px;
            }
            .download-btn {
                padding: 8px 11px;
                font-size: 11px;
                border-radius: 10px;
            }
        }
    </style>
</head>
<body>
    <div class="toolbar">
        <div class="zoom-group">
            <button type="button" id="zoomOutBtn" class="zoom-btn" aria-label="Zoom out">−</button>
            <button type="button" id="zoomResetBtn" class="zoom-btn" title="Reset zoom"><span id="zoomLabel" class="zoom-label">100%</span></button>
            <button type="button" id="zoomInBtn" class="zoom-btn" aria-label="Zoom in">+</button>
        </div>
        <a class="download-btn" href="{$safeImageUrl}" download="{$safeFilename}">Download Image</a>
    </div>

    <div id="scrollArea" class="scroll-area">
        <div class="canvas-box">
            <img id="previewImg" src="{$safeImageUrl}" alt="{$title}">
        </div>
    </div>

    <script>
        (function () {
            const scrollArea = document.getElementById('scrollArea');
            const img = document.getElementById('previewImg');
            const zoomInBtn = document.getElementById('zoomInBtn');
            const zoomOutBtn = document.getElementById('zoomOutBtn');
            const zoomResetBtn = document.getElementById('zoomResetBtn');
            const zoomLabel = document.getElementById('zoomLabel');

            const MIN_ZOOM = 0.5;
            const MAX_ZOOM = 10;
            const STEP = 0.25;

            let scale = 1;
            let baseWidth = 0;
            let baseHeight = 0;

            let isDragging = false;
            let startX = 0;
            let startY = 0;
            let startScrollLeft = 0;
            let startScrollTop = 0;

            let pinchStartDistance = 0;
            let pinchStartScale = 1;
            let pinchCenterX = null;
            let pinchCenterY = null;

            function isMobileViewport() {
                return window.innerWidth < 640;
            }

            function computeBaseSize() {
                if (!img.naturalWidth || !img.naturalHeight) return;

                const padX = isMobileViewport() ? 24 : 48;
                const padY = isMobileViewport() ? 82 : 96;
                const availWidth = Math.max(160, scrollArea.clientWidth - padX);
                const availHeight = Math.max(160, scrollArea.clientHeight - padY);
                const ratio = Math.min(availWidth / img.naturalWidth, availHeight / img.naturalHeight, 1);

                baseWidth = Math.max(1, Math.round(img.naturalWidth * ratio));
                baseHeight = Math.max(1, Math.round(img.naturalHeight * ratio));
            }

            function applyZoom(nextScale, anchorClientX = null, anchorClientY = null) {
                const prevScale = scale;
                scale = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, Number(nextScale.toFixed(2))));

                if (!baseWidth || !baseHeight) {
                    computeBaseSize();
                }

                const rect = scrollArea.getBoundingClientRect();
                const focusX = anchorClientX !== null ? (anchorClientX - rect.left) : (scrollArea.clientWidth / 2);
                const focusY = anchorClientY !== null ? (anchorClientY - rect.top) : (scrollArea.clientHeight / 2);

                const prevWidth = baseWidth * prevScale;
                const prevHeight = baseHeight * prevScale;
                const relX = prevWidth > 0 ? (scrollArea.scrollLeft + focusX) / prevWidth : 0.5;
                const relY = prevHeight > 0 ? (scrollArea.scrollTop + focusY) / prevHeight : 0.5;

                const nextWidth = Math.max(1, Math.round(baseWidth * scale));
                const nextHeight = Math.max(1, Math.round(baseHeight * scale));

                img.style.width = nextWidth + 'px';
                img.style.height = nextHeight + 'px';
                img.style.maxWidth = 'none';
                img.style.maxHeight = 'none';

                zoomLabel.textContent = Math.round(scale * 100) + '%';
                zoomOutBtn.disabled = scale <= MIN_ZOOM;
                zoomInBtn.disabled = scale >= MAX_ZOOM;

                requestAnimationFrame(() => {
                    scrollArea.scrollLeft = Math.max(0, relX * nextWidth - focusX);
                    scrollArea.scrollTop = Math.max(0, relY * nextHeight - focusY);
                });
            }

            function getTouchDistance(t1, t2) {
                const dx = t1.clientX - t2.clientX;
                const dy = t1.clientY - t2.clientY;
                return Math.hypot(dx, dy);
            }

            img.addEventListener('load', function () {
                computeBaseSize();
                applyZoom(1);
            });

            if (img.complete) {
                computeBaseSize();
                applyZoom(1);
            }

            window.addEventListener('resize', function () {
                computeBaseSize();
                applyZoom(scale);
            });

            zoomInBtn.addEventListener('click', function () {
                applyZoom(scale + STEP);
            });

            zoomOutBtn.addEventListener('click', function () {
                applyZoom(scale - STEP);
            });

            zoomResetBtn.addEventListener('click', function () {
                applyZoom(1);
            });

            scrollArea.addEventListener('wheel', function (e) {
                e.preventDefault();
                applyZoom(e.deltaY < 0 ? scale + STEP : scale - STEP, e.clientX, e.clientY);
            }, { passive: false });

            scrollArea.addEventListener('mousedown', function (e) {
                if (e.button !== 0) return;
                if (e.target.closest('.toolbar')) return;

                isDragging = true;
                startX = e.clientX;
                startY = e.clientY;
                startScrollLeft = scrollArea.scrollLeft;
                startScrollTop = scrollArea.scrollTop;
                scrollArea.classList.add('is-dragging');
            });

            window.addEventListener('mousemove', function (e) {
                if (!isDragging) return;
                const dx = e.clientX - startX;
                const dy = e.clientY - startY;
                scrollArea.scrollLeft = startScrollLeft - dx;
                scrollArea.scrollTop = startScrollTop - dy;
            });

            window.addEventListener('mouseup', function () {
                if (!isDragging) return;
                isDragging = false;
                scrollArea.classList.remove('is-dragging');
            });

            scrollArea.addEventListener('touchstart', function (e) {
                if (e.target.closest('.toolbar')) return;

                if (e.touches.length === 2) {
                    pinchStartDistance = getTouchDistance(e.touches[0], e.touches[1]);
                    pinchStartScale = scale;
                    pinchCenterX = (e.touches[0].clientX + e.touches[1].clientX) / 2;
                    pinchCenterY = (e.touches[0].clientY + e.touches[1].clientY) / 2;
                }
            }, { passive: true });

            scrollArea.addEventListener('touchmove', function (e) {
                if (e.touches.length === 2 && pinchStartDistance > 0) {
                    e.preventDefault();
                    const currentDistance = getTouchDistance(e.touches[0], e.touches[1]);
                    const nextScale = pinchStartScale * (currentDistance / pinchStartDistance);
                    applyZoom(nextScale, pinchCenterX, pinchCenterY);
                }
            }, { passive: false });

            scrollArea.addEventListener('touchend', function (e) {
                if (e.touches.length < 2) {
                    pinchStartDistance = 0;
                    pinchCenterX = null;
                    pinchCenterY = null;
                }
            });
        })();
    </script>
</body>
</html>
HTML;

    return response($html, 200, ['Content-Type' => 'text/html; charset=UTF-8']);
})->name('projects.gallery.preview');

// Auth
Route::middleware('guest')->group(function () {
    Route::get('/login', [AuthenticatedSessionController::class, 'create'])->name('login');
    Route::post('/login', [AuthenticatedSessionController::class, 'store']);
});

Route::post('/logout', [AuthenticatedSessionController::class, 'destroy'])
    ->middleware('auth')
    ->name('logout');

// Dashboard
Route::middleware(['auth'])->group(function () {
    // Route::get('/admin', function () {
    //     return Inertia::render('Dashboard/admin');
    // })->name('admin.dashboard');
    Route::get('/admin', [DashboardController::class, 'index'])->name('admin.dashboard');

    // Manage Project
    Route::get('/manage_projects', [ManageProjectController::class, 'index'])
        ->name('manage_projects.index');
    Route::post('/manage_projects', [ManageProjectController::class, 'store'])->name('manage_projects.store');
    Route::put('/manage_projects/{project}', [ManageProjectController::class, 'update'])
        ->name('manage_projects.update');
    Route::delete('/manage_projects/bulk-delete', [ManageProjectController::class, 'bulkDestroy'])
        ->name('manage_projects.bulk_destroy');
    Route::delete('/manage_projects/{project}', [ManageProjectController::class, 'destroy'])
        ->name('manage_projects.destroy');

    // Manage Categories
    Route::get('/categories', [CategoryController::class, 'index'])
        ->name('categories.index');
    Route::post('/categories', [CategoryController::class, 'store'])
        ->name('categories.store');
    Route::put('/categories/{category}', [CategoryController::class, 'update'])
        ->name('categories.update');
    Route::get('/categories/{category}/projects', [CategoryController::class, 'projects'])
        ->whereNumber('category')
        ->name('categories.projects');
    Route::delete('/categories/bulk-delete', [CategoryController::class, 'bulkDestroy'])
        ->name('categories.bulk_destroy');
    Route::delete('/categories/{category}', [CategoryController::class, 'destroy'])
        ->name('categories.destroy');

    // Manage Messages
    Route::get('/messages', [DashboardContactController::class, 'index'])
        ->name('messages.index');
    Route::patch('/messages/{message}/read', [DashboardContactController::class, 'markAsRead'])
        ->whereNumber('message')
        ->name('messages.read');
    Route::patch('/messages/bulk-read', [DashboardContactController::class, 'bulkMarkAsRead'])
        ->name('messages.bulk-read');
    Route::delete('/messages/bulk-delete', [DashboardContactController::class, 'bulkDestroy'])
        ->name('messages.bulk-delete');
    Route::delete('/messages/{message}', [DashboardContactController::class, 'destroy'])
        ->whereNumber('message')
        ->name('messages.destroy');
});

// Settings
Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('/settings', [SettingsController::class, 'index'])->name('settings.index');

    Route::middleware('throttle:20,1')->group(function () {
        Route::patch('/settings/profile', [SettingsController::class, 'updateProfile'])->name('settings.profile.update');
        Route::put('/settings/password', [SettingsController::class, 'updatePassword'])->name('settings.password.update');
    });
});
