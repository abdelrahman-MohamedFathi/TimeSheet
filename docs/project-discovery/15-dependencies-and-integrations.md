# 15 - Dependencies and Integrations

## NuGet dependencies

- Entity Framework Core Design 9.0.9
- Entity Framework Core SqlServer 9.0.9
- EF Core Tools 9.0.9

Evidence:
- `GlobalBrands.TimeSheet.DAL/GlobalBrands.TimeSheet.DAL.csproj`
- `TimeSheet/GlobalBrands.TimeSheet.PL.csproj`

## Front-end dependencies

- Bootstrap static package.
- jQuery static package.
- jQuery Validation and Unobtrusive Validation.
- Chart.js from CDN.

## External integrations

- **SQL Server**: verified as database provider.
- **Windows integrated authentication**: only as SQL connection mode.
- **Azure object-ID field**: model field exists, but no Azure SDK/authentication integration is implemented.

## Unknown integrations

- CI/CD.
- Monitoring/APM.
- Identity provider.
- File storage.
- Email.
- Report/export provider.
