# TimeSheet Project Discovery

## Purpose

This package documents the discovered state of the TimeSheet application in the currently opened repository. It is reverse-engineering and discovery documentation; it does not propose implementation.

## Project

- Name: TimeSheet
- Organization: Global Brands Group (GBG)
- Repository: `D:\A.M.F\GBG_Projects\TimeSheet-master`
- Classification: ASP.NET Core MVC timesheet/dashboard application
- Primary stack: .NET 8, ASP.NET Core MVC, Entity Framework Core 9, SQL Server

## Navigation

| Document | Scope |
|---|---|
| [01-project-overview.md](01-project-overview.md) | Project purpose and inventory |
| [02-business-analysis.md](02-business-analysis.md) | Business functions and actors |
| [03-features-and-functionalities.md](03-features-and-functionalities.md) | Verified and incomplete features |
| [04-user-roles-and-permissions.md](04-user-roles-and-permissions.md) | Roles and authorization |
| [05-user-journeys-and-workflows.md](05-user-journeys-and-workflows.md) | Main workflows |
| [06-architecture-and-design-patterns.md](06-architecture-and-design-patterns.md) | Component structure |
| [07-technologies-and-frameworks.md](07-technologies-and-frameworks.md) | Runtime and libraries |
| [08-backend-structure.md](08-backend-structure.md) | Controllers, services, repositories |
| [09-database-design-and-relationships.md](09-database-design-and-relationships.md) | Entities and schema |
| [10-authentication-and-authorization.md](10-authentication-and-authorization.md) | Identity status |
| [11-apis-and-business-logic.md](11-apis-and-business-logic.md) | Routes and calculations |
| [12-error-handling-and-validation.md](12-error-handling-and-validation.md) | Validation and errors |
| [13-security-analysis.md](13-security-analysis.md) | Evidence-based risks |
| [14-code-quality-and-maintainability.md](14-code-quality-and-maintainability.md) | Maintainability findings |
| [15-dependencies-and-integrations.md](15-dependencies-and-integrations.md) | Packages and external systems |
| [16-testing-and-quality-assurance.md](16-testing-and-quality-assurance.md) | Testing and build evidence |
| [17-technical-debt-and-known-issues.md](17-technical-debt-and-known-issues.md) | Consolidated issues |
| [18-glossary.md](18-glossary.md) | Domain and technical terms |

## Evidence convention

- **VERIFIED**: directly established from source or configuration.
- **INFERRED**: supported interpretation, not explicit confirmation.
- **UNKNOWN**: no repository evidence.
- **CONFLICTING**: repository areas disagree.

## Repository boundary

Inspected project source includes the solution, three .NET projects, EF migration/configuration code, MVC controllers and views, static assets, and existing README. Generated `bin`, `obj`, `.vs`, and bundled third-party assets were identified but treated as build artifacts rather than application source.
