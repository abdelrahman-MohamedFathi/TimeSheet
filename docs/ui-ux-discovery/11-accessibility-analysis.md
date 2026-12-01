# 11 — Accessibility Analysis (Workstream J)

## Assessment Method

All findings are **source-code inferred** (static analysis only). No automated accessibility tools were run (no .NET SDK, no browser-based testing available). Findings distinguish between source-code observations and potential runtime issues.

## 1. Semantic HTML

| Element | Usage | Location | Assessment |
|---------|-------|----------|------------|
| `<header>` | Wraps navbar | `_Layout.cshtml` line 12 | Good |
| `<nav>` | Navigation landmark | `_Layout.cshtml` line 13 | Good |
| `<main role="main">` | Main content landmark | `_Layout.cshtml` line 40 | Good (ARIA role on main is redundant but harmless) |
| `<footer>` | Footer landmark | `_Layout.cshtml` line 45 | Good |
| `<h1>`–`<h6>` | Headings used but skip levels | `Error.cshtml`, `Admin/Index.cshtml` | Poor — skips h3/h4 |
| `<canvas>` | Chart rendering | `Admin/Index.cshtml` lines 31, 34 | No fallback content for non-canvas browsers |
| `<a>` | Links | `_Layout.cshtml` lines 15-33, 47 | Good, but some are dead links |
| `<button>` | Navbar toggle only | `_Layout.cshtml` lines 16-19 | Good (proper button element) |

**Classification:** Source-only.

## 2. Heading Hierarchy

| Page | Headings Used | Levels Skipped |
|------|--------------|----------------|
| Admin Dashboard | h5, h6 | h1-h4 skipped within dashboard; h5 used before h6 |
| Error Page | h1, h2 | h3-h6 skipped |

**Issue:** h5 and h6 are used without h3 or h4 ancestors, breaking semantic heading hierarchy.

**Classification:** Source-only.

## 3. Form Labels

**N/A** — no forms exist in the application.

## 4. Keyboard Navigation

| Element | Keyboard Accessible | Evidence |
|---------|-------------------|----------|
| Navbar links | Yes (native `<a>` with href) | `_Layout.cshtml` lines 23-33 |
| Navbar toggle | Yes (native `<button>`) | `_Layout.cshtml` lines 16-19 |
| Footer links | Yes (native `<a>` with href) | `_Layout.cshtml` line 47 |

**Classification:** Source-only.

## 5. Focus Visibility

| Element | Focus Style | Location |
|---------|-------------|----------|
| Buttons | Custom focus ring (`box-shadow: 0 0 0 0.1rem white, 0 0 0 0.25rem #258cfb`) | `site.css` lines 11-13 |
| Form controls | Same focus ring (but no forms exist) | `site.css` lines 11-13 |
| Nav links | Bootstrap default focus style | Bootstrap CSS |

**Classification:** Source-only.

## 6. ARIA Attributes

| Attribute | Usage | Location | Assessment |
|-----------|-------|----------|------------|
| `aria-controls` | Navbar toggle | `_Layout.cshtml` line 16 | Good |
| `aria-expanded` | Navbar toggle | `_Layout.cshtml` line 17 | Good |
| `aria-label` | Navbar toggle | `_Layout.cshtml` line 17 | Good ("Toggle navigation") |
| Other ARIA | None found | All views | Missing — no aria-label on charts, no aria-live regions, etc. |

**Classification:** Source-only.

## 7. Alternative Text

| Element | Alt Text | Location | Assessment |
|---------|----------|----------|------------|
| `<canvas>` charts | None | `Admin/Index.cshtml` lines 31, 34 | Missing — no fallback or aria-label for charts |
| `favicon.ico` | N/A | `wwwroot/favicon.ico` | N/A |
| Images | No images in views | All views | N/A |

**Classification:** Source-only.

## 8. Color Contrast

No custom contrast analysis possible without runtime rendering. Bootstrap default colors are generally WCAG AA compliant for normal text.

**Status:** UNKNOWN — cannot verify without runtime rendering.

## 9. Interactive Element Semantics

| Element | Semantic Role | Location |
|---------|--------------|----------|
| Navbar links | Link (`<a>`) | `_Layout.cshtml` |
| Navbar toggle | Button (`<button>`) | `_Layout.cshtml` |
| Cards | Generic `<div>` (not interactive) | `Admin/Index.cshtml` |
| Charts | `<canvas>` (no semantic role) | `Admin/Index.cshtml` |

**Classification:** Source-only.

## 10. Screen Reader Considerations

| Concern | Status | Details |
|---------|--------|---------|
| Charts inaccessible to screen readers | Issue | `<canvas>` elements have no aria-label, role, or fallback content |
| Dead links | Issue | Screen reader users will encounter 404s on 3 of 4 nav links |
| No skip navigation link | Issue | No "skip to content" link for keyboard users |
| No aria-live regions | Issue | No dynamic content announcements |
| Heading hierarchy broken | Issue | h1→h2→h5→h6 skips levels |

**Classification:** Source-only (INFERRED).

## 11. Error Identification

| Aspect | Status | Details |
|--------|--------|---------|
| Error page | Exists | `Views/Shared/Error.cshtml` |
| Error handler route | Broken | Points to `/Home/Error` but `HomeController` missing |
| Error messages | Generic | "An error occurred while processing your request" |
| Field-level errors | N/A | No forms exist |

**Classification:** Source-only.

## 12. Touch Target Usability

| Element | Size | Location | Assessment |
|---------|------|----------|------------|
| Navbar toggle button | Bootstrap default (~44px) | `_Layout.cshtml` lines 16-19 | Adequate |
| Nav links | Bootstrap default | `_Layout.cshtml` lines 23-33 | Adequate on desktop, may be small on collapsed mobile |

**Classification:** Source-only.

## 13. Identified Accessibility Issues

| Issue ID | Description | Location | Impact | Classification |
|----------|-------------|----------|--------|----------------|
| A11y-01 | Heading hierarchy skips levels (h1→h2→h5→h6) | `Error.cshtml`, `Admin/Index.cshtml` | Poor screen reader navigation | Source-only |
| A11y-02 | Charts have no accessible alternative | `Admin/Index.cshtml` lines 31, 34 | Screen reader users cannot access chart data | Source-only |
| A11y-03 | Dead navigation links | `_Layout.cshtml` lines 26-33, 47 | Users encounter errors when navigating | Source-only |
| A11y-04 | No skip-to-content link | `_Layout.cshtml` | Keyboard users must tab through navbar | Source-only |
| A11y-05 | No aria-label on charts | `Admin/Index.cshtml` lines 31, 34 | Charts inaccessible to screen readers | Source-only |

**Classification:** Source-only (static analysis). No automated testing performed.
