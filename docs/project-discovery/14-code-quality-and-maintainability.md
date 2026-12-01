# 14 - Code Quality and Maintainability

## Positive observations

- Clear three-project separation.
- Interfaces for repositories and services.
- EF entity configurations.
- DTO objects separate create/update and dashboard models.
- Async EF repository operations.

## Issues

1. **Incomplete implementation of CRUD actions**
   - Services/repositories exist, but controllers and views do not expose them.

2. **Service existence checks are sometimes incorrect**
   - `EmployeeService.Update/Delete` and `TaskService.Update` do not await the `Task<ETask?>`/`Task<Employee?>` returned by repository calls before checking null.

3. **Task update can overwrite fields**
   - `TaskService.Update()` constructs a new `ETask` containing only ID, title, description, and end date, while category/status/foreign keys are omitted.

4. **Project update omits ID**
   - `ProjectService.Update()` constructs a new `Project` but does not copy `Id`.

5. **Task add omits foreign keys and required values**
   - `TaskService.Add()` sets only title, description, and dates.

6. **Naming/spelling inconsistencies**
   - `ProjectConfigration`, `TaskConfiuration`, `DashBoardViewModel`, `CompleteTask`, `DateTime` project property.

7. **`NoOfHours` has integer truncation**
   - `(int)(EndDate - StartDate).TotalHours` discards fractional hours.

8. **Non-unique employee email not configured**
   - No EF unique index was found.

9. **Potential completion timestamp default conflict**
   - EF config sets SQL default `GetDate()` for `CompleteTask`, while task repository sets it to `DateTime.Now` on update.

10. **No automated tests or CI configuration**
   - No test project or workflow was found.
