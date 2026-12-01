# 02 — Page & Screen Inventory (Workstream B)

## Summary

The application contains **1 implemented content page** (Admin Dashboard), **1 error page**, and **1 master layout**. The navigation bar references **4 additional pages that do not exist**, resulting in dead links.

| # | Page Name | Route / URL | Purpose | Intended User | Layout | Status | Auth Required |
|---|-----------|-------------|---------|---------------|--------|--------|---------------|
| 1 | Admin Dashboard | `/` or `/Admin/Index` | View task status summary, hours per employee, daily completed-task trend | Administrator | `_Layout.cshtml` | Implemented (VERIFIED) | No |
| 2 | Error Page | `/Home/Error` (configured) | Display generic error message | Any user | `_Layout.cshtml` (not used — standalone) | Implemented (VERIFIED) | No |
| 3 | Employees | `/Admin/Employee` | Manage employees (intended) | Administrator | `_Layout.cshtml` | **Missing — dead link** (VERIFIED) | No |
| 4 | Tasks | `/Admin/Task` | Manage tasks (intended) | Administrator | `_Layout.cshtml` | **Missing — dead link** (VERIFIED) | No |
| 5 | Projects | `/Admin/Project` | Manage projects (intended) | Administrator | `_Layout.cshtml` | **Missing — dead link** (VERIFIED) | No |
| 6 | Privacy | `/Home/Privacy` | Privacy policy (intended) | Any user | `_Layout.cshtml` | **Missing — HomeController not found** (VERIFIED) | No |

**Classification:** VERIFIED — confirmed by reading all view files, controllers, and layout navigation.

## Detailed Page Analysis

### Page 1 — Admin Dashboard

- **View file:** `TimeSheet/Views/Admin/Index.cshtml`
- **Controller:** `TimeSheet/Controllers/AdminController.cs`, action `Index()` (lines 19-33)
- **Route:** `/Admin/Index` (default route `/`)
- **ViewModel:** `DashboardViewModel` (`TimeSheet/ViewModels/DashboardViewModel.cs`)
- **Purpose:** Display aggregated task metrics: status counts, hours per employee, daily completed-task trend
- **Intended user:** Administrator / manager reviewing team productivity
- **Main layout:** `_Layout.cshtml` — navbar + container + main + footer
- **Main sections:**
  1. Status cards row (3 columns, `col-md-4`) — lines 7-26
  2. Charts section — lines 28-35
- **Components used:**
  - Bootstrap cards (`card`, `card-body`, `card-title`, `shadow-sm`, `rounded-3`)
  - Bootstrap grid (`row`, `col-md-4`, `mb-4`)
  - Chart.js `<canvas>` elements (`hoursChart`, `dailyTrendChart`)
  - Dynamic card background colors based on `card.Status` (lines 9-15)
- **Available actions:** None (read-only dashboard; no buttons, links, or interactive controls within the page content)
- **Data displayed:**
  - Task count by status (Pending, InProgress, Completed) with color-coded cards
  - Hours per employee (bar chart)
  - Daily completed tasks trend (line chart)
- **Backend dependencies:**
  - `ITaskService.GetTaskStatusCount()`
  - `ITaskService.GetTaskHoursCount()`
  - `ITaskService.GetDailyCompletedTask()`
  - `IEmployeeRepository`, `ITaskRepository` via EF Core → SQL Server
- **Authentication requirements:** None (no `[Authorize]` attribute, no authentication middleware)
- **Responsive implementation:** Bootstrap grid (`col-md-4`) stacks on mobile; charts are responsive via Chart.js `responsive: true`
- **Implementation status:** Implemented (VERIFIED)

### Page 2 — Error Page

- **View file:** `TimeSheet/Views/Shared/Error.cshtml`
- **Model:** `ErrorViewModel` (`TimeSheet/ViewModels/ErrorViewModel.cs`)
- **Route:** Configured via `UseExceptionHandler("/Home/Error")` in `Program.cs` line 40 — **but no `HomeController` exists** (CONFLICTING / broken)
- **Purpose:** Display generic error message when an unhandled exception occurs
- **Intended user:** Any user encountering an error
- **Main layout:** None specified (standalone view; `_ViewStart.cshtml` sets `_Layout` but the exception handler may bypass it)
- **Main sections:**
  1. Error heading (`h1.text-danger`)
  2. Subheading (`h2.text-danger`)
  3. Request ID (conditional, if `ShowRequestId`)
  4. Development mode notice
- **Components used:** None (plain HTML headings and paragraphs)
- **Available actions:** None
- **Data displayed:** Optional Request ID
- **Backend dependencies:** None
- **Authentication requirements:** None
- **Responsive implementation:** None specific (relies on Bootstrap container via layout if applied)
- **Implementation status:** Implemented but exception-handler route is broken (CONFLICTING — route points to non-existent `HomeController`)

### Pages 3-6 — Missing Pages (Dead Links)

All four pages referenced in `_Layout.cshtml` navigation are missing:

| Page | Referenced in | Expected Controller Action | Actual Controller Actions | Issue |
|------|--------------|---------------------------|---------------------------|-------|
| Employees | `_Layout.cshtml` line 26 | `AdminController.Employee()` | Only `Index()` exists | **Dead link** (VERIFIED) |
| Tasks | `_Layout.cshtml` line 29 | `AdminController.Task()` | Only `Index()` exists | **Dead link** (VERIFIED) |
| Projects | `_Layout.cshtml` line 32 | `AdminController.Project()` | Only `Index()` exists | **Dead link** (VERIFIED) |
| Privacy | `_Layout.cshtml` line 47 | `HomeController.Privacy()` | `HomeController` not found | **Dead link** (VERIFIED) |

## Pages Not Linked in Main Navigation

No additional pages were discovered beyond those listed above. The application has no:
- Login / authentication screens
- User profile pages
- Registration screens
- Settings pages
- Administrative user management screens
- Modal or dialog views (no modal markup in any view)
- Empty states
- Create/edit forms

## Screens Not Implemented (Referenced in README but Absent from Code)

The project README describes features that have no corresponding UI:

| README Feature | Expected UI | Actual Status |
|---------------|-------------|---------------|
| Employees log tasks with date, description, hours, status | Task entry form | **Not implemented** |
| Admins review, approve, or reject entries | Approval/rejection interface | **Not implemented** |
| Generate reports | Reports page | **Not implemented** |
| Employee-facing dashboard | Employee dashboard | **Not implemented** |

**Classification:** VERIFIED — confirmed by comparing README.md against all discovered views and controllers.

## Page Inventory Matrix

| Page | Implemented | Linked in Nav | Has View | Has Controller Action | Has Backend Service | Auth | Responsive | Notes |
|------|-------------|---------------|----------|----------------------|---------------------|------|------------|-------|
| Admin Dashboard | Yes | Yes | Yes | Yes | Yes | No | Partial | Only functional page |
| Error Page | Yes | No (footer) | Yes | No (exception handler) | No | No | Partial | Handler route broken |
| Employees | No | Yes | No | No | No | No | N/A | Dead link |
| Tasks | No | Yes | No | No | No | No | N/A | Dead link |
| Projects | No | Yes | No | No | No | No | N/A | Dead link |
| Privacy | No | Yes | No | No | No | No | N/A | HomeController missing |
