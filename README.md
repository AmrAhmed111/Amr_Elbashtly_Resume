# 🚀 Portfolio & Project Management Platform

[![Live Demo](https://img.shields.io/badge/Live_Demo-Visit_Website-0EA5E9?style=for-the-badge&logo=googlechrome&logoColor=white)](https://elbashtly.com)
[![Laravel](https://img.shields.io/badge/Laravel-Full--Stack-FF2D20?style=for-the-badge&logo=laravel&logoColor=white)](https://laravel.com)
[![Inertia.js](https://img.shields.io/badge/Inertia.js-SPA%20Bridge-9553E9?style=for-the-badge)](https://inertiajs.com)
[![React](https://img.shields.io/badge/React-JSX-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-UI%20Styling-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Vite](https://img.shields.io/badge/Vite-Asset%20Bundler-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev)
[![PHPStan](https://img.shields.io/badge/PHPStan-Static%20Analysis-4F5D95?style=for-the-badge)](https://phpstan.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-22C55E?style=for-the-badge)](./LICENSE)
[![Architecture diagram](https://gitdiagram.com/diagram-badge.svg)](https://gitdiagram.com/amrahmed111/amr_elbashtly_resume?utm_source=readme&utm_medium=badge)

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

---

## 🧭 System Architecture Flow

```mermaid
%% Generated by https://gitdiagram.com/amrahmed111/amr_elbashtly_resume
flowchart TD

subgraph group_public_showcase["Public Showcase"]
  node_routes["Web Routes<br/>[web.php]"]
  node_public_home["Public Home<br/>[HomeController.php]"]
  node_public_projects["Public Projects"]
  node_public_contact["Public Contact"]
  node_gallery_preview["Gallery Preview<br/>[web.php]"]
end

subgraph group_admin_workspace["Admin Workspace"]
  node_dashboard_controller["Dashboard Overview"]
  node_manage_projects["Manage Projects"]
  node_manage_categories["Manage Categories"]
  node_dashboard_contacts["Dashboard Contacts"]
  node_settings_controller["Settings Controller"]
  node_dashboard_projects_page["Projects Admin Page<br/>[Index.jsx]"]
  node_dashboard_categories_page["Categories Admin Page<br/>[Index.jsx]"]
  node_dashboard_messages_page["Messages Admin Page<br/>[Index.jsx]"]
  node_admin_layout["Admin Layout<br/>[AdminLayout.jsx]"]
end

subgraph group_auth_validation["Auth and Validation"]
  node_auth_controller["Session Auth"]
  node_login_request["Login Request<br/>[LoginRequest.php]"]
  node_login_page["Login Page<br/>[Login.jsx]"]
  node_contact_request["Contact Request"]
  node_store_project_request["Store Project Request"]
  node_update_project_request["Update Project Request"]
  node_category_request["Category Requests"]
  node_profile_request["Profile Settings Request"]
end

subgraph group_data_media["Data and Media"]
  node_project_model["Project Model<br/>[Project.php]"]
  node_category_model["Category Model<br/>[Category.php]"]
  node_project_image_model["Project Image Model<br/>[ProjectImage.php]"]
  node_contact_model["Contact Model<br/>[Contact.php]"]
  node_user_model["User Model<br/>[User.php]"]
  node_database[("Relational Database<br/>[database.php]")]
  node_webp_converter["WebP Converter"]
  node_public_storage[("Public Disk Storage<br/>[filesystems.php]")]
end

node_visitor(("Visitor"))
node_administrator(("Administrator"))
node_telegram["Telegram API"]

node_visitor -->|"visits public routes"| node_routes
node_routes -->|"dispatches home"| node_public_home
node_routes -->|"dispatches projects"| node_public_projects
node_routes -->|"dispatches contact"| node_public_contact
node_routes -->|"serves gallery"| node_gallery_preview
node_public_home -->|"reads projects"| node_project_model
node_public_home -->|"reads categories"| node_category_model
node_public_projects -->|"reads projects"| node_project_model
node_public_projects -->|"reads categories"| node_category_model
node_public_contact -->|"validates via"| node_contact_request
node_public_contact -->|"creates contact"| node_contact_model
node_public_contact -.->|"notifies via"| node_telegram
node_gallery_preview -->|"reads project images"| node_project_image_model
node_administrator -->|"signs in via"| node_auth_controller
node_auth_controller -->|"authenticates via"| node_login_request
node_auth_controller -->|"renders login"| node_login_page
node_routes -->|"dispatches dashboard"| node_dashboard_controller
node_dashboard_controller -->|"reads projects"| node_project_model
node_dashboard_controller -->|"reads contacts"| node_contact_model
node_manage_projects -->|"validates create via"| node_store_project_request
node_manage_projects -->|"validates update via"| node_update_project_request
node_manage_projects -->|"writes projects"| node_project_model
node_manage_projects -->|"writes project images"| node_project_image_model
node_manage_projects -->|"converts images via"| node_webp_converter
node_manage_projects -->|"stores deletes files"| node_public_storage
node_manage_projects -->|"renders project admin"| node_dashboard_projects_page
node_manage_categories -->|"validates via"| node_category_request
node_manage_categories -->|"writes categories"| node_category_model
node_manage_categories -->|"renders categories"| node_dashboard_categories_page
node_dashboard_contacts -->|"reads contacts"| node_contact_model
node_settings_controller -->|"validates profile via"| node_profile_request
node_settings_controller -->|"updates user"| node_user_model
node_project_model -->|"belongs to"| node_category_model
node_project_model -->|"has many images"| node_project_image_model
node_category_model -->|"has many projects"| node_project_model
node_dashboard_categories_page -->|"uses layout"| node_admin_layout
node_dashboard_messages_page -->|"uses layout"| node_admin_layout
node_webp_converter -.->|"writes webp files"| node_public_storage
node_project_model -.->|"persists to"| node_database

click node_routes "https://github.com/amrahmed111/amr_elbashtly_resume/blob/main/routes/web.php"
click node_public_home "https://github.com/amrahmed111/amr_elbashtly_resume/blob/main/app/Http/Controllers/Design/HomeController.php"
click node_public_projects "https://github.com/amrahmed111/amr_elbashtly_resume/blob/main/app/Http/Controllers/Design/ProjectController.php"
click node_public_contact "https://github.com/amrahmed111/amr_elbashtly_resume/blob/main/app/Http/Controllers/Design/ContactController.php"
click node_gallery_preview "https://github.com/amrahmed111/amr_elbashtly_resume/blob/main/routes/web.php"
click node_dashboard_controller "https://github.com/amrahmed111/amr_elbashtly_resume/blob/main/app/Http/Controllers/Dashboard/DashboardController.php"
click node_manage_projects "https://github.com/amrahmed111/amr_elbashtly_resume/blob/main/app/Http/Controllers/Dashboard/ManageProjectController.php"
click node_manage_categories "https://github.com/amrahmed111/amr_elbashtly_resume/blob/main/app/Http/Controllers/Dashboard/CategoryController.php"
click node_dashboard_contacts "https://github.com/amrahmed111/amr_elbashtly_resume/blob/main/app/Http/Controllers/Dashboard/ContactController.php"
click node_settings_controller "https://github.com/amrahmed111/amr_elbashtly_resume/blob/main/app/Http/Controllers/Dashboard/SettingsController.php"
click node_dashboard_projects_page "https://github.com/amrahmed111/amr_elbashtly_resume/blob/main/resources/js/pages/Dashboard/Projects/Index.jsx"
click node_dashboard_categories_page "https://github.com/amrahmed111/amr_elbashtly_resume/blob/main/resources/js/pages/Dashboard/Categories/Index.jsx"
click node_dashboard_messages_page "https://github.com/amrahmed111/amr_elbashtly_resume/blob/main/resources/js/pages/Dashboard/Messages/Index.jsx"
click node_admin_layout "https://github.com/amrahmed111/amr_elbashtly_resume/blob/main/resources/js/layouts/AdminLayout.jsx"
click node_auth_controller "https://github.com/amrahmed111/amr_elbashtly_resume/blob/main/app/Http/Controllers/Dashboard/Auth/AuthenticatedSessionController.php"
click node_login_request "https://github.com/amrahmed111/amr_elbashtly_resume/blob/main/app/Http/Requests/Auth/LoginRequest.php"
click node_login_page "https://github.com/amrahmed111/amr_elbashtly_resume/blob/main/resources/js/pages/Auth/Login.jsx"
click node_contact_request "https://github.com/amrahmed111/amr_elbashtly_resume/blob/main/app/Http/Requests/Design/StoreContactRequest.php"
click node_store_project_request "https://github.com/amrahmed111/amr_elbashtly_resume/blob/main/app/Http/Requests/Dashboard/StoreProjectRequest.php"
click node_update_project_request "https://github.com/amrahmed111/amr_elbashtly_resume/blob/main/app/Http/Requests/Dashboard/UpdateProjectRequest.php"
click node_category_request "https://github.com/amrahmed111/amr_elbashtly_resume/blob/main/app/Http/Requests/Dashboard/StoreCategoryRequest.php"
click node_profile_request "https://github.com/amrahmed111/amr_elbashtly_resume/blob/main/app/Http/Requests/Dashboard/UpdateProfileSettingsRequest.php"
click node_project_model "https://github.com/amrahmed111/amr_elbashtly_resume/blob/main/app/Models/Project.php"
click node_category_model "https://github.com/amrahmed111/amr_elbashtly_resume/blob/main/app/Models/Category.php"
click node_project_image_model "https://github.com/amrahmed111/amr_elbashtly_resume/blob/main/app/Models/ProjectImage.php"
click node_contact_model "https://github.com/amrahmed111/amr_elbashtly_resume/blob/main/app/Models/Contact.php"
click node_user_model "https://github.com/amrahmed111/amr_elbashtly_resume/blob/main/app/Models/User.php"
click node_database "https://github.com/amrahmed111/amr_elbashtly_resume/blob/main/config/database.php"
click node_webp_converter "https://github.com/amrahmed111/amr_elbashtly_resume/blob/main/app/Services/NativeWebpConverter.php"
click node_public_storage "https://github.com/amrahmed111/amr_elbashtly_resume/blob/main/config/filesystems.php"

classDef toneNeutral fill:#f8fafc,stroke:#334155,stroke-width:1.5px,color:#0f172a
classDef toneBlue fill:#dbeafe,stroke:#2563eb,stroke-width:1.5px,color:#172554
classDef toneAmber fill:#fef3c7,stroke:#d97706,stroke-width:1.5px,color:#78350f
classDef toneMint fill:#dcfce7,stroke:#16a34a,stroke-width:1.5px,color:#14532d
classDef toneRose fill:#ffe4e6,stroke:#e11d48,stroke-width:1.5px,color:#881337
classDef toneIndigo fill:#e0e7ff,stroke:#4f46e5,stroke-width:1.5px,color:#312e81
classDef toneTeal fill:#ccfbf1,stroke:#0f766e,stroke-width:1.5px,color:#134e4a
class node_routes,node_public_home,node_public_projects,node_public_contact,node_gallery_preview toneBlue
class node_dashboard_controller,node_manage_projects,node_manage_categories,node_dashboard_contacts,node_settings_controller,node_dashboard_projects_page,node_dashboard_categories_page,node_dashboard_messages_page,node_admin_layout toneAmber
class node_auth_controller,node_login_request,node_login_page,node_contact_request,node_store_project_request,node_update_project_request,node_category_request,node_profile_request,node_telegram toneMint
class node_project_model,node_category_model,node_project_image_model,node_contact_model,node_user_model,node_database,node_webp_converter,node_public_storage toneRose
class node_visitor,node_administrator toneIndigo
```

---

## 🖼️ Architecture Diagram Preview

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
