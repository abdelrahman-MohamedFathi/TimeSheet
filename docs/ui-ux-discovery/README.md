# UI/UX Discovery — TimeSheet Application

## Purpose

This package documents the **current frontend and user experience state** of the TimeSheet application through reverse-engineering analysis. It is discovery and documentation only — **no source code was modified, no redesigns were performed, and no improvements were implemented**.

Every finding is classified as:

| Label | Meaning |
|-------|---------|
| **VERIFIED** | Directly confirmed through source-code inspection |
| **INFERRED** | Supported by implementation evidence but not fully confirmed |
| **UNKNOWN** | Insufficient information |
| **CONFLICTING** | Different implementation areas indicate inconsistent behavior |

## Project

- **Name:** TimeSheet
- **Organization:** Global Brands Group (GBG)
- **Repository:** `D:\A.M.F\GBG_Projects\TimeSheet-master`
- **Frontend stack:** ASP.NET Core MVC (.NET 8), Razor views (.cshtml), Bootstrap 5, jQuery, Chart.js
- **Application type:** Server-side rendered MVC (no SPA framework)
- **Authentication:** None configured (VERIFIED)

## Documentation Structure

| File | Workstream | Scope |
|------|-----------|-------|
| `01-frontend-overview.md` | A | Frontend architecture, entry points, folder structure, routing, styling, assets, backend communication |
| `02-page-and-screen-inventory.md` | B | Complete page/screen inventory matrix |
| `03-component-inventory.md` | C | Reusable UI components inventory |
| `04-design-system-analysis.md` | C | Design tokens, typography, colors, spacing |
| `05-navigation-and-information-architecture.md` | D | Navigation hierarchy, sitemap, dead links |
| `06-user-experience-and-journeys.md` | E | User journeys, task flows, friction points |
| `07-forms-and-validation-ux.md` | F | Forms, inputs, validation rules |
| `08-interaction-design-and-ui-states.md` | G | Interactive elements, states, behavior |
| `09-visual-quality-assessment.md` | H | Layout, typography, colors, visual consistency |
| `10-responsive-design-analysis.md` | I | Responsive behavior at multiple viewports |
| `11-accessibility-analysis.md` | J | Semantic HTML, ARIA, keyboard, contrast |
| `12-frontend-performance-analysis.md` | K | Bundle structure, asset loading, performance |
| `13-backend-integration-and-data-handling.md` | L | API clients, HTTP requests, data mapping |
| `14-ui-ux-issues-and-improvement-opportunities.md` | M | Prioritized UI/UX issue register |
| `15-testing-and-visual-validation.md` | — | Validation approach, limitations, runtime status |

### Diagrams (`diagrams/`)

| File | Scope |
|------|-------|
| `frontend-architecture.mmd` | Frontend architecture diagram (Mermaid) |
| `application-sitemap.mmd` | Application sitemap (Mermaid) |
| `user-journeys.mmd` | User journey diagrams (Mermaid) |

### Screenshots (`screenshots/`)

No screenshots captured — the .NET SDK is not installed in this environment, so the application could not be executed for runtime visual inspection (see `15-testing-and-visual-validation.md`).

## Relationship to Existing Documentation

A separate `docs/project-discovery/` package exists covering backend structure, business analysis, user roles, authentication, error handling, and technical debt. This UI/UX discovery package complements it with a frontend-focused perspective. Where relevant, findings reference the existing documentation.

## Evidence Convention

All findings reference specific source file paths, line numbers, and component names. Visual findings observed at runtime are explicitly marked as such; findings inferred from source code are marked "source-only."

## Limitations

- The .NET SDK is not installed in this environment, so the application could not be built or run for runtime visual inspection.
- All visual-quality, responsive, accessibility, and performance findings are inferred from static source-code inspection only.

## Final Report

### A. Frontend Architecture Summary

The TimeSheet frontend is an **ASP.NET Core MVC (.NET 8)** server-rendered application using Razor views. It follows a 3-tier architecture (Presentation → Business → Data Access). The presentation layer contains 2 controllers (AdminController with Index only; EmployeeController stub), 1 content view (Admin/Index dashboard), a shared layout, and an error page. Bootstrap 5 provides the CSS framework, jQuery and Chart.js provide client-side interactivity. There is no client-side routing, state management, reusable component library, or API layer — all data is server-rendered.

**Key files:** `Program.cs` (entry point, default route `{controller=Admin}/{action=Index}/{id?}`), `Views/Shared/_Layout.cshtml` (master layout), `Views/Admin/Index.cshtml` (dashboard).

### B. Complete Page Inventory

| Page | Route | Status |
|------|-------|--------|
| Admin Dashboard | `/` or `/Admin/Index` | **Implemented** (VERIFIED) |
| Error Page | `/Home/Error` | Implemented but handler route broken (CONFLICTING) |
| Employees | `/Admin/Employee` | **Missing — dead link** (VERIFIED) |
| Tasks | `/Admin/Task` | **Missing — dead link** (VERIFIED) |
| Projects | `/Admin/Project` | **Missing — dead link** (VERIFIED) |
| Privacy | `/Home/Privacy` | **Missing — HomeController not found** (VERIFIED) |

Only 1 of 6 referenced pages is functional.
- No authenticated user sessions exist, so role-based UI differences cannot be observed.


### C. Component & Design System Summary

**Components:** No formal component library. Bootstrap 5 classes used inline in Razor views. Components identified: master layout, navbar, status cards, chart canvases, footer. Missing entirely: buttons, inputs, selects, tables, modals, tabs, breadcrumbs, notifications, badges, pagination, loading indicators, empty states, sidebar.

**Design System:** No formal design tokens exist. Colors (`#0077cc`, `#1b6ec2`, `#e5e5e5`), typography (14px→16px responsive), and spacing are hardcoded in CSS or Bootstrap defaults. No CSS custom properties, Sass variables, or design token file.

### D. Navigation & Information Architecture Summary

Flat navigation in top navbar: Dashboard (works), Employees/Tasks/Projects (all dead links), brand "DashBoard" links to missing HomeController. Footer Privacy link also dead. 3 of 4 nav links are broken. No active page indicator, no breadcrumbs, no sidebar, no role-based navigation.

### E. User Experience & Main User Journeys

**Implemented journey (UJ-01):** View Admin Dashboard — 1 step, read-only, displays status cards + 2 Chart.js charts.

**Broken journeys (UJ-02 to UJ-04):** Navigate to Employees/Tasks/Projects (dead links), access Privacy (missing controller), error recovery (broken handler route).

**Unimplemented README workflows:** Employee task entry, admin approval/rejection, report generation, employee dashboard.

### F. Interaction & Form Behavior

**No forms exist** — zero `<form>`, `<input>`, `<select>`, `<textarea>` elements. No form submission, no client-side validation, no server-side validation via UI. Interactive elements limited to navbar links (4, 3 broken) and navbar toggle button. No loading states, no error feedback beyond generic exception page, no confirmation dialogs.

### G. Visual Quality Assessment

Clean Bootstrap-based design with status color-coded cards, shadow, rounded corners. Issues: footer absolutely positioned (may overlap content), heading hierarchy skips levels (h1→h2→h5→h6), missing CSS file (`TimeSheet.styles.css` 404), no active nav state, charts not clickable despite card affordance.

### H. Responsive Design Assessment

Proper viewport meta tag. Bootstrap grid (`col-md-4`) stacks on mobile. Navbar collapses at 576px but uses non-standard `d-sm-inline-flex` + `collapse` class combination. Charts responsive via Chart.js. No runtime testing possible (.NET SDK not installed).

### I. Accessibility Findings

Issues: heading hierarchy skips levels, charts have no aria-label/fallback for screen readers, dead navigation links, no skip-to-content link, no aria-live regions. No automated accessibility testing performed (source-only).

### J. Frontend Performance Findings

Issues: 404 request for missing `TimeSheet.styles.css`, jQuery Validation (~15KB) loaded but unused, 3 render-blocking CSS files in `<head>`, Chart.js from CDN without Subresource Integrity. No runtime performance metrics available.

### K. Backend Integration Findings

Server-rendered MVC — no API client, no client-side HTTP requests. Data flows: Controller → Service → Repository → EF Core → SQL Server → ViewModel → Razor view. Chart data injected via `window.chartData` JSON serialization. No authentication tokens, no authorization-dependent rendering, no form submission, no search/pagination, no data refresh.

### L. Prioritized UI/UX Issues

17 issues identified (P0-01 to P3-17). Five P0 critical blockers: dead nav links, broken error handler, missing CSS file, no create/edit forms, no authentication. See `14-ui-ux-issues-and-improvement-opportunities.md` for full register.

### M. Documentation Files Created

16 markdown files + 3 Mermaid diagrams in `docs/ui-ux-discovery/`.

### N. Screenshots Captured

None — application could not be executed (.NET SDK not installed).

### O. Remaining Unknowns and Limitations

- Runtime visual inspection impossible (.NET SDK not installed)
- SQL Server database not available for testing
- No automated accessibility or performance testing
- No screenshots captured
- Authentication/authorization model unknown (not implemented in source)
- Intended user roles and permissions unknown beyond controller names

### P. Recommended Next Steps

1. **P0:** Fix dead navigation — implement `AdminController.Employee/Task/Project` actions and views, or remove links
2. **P0:** Fix exception handler — create `HomeController` with `Error()` action or update route
3. **P0:** Fix missing `TimeSheet.styles.css` — create the file or remove reference
4. **P0:** Implement core create/edit forms for Employee, Task, Project
5. **P0:** Add authentication and authorization (ASP.NET Core Identity)
6. **P1:** Fix heading hierarchy, add chart accessibility, add skip-to-content
7. **P1:** Add active state to current nav link
8. **P2:** Fix unused jQuery Validation, fix navbar collapse pattern
9. Install .NET 8 SDK and SQL Server to enable runtime validation and screenshots

## Completeness Matrix

| Area | Inspected | Documented | Runtime Verified | Remaining Gaps |
|------|-----------|------------|-------------------|----------------|
| Frontend Architecture | Yes | Yes | No | No runtime execution possible |
| Page Inventory | Yes | Yes | No | All views statically confirmed |
| Components | Yes | Yes | No | No component library exists |
| Design System | Yes | Yes | No | No formal design tokens |
| Navigation | Yes | Yes | No | Dead links confirmed statically |
| User Journeys | Yes | Yes | No | Only 1 journey implemented |
| Forms & Validation | Yes | Yes | No | No forms exist |
| Interactions | Yes | Yes | No | Minimal interactivity exists |
| Visual Quality | Yes (source) | Yes | No | All source-only |
| Responsive Design | Yes (source) | Yes | No | No runtime viewport testing |
| Accessibility | Yes (source) | Yes | No | No automated testing |
| Performance | Yes (source) | Yes | No | No runtime metrics |
| Backend Integration | Yes | Yes | No | Server-rendered, confirmed statically |
| UX Issues | Yes | Yes | No | 17 issues prioritized |

**Note:** No area is marked "Runtime Verified" because the .NET SDK is not installed in this environment, preventing application execution. All findings are based on static source-code inspection.

## Code Integrity

**No application source code was modified during this discovery.** All work was limited to reading source files and creating documentation in `docs/ui-ux-discovery/`.
