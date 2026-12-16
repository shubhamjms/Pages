---
title: Input and output parameters
summary: Tell input from output, map each to the right source or destination, and learn what RequiredArgument and supported types mean.
updated: "2026-12-16"
---

## Follow one value in and one value out

An **input** is a value supplied to the activity before it runs. An **output** is a value the activity gives back to the workflow. A **mapping** connects an argument in the activity with a field or an earlier step in the workflow.

![Labeled Northstar example: Resolution Summary on the current request is mapped into the activity's text input. The activity returns Follow-up Note text. A separate Update Record step saves it into the note column.](../../images/part19-workflow-arguments.svg)

*Teaching illustration using Northstar values. The workflow designer screens are in the [input mapping](#/learn/dynamics-365-crm/custom-workflow-activities/use-it-in-a-workflow#map-the-input-into-the-activity) and [output mapping](#/learn/dynamics-365-crm/custom-workflow-activities/use-it-in-a-workflow#save-the-activity-output-on-the-request) steps.*

| Direction | Where you set the mapping | Value in this example |
|---|---|---|
| **Input → C#** | On **Build note from summary → Set Properties**, use the current request's **Resolution Summary** field token. | `Replaced the charger.` |
| **C# → output** | The activity sets its **Follow-up Note** output in `Execute`. The next step can use it as dynamic content. | `Follow up: Replaced the charger.` |
| **Output → Dataverse column** | On **Update Record → Set Properties**, choose the **activity step** as the source, then its **Follow-up Note** output. | The current request's **Follow-up Note** is saved with the returned text. |

**Two things are named Follow-up Note.** One is the temporary **activity output**. The other is the **table column**. In the Update Record step, the destination is the column, but the source is the output of **Build note from summary**. Choosing the current request as the source would read the old column value instead.

## Match the code to Set Properties

| In C# | What it means |
|---|---|
| `[Input("Resolution Summary")]` and `InArgument<string>` | Show a text input labeled **Resolution Summary**. The activity reads it with `Get(context)`. |
| `[RequiredArgument]` | Require an input binding. It **does not make the Dataverse column required** and doesn't guarantee that the mapped row contains text. |
| `[Output("Follow-up Note")]` and `OutArgument<string>` | Expose a text result labeled **Follow-up Note**. The activity fills it with `Set(context, value)`. |
| `[Default("…")]` | Supply a default where appropriate. This sample intentionally has no default, so a missing resolution summary is reported rather than silently replaced. |
| `InOutArgument<T>` | A supported argument that accepts a value and can give back a value. The Northstar example uses separate input and output properties to make the data flow clear. |

Use the [complete C# example](#/learn/dynamics-365-crm/custom-workflow-activities/build-the-activity#write-the-activity) to see these declarations in context.

## Pick a compatible type

| What the workflow passes | Supported C# argument value type | What to check |
|---|---|---|
| Text | `string` | The summary and note in this lab are text. Check the destination column length before writing the result. |
| Whole number, decimal, or floating-point value | `int`, `decimal`, or `double` | Match the source column's type; don't map a formatted number as text. |
| Yes/No or date/time | `bool` or `DateTime` | Check the actual Boolean value or date/time behavior, not just its display label. |
| Currency | `Money` | This is a Dataverse currency value, not a string with a currency symbol. |
| Lookup | `EntityReference` | Use `[ReferenceTarget("account")]` for an Account reference, or the appropriate table logical name. Pass the lookup, not its display name. |
| Single Choice | `OptionSetValue` | Use `[AttributeTarget("account", "industrycode")]` for this Account Choice example, or the logical names for the actual source column. |

**Quick check:** Suppose the binding is correct but the request's summary is empty. The designer still has a binding, but the activity gets a missing value at run time. The activity reports the validation error and supplies no output to update the row.

**References:** [Workflow argument types, attributes, and defaults](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/workflow/workflow-extensions#add-parameters).
