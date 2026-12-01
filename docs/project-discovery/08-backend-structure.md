# 08 - Backend Structure

## Project structure

### Presentation

`TimeSheet/`
- `Program.cs`
- `Controllers/`
- `Views/`
- `ViewModels/`
- `wwwroot/`

### Business

`GlobalBrands.TimeSheet.BL/`
- DTOs grouped by employee, project, and task.
- Employee, project, and task service interfaces and implementations.

### Data

`GlobalBrands.TimeSheet.DAL/`
- entities
- EF configurations
- `TimeSheetDbContext`
- repositories
- migration
- status/category enums

## Controllers

- `AdminController.Index()`:
  - calls task service aggregate methods
  - constructs `DashboardViewModel`
- `EmployeeController.Index()`:
  - accepts `IEmployeeService`
  - returns `View()` without model or implementation

## Services

- `EmployeeService`: list/get/add/update/delete.
- `ProjectService`: list/get/add/update/delete.
- `TaskService`: list/get/add/update/delete plus dashboard calculations.

## Repositories

All repositories use `TimeSheetDbContext` and async EF Core methods.

Evidence:
- `EmployeeRepository.cs`
- `ProjectRepository.cs`
- `TaskRepository.cs`
