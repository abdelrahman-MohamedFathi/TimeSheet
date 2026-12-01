# 09 - Database Design and Relationships

## Database

**VERIFIED:** SQL Server database name `TimeSheetDB` is configured in `appsettings.json` using a local server and integrated authentication. Credentials are not present.

Evidence:
- `TimeSheet/appsettings.json`
- `Program.cs` reads `DefaultConnection`.

## Entities

### Employee

- Key: `Employee Id`
- Name, email, phone, address, salary
- Optional `AzureObjectId`
- One-to-many Tasks

### Project

- Key: `Project Id`
- Name, description, date
- One-to-many Tasks

### ETask

- Key: `Task Id`
- Title, description, start/end dates, completion date
- Status and category enums
- Required employee and project foreign keys
- `NoOfHours` is `[NotMapped]`

## Relationships

- Employee 1 -> many Task
- Project 1 -> many Task
- Task cascades on delete for Employee and Project.

Evidence:
- `EmployeeConfigurations.cs`
- `ProjectConfigration.cs`
- `TaskConfiuration.cs`
- `InitialCreate.cs`

## Seed data

**VERIFIED:** The migration seeds 2 employees, 2 projects, and 8 tasks.
