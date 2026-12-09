# 🚀 Portfolio & Project Management Platform

[![Live Demo](https://img.shields.io/badge/Live_Demo-Visit_Website-0EA5E9?style=for-the-badge&logo=googlechrome&logoColor=white)](https://elbashtly.com)
[![Laravel](https://img.shields.io/badge/Laravel-Full--Stack-FF2D20?style=for-the-badge&logo=laravel&logoColor=white)](https://laravel.com)
[![Inertia.js](https://img.shields.io/badge/Inertia.js-SPA%20Bridge-9553E9?style=for-the-badge)](https://inertiajs.com)
[![React](https://img.shields.io/badge/React-JSX-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-UI%20Styling-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Vite](https://img.shields.io/badge/Vite-Asset%20Bundler-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev)
[![PHPStan](https://img.shields.io/badge/PHPStan-Static%20Analysis-4F5D95?style=for-the-badge)](https://phpstan.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-22C55E?style=for-the-badge)](./LICENSE)

A production-minded full-stack portfolio and project management web application engineered with **Laravel**, **Inertia.js**, **React (JSX)**, **Tailwind CSS**, and **Vite**. The platform pairs a public-facing portfolio and interactive media showcase with a protected management workspace for maintaining projects, categories, and visual assets cleanly and reliably.

🔗 **Live Website:** [https://elbashtly.com](https://elbashtly.com)

---

## ✨ Key Features & Capabilities

### 🌐 Public Portfolio & Showcase Experience

- **Dynamic Project Discovery**: Visitors can explore featured projects and filter the portfolio across categories (`Frontend`, `Backend`, `Fullstack`, `Tutorial`) with smooth, modern UI transitions.
- **Interactive Image Previewer**: Each gallery item opens in a dedicated preview experience equipped with zoom-in, zoom-out, and reset controls, smooth mouse-drag panning, touch pinch-to-zoom support, and one-click image downloading.
- **Contact & Inquiry Workflow**: Includes structured validation and database persistence so visitors can reach out reliably while keeping incoming submissions organized.

### 🛠️ Project & Media Management Workspace

- **Full CRUD & Bulk Operations**: Authenticated administrators can create, update, delete, and bulk-delete projects through dedicated controller actions and strict Form Request validation/sanitization.
- **Rich Project Metadata**: Supports organizing projects by category, attaching skill/technology tags with customizable visual badges, and selecting a primary cover image for each project.
- **Transactional Media Lifecycle**: File deletions are coordinated safely after database commits so orphaned or removed media files are cleaned up without risking inconsistent database state.

### 🖼️ Automated Image Processing (`NativeWebpConverter`)

- **Standardized WebP Pipeline**: Uploaded images (`JPG`, `JPEG`, `PNG`, `WEBP`, `GIF`) are processed and converted into optimized `WEBP` files stored on Laravel's `public` disk, improving load performance and storage consistency across the application.

### 🛡️ Engineering Quality & CI Pipeline

- **Enforced Code Standards**: Every commit and pull request can be verified end-to-end using `composer ci:check`, combining frontend formatting/linting, Laravel Pint style rules, PHPStan static analysis, and automated test suites.

---

## 🧱 Tech Stack

| Layer                 | Technologies & Tools                                                 |
| :-------------------- | :------------------------------------------------------------------- |
| **Backend**           | PHP, Laravel, Eloquent ORM, Form Requests, Database Transactions     |
| **Frontend**          | Inertia.js, React (JSX), JavaScript, Tailwind CSS, Vite              |
| **Media & Storage**   | Custom `NativeWebpConverter`, Laravel Filesystem (`public` disk)     |
| **Database**          | Relational Database, Migrations, Seeders, Model Factories            |
| **Code Quality & QA** | Composer, npm, `vp check`, Laravel Pint, PHPStan, `php artisan test` |

---

## 📂 Project Architecture

```text
├── app/
│   ├── Http/
│   │   ├── Controllers/     # Request orchestration for public showcase, auth, and project management
│   │   └── Requests/        # Validation and input normalization rules
│   ├── Models/              # Eloquent models and relationships (Project, ProjectImage, Category, Contact, User)
│   └── Services/            # Core domain services including NativeWebpConverter
├── bootstrap/               # Application bootstrapping and configuration setup
├── config/                  # Laravel and package configuration files
├── database/
│   ├── factories/           # Test and seeding factories
│   ├── migrations/          # Schema definitions and updates
│   └── seeders/             # Initial categories and sample records
├── public/                  # Public web entry point and compiled/linked assets
├── resources/               # Frontend application code, UI views, and styling
├── routes/                  # Application route definitions
└── tests/                   # Automated feature and unit tests
```

[![Architecture diagram of amrahmed111/amr_elbashtly_resume](https://gitdiagram.com/amrahmed111/amr_elbashtly_resume/diagram.png)](https://gitdiagram.com/amrahmed111/amr_elbashtly_resume?utm_source=readme&utm_medium=picture)

---

## ⚙️ How to Download & Run Locally

Follow these steps in order to set up and run the project on your local machine.

### Prerequisites

Make sure you have the following installed before starting:

- **PHP** & **Composer**
- **Node.js** & **npm**
- A supported relational **Database** (such as MySQL, PostgreSQL, or SQLite, matching your `.env` setup)

### Step-by-Step Setup

1. **Download / Clone the Repository**

    ```bash
    git clone [https://github.com/AmrAhmed111/Amr_Elbashtly_Resume.git](https://github.com/AmrAhmed111/Amr_Elbashtly_Resume.git)
    cd Amr_Elbashtly_Resume
    ```

    _(Alternatively, download the ZIP archive from GitHub, extract it, and open your terminal inside the project folder.)_

2. **Install Backend & Frontend Dependencies**

    ```bash
    composer install
    npm install
    ```

3. **Create & Configure the Environment File**

    ```bash
    cp .env.example .env
    php artisan key:generate
    ```

    Open `.env` and configure your `APP_URL` and database connection settings (`DB_CONNECTION`, `DB_HOST`, `DB_PORT`, `DB_DATABASE`, `DB_USERNAME`, `DB_PASSWORD`).

4. **Prepare the Database & Storage Symlink**

    ```bash
    php artisan migrate --seed
    php artisan storage:link
    ```

- `php artisan migrate --seed` creates the database tables and populates initial categories and sample data.
- `php artisan storage:link` links `storage/app/public` to `public/storage` so uploaded/converted images are publicly accessible.

5. **Run the Application (Backend & Frontend)**

    Start the Laravel development server in one terminal:

    ```bash
    php artisan serve
    ```

    And start the **Vite** frontend development server in a second terminal:

    ```bash
    npm run dev
    ```

    Once both are running, open the `APP_URL` shown in your terminal (typically `http://127.0.0.1:8000`).

---

## 🧪 Running Quality & CI Checks

Before pushing changes or opening a pull request, run the full verification suite:

```bash
composer ci:check
```

This command runs all checks sequentially:

1. **Frontend Formatting & Lint**: `npm run check` (`vp check`)
2. **PHP Code Style**: `pint --parallel --test`
3. **PHP Static Analysis**: `phpstan analyse`
4. **Automated Tests**: `php artisan test`

---

## 📄 License

This project is licensed under the **MIT License** — see the [LICENSE](./LICENSE) file for full details.
