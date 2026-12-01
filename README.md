# Studio Pointe Apartments

Web application and property management portal for **Studio Pointe Apartments** (`915 N Wilton Place, Los Angeles, CA 90038`), built with **Laravel 13** and **React 19** (Vite + Tailwind CSS v4).

---

## Tech Stack

### Backend
- **PHP** `^8.3`
- **Laravel Framework** `^13.17`
- **Database**: SQLite (default via `.env.example`; configurable for MySQL/PostgreSQL)
- **Testing & Code Style**: PHPUnit `^12.5`, Laravel Pint `^1.27`

### Frontend
- **React** `^19.3` & **React Router DOM** `^7.18`
- **Vite** `^8.0` with `laravel-vite-plugin` `^3.1`
- **Tailwind CSS** `^4.3` (`@tailwindcss/vite`)
- **UI & Visualization**: Lucide React, React Icons, Framer Motion / Motion, Recharts
- **Mapping**: Leaflet `^1.9` (OpenStreetMap tiles)
- **Rich Text Editor**: TipTap `^3.35`
- **HTTP Client**: Axios `^1.21`

---

## Features

### Public Website (SPA)
- **Property Showcase**: Home (`/`), About (`/about`), Photo Gallery (`/gallery`), and Contact (`/contact`) pages.
- **Interactive Neighborhood Map (`/neighborhood`)**: Leaflet-powered map with category filtering across destinations (Culture & Dining, Shopping Centers, Parks & Recreation, Subway & Transit, Schools & Colleges, Hospitals, Military Bases, and Airports).
- **Community Blog (`/blog`, `/blog/:slug`)**: Public articles with view tracking, authenticated likes and comments, and automatic publishing of scheduled posts when `scheduled_at` is reached.
- **Contact & Tour Inquiries**: Rate-limited inquiry submission (`POST /api/inquiries`) that persists records, logs email history, and dispatches notifications to active recipients.
- **User Accounts (`/login`, `/register`)**: Session-based registration and login for resident/visitor blog interactions.

### Admin Portal (`/admin`)
- **Authentication & Security**: Dedicated admin login (`/admin/login`) and password management (`/admin/change-password`) protected by `auth` and `admin` middleware.
- **Analytics Dashboard (`/admin/dashboard`)**: Overview of blog statuses (published, scheduled, draft), engagement totals (views, likes, comments), unread inquiries, user counts, 7-day engagement trend charts, and category breakdowns.
- **Blog Management (`/admin/blogs`)**: Create, edit, schedule, and delete blog posts using the TipTap rich-text editor.
- **Email History (`/admin/emails`)**: View inbound inquiries, track delivery status, mark messages as read, and resend failed/logged notifications.
- **Recipient Management (`/admin/email-recipients`)**: Add, edit, toggle active status, and remove notification recipients.

---

## Project Structure

```text
├── app/
│   ├── Console/Commands/       # Custom Artisan commands (e.g., neighborhood:setup)
│   ├── Http/Controllers/       # Public, Auth, and Admin API controllers
│   ├── Http/Middleware/        # Custom middleware (e.g., admin guard)
│   └── Models/                 # Eloquent models (Blog, Property, Inquiry, EmailHistory, etc.)
├── database/
│   ├── migrations/             # Schema definitions
│   └── seeders/                # AdminUserSeeder, PropertySeeder, EmailRecipientSeeder
├── resources/
│   ├── css/                    # Tailwind CSS entry
│   ├── js/
│   │   ├── admin/              # Admin dashboard & management React views
│   │   ├── components/         # Shared UI & RichTextEditor components
│   │   ├── context/            # AuthContext
│   │   ├── pages/              # Public SPA pages
│   │   ├── services/           # Axios API wrapper
│   │   └── app.jsx             # React Router entrypoint
│   └── views/app.blade.php     # SPA root template
├── routes/web.php              # API routes (/api/*, /api/admin/*) & SPA fallback
└── tests/                      # PHPUnit Feature & Unit tests
```

---

## Getting Started

### Prerequisites
- **PHP** >= 8.3 (with SQLite/PDO extensions enabled)
- **Composer**
- **Node.js** & **npm**

### Quick Setup

Run the built-in Composer setup script:

```bash
composer run setup
```

This installs PHP dependencies, creates `.env` from `.env.example` if missing, generates an application key, runs database migrations, installs npm packages, and builds frontend assets.

### Manual Setup

1. **Install dependencies**
   ```bash
   composer install
   npm install
   ```

2. **Configure environment**
   ```bash
   cp .env.example .env
   php artisan key:generate
   ```
   Review `.env` for database, mail (`MAIL_MAILER`, `MAIL_FROM_ADDRESS`, etc.), and optional map tile settings (`VITE_MAP_TILE_URL`, `VITE_MAP_TILE_ATTRIBUTION`).

3. **Run database migrations**
   If using SQLite, ensure `database/database.sqlite` exists, then run:
   ```bash
   php artisan migrate
   ```

4. **Seed initial data (optional)**
   ```bash
   php artisan db:seed --class=AdminUserSeeder
   php artisan db:seed --class=PropertySeeder
   php artisan db:seed --class=EmailRecipientSeeder
   ```
   > **Security Note:** `AdminUserSeeder` creates a default admin account (`admin@Studio-Pointe.com` / `password`). Change this password immediately via `/admin/change-password` in any shared or production environment.

5. **Link storage (for uploaded media)**
   ```bash
   php artisan storage:link
   ```

6. **Build frontend assets**
   ```bash
   npm run build
   ```

---

## Running Locally

Start the Laravel development environment:

```bash
composer run dev
```

Or run the backend and Vite dev server separately:

```bash
php artisan serve
npm run dev
```

---

## Testing & Code Formatting

Run the PHPUnit test suite:

```bash
composer test
```

Format PHP code with Laravel Pint:

```bash
vendor/bin/pint
```

---

## API Overview

All application routes are defined in [`routes/web.php`](routes/web.php):

- **User Auth (`/api/auth`)**: `POST /register`, `POST /login`, `GET /me`, `POST /logout`
- **Public API (`/api`)**:
  - `GET /properties`
  - `GET /blogs`, `GET /blogs/{slug}`
  - `POST /blogs/{slug}/view`, `GET /blogs/{slug}/comments`
  - `POST /blogs/{slug}/like`, `POST /blogs/{slug}/comments` *(authenticated)*
  - `POST /inquiries` *(throttled: 5 requests/minute)*
- **Admin API (`/api/admin`)** *(requires `auth` + `admin`)*:
  - `POST /login` *(guest)*, `GET /me`, `POST /logout`, `POST /change-password`
  - `GET /dashboard-stats`
  - `GET|POST /blogs`, `GET|POST|DELETE /blogs/{blog}`
  - `GET /email-history`, `PATCH /email-history/{email}/read`, `POST /email-history/{email}/resend`
  - `GET|POST /email-recipients`, `PUT|DELETE /email-recipients/{recipient}`, `PATCH /email-recipients/{recipient}/toggle`

---

## License

This project uses the Laravel framework, which is open-sourced software licensed under the [MIT license](https://opensource.org/licenses/MIT).
