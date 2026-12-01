# 03 — Component Inventory (Workstream C)

## Overview

No formal reusable component library exists. All UI is implemented inline in Razor views using Bootstrap 5 utility classes. The only "components" are patterns repeated within views rather than encapsulated Razor components or partial views (aside from the shared layout and validation partial).

## Component Inventory Table

| # | Component | Purpose | Implementation Location | Variants | States | Props/Config | Styling Approach | Reusability | Consistency |
|---|-----------|---------|------------------------|----------|--------|--------------|------------------|-------------|-------------|
| 1 | Master Layout | Page shell: navbar, container, footer | `Views/Shared/_Layout.cshtml` | None | None | `@RenderBody()`, `@ViewData["Title"]` | Bootstrap + `_Layout.cshtml.css` | High (shared across all pages) | Consistent (only layout) |
| 2 | Navbar | Top navigation with brand + 4 links | `Views/Shared/_Layout.cshtml` lines 13-37 | None | Collapse (mobile toggle) | `asp-controller`, `asp-action` tag helpers | Bootstrap `navbar navbar-expand-sm navbar-light bg-white border-bottom box-shadow mb-3` | Medium (single use) | Consistent |
| 3 | Nav Link | Navigation item link | `Views/Shared/_Layout.cshtml` lines 23-33 | None | Active/inactive (no styling difference) | Tag helper URL generation | Bootstrap `nav-link text-dark` | Medium | Consistent |
| 4 | Navbar Brand | Application logo/name link | `Views/Shared/_Layout.cshtml` line 15 | None | None | `asp-area`, `asp-controller`, `asp-action` | Bootstrap `navbar-brand` + `_Layout.cshtml.css` lines 4-8 | Low | Consistent |
| 5 | Navbar Toggle | Mobile menu toggle button | `Views/Shared/_Layout.cshtml` lines 16-19 | None | Expanded/collapsed (aria-expanded) | `data-bs-toggle`, `data-bs-target` | Bootstrap `navbar-toggler` | Low | Consistent |
| 6 | Status Card | Metric card with colored background | `Views/Admin/Index.cshtml` lines 17-24 | 3 (InProgress=bg-secondary, Pending=bg-danger, Completed=bg-success) | None | `card.Status`, `card.TaskCount` | Bootstrap `card text-center shadow-sm @cardClass rounded-3` | Low (inline in dashboard) | Consistent within dashboard |
| 7 | Chart Canvas | Chart.js rendering target | `Views/Admin/Index.cshtml` lines 31, 34 | 2 (bar, line) | None | `id`, `height` | Inline `height="120"` attribute | Low | Consistent |
| 8 | Footer | Site footer with copyright | `Views/Shared/_Layout.cshtml` lines 45-49 | None | None | `asp-controller`, `asp-action` | Bootstrap `border-top footer text-muted` + `_Layout.cshtml.css` lines 42-48 | High | Consistent |
| 9 | Error Heading | Error page title | `Views/Shared/Error.cshtml` lines 6-7 | None | None | None | Bootstrap `text-danger` | Low | N/A (only error page) |
| 10 | Validation Scripts Partial | jQuery validation script references | `Views/Shared/_ValidationScriptsPartial.cshtml` | None | None | None | None (script references) | Medium (referenced but no forms use it) | N/A |

## Duplicated Components

No duplicated components were found — each UI pattern appears only once.

## Inconsistent Styling

| Issue | Description | Location | Classification |
|-------|-------------|----------|----------------|
| Missing CSS reference | `~/TimeSheet.styles.css` referenced in `_Layout.cshtml` line 9 but file does not exist | `Views/Shared/_Layout.cshtml` line 9 | VERIFIED (404 confirmed via file system check) |
| No active state styling on nav links | Nav links have no visual indication of current page | `_Layout.cshtml` lines 23-33 | INFERRED from source |
| Footer uses absolute positioning | `.footer` positioned absolute at bottom, may overlap content on short pages | `_Layout.cshtml.css` lines 43-45 | INFERRED from CSS |
| Inline height on charts | Canvas elements use inline `height="120"` attribute rather than CSS class | `Admin/Index.cshtml` lines 31, 34 | INFERRED from source |

## Missing Components (Expected but Not Implemented)

| Component | Expected Location | Reason for Absence |
|-----------|-------------------|---------------------|
| Buttons (submit, cancel, action) | No forms exist | No create/edit views implemented |
| Form inputs | No forms exist | No create/edit views implemented |
| Selects / Dropdowns | No forms or filters exist | No listing or create views implemented |
| Tables | No data listing views exist | Only dashboard cards and charts |
| Modals / Dialogs | No modal markup in any view | No interactive features implemented |
| Tabs | No tabbed interfaces exist | Single-page dashboard |
| Breadcrumbs | No breadcrumb navigation exists | Flat navigation structure |
| Notifications / Alerts | No alert components exist | No feedback mechanisms implemented |
| Badges | No badge components exist | Status shown via card background only |
| Pagination | No list views exist | No data listing implemented |
| Loading indicators | No loading states implemented | Server-rendered, no async UI feedback |
| Empty states | No empty state components exist | No data listing views implemented |

**Classification:** VERIFIED — confirmed by reading all view files.
