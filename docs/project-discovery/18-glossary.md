# 18 - Glossary

| Term | Repository meaning |
|---|---|
| ETask | EF domain entity for a task |
| Employee | Person/entity assigned to tasks |
| Project | Container for grouped tasks |
| Status | Pending, InProgress, or Completed |
| Category | FeatureDevelopment, BugFixing, Improvement, Research, Testing, or Documentation |
| NoOfHours | `[NotMapped]` integer derived from task end minus start |
| AzureObjectId | Optional employee property intended for an identity object identifier |
| DTO | Data-transfer object used by the BL project |
| Repository | EF Core CRUD abstraction |
| Service | BL abstraction containing CRUD and dashboard calculations |
| DashboardCard | Task status count DTO rendered as a card |
| DailyTrend | Completed task count grouped by completion date |
