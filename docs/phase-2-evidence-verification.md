# TimeSheet - Phase 2 Evidence-Based Verification

This report independently strengthens the earlier discovery findings. It adds exact source evidence and rechecks uncertain areas. It does not modify application source or documentation source files.

## Classification legend

- **CONFIRMED** - directly demonstrated by source code.
- **PARTIALLY CONFIRMED** - some aspects are demonstrated, but runtime or deployment behavior remains unknown.
- **INCORRECT** - contradicted by source code or based on an unsupported claim.
- **UNVERIFIABLE** - repository evidence is insufficient or execution is unavailable.

## 1. Evidence Matrix

### EV-01 - No authentication or authorization implementation

- **Classification:** CONFIRMED
- **Exact files and lines:**
  - `TimeSheet/Program.cs` lines 16-18: MVC only.
  - `TimeSheet/Program.cs` lines 34-52: authorization middleware and routing are configured, but authentication is not registered or enabled.
  - `TimeSheet/Properties/launchSettings.json` lines 3-6: Windows authentication is disabled and anonymous authentication is enabled.
- **Relevant excerpt:**

```csharp
builder.Services.AddControllersWithViews();
app.UseRouting();
app.UseAuthorization();
app.MapControllerRoute(...);
```

- **Explanation:** `UseAuthorization()` does not enforce authorization without authentication schemes or `[Authorize]` metadata. No authentication or authorization attributes were found in the source search.
- **Impact:** Any reachable MVC route is anonymously accessible according to application configuration.
- **Severity:** Critical
- **Recommended correction:** Add a concrete identity provider, authentication scheme, authorization policies, and route-level role/permission enforcement.

### EV-02 - Admin controller exposes only dashboard GET

- **Classification:** CONFIRMED
- **Exact file and lines:**
  - `TimeSheet/Controllers/AdminController.cs` lines 12-33.
  - `TimeSheet/Controllers/EmployeeController.cs` lines 9-16.
- **Relevant excerpt:**

```csharp
[HttpGet]
public async Task<IActionResult> Index()
...
public IActionResult Index()
{
    return View();
}
```

- **Explanation:** The only implemented controller actions are the dashboard GET and an employee stub. There are no Employee, Task, or Project CRUD actions.
- **Impact:** Existing service/repository methods are unreachable through the discovered MVC UI.
- **Severity:** High
- **Recommended correction:** Add explicit MVC actions and views, or remove unused service/navigation contracts until they are implemented.

### EV-03 - Layout targets missing controller actions

- **Classification:** CONFIRMED
- **Exact file and lines:**
  - `TimeSheet/Views/Shared/_Layout.cshtml` lines 15, 23-33, 45-47.
- **Relevant excerpt:**

```html
asp-controller="Home" asp-action="Index"
asp-controller="Admin" asp-action="Employee"
asp-controller="Admin" asp-action="Task"
asp-controller="Admin" asp-action="Project"
asp-controller="Home" asp-action="Privacy"
```

- **Explanation:** Source-wide controller inventory contains only `AdminController` and `EmployeeController`; neither implements those actions.
- **Impact:** Five named destinations are misleading or broken.
- **Severity:** High
- **Recommended correction:** Remove dead links or implement and test the corresponding routes/views.

### EV-04 - Task Add omits status, category, employee, and project

- **Classification:** CONFIRMED
- **Exact files and lines:**
  - `GlobalBrands.TimeSheet.BL/Services/TaskService/TaskService.cs` lines 32-42.
  - `GlobalBrands.TimeSheet.BL/DTOS/TaskDTOS/CreateTaskDTO.cs` lines 12-38.
  - `GlobalBrands.TimeSheet.DAL/Migrations/20250929142133_InitialCreate.cs` lines 49-78.
- **Relevant excerpt:**

```csharp
var taskEntity = new ETask()
{
    Title = task.Title,
    Description = task.Description,
    StartDate = task.StartDate,
    EndDate = task.EndDate
};
```

- **Explanation:** DTO values for Status, Category, EmployeeId, and ProjectId are not copied. Task creation will leave 0 FK values and nullable DTO keys do not become valid entity relationships.
- **Impact:** Creation can fail FK validation against existing Employees/Projects or create an invalid task.
- **Severity:** High
- **Recommended correction:** Require valid employee/project IDs, copy all supported fields, and reject inconsistent date/status input before repository access.

### EV-05 - Task Update replaces instead of updating and omits fields

- **Classification:** CONFIRMED
- **Exact file and lines:** `GlobalBrands.TimeSheet.BL/Services/TaskService/TaskService.cs` lines 44-59.
- **Relevant excerpt:**

```csharp
var taskEntity = new ETask()
{
    Id = task.Id,
    Title = task.Title,
    Description = task.Description,
    EndDate = task.EndDate,
};
```
- **Explanation:** Status, Category, StartDate, EmployeeId, and ProjectId are omitted. The repository calls `Update`, marking a replacement entity state.
- **Impact:** Update can zero or reset fields and may overwrite existing values.
- **Severity:** High
- **Recommended correction:** Load the existing entity or use an explicit patch/update model that assigns every intended field while preserving unspecified fields.

### EV-06 - Project Update omits ID

- **Classification:** CONFIRMED
- **Exact file and lines:** `GlobalBrands.TimeSheet.BL/Services/ProjectService/ProjectService.cs` lines 43-57.
- **Relevant excerpt:**

```csharp
var taskEntity = new Project()
{
    Name = project.Name,
    Description = project.Description,
    DateTime = project.DateTime,
};
```
- **Explanation:** The DTO supplies `Id`, but the replacement entity does not receive it.
- **Impact:** EF update may treat the record as a new or mismatched entity and cannot reliably update the intended project.
- **Severity:** High
- **Recommended correction:** Copy `Id` and update the loaded entity or explicitly map all existing key and mutable fields.

### EV-07 - Async existence checks are not awaited

- **Classification:** CONFIRMED
- **Exact files and lines:**
  - `GlobalBrands.TimeSheet.BL/Services/EmployeeService/EmployeeService.cs` lines 43-47 and 60-64.
  - `GlobalBrands.TimeSheet.BL/Services/ProjectService/ProjectService.cs` lines 43-49 and 58-69.
  - `GlobalBrands.TimeSheet.BL/Services/TaskService/TaskService.cs` lines 44-47.
- **Relevant excerpt:**

```csharp
var existingEmployee = employeeRepository.GetByIdAsync(employee.Id);
if (existingEmployee == null)
```

- **Explanation:** `GetByIdAsync` returns `Task<Employee?>`; it is always a Task object before await and cannot be null merely because no database row exists.
- **Impact:** Missing-record checks do not work and updates/deletes proceed.
- **Severity:** High
- **Recommended correction:** Await repository calls and validate the returned entity.

### EV-08 - Completion timestamp behavior

- **Classification:** PARTIALLY CONFIRMED
- **Exact files and lines:**
  - `TaskRepository.cs` lines 33-39: sets completion time only when an entity passed to repository update has `Status == Completed` and `CompleteTask == null`.
  - `TaskConfiuration.cs` lines 23-25: SQL default is `GetDate()` and status defaults Pending.
  - `TaskService.cs` lines 44-59: `UpdateTaskDTO.Status` is not copied into the replacement entity.
  - `Task.cs` lines 31-33: `CompleteTask` is nullable.
  - Migration `InitialCreate.cs` lines 57-60: database default for `CompleteTask`.
- **Relevant excerpt:**

```csharp
if (task.Status == Status.Completed && task.CompleteTask == null)
    task.CompleteTask = DateTime.Now;
```

- **Explanation:** Repository-level direct updates work if the caller supplies Completed and null. The service-level task update currently creates an entity without Status, so it is likely not Completed and repository timestamp logic will not run. The SQL default may also affect inserts because `CompleteTask` has a database default.
- **Impact:** Completion timestamps may be omitted or assigned for non-meaningful insert/update paths.
- **Severity:** High
- **Recommended correction:** Set completion timestamp explicitly from a loaded tracked entity and remove or deliberately document database default behavior.

### EV-09 - Employee delete relationship conflict

- **Classification:** PARTIALLY CONFIRMED
- **Exact files and lines:**
  - `EmployeeConfigurations.cs` lines 25-29: `OnDelete(DeleteBehavior.SetNull)`.
  - `Task.cs` lines 39-42: EmployeeId and ProjectId are non-nullable.
  - `InitialCreate.cs` lines 68-73: migration foreign key uses cascade delete.
  - `TimeSheetDbContextModelSnapshot.cs` lines 289-299: snapshot relationship uses cascade.
- **Explanation:** Entity configuration and migration disagree. SetNull cannot be represented by the current non-nullable `EmployeeId`; migration/snapshot indicate cascade.
- **Impact:** The actual behavior depends on which model/migrated database is authoritative, but employee deletion can remove or invalidate task relationships.
- **Severity:** High
- **Recommended correction:** Choose cascade or preservation semantics and align the entity, nullable FK, configuration, and migration.

### EV-10 - Project deletion uses cascade

- **Classification:** CONFIRMED
- **Exact files and lines:**
  - `ProjectConfigration.cs` lines 24-27.
  - `InitialCreate.cs` lines 74-78.
  - `Task.cs` lines 39-42.
- **Relevant excerpt:**

```csharp
.OnDelete(DeleteBehavior.Cascade)
```

- **Explanation:** Deleting a project will delete all associated tasks in the migration and project configuration.
- **Impact:** Data loss is automatic and there is no soft-delete or confirmation workflow.
- **Severity:** High
- **Recommended correction:** Add a policy for archive/soft-delete or reject project deletion while tasks exist.

### EV-11 - Dashboard queries are inefficient and redundant

- **Classification:** CONFIRMED for implementation; performance severity is UNVERIFIABLE
- **Exact files and lines:**
  - `TaskService.cs` lines 77-87: loads all employees and all tasks.
  - `TaskService.cs` lines 94-103: loads all employees and all tasks again.
  - `TaskService.cs` lines 109-116: loads all tasks again.
  - `TaskRepository.cs` lines 17-19: repository includes Project and Employee.
  - `EmployeeRepository.cs` lines 17-20: employee query includes Tasks and Project.
- **Explanation:** The dashboard performs at least four repository materializations across three service calls, with eager-loading that is unnecessary for each aggregate.
- **Impact:** Growth in Employees, Projects, and Tasks increases memory and transfer cost. At the current seed size this is negligible.
- **Severity:** Medium
- **Recommended correction:** Add focused SQL/EF projections or a single dashboard query that selects only required status, employee, and completion fields.

### EV-12 - Validation attributes are not being applied by an MVC action

- **Classification:** CONFIRMED
- **Exact files and lines:**
  - `CreateEmployeeDTO.cs` lines 11-24: has Required, EmailAddress, Phone, and Range.
  - `CreateProjectDTO.cs` lines 11-17: has StringLength.
  - `CreateTaskDTO.cs` lines 10-38: has no validation attributes.
  - `AdminController.cs` lines 19-33: accepts no DTO.
  - `EmployeeController.cs` lines 13-16: accepts no DTO.
- **Explanation:** Validation attributes exist on DTO classes but no POST MVC action binds or validates them. No `ModelState`, `TryValidateModel`, or `[ApiController]` validation was found.
- **Impact:** The attributes currently provide no runtime server-side protection.
- **Severity:** High
- **Recommended correction:** Apply validation at MVC/service boundaries and explicitly enforce date/FK/status/category rules, not only data annotations.

### EV-13 - Exception handler targets missing HomeController

- **Classification:** CONFIRMED
- **Exact files and lines:**
  - `Program.cs` lines 36-40: production exception handler is `/Home/Error`.
  - `AdminController.cs`, `EmployeeController.cs`: no Home controller exists.
  - `Error.cshtml` lines 1-13: error view exists.
- **Relevant excerpt:**

```csharp
app.UseExceptionHandler("/Home/Error");
```

- **Explanation:** The source has no `HomeController`, so routing `/Home/Error` may not reach the existing view.
- **Impact:** Unhandled exceptions can produce a secondary routing failure or generic platform error instead of the designed view.
- **Severity:** Medium
- **Recommended correction:** Add a valid error action or use an exception-handler endpoint that directly renders/returns `Error.cshtml`.

### EV-14 - Index and foreign-key indexes exist, but dashboard fields lack indexes

- **Classification:** CONFIRMED for index inventory; performance concern is UNVERIFIABLE
- **Exact file and lines:** `InitialCreate.cs` lines 137-145.
- **Relevant excerpt:**

```csharp
IX_Tasks_EmployeeId
IX_Tasks_ProjectId
```

- **Explanation:** Existing migration creates indexes only for Employee and Project foreign keys. It does not create indexes for TaskStatus or CompleteTask.
- **Impact:** Foreign-key joins should benefit, but status grouping and completion-date filtering/trending may require wider scans as data grows.
- **Severity:** Medium
- **Recommended correction:** Measure workload and query plans before deciding; consider composite/filtered indexes only if dashboard query evidence confirms need.

### EV-15 - NoOfHours truncates fractional hours

- **Classification:** CONFIRMED
- **Exact file and lines:** `Task.cs` lines 18-21.
- **Relevant excerpt:**

```csharp
public int NoOfHours => (int)(EndDate - StartDate).TotalHours;
```

- **Explanation:** The property casts fractional hours to an integer.
- **Impact:** Time smaller than a whole hour is lost and dashboard totals are approximate.
- **Severity:** Medium
- **Recommended correction:** Use a decimal/double duration model or a precise time-span representation and define rounding rules.

### EV-16 - Employee email and identity constraints are incomplete

- **Classification:** CONFIRMED
- **Exact files and lines:**
  - `EmployeeConfigurations.cs` lines 18-21.
  - `Employee.cs` lines 12-24.
- **Explanation:** Email is required and length-limited but no unique index is configured. AzureObjectId exists but no identity mapping is implemented.
- **Impact:** Duplicate emails can exist; identity field cannot be proven to represent a real Azure user.
- **Severity:** Medium
- **Recommended correction:** Define uniqueness and identity-provider requirements before adding constraints or authentication.

## 2. Corrected Findings

### COR-01 - Modular monolith

**Classification:** CONFIRMED.

The application has separate Presentation, BL, and DAL projects, but no deployed microservice or API boundary exists.

### COR-02 - README features

**Classification:** PARTIALLY CONFIRMED.

The README's description is not proof of implementation. The only implemented end-user workflow is dashboard viewing.

### COR-03 - Employee, Task, and Project CRUD

**Classification:** PARTIALLY CONFIRMED.

CRUD methods exist in services/repositories, but no MVC actions/views expose them, and several update/delete implementations have defects.

### COR-04 - Employee role

**Classification:** INCORRECT as an implemented role.

The entity and controller exist, but no employee role or employee authentication exists.

### COR-05 - Error page

**Classification:** PARTIALLY CONFIRMED.

The view and model exist, but the configured route does not match a discovered controller.

### COR-06 - UI navigation

**Classification:** CONFIRMED.

Dashboard works only as a conventional route. Employees, Tasks, Projects, brand, and Privacy links are missing targets.

### COR-07 - Bootstrap/JQuery description

**Classification:** INCORRECT.

Bootstrap 5 JavaScript bundle does not require jQuery in Bootstrap's own implementation. The repository still uses jQuery separately.

### COR-08 - Validation

**Classification:** INCORRECT if described as active server-side validation.

Data annotations exist, but no MVC/controller POST route consumes the DTOs and no explicit `ModelState` validation was found.

### COR-09 - `TimeSheet.styles.css`

**Classification:** PARTIALLY CONFIRMED.

The layout requests `TimeSheet.styles.css`, while static assets show a generated `GlobalBrands.TimeSheet.PL.styles.css` bundle. Runtime route/fingerprint behavior was not executed.

## 3. Verified Technical Risks

| Priority | Risk | Severity |
|---|---|---|
| 1 | Missing authentication and authorization | Critical |
| 2 | Task/employee/project update defects | High |
| 3 | Async existence checks never inspect awaited results | High |
| 4 | Task create does not apply valid FKs/status/category | High |
| 5 | Completion timestamp behavior is inconsistent | High |
| 6 | Employee relationship configuration conflicts with migration | High |
| 7 | Project deletion cascades into tasks | High |
| 8 | Missing CRUD UI and broken navigation | High |
| 9 | Exception handler route points to missing controller | Medium |
| 10 | Dashboard data-loading and eager-loading inefficiency | Medium |
| 11 | Missing status/completion indexes and workload evidence | Medium |
| 12 | Integer hour truncation | Medium |
| 13 | No test project or CI evidence | High |

## 4. Build Validation Results

### `dotnet --info`

**UNVERIFIABLE:** Failed because `dotnet` is not recognized by the PowerShell environment.

Exact result:

```text
dotnet : The term 'dotnet' is not recognized
```

### `dotnet restore`

**UNVERIFIABLE:** Failed before execution because `dotnet` is unavailable.

### `dotnet build`

**UNVERIFIABLE:** Failed before execution because `dotnet` is unavailable.

No source files, NuGet packages, migrations, or database records were changed.

## 5. Remaining Unverified Items

- Actual build success or compile errors.
- Runtime SQL migration state.
- Actual database delete behavior.
- Whether SQL default `GetDate()` is applied to inserted tasks.
- Dashboard runtime speed and memory usage.
- Mobile and desktop layout behavior.
- Real HTTP status of missing layout assets and routes.
- Hosting-level authentication or reverse-proxy enforcement.
- External CDN availability.
- Data volume and appropriate indexes.
- Exact EF behavior for update replacement entities.

## 6. Updated Priority List

1. Establish authentication and authorization requirements, or document that anonymous access is intentional.
2. Repair async existence checks.
3. Repair Task and Project update mapping.
4. Require and copy valid task EmployeeId/ProjectId/Status/Category values.
5. Align employee delete behavior across entity configuration and migration.
6. Repair project deletion/confirmation policy.
7. Define completion timestamp semantics.
8. Repair dead navigation and exception-handler routes.
9. Add MVC DTO validation and explicit business validation.
10. Implement focused dashboard queries.
11. Add test projects covering service, repository, controller, migration, and dashboard behavior.
12. Run browser and responsive verification.

