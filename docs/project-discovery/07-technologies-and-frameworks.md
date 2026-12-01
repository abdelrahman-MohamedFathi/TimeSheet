# 07 - Technologies and Frameworks

| Technology | Evidence | Status |
|---|---|---|
| .NET 8 | Project `TargetFramework` values | Verified |
| ASP.NET Core MVC | `AddControllersWithViews()`, Razor views | Verified |
| Entity Framework Core 9.0.9 | EF packages and `DbContext` | Verified |
| SQL Server | `UseSqlServer` and connection configuration | Verified |
| Razor | `.cshtml` views | Verified |
| Bootstrap | `_Layout.cshtml` and static assets | Verified |
| jQuery/jQuery Validation | Static assets and validation partial | Verified |
| Chart.js | CDN script and `site.js` | Verified |
| C# modern primary constructors | Service/repository constructors | Verified |

## Build configuration

- Solution uses three projects.
- Nullable references are enabled.
- Implicit usings are enabled.
- EF Design and Tools packages are present.

Evidence:
- `*.csproj` files.
- `TimeSheet.sln`.
