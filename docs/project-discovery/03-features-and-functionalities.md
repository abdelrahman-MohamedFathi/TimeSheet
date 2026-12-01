# 03 - Features and Functionalities

| Feature | Status | Evidence |
|---|---|---|
| Admin dashboard | Partially implemented | `AdminController.Index()` loads status/hour/trend models and `Views/Admin/Index.cshtml` renders cards/charts |
| Task-status summary | Implemented | `TaskService.GetTaskStatusCount()` groups tasks by status |
| Hours per employee | Implemented | `TaskService.GetTaskHoursCount()` sums `NoOfHours` by employee |
| Daily completed-task trend | Implemented | `TaskService.GetDailyCompletedTask()` groups completed tasks by completion date |
| Employee CRUD services/repositories | Partially implemented | Employee service/repository methods exist, but no AdminController employee actions/views exist |
| Project CRUD services/repositories | Partially implemented | Project service/repository methods exist, but no controller actions/views exist |
| Task CRUD services/repositories | Partially implemented | Task service/repository methods exist, but no controller actions/views exist |
| Employee controller | Stub | `EmployeeController.Index()` returns `View()` and no view exists under `Views/Employee/` |
| Authentication | Not implemented | No Identity/auth middleware or `[Authorize]` usage found |
| Approval/rejection | Not implemented | No action or entity field for approval/rejection |
| Report generation | Not implemented | No report endpoint or report library usage found |
| Data seeding | Implemented | `TimeSheetDbContext.OnModelCreating()` seeds 2 employees, 2 projects, and 8 tasks |

## Dashboard details

**VERIFIED:** Chart data is serialized into `window.chartData` by the Razor view and rendered by Chart.js in `site.js`.

## Navigation status

**CONFLICTING:** `_Layout.cshtml` links to Admin `Employee`, `Task`, and `Project` actions, but `AdminController` exposes only `Index()`. Those links lead to missing actions.
