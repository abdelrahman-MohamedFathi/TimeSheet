# 12 - Error Handling and Validation

## HTTP pipeline

**VERIFIED:** Production requests use `UseExceptionHandler("/Home/Error")`; development is not separately configured to use the developer exception page. HSTS is enabled outside development, and HTTPS redirection is enabled.

Evidence:
- `Program.cs`.

## Missing route issue

The exception-handler route references `Home/Error`, but no `HomeController` was found. This can prevent the configured handler from reaching a valid view/controller.

## Validation

- Employee create/update DTOs use `[Required]`, `[EmailAddress]`, `[Phone]`, `[DataType]`, and `[Range]`.
- Project update/create DTOs use `[StringLength]`.
- No MVC actions currently consume these DTOs, so server-side model binding and validation are not exercised through the discovered UI.
- Task DTOs have no `[Required]` or range validation.

## Error view

`Views/Shared/Error.cshtml` displays a generic error and optional request ID.

## CONFlicting

`ErrorViewModel` is under namespace `TimeSheet.Models`, while `_ViewImports.cshtml` may not match it. This was not executed, and build results could not be independently validated because the .NET CLI is unavailable.
