# 05 - User Journeys and Workflows

## Implemented journey: open dashboard

1. Request `/` or `/Admin/Index`.
2. MVC routing selects `AdminController.Index()`.
3. The controller calls task status, hours, and completion-trend services.
4. Services use repositories and EF Core to query SQL Server.
5. `DashboardViewModel` is returned to `Views/Admin/Index.cshtml`.
6. Razor renders status cards and serializes chart values.
7. `site.js` initializes Chart.js bar and line charts.

Evidence:
- `Program.cs` — default route.
- `AdminController.cs` — `Index()`.
- `TaskService.cs` — aggregate methods.
- `Admin/Index.cshtml` and `wwwroot/js/site.js`.

## Partial CRUD workflows

Employee, project, and task CRUD methods exist in service and repository layers. They are not exposed through implemented MVC actions or Razor forms.

## Broken navigation workflow

The layout links Employees, Tasks, and Projects to missing `AdminController` actions. Employee navigation also targets a controller with only `Index()` and no corresponding view folder.

## Unimplemented README workflows

- Employee task entry.
- Admin approval/rejection.
- Report generation.

These are **UNKNOWN** in source and cannot be documented as executable workflows.
