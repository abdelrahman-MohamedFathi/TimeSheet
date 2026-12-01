# 08 — Interaction Design & UI States (Workstream G)

## 1. Interactive Elements Inventory

The application has extremely limited interactivity. All interactive elements found:

| Element | Location | Type | States | Behavior |
|---------|----------|------|--------|----------|
| Navbar brand link | `_Layout.cshtml` line 15 | `<a>` | None (no active state) | Navigates to Home/Index (broken — controller missing) |
| Dashboard nav link | `_Layout.cshtml` line 23 | `<a>` | None (no active state) | Navigates to Admin/Index (works) |
| Employees nav link | `_Layout.cshtml` line 26 | `<a>` | None | Navigates to Admin/Employee (dead link) |
| Tasks nav link | `_Layout.cshtml` line 29 | `<a>` | None | Navigates to Admin/Task (dead link) |
| Projects nav link | `_Layout.cshtml` line 32 | `<a>` | None | Navigates to Admin/Project (dead link) |
| Privacy footer link | `_Layout.cshtml` line 47 | `<a>` | None | Navigates to Home/Privacy (broken — controller missing) |
| Navbar toggle button | `_Layout.cshtml` lines 16-19 | `<button>` | Expanded/collapsed (aria-expanded) | Bootstrap collapse toggle |

## 2. Interaction State Documentation

### Navbar Links

| State | Visual Indicator | Location |
|-------|-----------------|----------|
| Default | `text-dark` (Bootstrap) | `_Layout.cshtml` lines 23-33 |
| Hover | Bootstrap default (slight color change) | Bootstrap CSS |
| Active/Current | **None** — no visual indication of current page | `_Layout.cshtml` lines 23-33 (no `active` class) |
| Focus | Bootstrap default focus ring | Bootstrap CSS |

### Navbar Toggle Button

| State | Visual Indicator | Location |
|-------|-----------------|----------|
| Default | `navbar-toggler-icon` (3 horizontal bars) | `_Layout.cshtml` line 18 |
| Expanded | `aria-expanded="true"` (set by Bootstrap JS) | `_Layout.cshtml` line 17 |
| Collapsed | `aria-expanded="false"` | `_Layout.cshtml` line 17 |

### Dashboard Cards

| State | Visual Indicator | Location |
|-------|-----------------|----------|
| Default | Colored background based on status (bg-secondary/bg-danger/bg-success) | `Admin/Index.cshtml` lines 9-15 |
| Hover | Bootstrap card default (slight shadow change) | Bootstrap CSS |
| Clickable | **Not clickable** — cards are static display elements | `Admin/Index.cshtml` lines 17-24 |

### Charts

| State | Visual Indicator | Location |
|-------|-----------------|----------|
| Default | Chart.js rendered bars/lines | `site.js` lines 5-88 |
| Hover | Chart.js tooltip (custom styled) | `site.js` lines 29-35, 70-76 |
| Click | No click handling | `site.js` — no click handlers |

## 3. Missing Interaction Patterns

| Pattern | Expected | Actual | Impact |
|---------|----------|--------|--------|
| Button click feedback | Active/pressed states | No buttons exist | N/A |
| Form field focus | Visible focus rings | No form fields exist | N/A |
| Modal open/close | Overlay with animation | No modals exist | N/A |
| Dropdown selection | Expanded list | No dropdowns exist | N/A |
| Table row actions | Clickable rows | No tables exist | N/A |
| Sorting | Column header click | No tables exist | N/A |
| Filtering | Filter controls | No filters exist | N/A |
| Pagination | Page navigation | No pagination exists | N/A |
| Toast notifications | Temporary messages | No notification system | N/A |
| Confirmation dialogs | Delete/update confirmation | No destructive actions exist | N/A |

## 4. Loading Behavior

| Interaction | Loading Indicator | Location |
|-------------|-------------------|----------|
| Page load | None (server-rendered, browser default) | N/A |
| Chart rendering | None | `site.js` — charts render synchronously |
| Data fetch | None (all data loaded server-side) | N/A |

## 5. Error States

| Interaction | Error Display | Location |
|-------------|---------------|----------|
| Navigation to missing page | Browser default 404 or MVC error | `_Layout.cshtml` dead links |
| Application exception | `UseExceptionHandler("/Home/Error")` — but route broken | `Program.cs` line 40 |
| Form validation | None (no forms) | N/A |

## 6. Edge Cases

| Edge Case | Behavior |
|-----------|----------|
| Clicking dead nav link | 404 or MVC routing error |
| Database unavailable at page load | Exception → broken error handler route |
| Chart.js CDN blocked | Canvas elements remain blank, no fallback |
| JavaScript disabled | Charts do not render; cards still display (server-rendered) |
| Slow network | No loading indicators; page appears blank until server responds |

## 7. Non-Functional Controls

| Control | Issue | Location |
|---------|-------|----------|
| Employees nav link | Points to non-existent action | `_Layout.cshtml` line 26 |
| Tasks nav link | Points to non-existent action | `_Layout.cshtml` line 29 |
| Projects nav link | Points to non-existent action | `_Layout.cshtml` line 32 |
| Brand "DashBoard" link | Points to non-existent HomeController | `_Layout.cshtml` line 15 |
| Privacy footer link | Points to non-existent HomeController | `_Layout.cshtml` line 47 |

## 8. Misleading Affordances

| Element | Affordance | Reality |
|---------|-----------|---------|
| Navbar links (Employees, Tasks, Projects) | Appear to navigate to management pages | Lead to 404 errors |
| Cards | Appear clickable (styled as cards) | Static display only, no click handler |
| Brand link "DashBoard" | Appears to go to dashboard | Goes to missing HomeController |

## 9. Inconsistent Interaction Patterns

| Inconsistency | Description | Location |
|---------------|-------------|----------|
| Brand vs nav link naming | Brand says "DashBoard", nav link says "Dashboard" | `_Layout.cshtml` lines 15, 23 |
| Brand destination | Brand goes to Home/Index (broken), nav link goes to Admin/Index (works) | `_Layout.cshtml` lines 15, 23 |
| No active state | No visual indication which page is current | `_Layout.cshtml` lines 23-33 |

**Classification:** VERIFIED — confirmed by reading all view files and site.js.
