# 04 — Design System Analysis (Workstream C)

## Overview

No formal design system exists. Styling is implemented through:
1. **Bootstrap 5** (from `wwwroot/lib/bootstrap/`) — provides the component foundation
2. **Custom CSS** — `wwwroot/css/site.css` and `Views/Shared/_Layout.cshtml.css` — provides minor overrides

There are no design tokens, no CSS custom properties, no Sass variables, and no documented design guidelines. All styling decisions are implicit in the CSS and Bootstrap class usage.

## 1. Design Tokens

No formal design tokens exist. The following values were extracted from the CSS files:

### Colors

| Token | Value | Source | Usage |
|-------|-------|--------|-------|
| Primary brand link | `#0077cc` | `_Layout.cshtml.css` line 11 | `a` elements |
| Primary button | `#1b6ec2` (bg), `#1861ac` (border) | `_Layout.cshtml.css` lines 14-18 | `.btn-primary` |
| Active nav pill | `#1b6ec2` (bg), `#1861ac` (border) | `_Layout.cshtml.css` lines 20-24 | `.nav-pills .nav-link.active` |
| Border color | `#e5e5e5` | `_Layout.cshtml.css` lines 26-31 | `.border-top`, `.border-bottom` |
| Box shadow | `0 .25rem .75rem rgba(0,0,0,.05)` | `_Layout.cshtml.css` lines 33-35 | `.box-shadow` |
| Focus ring | `0 0 0 0.1rem white, 0 0 0 0.25rem #258cfb` | `site.css` lines 11-13 | `.btn:focus`, `.form-control:focus`, etc. |
| Card status colors | Bootstrap `bg-secondary`, `bg-danger`, `bg-success` | `Admin/Index.cshtml` lines 9-15 | Dashboard cards |
| Text (navbar links) | `text-dark` (Bootstrap default) | `_Layout.cshtml` lines 23-33 | Nav links |
| Footer text | `text-muted` (Bootstrap default) | `_Layout.cshtml` line 47 | Footer |

### Background Colors

| Token | Value | Source |
|-------|-------|--------|
| Navbar background | `bg-white` (Bootstrap) | `_Layout.cshtml` line 13 |
| Card backgrounds | `bg-secondary` / `bg-danger` / `bg-success` (Bootstrap) | `Admin/Index.cshtml` lines 9-15 |
| Page background | Default (white) | Bootstrap |

**Classification:** VERIFIED — confirmed by reading all CSS files and views.

### Text Colors

| Token | Value | Source |
|-------|-------|--------|
| Links | `#0077cc` | `_Layout.cshtml.css` line 11 |
| Nav links | Bootstrap `text-dark` | `_Layout.cshtml` lines 23-33 |
| Footer | Bootstrap `text-muted` | `_Layout.cshtml` line 47 |
| Error headings | Bootstrap `text-danger` | `Error.cshtml` lines 6-7 |
| Card titles | Bootstrap defaults | `Admin/Index.cshtml` line 20 |

### Borders

| Token | Value | Source |
|-------|-------|--------|
| Border top/bottom | `1px solid #e5e5e5` | `_Layout.cshtml.css` lines 26-31 |

### Shadows

| Token | Value | Source |
|-------|-------|--------|
| Box shadow | `0 .25rem .75rem rgba(0, 0, 0, .05)` | `_Layout.cshtml.css` lines 33-35 |
| Card shadow | Bootstrap `shadow-sm` | `Admin/Index.cshtml` line 18 |

### Spacing Scale

No custom spacing scale. Bootstrap 5 spacing utilities are used:
- `mb-3`, `mb-4`, `mb-5` (margin bottom)
- `mt-4`, `mt-5` (margin top)
- `pb-3` (padding bottom)

### Border Radii

| Token | Value | Source |
|-------|-------|--------|
| Card radius | `rounded-3` (Bootstrap, larger radius) | `Admin/Index.cshtml` line 18 |

### Breakpoints

| Token | Value | Source |
|-------|-------|--------|
| Font size breakpoint | `min-width: 768px` | `site.css` lines 5-9 |
| Navbar collapse | Bootstrap `navbar-expand-sm` (576px) | `_Layout.cshtml` line 13 |
| Grid columns | `col-md-4` (768px+) | `Admin/Index.cshtml` line 17 |

### Z-index Conventions

No custom z-index conventions found. Bootstrap defaults apply.


## 2. Typography

| Element | Font Size | Font Weight | Source |
|---------|-----------|-------------|--------|
| Base HTML | 14px (desktop 16px at 768px+) | — | `site.css` lines 2-9 |
| Card title (`h6`) | Bootstrap default | `fw-bold` | `Admin/Index.cshtml` line 20 |
| Card value (`p`) | `display-5` (Bootstrap, ~3rem) | `fw-semibold` | `Admin/Index.cshtml` line 21 |
| Section heading (`h5`) | Bootstrap default | `fw-bold` | `Admin/Index.cshtml` lines 30, 33 |
| Navbar brand | Bootstrap default | — | `_Layout.cshtml` line 15 |
| Nav links | Bootstrap default | — | `_Layout.cshtml` lines 23-33 |
| Error `h1` | Bootstrap default | — | `Error.cshtml` line 6 |
| Error `h2` | Bootstrap default | — | `Error.cshtml` line 7 |

### Font Family

No custom font family declared. System fonts via Bootstrap 5 default stack.

### Line Heights

No custom line heights declared. Bootstrap defaults apply.

### Heading Hierarchy

- `h1`: Error page title (`Error.cshtml` line 6)
- `h2`: Error page subtitle (`Error.cshtml` line 7)
- `h5`: Dashboard section headings (`Admin/Index.cshtml` lines 30, 33)
- `h6`: Card titles (`Admin/Index.cshtml` line 20)

## 3. Components

The application uses Bootstrap 5 components directly via CSS classes. No custom component wrappers exist.

| Component | Implementation | Variants | States | Styling | Consistency |
|-----------|---------------|----------|--------|---------|-------------|
| Buttons | None in views | N/A | N/A | N/A | No buttons exist in any view |
| Inputs | None in views | N/A | N/A | N/A | No form inputs exist |
| Selects | None in views | N/A | N/A | N/A | No select elements exist |
| Tables | None in views | N/A | N/A | N/A | No table elements exist |
| Cards | `Admin/Index.cshtml` lines 17-24 | 3 status colors | None | Bootstrap + inline `@cardClass` | Consistent within dashboard |
| Modals | None in views | N/A | N/A | N/A | No modals exist |
| Navbar | `_Layout.cshtml` lines 13-37 | None | Collapse (mobile) | Bootstrap + `_Layout.cshtml.css` | Single instance |
| Sidebar | None | N/A | N/A | N/A | No sidebar exists |
| Tabs | None | N/A | N/A | N/A | No tabs exist |
| Breadcrumbs | None | N/A | N/A | N/A | No breadcrumbs exist |
| Notifications/Alerts | None | N/A | N/A | N/A | No alerts exist |
| Badges | None | N/A | N/A | N/A | No badges exist |
| Pagination | None | N/A | N/A | N/A | No pagination exists |
| Loading indicators | None | N/A | N/A | N/A | No loading states exist |
| Empty states | None | N/A | N/A | N/A | No empty states exist |

## 4. Duplicated Components and Inconsistencies

### Inconsistencies

| Issue | Description | Location |
|-------|-------------|----------|
| Missing CSS file | `~/TimeSheet.styles.css` referenced but does not exist | `_Layout.cshtml` line 9 |
| No active nav state | Nav links have no visual indication of current page | `_Layout.cshtml` lines 23-33 |
| Chart inline height | Canvas uses inline `height="120"` instead of CSS class | `Admin/Index.cshtml` lines 31, 34 |
| Heading hierarchy skips levels | h1 → h2 → h5 → h6, no h3/h4 | `Error.cshtml`, `Admin/Index.cshtml` |
| No buttons anywhere | Zero `<button>` or `<a class="btn">` elements in content views | All views |

### Components Missing Entirely

Buttons, inputs, selects, tables, modals, tabs, breadcrumbs, notifications, badges, pagination, loading indicators, empty states, and sidebar are all absent from the application.

## 5. Design Token Reference

No design tokens file exists. All values are hardcoded in CSS or use Bootstrap defaults. There is no single source of truth for colors, spacing, typography, or breakpoints.

## 6. Classification

**VERIFIED** — all findings confirmed by reading `site.css`, `_Layout.cshtml.css`, `_Layout.cshtml`, `Admin/Index.cshtml`, and `Error.cshtml`.


**Note:** No `h3` or `h4` used anywhere. Heading hierarchy skips levels.

**Classification:** VERIFIED — confirmed by reading all CSS files and views.
**Classification:** VERIFIED — confirmed by reading all CSS files and views.