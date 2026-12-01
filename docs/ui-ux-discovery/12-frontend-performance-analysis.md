# 12 — Frontend Performance Analysis (Workstream K)

## Assessment Method

All findings are **source-code inferred** (static analysis only). No runtime performance measurements were possible (no .NET SDK to build/run, no Lighthouse, no browser dev tools). No Lighthouse scores or performance metrics are claimed.

## 1. Bundle Structure

The application uses ASP.NET Core static file serving with no bundling/minification configuration found.

| Asset Type | Files | Size Estimate | Source |
|------------|-------|---------------|--------|
| CSS (Bootstrap) | `bootstrap.min.css` (~140KB gzipped) | ~140KB | `wwwroot/lib/bootstrap/dist/css/` |
| CSS (custom) | `site.css` (~300 bytes) | <1KB | `wwwroot/css/site.css` |
| CSS (layout overrides) | `_Layout.cshtml.css` (~1KB) | <1KB | `Views/Shared/_Layout.cshtml.css` |
| JS (jQuery) | `jquery.min.js` (~30KB gzipped) | ~30KB | `wwwroot/lib/jquery/dist/` |
| JS (Bootstrap bundle) | `bootstrap.bundle.min.js` (~50KB gzipped) | ~50KB | `wwwroot/lib/bootstrap/dist/js/` |
| JS (validation) | `jquery.validate.min.js` + `jquery.validate.unobtrusive.min.js` | ~15KB | `wwwroot/lib/jquery-validation*/` |
| JS (Chart.js CDN) | `chart.js` (~60KB gzipped) | ~60KB | CDN: `cdn.jsdelivr.net/npm/chart.js` |
| JS (custom) | `site.js` (~3KB) | ~3KB | `wwwroot/js/site.js` |

**Total estimated frontend payload:** ~300KB+ (uncached), all render-blocking CSS/JS in `<head>` and `<body>`

**Classification:** Source-only (INFERRED from file listings).

## 2. Large Dependencies

| Dependency | Size | Necessity | Usage |
|------------|------|-----------|-------|
| Bootstrap 5 | ~140KB CSS + ~50KB JS | Required for layout/components | Used throughout |
| jQuery | ~30KB | Required by Bootstrap + validation | Used by Bootstrap and validation |
| Chart.js | ~60KB | Required for dashboard charts | Used in `Admin/Index.cshtml` |
| jQuery Validation | ~15KB | Not used (no forms) | Referenced in partial but not rendered |

**Issue:** jQuery Validation (~15KB) is loaded but no forms exist to use it.

**Classification:** Source-only.

## 3. Image Optimization

No images exist in `wwwroot/images/` or referenced in views.

**Classification:** VERIFIED — no image assets found.

## 4. Asset Loading

| Asset | Loading Method | Blocking | Location |
|-------|---------------|----------|----------|
| Bootstrap CSS | `<link rel="stylesheet">` in `<head>` | Render-blocking | `_Layout.cshtml` line 7 |
| site.css | `<link rel="stylesheet">` with `asp-append-version` | Render-blocking | `_Layout.cshtml` line 8 |
| TimeSheet.styles.css | `<link rel="stylesheet">` with `asp-append-version` | Render-blocking (404) | `_Layout.cshtml` line 9 |
| jQuery | `<script src>` in `<body>` before `</body>` | Non-blocking (at end) | `_Layout.cshtml` line 50 |
| Bootstrap bundle | `<script src>` in `<body>` | Non-blocking (at end) | `_Layout.cshtml` line 51 |
| Chart.js CDN | `<script src>` in `<body>` | Non-blocking (at end) | `_Layout.cshtml` line 52 |
| site.js | `<script src>` with `asp-append-version` | Non-blocking (at end) | `_Layout.cshtml` line 53 |

**Issue:** CSS files are render-blocking in `<head>`. Three CSS files are referenced, one of which returns 404.

**Classification:** VERIFIED (CSS placement confirmed); Source-only (performance impact INFERRED).

## 5. Lazy Loading

No lazy loading implemented:
- No `loading="lazy"` on images (no images)
- No dynamic imports
- No intersection observer
- Charts render synchronously on page load

**Classification:** Source-only.

## 6. Rendering Inefficiencies

No client-side rendering framework (no React, Vue, Angular). Server-rendered Razor views minimize client-side rendering work.

**Classification:** Source-only.

## 7. Unnecessary Re-renders

N/A — no client-side state management or component framework.

**Classification:** VERIFIED — no client-side rendering framework found.

## 8. Network Requests

| Request | Source | Critical? |
|---------|--------|-----------|
| HTML document | MVC controller | Yes |
| Bootstrap CSS | Static file | Yes (render-blocking) |
| site.css | Static file | Yes (render-blocking) |
| TimeSheet.styles.css | Static file | Yes (returns 404) |
| jQuery | Static file | No (at end of body) |
| Bootstrap JS | Static file | No (at end of body) |
| Chart.js | CDN | No (at end of body) |
| site.js | Static file | No (at end of body) |

**Issue:** The 404 request for `TimeSheet.styles.css` wastes a network round-trip.

**Classification:** VERIFIED (file does not exist; referenced in layout).

## 9. API Request Patterns

No API requests from frontend. All data is server-rendered.

**Classification:** VERIFIED — no fetch/ajax calls found in any JS file.

## 10. Caching

| Mechanism | Implementation | Location |
|-----------|---------------|----------|
| Cache busting | `asp-append-version="true"` | `_Layout.cshtml` lines 8-9, 53 |
| Browser cache | Standard HTTP caching (default) | Static file middleware |
| CDN cache | Chart.js from jsDelivr CDN | `_Layout.cshtml` line 52 |

**Classification:** VERIFIED — `asp-append-version` confirmed in layout.

## 11. CSS and JavaScript Size

| File | Estimated Size | Notes |
|------|---------------|-------|
| `bootstrap.min.css` | ~140KB | Framework CSS |
| `site.css` | <1KB | Minimal custom styles |
| `_Layout.cshtml.css` | ~1KB | Layout overrides |
| `jquery.min.js` | ~30KB | Library |
| `bootstrap.bundle.min.js` | ~50KB | Framework JS (includes Popper) |
| `chart.js` (CDN) | ~60KB | Charting library |
| `site.js` | ~3KB | Chart initialization |

**Classification:** Source-only (INFERRED from typical file sizes; actual sizes not measured).

## 12. Font Loading

No custom fonts declared. System fonts via Bootstrap default stack.

**Classification:** Source-only.

## 13. Identified Performance Issues

| Issue ID | Description | Location | Impact | Classification |
|----------|-------------|----------|--------|----------------|
| PERF-01 | 404 request for missing `TimeSheet.styles.css` | `_Layout.cshtml` line 9 | Wasted network round-trip; render-blocking | Source-only (VERIFIED — file missing) |
| PERF-02 | jQuery Validation loaded but unused | `_ValidationScriptsPartial.cshtml` | ~15KB unnecessary payload | Source-only |
| PERF-03 | Three render-blocking CSS files in `<head>` | `_Layout.cshtml` lines 7-9 | Slows initial paint | Source-only (INFERRED) |
| PERF-04 | Chart.js from CDN (single point of failure, no SRI) | `_Layout.cshtml` line 52 | Chart failure if CDN down; no integrity check | Source-only |

**Classification:** Source-only (static analysis). No runtime performance metrics available.
