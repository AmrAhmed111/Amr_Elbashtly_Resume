# Portfolio & Project Management Platform

A full-stack portfolio and project management web application built with **Laravel**, **Inertia.js**, **TypeScript**, and **Tailwind CSS**, featuring a public showcase gallery, an interactive image previewer with zoom and pan support, a contact inquiry flow, and an authenticated dashboard for managing projects, categories, and media.

## Key Features

- **Public Portfolio Showcase**: Browse featured work and filter projects by category (`Frontend`, `Backend`, `Fullstack`, `Tutorial`).
- **Interactive Gallery & Image Previewer**: Inspect project screenshots in a dedicated preview route with zoom in/out/reset controls, mouse drag panning, pinch-to-zoom support, and direct image download.
- **Project Management Dashboard**: Protected routes (`/admin`, `/manage_projects`) for creating, updating, deleting, and bulk-deleting projects, managing skill tags and color badges, assigning primary thumbnails, and removing obsolete images safely after database commits.
- **Automated WebP Image Conversion**: Converts uploaded images (`JPG`, `JPEG`, `PNG`, `WEBP`, `GIF`) to resized `WEBP` assets stored on the `public` disk via `NativeWebpConverter`.
- **Contact Form Handling**: Validates and stores incoming contact submissions through `ContactController`.
- **Strict Static Analysis & Code Quality**: Enforces formatting, linting, TypeScript type checking, PHPStan static analysis, and automated tests through `composer ci:check`.

## Tech Stack

- **Backend**: PHP, Laravel, Eloquent ORM, Form Requests, Laravel Pint, PHPStan
- **Frontend**: Inertia.js, TypeScript, Tailwind CSS
- **Database & Storage**: Relational database with Eloquent migrations, factories, seeders, and Laravel `public` storage disk
- **Tooling & QA**: Composer, npm, `vp check`, `tsc --noEmit`, PHPUnit / Pest (`php artisan test`)

## Project Structure

```text
├── app/
│   ├── Http/
│   │   ├── Controllers/
│   │   │   ├── Dashboard/       # Authentication & project CRUD management
│   │   │   └── Design/          # Home, projects listing, and contact endpoints
│   │   └── Requests/
│   │       └── Dashboard/       # Validation & sanitization rules (e.g., UpdateProjectRequest)
│   ├── Models/                  # Project, ProjectImage, Category, Contact, User
│   └── Services/                # NativeWebpConverter for WebP image processing
├── database/
│   ├── factories/               # Model factories for testing & seeding
│   ├── migrations/              # Database schema definitions
│   └── seeders/                 # Initial categories and sample projects
├── resources/                   # Frontend pages, components, and styles
├── routes/
│   └── web.php                  # Web, gallery preview, auth, and dashboard routes
└── tests/                       # Feature and unit test suites
