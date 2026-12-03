---
title: Charts
summary: "See how a view supplies chart rows, how makers configure grouping and aggregation, and how to drill down."
updated: "2026-12-03"
---

## What it is

**A chart summarizes records visually.** Read it in this order: *which rows are included, what is being measured, and how the rows are grouped?*

Jump to the [running chart](#/learn/dynamics-365-crm/application-components/charts#read-and-drill-down), [chart designer](#/learn/dynamics-365-crm/application-components/charts#chart-designer), or [Open Requests example](#/learn/dynamics-365-crm/application-components/charts#worked-settings-example). Use the expand icon to zoom in or **Read the labels** below each screenshot.

| Choice | When it is useful |
|---|---|
| **Column or bar** | Compare counts or values across categories. |
| **Line** | Show how a measure changes over time. |
| **Pie or doughnut** | Show shares of a whole when categories have a clear common total. |

Chart **type** (for example, column or line) changes how the results look. **System vs Personal** tells you who manages the definition. Makers publish System charts for app use. A Personal chart is user-owned and can be shared where supported; sharing the chart does not share the underlying records.

## What users see

### Read and drill down

1. On a supported [table grid](#/learn/dynamics-365-crm/application-components/views#find-the-request), select the **view** first, then choose **Show Chart** and an available chart. The list supplies the rows; the chart supplies the measure and grouping.
2. Where supported, select a bar or segment and choose **Drill down by**. This narrows the rows to that segment and lets you group them again. It doesn't edit records.
3. Use the breadcrumb or **Home** to go back. On a dashboard, use **View Records** or **Expand Chart** where available to inspect the result.

```screenshot-callouts
image: ../../images/part07-learn-chart-user.png
title: Read a drilled-down chart
caption: Microsoft Learn screenshot from a running model-driven app. The sample drills into Industry IOT within Active Challenges. It uses different data from the course example.
learnSource: https://learn.microsoft.com/en-us/power-apps/user/track-your-progress-with-dashboard-and-charts#drill-down-in-a-chart
callouts:
  - y: 18
    title: Source view
    detail: Active Challenges identifies the list feeding the chart.
  - y: 83
    title: Home and breadcrumb
    detail: Industry IOT is the current drill-down. Home returns to the start.
  - y: 109
    title: Legend
    detail: Matches each color to a group in the narrowed set of rows.
  - y: 320
    title: Measure
    detail: Each label is a group count, not the ID of an individual record.
```

## What makers configure

### Chart designer

In [the maker portal](https://make.powerapps.com), inspect **Solutions → your solution → Tables → your table → Charts** (under **Data experiences** in current documentation). Open an approved chart without saving. Check that the app includes the chart for the table if the app uses an explicit selection.

```screenshot-callouts
image: ../../images/part07-learn-chart-designer.png
title: Configure a system chart
caption: Microsoft Learn screenshot of the Power Apps designer. The chart type picker is on the left, the preview is in the center, and the saved chart properties are on the right.
learnSource: https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-edit-system-chart#create-a-chart
railSide: right
callouts:
  - y: 211
    title: Chart name
    detail: Tell users what the chart measures and how it groups records.
  - y: 300
    title: View used for preview
    detail: Supplies preview rows. It is not a permanent chart binding.
  - y: 595
    title: Series and aggregate
    detail: This example uses Sum of Number of Employees for each group.
  - y: 756
    title: Horizontal category
    detail: Groups the bars by Account Name in this example.
```

| Setting | What to check |
|---|---|
| **Type** | Controls how the result is drawn. A column chart makes categories easy to compare. |
| **Series and aggregate** | **Count All** counts included rows; **Count Non-empty** counts rows with a value in the chosen field. **Sum** adds numeric values; **Average** answers a different question. |
| **Category** | How rows are grouped, e.g. by State or by a date period. |
| **Preview view vs runtime view** | The preview view lets the maker try a set of rows. In the app, check the selected grid view or the [dashboard tile's view](#/learn/dynamics-365-crm/application-components/dashboards#configure-a-standard-dashboard), plus filters and access. |
| **Stacking or top/bottom** | Where available, stacking changes how series are displayed; Top/Bottom can hide categories outside the chosen ranking. Don't assume every category is shown. |

## Example

### Worked settings example

**Requests by State:** choose **Type: Column**, aggregate the **Request** column with **Count All**, and group by **State**. Preview with [Open Requests](#/learn/dynamics-365-crm/application-components/views#worked-settings-example). Run the same view in the app to compare.

Assume the viewer can read both fictional rows and hasn't added extra filters:

| Category | Rows that contribute | Count All |
|---|---|---|
| **In progress** | SR-001 (Laptop Wi-Fi issue) | 1 |
| **New** | SR-002 (Delivery follow-up) | 1 |

A closed request is excluded by **Open Requests**, not by the chart's count operation. Drilling into **In progress** narrows the set to SR-001 in this example; it doesn't resolve the request. If someone sees fewer rows, compare the view, extra filters, and Dataverse access.

```mermaid
---
config:
  theme: neutral
  htmlLabels: false
---
flowchart LR
    accTitle: A request chart counts rows by state
    accDescr: Start from permitted open requests, group them by State and use Count All so each matching row contributes once.
    VIEW["Rows: Open Requests"] --> STATE["Category: State"] --> COUNT["Measure: Count All"]
```

## Questions and answers

#### Why does the number change when I switch views?

The set of rows can change. Also check filters, permissions and the aggregation.

#### Can a chart replace opening SR-001?

No. A chart summarizes a set of rows. Open SR-001 to verify the record and its next action.

## References

- [Read and drill down in a running app](https://learn.microsoft.com/en-us/power-apps/user/track-your-progress-with-dashboard-and-charts)
- [System chart designer and aggregation options](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-edit-system-chart#additional-chart-configuration)
- [User-owned and organization-owned charts](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/view-data-with-visualizations-charts)
