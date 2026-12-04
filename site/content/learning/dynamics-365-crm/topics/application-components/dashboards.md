---
title: Dashboards
summary: "Read a model-driven dashboard, configure chart and list tiles, and explain why their counts can differ."
updated: "2026-12-03"
---

## What it is

**A dashboard puts several pieces of information on one page.** Use it to decide where to look first; use a view or form to check the details.

Jump to the [running dashboard](#/learn/dynamics-365-crm/application-components/dashboards#read-a-dashboard), [maker settings](#/learn/dynamics-365-crm/application-components/dashboards#configure-a-standard-dashboard), or [Support Overview example](#/learn/dynamics-365-crm/application-components/dashboards#worked-settings-example). Use the expand icon to zoom in or **Read the labels** below each screenshot.

| Distinction | Meaning |
|---|---|
| **System vs user dashboard** | A system dashboard is configured and published for app use. A user dashboard is personal and depends on the user's privileges. |
| **Standard vs interactive** | A standard dashboard lays out components such as charts and lists; each can use a separate view. Interactive dashboards can have streams and filters that support working directly with records. Don't assume standard tiles share those filters. |
| **Power BI embedded** | A separate supported embedding route with its own prerequisites and access. It is not the same as adding a native Dataverse chart. |

## What users see

### Read a dashboard

```screenshot-callouts
image: ../../images/part07-learn-dashboard-user.png
title: Read a running dashboard
caption: Microsoft Learn screenshot of the Innovation Challenge app. Each panel has its own purpose and can have a different view.
learnSource: https://learn.microsoft.com/en-us/power-apps/user/track-your-progress-with-dashboard-and-charts
callouts:
  - y: 9
    title: Dashboard selector
    detail: Switch to another available dashboard, not to another record.
  - y: 43
    title: Charts and timeline
    detail: Charts summarize data on the left and center. Timeline is on the right.
  - y: 282
    title: Chart and lists
    detail: A chart is on the left. The two lists have their own view selectors.
  - y: 489
    title: List counts and paging
    detail: The footers show separate row totals. Chart numbers are measure values.
```

In the running app, open **Dashboards** if it is available and pick a dashboard. Read the tile labels before comparing numbers. Where supported, use **View Records** to inspect the [chart's source rows](#/learn/dynamics-365-crm/application-components/charts#read-and-drill-down), or open the specific row from a list. A personal default changes what opens for you, not the dashboard for the team.

## What makers configure

### Configure a standard dashboard

At [make.powerapps.com](https://make.powerapps.com), open **Solutions → your solution → Dashboards**. Check **New → Dashboard** to recognize the layouts, or inspect a component on an existing dashboard with **Edit Component**. These are inspection steps; don't save or publish.

```screenshot-callouts
image: ../../images/part07-learn-dashboard-layout.png
title: Choose a dashboard layout
caption: Microsoft Learn maker screenshot showing the New → Dashboard menu. An overview layout arranges tiles; it does not choose the data.
learnSource: https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-edit-dashboards#create-a-new-standard-dashboard
railSide: right
callouts:
  - y: 110
    title: 2-Column overview
    detail: A starting layout for a chart beside an action list.
  - y: 190
    title: Other overview layouts
    detail: Choose widths and columns to fit what users need to see.
  - y: 271
    title: Power BI embedded
    detail: A separate dashboard type with its own prerequisites and access.
```

```screenshot-callouts
image: ../../images/part07-learn-dashboard-designer.png
title: Set up a chart tile
caption: Microsoft Learn maker screenshot of Add Component for a standard dashboard. For a list tile, choose a table and view rather than a chart.
learnSource: https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-edit-dashboards#create-a-new-standard-dashboard
callouts:
  - y: 237
    title: Record Type
    detail: Select the table, here Account.
  - y: 309
    title: View
    detail: My Active Accounts supplies the rows for this tile.
  - y: 380
    title: Chart
    detail: Accounts by Industry groups and counts the selected rows.
  - y: 508
    title: Chart preview
    detail: The axis shows Count All. The bar is a result, not a setting.
```

| Properties | Why they matter |
|---|---|
| **Name and layout** | Make the dashboard recognizable and put the most useful component first. The documented standard designer allows up to six components. |
| **Table, view and chart/list** | Identify the source rows and how the component presents them. Tiles can have different sources or filters. |
| **View or chart selector** | Determines whether users can switch the component's view or chart, where supported. In **Edit Component**, check the Default View, Default Chart for a chart tile, and whether selection is enabled. |
| **App inclusion and access** | Determine which dashboard is reachable; data permissions still determine what its tiles display. |

## Example

### Worked settings example

Northstar's **Support Overview** uses a two-column layout. Both tiles use **Service Request**, but each answers a different question:

| Tile | Definition | What the learner should see |
|---|---|---|
| **Open Requests by State** | Chart tile: **Open Requests** view + **Requests by State** chart | **2** open requests in the [chart example](#/learn/dynamics-365-crm/application-components/charts#worked-settings-example), one In progress and one New. |
| **Follow-ups Due** | List tile: **Follow-ups Due** view, narrowed to open requests with a follow-up due by **Day 5, 11:00** for this exercise | **1** row, **SR-001**, if only that row matches the due-time filter. |

These are sample results, assuming the learner can read both rows and no extra filters are applied. A difference of **2 vs 1** is expected. Check each tile's view and filters, the chart's measure, and record access before calling it a bug. Casey opens SR-001 to verify the next action. The dashboard doesn't update its state.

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
- [Set chart and list tile properties](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/set-properties-chart-list-included-dashboard)
- [Interactive dashboards](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/configure-interactive-experience-dashboards)
