# 02 - Business Analysis

## Current business capability

**VERIFIED:** The code contains seeded employees, projects, and tasks. The dashboard calculates:

1. Task counts by status.
2. Total task duration by employee.
3. Completed-task counts by completion date.

Evidence:
- `TimeSheetDbContext.cs` — seed data and `DbSet` declarations.
- `TaskService.cs` — `GetTaskStatusCount()`, `GetTaskHoursCount()`, `GetDailyCompletedTask()`.
- `AdminController.cs` — `Index()` requests all three aggregates.

## Business data model

- An employee can have many tasks.
- A project can have many tasks.
- A task belongs to one employee and one project.

Evidence:
- `Employee.cs`, `Project.cs`, `ETask.cs`.
- `TaskConfiuration.cs` and `EmployeeConfigurations.cs` relationships.

## Status workflow

**VERIFIED:** `Status` has Pending, InProgress, and Completed values. The repository sets a task completion timestamp only when updating a task that is already marked Completed and lacks one.

Evidence:
- `GlobalBrands.TimeSheet.DAL/Common/Status.cs`
- `TaskRepository.cs` — `UpdateAsync()`

## Conflicts and gaps

- The README says employees log tasks and admins approve/reject entries, but no corresponding controllers/actions or views were found.
- The README says admins generate reports, but only dashboard charts were found.
- No approval state exists beyond task status.
- No timesheet period or timesheet-submission entity exists.
- No role, user account, or permission model exists in source.
