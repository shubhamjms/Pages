---
title: Read the manifest and choose the property types
summary: See what each manifest section does and how one bound Choice and three numeric inputs reach TypeScript.
updated: "2026-12-17"
---

## The manifest is the contract with Power Apps

`ControlManifest.Input.xml` tells the host what the control is called, what its properties accept, and which files it needs. It doesn't render the UI itself.

| Setting | Northstar value | What changes if you change it? |
|---|---|---|
| `namespace` and `constructor` | `Learning` and `RequestStageCard` | Together they identify the component. The constructor name must match the class in `index.ts`. Don't rename a deployed control just to change its visible label. |
| `version` | `0.0.1` | This is the component version, not the npm or solution version. Review and increment it when preparing a versioned update. |
| `control-type` | `standard` | This lab's TypeScript creates its own DOM. `virtual` is the platform React rendering model and needs the corresponding implementation and resources, not just a changed XML value. |
| `display-name-key` and `description-key` | `ControlDisplayName` and `ControlDescription` | Look up name and description in the RESX. Edit the resource text to change what makers see. |
| `property` | One bound Choice and three configuration inputs | A property's name determines its key in `context.parameters`. Its type and usage determine how it can be configured. |
| `resources` | `index.ts`, `css/RequestStageCard.css`, `strings/RequestStageCard.1033.resx` | Tells the build which files to use. Paths are relative to the manifest. Moving a file without updating the path breaks that reference. |
| `external-service-usage` | `enabled="false"` | Declares no external service usage. Microsoft documents this setting for Canvas apps. It isn't a firewall; the card makes no external calls because its code doesn't make any. |

If you're looking for the XML itself, open the [exact lab manifest](#/learn/dynamics-365-crm/pcf-components#step-3-define-the-manifest-and-actual-binding-contract).

## Bound value or configuration input?

| Property | Type and usage | What you fill in on the form |
|---|---|---|
| `requestStage` | `OptionSet`, `bound` | Bind to the actual **Request Stage** single Choice column. This is the row's current value, not a static number. |
| `openValue` | `Whole.None`, `input` | Enter the stored numeric Choice value for **Open**. |
| `inProgressValue` | `Whole.None`, `input` | Enter the numeric value for **In Progress**. |
| `resolvedValue` | `Whole.None`, `input` | Enter the numeric value for **Resolved**. |

```mermaid
---
config:
  htmlLabels: false
---
flowchart TD
    accTitle: How Northstar's manifest properties reach the card
    accDescr: The form supplies the bound Choice and the maker supplies three numeric configuration values. Power Apps exposes both as typed context parameters to the component.
    ROW["Dataverse row<br/>Request Stage Choice"] --> BOUND["Bound property<br/>requestStage"]
    CONFIG["Maker configuration<br/>Three actual Choice numbers"] --> INPUTS["Input properties<br/>openValue, inProgressValue, resolvedValue"]
    BOUND --> CONTEXT["Typed context.parameters<br/>Generated from the manifest"]
    INPUTS --> CONTEXT
    CONTEXT --> CARD["Card labels the current stage<br/>No value is sent back"]
```

**Binding doesn't make this an editor.** The host supplies the bound value. This card never calls `notifyOutputChanged` and returns `{}` from `getOutputs`; it doesn't emit a changed value. If you need a value-editing control, design and test that separately.

## Decide what belongs in the XML and what belongs on the form

| Setting | How to choose it |
|---|---|
| `of-type` | Use `OptionSet` for one Choice or `Whole.None` for a whole-number setting. Changing the type changes what the maker can bind and what TypeScript sees. |
| `usage` | `bound` ties a property to a value the host supplies and can support an editor. `input` supplies a value the component can read but doesn't write back. `output` declares a result for the host to consume where supported; this card has none. |
| `required` | The lab sets `true` for all four configured properties. That does **not** make every row's Request Stage mandatory. A row can still have no value or the host can supply it later. |
| `default-value` | In a model-driven app, defaults are allowed for `input` properties, not bound fields. Leave them out here so the maker has to enter the correct option values for the target table. |

```screenshot-callouts
image: ../../images/part22-learn-pcf-knob-settings.png
title: See bound values and settings side by side
caption: Microsoft Learn's classic Field Properties example shows an Arc Knob, not the Northstar card. Value is tied to a column; Min, Max, and Step configure how the control behaves.
labelsExpanded: true
callouts:
  - y: 306
    title: Value is bound
    detail: The control's Value reads the numberofemployees column here.
  - y: 341
    title: Min
    detail: Sets the bottom of the allowed range.
  - y: 375
    title: Max
    detail: Sets the top of the allowed range.
  - y: 411
    title: Step
    detail: Sets the size of one increment for this numeric control.
```

For example, a numeric control with **Min = 0**, **Max = 100**, and **Step = 5** lets the user move through the range in steps such as 0, 5, and 10. Those settings are different from the number stored on the row. Likewise, Northstar's **three inputs tell the card how to interpret the bound stage**; they don't change it.

In the offline lab, `0`, `1`, and `2` mean Open, In Progress, and Resolved. A received `1` shows **In Progress**, a blank stage shows **Stage not available yet**, and duplicate mappings show **Stage mapping needs attention**. On a real form use the **actual stored option numbers**, not labels, Status Reason, a BPF stage, or the lab fixture numbers.

After editing the XML, [refresh the generated types](#/learn/dynamics-365-crm/pcf-components/test-the-card). After changing the maker's numeric mappings, test the actual values on the intended form.

**References:** [Control settings](https://learn.microsoft.com/en-us/power-apps/developer/component-framework/manifest-schema-reference/control) · [Manifest property types and usage](https://learn.microsoft.com/en-us/power-apps/developer/component-framework/manifest-schema-reference/property) · [External service declaration](https://learn.microsoft.com/en-us/power-apps/developer/component-framework/manifest-schema-reference/external-service-usage) · [Resources](https://learn.microsoft.com/en-us/power-apps/developer/component-framework/manifest-schema-reference/resources) · [RESX localization](https://learn.microsoft.com/en-us/power-apps/developer/component-framework/manifest-schema-reference/resx) · [Microsoft's field control configuration example](https://learn.microsoft.com/en-us/power-apps/developer/component-framework/add-custom-controls-to-a-field-or-entity#add-a-code-component-to-a-column).
