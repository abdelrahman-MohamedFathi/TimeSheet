# 13 — Backend Integration & Frontend Data Handling (Workstream L)

## 1. API Client

**No API client exists.** The frontend is server-rendered ASP.NET Core MVC. There are no `fetch`, `axios`, `HttpClient`, or AJAX calls in the frontend code.

**Classification:** VERIFIED — `wwwroot/js/site.js` contains only Chart.js initialization; no HTTP client code.

## 2. HTTP Requests

All data loading happens server-side through controller → service → repository → EF Core → SQL Server.

| Request | Initiator | Endpoint | Method | Payload |
|---------|-----------|----------|--------|---------|
| Page load | Browser | `/Admin/Index` | GET | None |
| Static assets | Browser | `/lib/...`, `/css/...`, `/js/...` | GET | None |
| Chart data | None (server-serialized) | N/A | N/A | Serialized via `window.chartData` in Razor |

**Classification:** VERIFIED — no client-side HTTP requests found.

## 3. Request Payloads

No client-side request payloads (no forms, no AJAX).

**Classification:** VERIFIED.

## 4. Response Handling

| Aspect | Implementation | Location |
|--------|---------------|----------|
| HTML response | Razor view rendered server-side | `Views/Admin/Index.cshtml` |
| JSON data injection | `@Html.Raw(Json.Serialize(...))` into `window.chartData` | `Admin/Index.cshtml` lines 38-48 |
| Error response | `UseExceptionHandler("/Home/Error")` (broken route) | `Program.cs` line 40 |
| 404 handling | Default ASP.NET Core MVC 404 | Convention |

**Classification:** VERIFIED.

## 5. Data Mapping

| Backend Entity/DTO | Frontend ViewModel | Mapping Location |
|-------------------|-------------------|------------------|
| `TaskStatusDTO` (Status, TaskCount, EmployeeCount) | `DashboardViewModel.DashboardCard` | `AdminController.Index()` lines 22-31 |
| `TaskHoursDTO` (EmployeeName, TotalHours, EmployeeId) | `DashboardViewModel.TaskPerHour` | `AdminController.Index()` lines 22-31 |
| `TaskTrendDTO` (Date, CompletedCount) | `DashboardViewModel.TaskDailyTrend` | `AdminController.Index()` lines 22-31 |

**Classification:** VERIFIED — confirmed by reading `AdminController.cs` and `DashboardViewModel.cs`.

## 6. Loading States

No frontend loading states. Server-rendered page loads synchronously.

**Classification:** VERIFIED — no loading indicators in any view.

## 7. Error Handling

| Aspect | Implementation | Location | Status |
|--------|---------------|----------|--------|
| Exception handler | `UseExceptionHandler("/Home/Error")` | `Program.cs` line 40 | **BROKEN** — HomeController missing |
| Error view | `Views/Shared/Error.cshtml` | `Views/Shared/Error.cshtml` | Implemented but unreachable via handler |
| Service exceptions | Propagate up to controller | BL services | Unhandled (bubble to exception handler) |

**Classification:** VERIFIED (broken route confirmed).

## 8. Authentication Tokens

No authentication configured. No tokens, cookies, or auth headers.

**Classification:** VERIFIED — `Program.cs` has `UseAuthorization()` but no `AddAuthentication()`.

## 9. Authorization-Dependent Rendering

No `[Authorize]` attributes, no role checks, no conditional UI based on user identity.

**Classification:** VERIFIED — no authorization attributes found on controllers or actions.

## 10. Form Submission

No forms exist. No POST actions in controllers.

**Classification:** VERIFIED.

## 11. Data Refresh

No auto-refresh, no polling, no WebSocket, no SignalR. Data is fetched once on page load.

**Classification:** VERIFIED — no refresh mechanisms found in `site.js` or views.

## 12. Search and Pagination

No search or pagination implemented. No list views exist.

**Classification:** VERIFIED — no search inputs, pagination controls, or list views.

## 13. Duplicate Requests

No client-side requests, so no duplicates possible.

**Classification:** VERIFIED.

## 14. Missing Error Handling

| Issue | Location | Impact |
|-------|----------|--------|
| Error handler route points to missing controller | `Program.cs` line 40 | Errors may show generic ASP.NET page instead of `Error.cshtml` |
| No try/catch in controller for service failures | `AdminController.cs` lines 19-33 | Unhandled exceptions bubble to exception handler |
| No fallback if Chart.js CDN fails | `site.js` | Charts silently fail |

**Classification:** VERIFIED (broken route); Source-only (other items).

## 15. Hardcoded Data

No hardcoded data in frontend. All data comes from backend services.

**Classification:** VERIFIED.

## 16. Mock Data

No mock data found in frontend.

**Classification:** VERIFIED.

## 17. UI/Backend Inconsistencies

| Issue | Description | Location |
|-------|-------------|----------|
| Dashboard cards show status counts but no drill-down | Cards are static; clicking does nothing | `Admin/Index.cshtml` lines 17-24 |
| `window.chartData` serialized but no error handling if empty | Empty arrays render blank charts | `Admin/Index.cshtml` lines 38-48 |
| Navigation links to actions that don't exist | 3 of 4 nav links broken | `_Layout.cshtml` lines 26-33 |

**Classification:** VERIFIED.

## 18. Data Synchronization Issues

No client-side state to synchronize. Data is fresh on each page load.

**Classification:** VERIFIED.
