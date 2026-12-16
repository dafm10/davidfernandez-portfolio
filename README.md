# David Fernández — Professional Portfolio

Bilingual professional portfolio and technical case study platform built with Astro, TypeScript, React, and Tailwind CSS, backed by a lightweight PHP contact API.

The website presents my experience as a Full Stack Developer, eCommerce & Shopify Specialist, and IT Solutions Consultant. It combines real-world business projects, technical skills, professional experience, and downloadable resumes in a fast, accessible, and maintainable web experience.

**Live website:** [davidfernandez.si](https://davidfernandez.si/) · [English](https://davidfernandez.si/) · [Español](https://davidfernandez.si/es/)

## Highlights

- Static-first architecture with Astro and React for interactive components.
- English and Spanish content, navigation, and localized routes.
- Reusable design system with shared UI components, typography, colors, and layout tokens.
- Project catalog with filtering, featured projects, and detailed case studies.
- Professional experience, technical skills, and PDF resume previews and downloads.
- Responsive layouts and optimized image assets.
- Page-specific SEO metadata, canonical URLs, language alternatives, social sharing metadata, robots.txt, and XML sitemap.
- Bilingual contact form with client-side and server-side validation, Cloudflare Turnstile, and SMTP delivery.
- Production deployment on Hostinger, with private backend files kept outside the public document root.

## Lighthouse results

Production audits reported on December 16, 2026:

| Category       | Mobile | Desktop |
| -------------- | -----: | ------: |
| Performance    |    100 |     100 |
| Accessibility  |    100 |     100 |
| Best Practices |    100 |     100 |
| SEO            |    100 |     100 |

These are Lighthouse audit results for the tested page and environment, not permanent guarantees or certification of full accessibility compliance.

## Featured projects

| Project              | Description                                                                   | Website                                                 |
| -------------------- | ----------------------------------------------------------------------------- | ------------------------------------------------------- |
| Frikitec Perú        | eCommerce platform and business automation                                    | [frikitecperu.com](https://www.frikitecperu.com/)       |
| BoostWeb Perú        | Digital services website and lead generation                                  | [boostwebperu.com](https://boostwebperu.com/)           |
| Pollos Beraca        | Digital catalog and WhatsApp ordering experience                              | [pollosberacacr.com](https://pollosberacacr.com/)       |
| Esencia — COGOP Perú | Information, registration, administration, and attendance management platform | [esencia.cogopperu.com](https://esencia.cogopperu.com/) |

The technologies described in individual case studies belong to those projects; they are not necessarily dependencies of this portfolio.

## Technology stack

### Frontend and build tooling

| Package                                              | Installed version |
| ---------------------------------------------------- | ----------------- |
| Astro (`astro`)                                      | 7.5.1             |
| React (`react`, `react-dom`)                         | 19.3.1            |
| TypeScript (`typescript`)                            | 6.0.3             |
| Tailwind CSS (`tailwindcss`)                         | 4.3.5             |
| Tailwind CSS Vite plugin (`@tailwindcss/vite`)       | 4.3.5             |
| Astro React integration (`@astrojs/react`)           | 7.1.10            |
| Astro MDX integration (`@astrojs/mdx`)               | 8.2.0             |
| Astro Sitemap integration (`@astrojs/sitemap`)       | 3.7.8             |
| Astro Markdown package (`@astrojs/markdown-satteri`) | 0.5.0             |
| React type definitions (`@types/react`)              | 19.3.3            |
| React DOM type definitions (`@types/react-dom`)      | 19.3.0            |

Vite powers the development and build workflow through Astro. TypeScript uses Astro's strict configuration and path aliases.

### UI, typography, and icons

| Package                                    | Installed version |
| ------------------------------------------ | ----------------- |
| `astro-icon`                               | 1.2.0             |
| `@lucide/astro`                            | 1.84.0            |
| `lucide-react`                             | 1.84.0            |
| `@iconify-json/devicon`                    | 1.2.87            |
| `@iconify-json/devicon-plain`              | 1.2.78            |
| `@iconify-json/mdi`                        | 1.2.3             |
| `@iconify-json/simple-icons` (development) | 1.2.107           |
| `@fontsource-variable/inter`               | 5.3.0             |
| `@fontsource-variable/jetbrains-mono`      | 5.3.0             |
| `@fontsource-variable/space-grotesk`       | 5.3.0             |

The interface uses locally packaged variable fonts, reusable components, and technology and interface icons.

### Backend

| Technology                        | Version / purpose                                |
| --------------------------------- | ------------------------------------------------ |
| PHP                               | >= 8.3; contact API                              |
| Composer                          | PHP dependency management and PSR-4 autoloading  |
| PHPMailer (`phpmailer/phpmailer`) | 7.5.0; SMTP email delivery                       |
| PHP dotenv (`vlucas/phpdotenv`)   | 5.8.1; private environment configuration         |
| PHP cURL, mbstring, OpenSSL       | Required PHP extensions declared in Composer     |
| Cloudflare Turnstile              | Bot challenge and server-side token verification |
| Hostinger SMTP                    | Email delivery                                   |

The backend uses PHP classes under the `Portfolio\Contact\` namespace. It does not require a database: rate-limit state is stored in private JSON files.

### Development and quality tools

| Tool                           | Installed version / purpose                |
| ------------------------------ | ------------------------------------------ |
| Node.js                        | 26.4.0 locally; project requires >=22.23.4 |
| pnpm                           | 11.9.0 locally                             |
| PHP CLI                        | 8.6.0 locally                              |
| Composer                       | 2.11.4 locally                             |
| `@astrojs/check`               | 0.9.12                                     |
| Prettier                       | 3.10.1                                     |
| `prettier-plugin-astro`        | 1.1.2                                      |
| `prettier-plugin-tailwindcss`  | 0.8.1                                      |
| Git and GitHub                 | Version control and pull requests          |
| Visual Studio Code             | Local development                          |
| Chrome DevTools and Lighthouse | Browser debugging and audits               |

Production PHP was verified as 8.3.37; Composer 2.9.8 was used on the hosting server. The versions above reflect the recorded development environment and installed packages. Lockfiles are the source of truth for reproducible dependency installation.

## Architecture

The frontend is built as static HTML, CSS, and JavaScript into `dist/`. No Node.js application server is required in production. PHP handles contact requests separately.

```text
Browser
  |
  +-- Astro static pages, styles, assets and React UI
  |
  +-- Cloudflare Turnstile client challenge
  |
  +-- POST /api/contact.php (JSON)
        |
        +-- Request and contact validation
        +-- Rate limiting and honeypot validation
        +-- Cloudflare Turnstile Siteverify
        +-- PHPMailer --> Hostinger SMTP --> Email inbox
```

In local development, Astro's Vite proxy forwards `/api` requests to the PHP development server at `http://127.0.0.1:8080`.

### Project structure

```text
.
├── backend/
│   ├── config/
│   │   └── mail.php
│   ├── public/
│   │   └── api/contact.php
│   ├── src/
│   │   ├── ContactValidator.php
│   │   ├── JsonResponse.php
│   │   ├── MailService.php
│   │   ├── RateLimiter.php
│   │   └── TurnstileVerifier.php
│   ├── storage/
│   ├── tests/
│   ├── bootstrap.php
│   ├── composer.json
│   └── composer.lock
├── public/
│   ├── images/
│   ├── resumes/
│   ├── .htaccess
│   ├── apple-touch-icon.png
│   ├── favicon.png
│   ├── favicon.svg
│   └── robots.txt
├── src/
│   ├── assets/images/
│   ├── components/
│   │   ├── common/
│   │   ├── interactive/
│   │   ├── layout/
│   │   ├── pages/
│   │   ├── sections/
│   │   └── ui/
│   ├── content/
│   ├── data/
│   ├── i18n/
│   ├── icons/
│   ├── layouts/
│   ├── pages/
│   ├── services/
│   ├── styles/
│   ├── types/
│   └── utils/
├── astro.config.mjs
├── tsconfig.json
├── package.json
├── pnpm-lock.yaml
├── pnpm-workspace.yaml
├── .env.example
├── .gitignore
├── AGENTS.md
├── COMMANDS.md
└── README.md
```

### Localization and routes

Astro is configured with English as the default locale, without an English URL prefix. Spanish pages use the `/es/` prefix.

| Page       | English        | Spanish            |
| ---------- | -------------- | ------------------ |
| Home       | `/`            | `/es/`             |
| About      | `/about/`      | `/es/sobre-mi/`    |
| Experience | `/experience/` | `/es/experiencia/` |
| Projects   | `/projects/`   | `/es/proyectos/`   |
| Resume     | `/resume/`     | `/es/curriculum/`  |
| Contact    | `/contact/`    | `/es/contacto/`    |

Project detail routes use localized slugs. Project content, visibility, and ordering are managed in `src/data/projects.ts`.

The internal design system is available at `/design-system/` during local development. It is excluded from the sitemap and the production frontend upload; development-only demos are gated by Astro's development environment.

## Getting started

### Prerequisites

- Node.js >=22.23.4, pnpm, and Git.
- PHP >=8.3 and Composer for contact API development.
- PHP extensions listed in `backend/composer.json`.
- SMTP credentials and a Turnstile configuration if testing the complete form and email delivery workflow.

### Install dependencies

```bash
git clone https://github.com/dafm10/davidfernandez-portfolio.git
cd davidfernandez-portfolio
pnpm install --frozen-lockfile

cd backend
composer install
cd ..
```

Repository access is required if the repository is private.

### Configure environment variables

Copy the example files to local environment files if they do not already exist:

```bash
cp -n .env.example .env
cp -n backend/.env.example backend/.env
```

Frontend variables:

| Variable                      | Purpose                                      |
| ----------------------------- | -------------------------------------------- |
| `PUBLIC_CONTACT_FORM_ENABLED` | Enables the contact form                     |
| `PUBLIC_CONTACT_ENDPOINT`     | Contact API URL, normally `/api/contact.php` |
| `PUBLIC_TURNSTILE_SITE_KEY`   | Public Turnstile site key                    |

Example frontend configuration for local development:

```dotenv
PUBLIC_CONTACT_FORM_ENABLED=true
PUBLIC_CONTACT_ENDPOINT=/api/contact.php
PUBLIC_TURNSTILE_SITE_KEY=<development-site-key>
```

The frontend site key is public by design. Never place a Turnstile secret key, SMTP password, or other credential in a `PUBLIC_` variable.

Backend configuration (in `backend/.env`):

| Variable(s)                                      | Purpose                                                             |
| ------------------------------------------------ | ------------------------------------------------------------------- |
| `APP_ENV`                                        | `development` locally; `production` on the server                   |
| `APP_ALLOWED_ORIGIN`                             | Exact allowed frontend origin, e.g. `http://localhost:4321` locally |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_ENCRYPTION`      | SMTP connection settings                                            |
| `SMTP_USERNAME`, `SMTP_PASSWORD`, `SMTP_TIMEOUT` | SMTP authentication and timeout                                     |
| `MAIL_FROM_EMAIL`, `MAIL_FROM_NAME`              | Sender address and name                                             |
| `MAIL_TO_EMAIL`, `MAIL_TO_NAME`                  | Recipient address and name                                          |
| `MAIL_SUBJECT_PREFIX`                            | Email subject prefix                                                |
| `TURNSTILE_SECRET_KEY`                           | Private server-side verification key                                |
| `TURNSTILE_EXPECTED_HOSTNAME`                    | Expected website hostname                                           |
| `TURNSTILE_EXPECTED_ACTION`                      | Expected challenge action: `contact`                                |
| `TURNSTILE_TIMEOUT`                              | Verification timeout                                                |
| `RATE_LIMIT_MAX_ATTEMPTS`                        | Per-IP request limit; default 5                                     |
| `RATE_LIMIT_WINDOW_SECONDS`                      | Rate-limit window; default 900 seconds                              |

Use development test credentials only in development, and set the actual allowed origin to match the URL used in the browser.

Keep real environment files, credentials, and runtime storage out of version control and the public web directory.

### Run locally

Frontend, from the project root:

```bash
pnpm dev
```

Backend, in a second terminal:

```bash
cd backend
composer dev
```

- Frontend: `http://localhost:4321/`
- Backend: `http://127.0.0.1:8080/api/contact.php`
- Design System: `http://localhost:4321/design-system/`

A frontend-only session can run without PHP when the contact form is disabled.

## Commands and testing

### Frontend

| Command                   | Purpose                                      |
| ------------------------- | -------------------------------------------- |
| `pnpm dev` / `pnpm start` | Start Astro development server               |
| `pnpm check`              | Astro and TypeScript diagnostics             |
| `pnpm format`             | Format project files                         |
| `pnpm format:check`       | Check formatting without modifying files     |
| `pnpm build`              | Generate static production output            |
| `pnpm preview`            | Preview the static build                     |
| `pnpm validate`           | Run diagnostics, formatting check, and build |

### Backend

Run these commands from `backend/`:

| Command                        | Purpose                                      |
| ------------------------------ | -------------------------------------------- |
| `composer dev`                 | Start the PHP development server             |
| `composer lint`                | PHP syntax validation                        |
| `composer test`                | Contact validator and rate limiter tests     |
| `composer test:config`         | Configuration test                           |
| `composer test:rate-limit`     | Rate limiter tests                           |
| `composer test:turnstile`      | Turnstile verification tests                 |
| `composer test:mail`           | SMTP integration test (may send an email)    |
| `composer validate:backend`    | PHP lint, core tests, and configuration test |
| `composer check-platform-reqs` | Verify installed dependency requirements     |

Configuration and integration tests require appropriate environment settings; mail and Turnstile checks may contact external services. The project also includes `COMMANDS.md` for operational reference.

## Contact API and security

Endpoint: `POST /api/contact.php`, with an `application/json` request body.

The API includes the following implemented safeguards:

- Allowed-origin checks, CORS preflight handling, and HTTP method restrictions.
- JSON content-type and request-body size validation (16 KiB limit).
- Server-side field validation and a honeypot.
- Cloudflare Turnstile token verification via Siteverify, with hostname and action validation for real credentials.
- Rejection of Turnstile test secrets outside development.
- File-based sliding-window rate limiting with exclusive file locking.
- A default per-IP limit of five attempts per 15 minutes.
- A global email delivery limit of 50 attempts per 24 hours and duplicate-token protection outside development.
- SMTP delivery through PHPMailer and generic public error responses with internal error logging.

These controls reduce abuse risk but do not replace operational monitoring or a security audit.

## Production deployment

The site is hosted on Hostinger with static frontend files and a separate private PHP backend. HTTPS and the public domain are configured for `davidfernandez.si`.

```text
domain-root/
├── public_html/
│   ├── index.html
│   ├── es/
│   ├── _astro/
│   ├── .htaccess
│   └── api/contact.php
└── portfolio-backend/
    ├── .env
    ├── bootstrap.php
    ├── composer.json
    ├── composer.lock
    ├── config/
    ├── src/
    ├── storage/
    └── vendor/
```

1. Set the production frontend environment variables before building. The public endpoint is `/api/contact.php`.
2. Run `pnpm validate` and deploy the contents of `dist/` to `public_html/`, not the enclosing `dist` directory.
3. Exclude the internal design system from the public upload. Preserve the existing API and server configuration during frontend-only updates.
4. Deploy the API entry point to `public_html/api/contact.php`. Keep the remaining PHP application files and its `.env` outside the document root, in `portfolio-backend/`.
5. Install backend dependencies on the server using PHP 8.3 or newer:

   ```bash
   composer install --no-dev --prefer-dist --optimize-autoloader
   composer check-platform-reqs --no-dev
   ```

   If the host's default CLI PHP is older than 8.3, use the hosting provider's PHP 8.3 executable to run Composer.

6. Configure private backend environment variables for production:

   ```dotenv
   APP_ENV=production
   APP_ALLOWED_ORIGIN=https://davidfernandez.si
   TURNSTILE_EXPECTED_HOSTNAME=davidfernandez.si
   TURNSTILE_EXPECTED_ACTION=contact
   ```

   Set the remaining SMTP, mail, and Turnstile credentials privately. Ensure runtime storage is writable by the PHP process without making it public.

7. Invalidate relevant CDN caches and verify both locales, assets, project pages, contact delivery, and Lighthouse results.

Never deploy the local frontend environment files, source repository, private backend configuration, or test files into `public_html/`.

## SEO and accessibility

- Localized page titles, descriptions, canonical URLs, and language alternatives.
- Open Graph metadata for social sharing.
- XML sitemap generated by Astro, excluding the internal design system and 404 page.
- Robots directives for public crawling and API exclusion.
- Semantic HTML, keyboard interaction support, visible focus states, and accessible form feedback.
- SVG and PNG favicons, plus an Apple touch icon.
- Static output, optimized images, self-hosted font assets, and responsive layouts.

Public sitemap: [sitemap-index.xml](https://davidfernandez.si/sitemap-index.xml).

## Author

**David Fernández**  
Full Stack Developer · eCommerce & Shopify Specialist · IT Solutions Consultant  
Lima, Peru

- Website: [davidfernandez.si](https://davidfernandez.si/)
- GitHub: [dafm10](https://github.com/dafm10)
- LinkedIn: [pfernandzm](https://www.linkedin.com/in/pfernandzm/)
- Email: [hola@davidfernandez.si](mailto:hola@davidfernandez.si)

## License

The backend Composer package declares a proprietary license. This README does not grant an open-source license or permission to reuse source code, branding, or project screenshots.
