# 01 — Frontend Overview & Architecture (Workstream A)

## 1. Frontend Technology & Framework

| Item | Value | Evidence |
|------|-------|----------|
| Platform | ASP.NET Core MVC | `TimeSheet/Program.cs` line 18: `builder.Services.AddControllersWithViews()` |
| .NET version | .NET 8 (net8.0) | `TimeSheet/GlobalBrands.TimeSheet.PL.csproj` line 4 |
| View engine | Razor (.cshtml) | Views under `TimeSheet/Views/` with `.cshtml` extension |
| CSS framework | Bootstrap 5 | `Views/Shared/_Layout.cshtml` line 7 |
| JavaScript library | jQuery | `Views/Shared/_Layout.cshtml` line 50 |
| Charting library | Chart.js (CDN) | `Views/Shared/_Layout.cshtml` line 52 |
| Validation | jQuery Validation + Unobtrusive | `Views/Shared/_ValidationScriptsPartial.cshtml` |
| State management | None (server-rendered MVC) | No client-side state framework found |
| Build system | MSBuild / .NET SDK | `.csproj` project files |

**Classification:** VERIFIED — confirmed from project file, Program.cs, and layout.

## 2. Application Entry Point

- **File:** `TimeSheet/Program.cs`
- **Key configuration:**
  - Line 18: MVC controllers with views registered
  - Lines 20-22: Entity Framework Core DbContext with SQL Server
  - Lines 24-33: Repositories and services registered as scoped
  - Lines 45-46: HTTPS redirection and static files enabled
  - Lines 48-50: Routing and authorization middleware
  - Lines 52-54: Default route `{controller=Admin}/{action=Index}/{id?}`

**Default route:** `AdminController.Index()` → `/Admin/Index` or `/`

**Classification:** VERIFIED.

## 3. Frontend Folder Structure (Presentation Layer)

```
TimeSheet/                              # Presentation Layer (PL)
├── Program.cs                          # Application entry point & middleware
├── appsettings.json                    # Configuration
├── appsettings.Development.json
├── GlobalBrands.TimeSheet.PL.csproj    # Project file (.NET 8)
├── Controllers/
│   ├── AdminController.cs              # Dashboard controller (Index action only)
│   └── EmployeeController.cs           # Stub controller (Index returns empty View)
├── Views/
│   ├── Admin/
│   │   └── Index.cshtml                # Dashboard view (ONLY content view)
│   ├── Shared/
│   │   ├── _Layout.cshtml              # Master layout
│   │   ├── _Layout.cshtml.css          # Layout-specific CSS overrides
│   │   ├── Error.cshtml                # Generic error page
│   │   └── _ValidationScriptsPartial.cshtml
│   ├── _ViewImports.cshtml             # Razor imports & tag helpers
│   └── _ViewStart.cshtml               # Sets Layout = "_Layout"
├── ViewModels/
│   ├── DashboardViewModel.cs           # Dashboard aggregate model
│   └── ErrorViewModel.cs               # Error page model
├── wwwroot/
│   ├── css/site.css                    # Custom site styles
│   ├── js/site.js                      # Chart.js initialization
│   ├── favicon.ico
│   └── lib/                            # Third-party client libraries
│       ├── bootstrap/                  # Bootstrap 5 CSS & JS
│       ├── jquery/                     # jQuery
│       └── jquery-validation*/         # jQuery validation plugins
```

**Classification:** VERIFIED — confirmed by directory listing.

## 4. Page Architecture

The application implements a **single content page**: the Admin Dashboard.

| Page | View File | Controller | Action | Status |
|------|-----------|------------|--------|--------|
| Admin Dashboard | `Views/Admin/Index.cshtml` | `AdminController` | `Index()` | Implemented (VERIFIED) |
| Error page | `Views/Shared/Error.cshtml` | (exception handler) | — | Implemented (VERIFIED) |
| Employees page | (missing) | `AdminController` | `Employee()` | Not implemented — dead link (VERIFIED) |
| Tasks page | (missing) | `AdminController` | `Task()` | Not implemented — dead link (VERIFIED) |
| Projects page | (missing) | `AdminController` | `Project()` | Not implemented — dead link (VERIFIED) |
| Privacy page | (missing) | `HomeController` | `Privacy()` | Not implemented — HomeController not found (VERIFIED) |

**Classification:** VERIFIED — confirmed by viewing all view files and controller actions.

## 5. Component Architecture

No formal reusable component library exists. UI is built directly in Razor views using Bootstrap classes.

- **Layout component:** `_Layout.cshtml` — shared shell with navbar, container, main, footer
- **Dashboard cards:** Inline Razor `@foreach` in `Admin/Index.cshtml` lines 7-26 — Bootstrap cards with dynamic background colors based on task status
- **Charts:** Two `<canvas>` elements in `Admin/Index.cshtml` lines 31 and 34, driven by Chart.js via `site.js`
- **Validation partial:** `_ValidationScriptsPartial.cshtml` — jQuery validation script references (not tied to any form)

**Classification:** VERIFIED — inline component patterns confirmed in view source.

## 6. Layout Architecture

- **Master layout:** `Views/Shared/_Layout.cshtml`
  - `<header>` with Bootstrap navbar (brand + 4 nav links)
  - `<div class="container">` wrapping `<main role="main">`
  - `@RenderBody()` renders page-specific content
  - `<footer>` with copyright and Privacy link
- **CSS layers:**
  1. Bootstrap 5 (cdn/lib) — `~/lib/bootstrap/dist/css/bootstrap.min.css`
  2. Custom `~/css/site.css` with `asp-append-version`
  3. `~/TimeSheet.styles.css` — **referenced but file does not exist** (404) (VERIFIED via Test-Path)


## 7. Routing System

- **Type:** ASP.NET Core MVC convention-based routing
- **Configuration:** `Program.cs` lines 52-54
  ```csharp
  app.MapControllerRoute(
      name: "default",
      pattern: "{controller=Admin}/{action=Index}/{id?}");
  ```
- **Default controller:** `Admin`
- **Default action:** `Index`
- **Attribute routing:** None found on controllers
- **REST API endpoints:** None — controllers return `IActionResult` views, not JSON

**Classification:** VERIFIED.

## 8. State Management

- **Client-side state:** None (no localStorage, sessionStorage, or JS state framework found)
- **Server-side state:** None (no session, TempData, or cache usage found)
- **View state:** Model data passed via Razor `@model` and ViewBag/ViewData
- **Chart data:** Serialized into `window.chartData` JavaScript variable in `Admin/Index.cshtml` lines 38-48

**Classification:** VERIFIED — no client-side state management library found.

## 9. Styling Architecture

| Layer | File | Purpose |
|-------|------|---------|
| Framework | `wwwroot/lib/bootstrap/dist/css/bootstrap.min.css` | Bootstrap 5 base styles |
| Custom site | `wwwroot/css/site.css` | Base font size (14px → 16px at 768px), focus styles, html min-height |
| Layout overrides | `Views/Shared/_Layout.cshtml.css` | Brand link color (#0077cc), btn-primary (#1b6ec2), nav-pills active, box-shadow, footer positioning |
| Missing reference | `~/TimeSheet.styles.css` | Referenced in `_Layout.cshtml` line 9 but file does not exist |

**site.css contents:**
- Line 2: `html { font-size: 14px; }`
- Lines 5-9: Media query `min-width: 768px` sets `font-size: 16px`
- Lines 11-13: Focus ring styles (white outer + #258cfb inner)
- Lines 15-22: `html { position: relative; min-height: 100%; }`, `body { margin-bottom: 60px; }`

**_Layout.cshtml.css contents:**
- Lines 4-8: `.navbar-brand` white-space/alignment
- Lines 10-12: `a { color: #0077cc; }`
- Lines 14-18: `.btn-primary` custom blue (#1b6ec2)

## 10. Asset Management

- **Static files:** Served via `app.UseStaticFiles()` (Program.cs line 46)
- **wwwroot contents:** `css/`, `js/`, `lib/`, `favicon.ico`
- **Client libraries (lib/):**
  - Bootstrap 5 (CSS + JS bundles)
  - jQuery (slim + min)
  - jQuery Validation + jQuery Validation Unobtrusive
- **External CDN:** Chart.js (`https://cdn.jsdelivr.net/npm/chart.js`)
- **Cache busting:** `asp-append-version="true"` on site.css and site.js
- **Images:** None found (no `wwwroot/images/` folder)
- **Icons:** None found (no font-awesome or icon font referenced)

**Classification:** VERIFIED — wwwroot directory listing confirms.

## 11. Frontend/Backend Communication

- **Communication model:** Server-side rendered MVC — Razor views render HTML directly from model data
- **HTTP client:** None (no fetch, axios, or HttpClient in frontend)
- **API controllers:** None — all controllers return views
- **Data flow:**
  1. Controller action calls service layer
  2. Service calls repository
  3. Repository queries SQL Server via EF Core
  4. Controller passes ViewModel to Razor view
  5. Razor renders server-side HTML
- **JavaScript data injection:** `window.chartData` serialized via `@Html.Raw(Json.Serialize(...))` in `Admin/Index.cshtml` lines 38-48
- **Form submission:** No forms exist — no POST actions, no model binding through UI
- **Authentication tokens:** None (no auth configured)

**Backend services consumed by frontend:**
| Service | Method | Used by |
|---------|--------|---------|
| `ITaskService` | `GetTaskStatusCount()` | `AdminController.Index()` |
| `ITaskService` | `GetTaskHoursCount()` | `AdminController.Index()` |
| `ITaskService` | `GetDailyCompletedTask()` | `AdminController.Index()` |

**Classification:** VERIFIED — confirmed by reading Program.cs, AdminController.cs, and service interfaces.

## 12. Module Relationships

```
Browser
  │
  ▼
[ASP.NET Core MVC Pipeline]
  │
  ├─ Routing → AdminController.Index()
  │         │
  │         ├─ ITaskService → ITaskRepository → EF Core → SQL Server
  │         │
  │         ▼
  │     DashboardViewModel
  │         │
  │         ▼
  │     Razor View (Admin/Index.cshtml)
  │         │
  │         ├─ Server-rendered HTML (cards + charts)
  │         ├─ window.chartData (JSON serialization)
  │         └─ Chart.js (CDN) renders charts in browser
  │
  └─ Static files → wwwroot/css/, wwwroot/js/, wwwroot/lib/
```

**Classification:** VERIFIED — inferred from code structure and confirmed by reading all relevant files.

## 13. Known Gaps in Frontend Architecture

| Gap | Evidence | Classification |
|-----|----------|----------------|
| No client-side routing | MVC convention routing only; no SPA framework | VERIFIED |
| No reusable component library | All UI inline in Razor views | VERIFIED |
| No state management library | No Redux, Vuex, or similar | VERIFIED |
| No API layer | Controllers return views, not JSON | VERIFIED |
| No authentication middleware | `UseAuthorization()` called but no `AddAuthentication()` | VERIFIED |
| Missing CSS file | `TimeSheet.styles.css` 404 | VERIFIED |
| Dead navigation links | Layout links to non-existent actions | VERIFIED |
| Exception handler route missing | `UseExceptionHandler("/Home/Error")` but no HomeController | VERIFIED |

- Lines 20-24: `.nav-pills .nav-link.active` custom blue
- Lines 26-31: `.border-top`, `.border-bottom` (#e5e5e5)
- Lines 33-35: `.box-shadow` (0 .25rem .75rem rgba(0,0,0,.05))
- Lines 37-40: `button.accept-policy`
- Lines 42-48: `.footer` absolute bottom, width 100%, line-height 60px

**Classification:** VERIFIED — all CSS files read.
**Classification:** VERIFIED.