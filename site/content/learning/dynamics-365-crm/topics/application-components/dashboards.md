---
title: Dashboards
summary: "Read a dashboard, trace its tiles to records, and inspect its layout and component settings."
updated: "2026-12-03"
---

## What it is

**A dashboard puts several pieces of information on one page.** Use it to decide where to look first; use a view or form to check the details.

| Distinction | Meaning |
|---|---|
| **System vs user dashboard** | A system dashboard is configured and published for app use. A user dashboard is personal and depends on the user's privileges. |
| **Standard vs interactive** | A standard dashboard lays out components such as charts and lists. Interactive dashboards support streams, filtering and working directly with rows in supported scenarios. |
| **Power BI embedded** | A separate supported embedding route with its own prerequisites and access. It is not the same as adding a native Dataverse chart. |

## What users see

![Microsoft Learn Innovation Challenge dashboard with charts, a timeline and lists in six panels.](../../images/part07-learn-dashboard-user.png)\
*Microsoft Learn running app. **Top left/middle:** charts. **Top right:** timeline. **Bottom middle/right:** lists. The dashboard selector sits at the top. Used with permission from Microsoft. [Source](https://learn.microsoft.com/en-us/power-apps/user/track-your-progress-with-dashboard-and-charts) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).*

Select **Dashboards** in app navigation if it is available, and choose a dashboard from the picker. Check each component's label and view. Where supported, expand a chart or select **View Records** to see its source rows. Set a personal default only when that action is approved.

## What makers configure

At [make.powerapps.com](https://make.powerapps.com), open **Solutions → your solution → Dashboards** to inspect an existing dashboard. The maker chooses a layout and the components in each position. The app designer determines which dashboard pages appear in the app.

![Microsoft Learn dashboard Add Component dialog with Record Type, View and Chart fields beside a sample chart.](../../images/part07-learn-dashboard-designer.png)\
*Microsoft Learn maker view. **Record Type:** table. **View:** which rows feed the tile. **Chart:** how those rows are summarized. Used with permission from Microsoft. [Source](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-edit-dashboards#create-a-new-standard-dashboard) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).*

| Properties | Why they matter |
|---|---|
| **Name and layout** | Make the dashboard recognizable and put the most useful component first. The documented standard designer allows up to six components. |
| **Table, view and chart/list** | Identify the source rows and how the component presents them. Tiles can have different sources or filters. |
| **View or chart selector** | Determine whether users can switch the component's view or chart, where supported. |
| **App inclusion and access** | Determine which dashboard is reachable; data permissions still determine what its tiles display. |

## Example

### Worked settings example

Northstar's support dashboard combines **Open Requests by State** with a list of requests due for follow-up. If a chart count and list count differ, compare their views, filters and access before calling it a bug. Casey opens SR-001 to verify the specific next action.

**Dashboard definition:** **Name: Support Overview**; **Layout: two columns**. Set the chart tile to **Service Request → Open Requests → Requests by State** and the list tile to **Service Request → Follow-ups Due**. The tiles keep different view settings even though they use the same table.

```mermaid
---
config:
  theme: neutral
  htmlLabels: false
---
flowchart LR
    accTitle: Two tiles on the support dashboard
    accDescr: The chart counts open requests by state. The list shows requests due for follow-up. The two view filters are not assumed to match.
    DASH["Dashboard: Support Overview"] --> CHART["Chart tile: Open Requests by State"]
    DASH --> LIST["List tile: Follow-ups Due"]
```

## Questions and answers

#### Should two tiles always have the same count?

No. They may summarize different rows, filters or measures.

#### Is selecting a dashboard the same as changing it for everyone?

No. Viewing or choosing a personal default differs from modifying and publishing a system dashboard.

## References

- [Use dashboards and charts in the running app](https://learn.microsoft.com/en-us/power-apps/user/track-your-progress-with-dashboard-and-charts#view-dashboards)
- [Standard model-driven dashboard layout and components](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-edit-dashboards)
- [Interactive dashboards](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/configure-interactive-experience-dashboards)
