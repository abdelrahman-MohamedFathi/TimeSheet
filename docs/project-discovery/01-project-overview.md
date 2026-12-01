# 01 - Project Overview

## Executive summary

**VERIFIED:** The repository is a .NET 8 web application named TimeSheet. Its existing README describes tracking employee tasks and hours, with employees logging entries and admins reviewing, approving/rejecting entries, and generating reports. The executable code only demonstrates employee/task/project data and an admin dashboard; it does not demonstrate entry submission, approval/rejection, report generation, or authentication.

Evidence:
- `README.md` — description of Timesheet features.
- `TimeSheet/GlobalBrands.TimeSheet.PL.csproj` — ASP.NET Core .NET 8 project.
- `TimeSheet/Controllers/AdminController.cs` — `Index()` builds dashboard aggregates.

## Application purpose

**VERIFIED:** The implementation currently provides a server-rendered MVC dashboard that summarizes task status, hours grouped by employee, and daily completed-task totals.

**INFERRED:** The intended business purpose is internal employee time and task tracking.

**UNKNOWN:** Operational ownership, service-level objectives, approval policies, and whether the README describes planned or complete behavior.

## Primary users

- **INFERRED:** Administrators use the dashboard.
- **INFERRED:** Employees are represented as database entities and have tasks, but no employee-facing UI is implemented by the discovered views.
- **UNKNOWN:** Actual users and identities; no authentication is configured.

## Inventory

- Solution: `TimeSheet.sln`
- Presentation project: `TimeSheet/`
- Business project: `GlobalBrands.TimeSheet.BL/`
- Data project: `GlobalBrands.TimeSheet.DAL/`
- Source controllers: 2
- Razor views: 5 source views
- Domain entities: Employee, Project, ETask
- Repositories: 3
- Services: 3
- EF migrations: 1
- Automated test projects: none found
