---
title: Charts
summary: "Read a chart in a model-driven app and see how makers choose the measure, grouping and preview data."
updated: "2026-12-03"
---

## What it is

**A chart summarizes records visually.** Read it in this order: *which rows are included, what is being measured, and how the rows are grouped?*

| Choice | When it is useful |
|---|---|
| **Column or bar** | Compare counts or values across categories. |
| **Line** | Show how a measure changes over time. |
| **Pie or doughnut** | Show shares of a whole when categories have a clear common total. |
| **System chart** | A reusable chart defined for the organization and surfaced by the app. |
| **Personal chart** | A user-owned visualization, available or shared where allowed. |

## What users see

On a supported table list, choose the view, select **Show Chart** and pick an available chart. On a dashboard, open the chart's menu to see options such as **View Records** or **Expand Chart**. Drill down when available; the breadcrumb shows the grouping you selected.

![Microsoft Learn chart after drill-down with a breadcrumb and a highlighted home button above the funnel.](../../images/part07-learn-chart-user.png)\
*Microsoft Learn user view. **Breadcrumb:** the selected category. **Home icon:** return to the original chart. **Colored sections:** groups within the current drill-down, not independent records. Used with permission from Microsoft. [Source](https://learn.microsoft.com/en-us/power-apps/user/track-your-progress-with-dashboard-and-charts#drill-down-in-a-chart) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).*

## What makers configure

In [the maker portal](https://make.powerapps.com), inspect **Solutions → your solution → Tables → your table → Charts** (under **Data experiences** in current documentation). Open an approved chart without saving. Check that the app includes the chart for the table if the app uses an explicit selection.

![Microsoft Learn chart designer with chart types on the left, sample plot in the center, and chart properties, series and category on the right.](../../images/part07-learn-chart-designer.png)\
*Microsoft Learn maker view. **Left:** chart type. **Middle:** preview. **Right:** name, preview view, series and category. Used with permission from Microsoft. [Source](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-edit-system-chart#create-a-chart) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).*

| Setting | What to check |
|---|---|
| **Series and aggregate** | What each mark measures. Count All counts rows; Count Non-empty counts populated values for the chosen field. Sum and average answer different questions. |
| **Category** | How rows are grouped, e.g. by State or by a date period. |
| **Preview view** | Sample rows in the designer. It is not a guarantee of what an app user sees. |
| **Stacking or top/bottom** | Affects what is grouped or shown; document it when comparing totals. |

## Example

### Worked settings example

Casey needs **count of requests by State** using **Open Requests**. Count rows rather than summing a reference number. If another user has less record access, the chart may show a different count. Inspect the records behind the bar before deciding what to do.

**Chart definition:** **Type: Column**; **Series: Count All** for requests; **Category: State**; **Preview view: Open Requests**. These settings specify the measure and grouping. The preview rows and bar heights are results, not settings, and don't establish what a user can read.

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
