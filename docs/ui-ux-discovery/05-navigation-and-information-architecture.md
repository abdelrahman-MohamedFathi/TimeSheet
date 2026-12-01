# 05 — Navigation & Information Architecture (Workstream D)

## 1. Navigation Structure

### Main Navigation (Top Navbar)

**Location:** `Views/Shared/_Layout.cshtml` lines 13-37

The navigation is a Bootstrap navbar with:
- **Brand:** "DashBoard" linking to `Home/Index` (HomeController does not exist — dead link)
- **4 nav links:**
  1. Dashboard → `Admin/Index` (VERIFIED — exists)
  2. Employees → `Admin/Employee` (VERIFIED — dead link, action missing)
  3. Tasks → `Admin/Task` (VERIFIED — dead link, action missing)
  4. Projects → `Admin/Project` (VERIFIED — dead link, action missing)

### Navbar Markup Analysis

```html
<nav class="navbar navbar-expand-sm navbar-toggleable-sm navbar-light bg-white border-bottom box-shadow mb-3">
```

- `navbar-expand-sm`: Collapses at 576px and below
- `navbar-light`: Dark text on light background
- `bg-white`: White background
- `border-bottom`: Bottom border (#e5e5e5)
- `box-shadow`: Subtle shadow
- `mb-3`: Margin bottom

The navbar collapse target is `.navbar-collapse` (line 16), but the collapsible content uses class `navbar-collapse collapse d-sm-inline-flex justify-content-between mx-auto` (line 20) — the `d-sm-inline-flex` means it's always visible as flex on small+ screens, and `collapse` on smaller screens. This is a non-standard Bootstrap pattern that may not collapse correctly.

### Footer Link

- Privacy link → `Home/Privacy` (HomeController does not exist — dead link)

## 2. Navigation Hierarchy

```
TimeSheet Application
├── Dashboard (/) — Admin/Index — IMPLEMENTED
├── Employees (/Admin/Employee) — Admin/Employee — MISSING (dead link)
├── Tasks (/Admin/Task) — Admin/Task — MISSING (dead link)
├── Projects (/Admin/Project) — Admin/Project — MISSING (dead link)
└── Privacy (/Home/Privacy) — HomeController.Privacy — MISSING (controller not found)
```

There is no secondary navigation, sidebar, or nested menu structure. All navigation is flat and contained in the top navbar.

## 3. Page Relationships

| From | To | Relationship | Status |
|------|-----|--------------|--------|
| Any page | Dashboard | Navbar link | VERIFIED (works) |
| Any page | Employees | Navbar link | BROKEN (dead link) |
| Any page | Tasks | Navbar link | BROKEN (dead link) |
| Any page | Projects | Navbar link | BROKEN (dead link) |
| Any page | Privacy | Footer link | BROKEN (dead link) |
| Dashboard | (none) | No in-page links | VERIFIED (read-only) |

## 4. Role-Based Navigation Differences

**VERIFIED:** No role-based navigation exists. No authentication, no `[Authorize]` attributes, no role checks. All users see the same navigation.

## 5. Dead Links

| Link | URL | Target Controller | Target Action | Status |
|------|-----|-------------------|---------------|--------|
| Employees | `/Admin/Employee` | `AdminController` | `Employee()` | **MISSING** — action not implemented |
| Tasks | `/Admin/Task` | `AdminController` | `Task()` | **MISSING** — action not implemented |
| Projects | `/Admin/Project` | `AdminController` | `Project()` | **MISSING** — action not implemented |
| Brand/Dashboard | `/` (Home/Index) | `HomeController` | `Index()` | **MISSING** — controller not found |
| Privacy | `/Home/Privacy` | `HomeController` | `Privacy()` | **MISSING** — controller not found |

Only the "Dashboard" nav link resolves to an existing view.

## 6. Missing Navigation

- No login/logout links (no authentication)
- No user profile link
- No "back to dashboard" link from error page
- No breadcrumbs
- No sidebar navigation for mobile
- No "help" or "documentation" links

## 7. Confusing Navigation Patterns

| Issue | Description | Location |
|-------|-------------|----------|
| Brand links to non-existent HomeController | The navbar brand "DashBoard" points to `Home/Index` but no HomeController exists | `_Layout.cshtml` line 15 |
| 3 of 4 nav links are dead | Employees, Tasks, Projects all point to missing actions | `_Layout.cshtml` lines 26-33 |
| Footer Privacy link is dead | Points to `Home/Privacy` but no HomeController exists | `_Layout.cshtml` line 47 |
| No visual indication of current page | Nav links have no active state styling | `_Layout.cshtml` lines 23-33 |
| Non-standard collapse pattern | `d-sm-inline-flex` combined with `collapse` class may prevent proper mobile collapse | `_Layout.cshtml` line 20 |

## 8. Inconsistent Navigation Behavior

- The brand link ("DashBoard") goes to HomeController (missing), while the first nav link ("Dashboard") goes to Admin/Index (works) — inconsistent destinations for similarly named links
- All nav links use `text-dark` with no hover/active distinction beyond Bootstrap defaults

## Sitemap (Mermaid)

See `diagrams/application-sitemap.mmd`.

## User Orientation

Users cannot reliably understand where they are because:
1. No active state on nav links (no visual indicator of current page)
2. Page title shows `@ViewData["Title"] - TimeSheet` — Dashboard sets title to "Admin Dashboard" but other pages would not have titles set
3. No breadcrumbs to show navigation path

**Classification:** VERIFIED — confirmed by reading `_Layout.cshtml`, `AdminController.cs`, `EmployeeController.cs`, and checking for missing views/controllers.
