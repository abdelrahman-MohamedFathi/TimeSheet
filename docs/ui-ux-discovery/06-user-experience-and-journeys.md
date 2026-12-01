# 06 — User Experience & User Journeys (Workstream E)

## 1. Discovered User Roles

| Role | Representation | Authentication | UI Access |
|------|---------------|----------------|-----------|
| Administrator | `AdminController` + navbar label | None configured | Dashboard only (other nav links dead) |
| Employee | `Employee` entity + `EmployeeController` | None configured | No UI exists |

**Classification:** VERIFIED — no auth, no `[Authorize]`, no role-based UI differences.

## 2. User Journey: View Admin Dashboard (Implemented)

**Journey ID:** UJ-01  
**User goal:** Review team task status, hours logged, and daily completion trends  
**Starting page:** Application root (`/`) or `/Admin/Index`  
**User role:** Administrator (inferred — no auth)

### Sequence of Actions

| Step | Action | Screen | System Response |
|------|--------|--------|-----------------|
| 1 | Navigate to application root | Browser address bar | MVC routing selects `AdminController.Index()` |
| 2 | Controller loads data | — | Calls `ITaskService.GetTaskStatusCount()`, `GetTaskHoursCount()`, `GetDailyCompletedTask()` |
| 3 | Services query database | — | EF Core queries SQL Server via repositories |
| 4 | View renders | `Views/Admin/Index.cshtml` | Razor renders status cards + serializes chart data to `window.chartData` |
| 5 | Charts initialize | Browser | `site.js` creates Chart.js bar and line charts |

### Screens Involved

- `Views/Shared/_Layout.cshtml` — master layout (navbar, footer)
- `Views/Admin/Index.cshtml` — dashboard content

### Decisions Required

None — the dashboard is read-only with no user inputs.

### Expected Feedback

- Status cards display task counts by status (Pending/InProgress/Completed)
- Bar chart shows hours per employee
- Line chart shows daily completed task trend


## 3. User Journey: Navigate to Employees/Tasks/Projects (Broken)

**Journey ID:** UJ-02  
**User goal:** Manage employees, tasks, or projects  
**Starting page:** Admin Dashboard  
**User role:** Administrator (inferred)

### Sequence of Actions

| Step | Action | Screen | System Response |
|------|--------|--------|-----------------|
| 1 | Click "Employees" / "Tasks" / "Projects" in navbar | `_Layout.cshtml` | Browser requests `/Admin/Employee` / `/Admin/Task` / `/Admin/Project` |
| 2 | MVC routing | — | Controller action does not exist → 404 error |

### Screens Involved

None (destination views do not exist).

### Decisions Required

None.

### Expected Feedback

- Employee management interface
- Task management interface
- Project management interface

### Successful Outcome

None achievable — all links are dead.

### Failure Scenarios

| Scenario | Behavior |
|----------|----------|
| Click any non-Dashboard nav link | 404 Not Found or MVC error page |

### Potential Friction Points

- 3 of 4 navigation links lead to non-existent pages
- No error recovery or "page not found" guidance
- Users cannot complete any task management workflow

### Number of Steps

1 step (click) → immediate failure.

## 4. User Journey: Access Privacy Page (Broken)

**Journey ID:** UJ-03  
**User goal:** Read privacy policy  
**Starting page:** Any page  
**User role:** Any user

### Sequence of Actions

| Step | Action | Screen | System Response |
|------|--------|--------|-----------------|
| 1 | Click "Privacy" in footer | `_Layout.cshtml` line 47 | Browser requests `/Home/Privacy` |
| 2 | MVC routing | — | `HomeController` not found → error |

### Outcome

Failure — `HomeController` does not exist.

## 5. User Journey: Error Recovery (Broken Handler)

**Journey ID:** UJ-04  
**User goal:** Recover from an application error  
**Starting page:** Any page where an exception occurs  
**User role:** Any user

### Sequence of Actions

| Step | Action | Screen | System Response |
|------|--------|--------|-----------------|
| 1 | Exception occurs in application | — | `UseExceptionHandler("/Home/Error")` invoked |
| 2 | Error page redirect | `/Home/Error` | `HomeController` not found → secondary error |

### Outcome

Failure — the configured error handler route points to a non-existent controller. Users may see a generic ASP.NET error or 404 instead of the intended `Error.cshtml` view.

## 6. Unimplemented README Workflows

The following workflows described in `README.md` have no UI implementation:

| Workflow | Description | Status |
|----------|-------------|--------|
| Employee task entry | Employees log tasks with date, description, hours, status | **Not implemented** — no entry form |
| Admin approval/rejection | Admins review, approve, or reject entries | **Not implemented** — no approval UI |
| Report generation | Admins generate reports | **Not implemented** — no reports page |
| Employee dashboard | Employee-facing view | **Not implemented** — no Employee view |

## 7. UX Evaluation

| Criterion | Assessment | Evidence |
|-----------|-----------|----------|
| Task completion steps | Minimal (1 step for dashboard) | `AdminController.Index()` → single view |
| Unnecessary interactions | None (no interactions exist) | Read-only dashboard |
| Confusing terminology | "DashBoard" brand vs "Dashboard" nav link — inconsistent naming | `_Layout.cshtml` lines 15, 23 |
| Hidden actions | No actions at all (read-only) | `Admin/Index.cshtml` |
| Inconsistent feedback | No feedback mechanisms exist | No toasts, alerts, or notifications |
| Cognitive load | Low (simple dashboard) but low utility | Single page with cards + charts |
| Feature discoverability | Poor — 3 of 4 nav links dead | `_Layout.cshtml` navigation |
| Workflow interruptions | Error handler route broken | `Program.cs` line 40 |
| Authentication experience | None — no login/logout | No auth middleware |

**Classification:** VERIFIED for implemented journey; INFERRED for unimplemented workflows based on README comparison.
### Successful Outcome

User sees a populated dashboard with 3 status cards and 2 charts.

### Failure Scenarios

| Scenario | Behavior |
|----------|----------|
| Database unavailable | Exception → `UseExceptionHandler("/Home/Error")` → but HomeController missing → potential 404 or unhandled error |
| No data in database | Cards show zero counts, charts show empty datasets |
| Chart.js CDN unavailable | Charts fail to render; canvas elements remain blank |

### Potential Friction Points

- No interactive elements — user cannot filter, drill down, or export data
- No refresh button — must reload page to see updated data
- No indication of when data was last updated
- No empty state message if no tasks exist

### Number of Steps

1 step (page load) — minimal friction, but also minimal functionality.

**Classification:** VERIFIED — confirmed by reading controller, services, and view.