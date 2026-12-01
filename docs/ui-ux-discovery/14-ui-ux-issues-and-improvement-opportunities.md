# 14 — UI/UX Issues & Improvement Opportunities (Workstream M)

## Prioritized Issue Register

| ID | Title | Affected Page/Component | Problem Description | Evidence | Current Behavior | User Impact | Severity | Suggested Improvement | Expected Benefit | Dependencies | Confidence |
|----|-------|------------------------|---------------------|----------|-----------------|-------------|----------|----------------------|------------------|--------------|------------|
| P0-01 | Dead navigation links — Employees, Tasks, Projects | `_Layout.cshtml` (navbar) | 3 of 4 nav links point to non-existent controller actions | `_Layout.cshtml` lines 26-33; `AdminController.cs` only has `Index()` | Clicking yields 404/MVC error | Users cannot access any task/employee/project management features | P0 — Critical blocker | Implement `AdminController.Employee()`, `Task()`, `Project()` actions and corresponding views, or remove links from nav | Restores core navigation; enables task management | Controller actions + views | VERIFIED |
| P0-02 | Broken exception handler route | `Program.cs` line 40 | `UseExceptionHandler("/Home/Error")` references non-existent `HomeController` | `Program.cs` line 40; no `HomeController` found | Errors may show unhandled ASP.NET page instead of `Error.cshtml` | Poor error recovery experience | P0 — Critical blocker | Create `HomeController` with `Error()` action, or redirect to existing `Shared/Error.cshtml` | Graceful error handling | Controller + view | VERIFIED |
| P0-03 | Missing CSS file referenced in layout | `_Layout.cshtml` line 9 | `~/TimeSheet.styles.css` referenced but file does not exist | `_Layout.cshtml` line 9; file system check = False | 404 network request on every page load | Wasted bandwidth; intended styles missing | P0 — Critical blocker | Create `wwwroot/TimeSheet.styles.css` or remove reference | Eliminates 404; applies intended styling | CSS file | VERIFIED |
| P0-04 | No create/edit forms for tasks, employees, projects | All views | Zero `<form>` elements exist; README describes task logging and approval but no UI | All view files read; no `<form>`, `<input>`, `<select>` found | Users cannot create, edit, or delete any data | Core business workflows (task entry, approval) impossible | P0 — Critical blocker | Implement create/edit forms with validation for Employee, Task, Project | Enables core business functionality | Views, controllers, services | VERIFIED |
| P0-05 | No authentication or authorization | `Program.cs` | No `AddAuthentication()`, no `[Authorize]` attributes | `Program.cs` lines 48-50; controllers have no auth attributes | All routes accessible to anyone; no identity | Security risk; no role-based access | P0 — Critical blocker | Implement ASP.NET Core Identity or authentication middleware | Secure application; enable role-based UI | Auth infrastructure | VERIFIED |

| P1-06 | Heading hierarchy skips levels | `Error.cshtml`, `Admin/Index.cshtml` | h1→h2→h5→h6 without h3/h4 | `Error.cshtml` lines 6-7; `Admin/Index.cshtml` lines 30, 33 | Poor semantic structure | Screen reader navigation impaired | P1 — High impact | Fix heading hierarchy to use sequential levels | Better accessibility | View edits | Source-only |
| P1-07 | Charts inaccessible to screen readers | `Admin/Index.cshtml` lines 31, 34 | `<canvas>` elements have no aria-label, role, or fallback | `Admin/Index.cshtml` lines 31, 34 | Screen reader users cannot access chart data | Accessibility barrier | P1 — High impact | Add `aria-label`, `role`, and fallback content to charts | Chart data accessible | View edits | Source-only |
| P1-08 | No skip-to-content link | `_Layout.cshtml` | No "skip to content" for keyboard users | `_Layout.cshtml` | Keyboard users must tab through entire navbar | Keyboard navigation burden | P1 — High impact | Add skip-to-content link at top of page | Better keyboard accessibility | Layout edit | Source-only |
| P1-09 | No visual indication of current page | `_Layout.cshtml` lines 23-33 | Nav links have no active state class | `_Layout.cshtml` lines 23-33 | Users cannot tell which page they are on | Disorientation | P1 — High impact | Add `active` class to current nav link | Clear page context | Layout edit | Source-only |
| P1-10 | Missing Privacy page (HomeController) | `_Layout.cshtml` line 47 | Footer Privacy link points to non-existent `HomeController.Privacy` | `_Layout.cshtml` line 47; no `HomeController` | Clicking Privacy yields error | Users cannot access privacy policy | P1 — High impact | Create `HomeController` or remove Privacy link | Working footer navigation | Controller + view | VERIFIED |
| P2-11 | Unused jQuery Validation (~15KB payload) | `_ValidationScriptsPartial.cshtml` | Validation scripts referenced but no forms exist | `_ValidationScriptsPartial.cshtml`; no `<form>` in any view | Unnecessary ~15KB download | Slightly slower page load | P2 — Medium impact | Remove validation partial reference or implement forms | Reduced payload | View edit | VERIFIED |
| P2-12 | Non-standard navbar collapse pattern | `_Layout.cshtml` line 20 | `d-sm-inline-flex` combined with `collapse` class | `_Layout.cshtml` line 20 | Mobile navbar may not collapse correctly | Poor mobile navigation | P2 — Medium impact | Fix Bootstrap navbar classes to standard pattern | Reliable mobile navigation | Layout edit | Source-only |
| P2-13 | No refresh button on dashboard | `Admin/Index.cshtml` | No way to refresh data without full page reload | `Admin/Index.cshtml` | Stale data until page reload | Users may see outdated metrics | P2 — Medium impact | Add refresh button with Ajax or full reload | Current data on demand | View + JS | INFERRED |
| P2-14 | No empty state on dashboard | `Admin/Index.cshtml` | No message when no tasks exist | `Admin/Index.cshtml` | Blank cards/charts with no context | Confusion when no data | P2 — Medium impact | Add empty state messaging | Clear communication when no data | View edit | INFERRED |
| P3-15 | Inconsistent naming: "DashBoard" brand vs "Dashboard" nav link | `_Layout.cshtml` lines 15, 23 | Brand says "DashBoard", nav says "Dashboard" | `_Layout.cshtml` lines 15, 23 | Minor terminology inconsistency | Slight user confusion | P3 — Minor refinement | Align naming (both "Dashboard") | Consistent terminology | Layout edit | VERIFIED |
| P3-16 | Footer absolutely positioned | `_Layout.cshtml.css` lines 42-48 | `.footer { position: absolute; bottom: 0; }` | `_Layout.cshtml.css` lines 42-48 | May overlap content on short pages | Layout issue | P3 — Minor refinement | Use flexbox sticky footer pattern | Better layout | CSS edit | Source-only |
| P3-17 | Chart.js from CDN without Subresource Integrity | `_Layout.cshtml` line 52 | No `integrity` attribute on Chart.js script | `_Layout.cshtml` line 52 | CDN compromise risk; no integrity verification | Security risk | P3 — Minor refinement | Add `integrity` attribute or self-host Chart.js | Supply chain security | Layout edit | Source-only |


## Issues by Category

### Functional UI Bugs (P0)
- P0-01: Dead navigation links
- P0-02: Broken exception handler route
- P0-03: Missing CSS file
- P0-05: No authentication/authorization

### Missing Core Functionality (P0)
- P0-04: No create/edit forms

### Usability Problems (P1)
- P1-09: No visual indication of current page
- P1-03 (subset of P0-01): Dead links affect usability

### Visual Inconsistencies (P2-P3)
- P3-15: Inconsistent naming
- P3-16: Footer positioning
- VQ-01 to VQ-05 (from visual quality assessment)

### Accessibility Issues (P1)
- P1-06: Heading hierarchy
- P1-07: Chart accessibility
- P1-08: Skip-to-content
- A11y-01 to A11y-05 (from accessibility analysis)

### Responsive Problems (P2)
- P2-12: Navbar collapse pattern
- RD-01 to RD-03 (from responsive analysis)

### Performance Issues (P0-P3)
- PERF-01: Missing CSS 404
- PERF-02: Unused validation scripts
- PERF-03: Render-blocking CSS
- PERF-04: CDN without SRI

### Enhancement Opportunities (P2-P3)
- P2-13: Refresh button
- P2-14: Empty state
- P3-17: SRI on CDN

## Improvement Opportunities (Not Prioritized as Issues)

| Opportunity | Description | Potential Benefit |
|-------------|-------------|-------------------|
| Export dashboard data | CSV/PDF export of charts and cards | Better reporting |
| Date range filtering | Filter dashboard by date range | More focused insights |
| Drill-down from cards | Click card to see tasks by status | Deeper data exploration |
| Real-time updates | SignalR or polling for live data | Current information |
| Dark mode | Alternative color theme | User preference |
| Mobile app | Responsive mobile experience | Accessibility on phones |

**Classification:** All issues VERIFIED or Source-only based on evidence in the respective workstream documents. No issues were implemented or modified.
