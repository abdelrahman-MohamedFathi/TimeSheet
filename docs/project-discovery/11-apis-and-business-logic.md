# 11 - APIs and Business Logic

## Route surface

The application exposes MVC routes conventionally:

- `GET /`
- `GET /Admin/Index`
- `GET /Employee/Index`

Evidence:
- `Program.cs` default route.
- `AdminController.Index` has `[HttpGet]`.
- `EmployeeController.Index` has no explicit HTTP attribute.

No REST API controllers or API endpoints were found.

## Business logic

### Task status counts

`TaskService.GetTaskStatusCount()` obtains employees and tasks, groups tasks by status, and adds the employee count to each status DTO.

### Hours per employee

`TaskService.GetTaskHoursCount()` groups tasks by `EmployeeId`, sums `ETask.NoOfHours`, and resolves employee names.

### Completed-task trend

`TaskService.GetDailyCompletedTask()` filters completed tasks with a completion date, groups by date, and sorts ascending.

## CRUD methods

Employee, project, and task services/repositories have Add/Update/Delete methods, but no controller actions call these methods. Therefore these methods are not reachable through the discovered web UI.
