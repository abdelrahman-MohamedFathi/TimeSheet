# 17 - Technical Debt and Known Issues

## High priority

1. Authentication and authorization are absent.
2. Admin navigation links to nonexistent Employee, Task, and Project actions.
3. CRUD service/repository implementations are not exposed through working UI actions.
4. Task create/update omit required relationships or overwrite fields.
5. Product README behavior (logging, approval, reporting) is not implemented.

## Medium priority

1. Incorrect async existence checks in update/delete methods.
2. Project update does not set ID.
3. Employee and task update paths create detached entities rather than modifying tracked entities.
4. The exception handler references a nonexistent `Home` controller.
5. Employee email and Azure object ID constraints/usage are undefined.
6. Chart.js is loaded from a CDN with no Subresource Integrity attribute.
7. Partial/no validation on task and project create DTOs.

## Low priority

1. Typographical names for classes/configurations.
2. Mixed file naming and namespace mismatch conventions.
3. No automated tests.
4. No CI/CD or deployment documentation.

## Known unknowns

- Whether generated `bin` and `obj` reflect a successful or stale build.
- Whether SQL migrations are applied to a live database.
- Whether infrastructure supplies omitted authentication.
- Whether the README is aspirational or stale.
