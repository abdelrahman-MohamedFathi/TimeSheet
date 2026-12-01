# 10 - Authentication and Authorization

## Status

**VERIFIED:** No authentication or authorization implementation is present.

Evidence:
- `Program.cs` calls `UseAuthorization()` but does not register an authentication scheme or call `UseAuthentication()`.
- No `[Authorize]`, `[AllowAnonymous]`, policy, role, login, or logout code was found.
- `launchSettings.json` sets Windows authentication to false and anonymous authentication to true.
- `Employee.AzureObjectId` exists, but no Azure identity lookup or claims mapping was found.

## Implications

- Any deployed MVC route is exposed according to the hosting/platform configuration.
- "Admin" and "Employee" are not enforced identities.
- The Azure object-ID field is not proof of identity integration.

## UNKNOWN

Whether infrastructure outside the repository (reverse proxy, IIS, or cloud gateway) performs authentication.
