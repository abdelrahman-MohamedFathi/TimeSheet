# 04 - User Roles and Permissions

## Discovered roles

**VERIFIED:** No role or permission classes, claims, policies, or authorization attributes exist in application source.

**INFERRED:** "Admin" is represented only as a controller and layout label.

**INFERRED:** "Employee" is represented only as a data entity and a controller without implemented actions.

## Permission enforcement

No permission enforcement was found. All MVC routes are accessible when running because `Program.cs` registers MVC and routing but not authentication/authorization policies, and no controller is decorated with `[Authorize]`.

Evidence:
- `TimeSheet/Program.cs` — `AddControllersWithViews`, `UseRouting`, `UseAuthorization` but no `AddAuthentication`.
- `AdminController.cs` and `EmployeeController.cs` — no authorization attributes.
- `Properties/launchSettings.json` — IIS setting enables anonymous authentication.

## Remaining unknown

The intended user model, role names, permission matrix, Azure/Entra identity integration, and object-ID purpose are not available in the repository.
