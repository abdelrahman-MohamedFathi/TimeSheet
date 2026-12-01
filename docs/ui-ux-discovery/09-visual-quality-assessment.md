# 09 — Visual Quality Assessment (Workstream H)

## Assessment Method

All findings are **source-code inferred** (static analysis only). The .NET SDK is not installed, so the application could not be executed for runtime visual inspection. Visual findings are marked as "source-only" unless otherwise noted.

## 1. Layout

| Aspect | Observation | Evidence | Classification |
|--------|-------------|----------|----------------|
| Alignment | Navbar uses Bootstrap flexbox; container centered; dashboard cards in 3-column grid | `_Layout.cshtml` lines 13-37; `Admin/Index.cshtml` lines 7-26 | Source-only |
| Spacing | Bootstrap utility classes (`mb-3`, `mb-4`, `mt-4`, `mt-5`, `pb-3`) | `Admin/Index.cshtml`; `_Layout.cshtml` | Source-only |
| Content width | Bootstrap `container` class (responsive max-width) | `_Layout.cshtml` line 39 | Source-only |
| Visual hierarchy | Cards use `display-5` (large) for values, `h6` for titles; section headings use `h5` | `Admin/Index.cshtml` lines 20-21, 30, 33 | Source-only |
| Section organization | Two sections: status cards row, charts section | `Admin/Index.cshtml` lines 6-35 | Source-only |
| Grid consistency | `col-md-4` creates 3 equal columns on medium+ screens; stacks on mobile | `Admin/Index.cshtml` line 17 | Source-only |
| Density | Low density — cards are large with ample padding | Bootstrap `card` + `shadow-sm` | Source-only |
| White space | `mb-4` on cards, `mt-4`/`mt-5` on sections | `Admin/Index.cshtml` | Source-only |

## 2. Typography

| Aspect | Observation | Evidence | Classification |
|--------|-------------|----------|----------------|
| Readability | Base font 14px (16px at 768px+); system font stack | `site.css` lines 2-9 | Source-only |
| Hierarchy | h1 (error), h2 (error subtitle), h5 (section), h6 (card title) — skips h3/h4 | `Error.cshtml`; `Admin/Index.cshtml` | Source-only |
| Consistency | Bootstrap default font sizes throughout | All views | Source-only |
| Contrast | Bootstrap default text colors on white background | Bootstrap CSS | Source-only |
| Text overflow | No `text-truncate` classes; long text may overflow | `Admin/Index.cshtml` line 20 (`@card.Status`) | Source-only (INFERRED risk) |

## 3. Colors

| Aspect | Observation | Evidence | Classification |
|--------|-------------|----------|----------------|
| Brand consistency | Primary blue `#0077cc` for links; `#1b6ec2` for buttons | `_Layout.cshtml.css` lines 11, 14-18 | Source-only |
| Contrast | Bootstrap defaults meet WCAG AA for normal text (inferred) | Bootstrap CSS | Source-only |
| Semantic color usage | Status cards use semantic colors: bg-secondary (InProgress), bg-danger (Pending), bg-success (Completed) | `Admin/Index.cshtml` lines 9-15 | Source-only |
| Background relationships | White navbar (`bg-white`), white page background | `_Layout.cshtml` line 13 | Source-only |

## 4. Components

| Aspect | Observation | Evidence | Classification |
|--------|-------------|----------|----------------|
| Button consistency | No buttons exist in content views | All views | Source-only |
| Input consistency | No inputs exist | All views | Source-only |
| Table styling | No tables exist | All views | Source-only |
| Card design | Bootstrap cards with colored backgrounds, shadow, rounded corners | `Admin/Index.cshtml` lines 17-24 | Source-only |
| Modal presentation | No modals exist | All views | Source-only |
| Icon consistency | No icons used (no icon font referenced) | All views | Source-only |

## 5. Overall Quality

| Aspect | Observation | Evidence | Classification |
|--------|-------------|----------|----------------|
| Visual balance | Symmetrical 3-card grid; centered container | `Admin/Index.cshtml` lines 7-26 | Source-only |
| Professional appearance | Clean Bootstrap-based design; subtle shadows | `_Layout.cshtml.css`; `Admin/Index.cshtml` | Source-only |
| Consistency between pages | Only one content page exists; consistency cannot be assessed across pages | N/A | Source-only |
| Information hierarchy | Card values prominent (`display-5`); status labels smaller (`h6`) | `Admin/Index.cshtml` lines 20-21 | Source-only |
| Visual clutter | Low — minimal elements on screen | `Admin/Index.cshtml` | Source-only |
| Outdated patterns | Footer uses `position: absolute; bottom: 0` (legacy sticky footer pattern) | `_Layout.cshtml.css` lines 42-48 | Source-only |
| Alignment problems | None identified in source | N/A | Source-only |
| Spacing problems | None identified in source | N/A | Source-only |

## 6. Identified Visual Issues

| Issue ID | Description | Location | Impact | Classification |
|----------|-------------|----------|--------|----------------|
| VQ-01 | Footer absolutely positioned at bottom — may overlap content on short pages or create layout shifts | `_Layout.cshtml.css` lines 42-48 | Content may be hidden behind footer on short pages | Source-only (INFERRED) |
| VQ-02 | Heading hierarchy skips levels (h1→h2→h5→h6) — poor semantic structure | `Error.cshtml` lines 6-7; `Admin/Index.cshtml` lines 30, 33 | Accessibility and SEO impact | Source-only |
| VQ-03 | No visual indication of current page in navigation | `_Layout.cshtml` lines 23-33 | Users cannot tell which page they are on | Source-only |
| VQ-04 | Missing CSS file `TimeSheet.styles.css` — any styles in it are not applied | `_Layout.cshtml` line 9 | Intended styles missing; potential visual inconsistencies | Source-only (VERIFIED — file does not exist) |
| VQ-05 | Cards not clickable despite card affordance | `Admin/Index.cshtml` lines 17-24 | Users may expect cards to be interactive | Source-only (INFERRED) |

**Classification:** Source-only (static analysis). No runtime visual verification possible.
