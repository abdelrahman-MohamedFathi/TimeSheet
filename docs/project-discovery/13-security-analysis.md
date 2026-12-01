# 13 - Security Analysis

## Confirmed risks

1. **No authentication or authorization**
   - Severity: High
   - Evidence: `Program.cs`, launch settings, controllers without `[Authorize]`.

2. **Sensitive-looking employee and salary data are exposed to any route caller**
   - Severity: High if deployed
   - Evidence: employee entity and dashboard data access; no access control.

3. **Misconfigured exception handler**
   - Severity: Medium
   - Evidence: production maps `/Home/Error`, but no `HomeController` exists.

4. **Broken or missing CRUD controls**
   - Severity: Medium
   - Evidence: layout links to nonexistent actions.

5. **External Chart.js dependency loaded from CDN**
   - Severity: Medium/operational
   - Evidence: `_Layout.cshtml` loads `https://cdn.jsdelivr.net/npm/chart.js`.
   - Risk is availability and third-party supply-chain exposure.

6. **No CSRF protection is demonstrated**
   - Severity: Unknown
   - Evidence: no mutating MVC actions or antiforgery usage are present.

## Security controls present

- HTTPS redirection.
- HSTS outside development.
- SQL parameterization through EF Core.
- No hard-coded credential in `appsettings.json`; only Windows integrated connection configuration.

## UNKNOWN

Hosting-layer TLS, reverse-proxy authentication, firewall/IP controls, SQL permissions, backup policy, and secrets management.
