# 06 - Architecture and Design Patterns

## Architecture

**VERIFIED:** The solution is organized into presentation, business, and data projects:

```text
Browser/Razor
    -> MVC Controllers
    -> Business Services
    -> Repositories
    -> EF Core DbContext
    -> SQL Server
```

Evidence:
- Presentation project references the BL project.
- BL project references the DAL project.
- `Program.cs` registers MVC, repositories, services, and `TimeSheetDbContext`.

## Patterns

- Layered architecture.
- Dependency injection via constructor injection and service registration.
- Repository pattern for entities.
- Service layer for DTO transformation and aggregate calculations.
- Interface-driven service/repository contracts.
- MVC view model for dashboard rendering.

## Important architectural observations

- Repositories and services are directly synchronous in interface shape but asynchronous in EF operations.
- The controller contains no direct EF access.
- The presentation layer depends on BL DTOs and DAL entities indirectly through service return types.
- No API project/controller was found; the application is MVC only.

## Architecture classification

**VERIFIED:** Modular monolith with separate assemblies, not microservices.
