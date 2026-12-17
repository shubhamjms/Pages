---
title: Follow the PCF lifecycle
summary: See when Power Apps calls init, updateView, getOutputs, and destroy, and trace the stage from the host to the visible card.
updated: "2026-12-17"
---

## Who calls what?

Power Apps creates the component and calls its methods. The component doesn't need an OnLoad or OnChange form event to update its own UI.

```mermaid
---
config:
  htmlLabels: false
---
flowchart TD
    accTitle: Lifecycle of the read-only Request Stage Card
    accDescr: The host calls init to mount the card. The card renders with updateView, and the host calls updateView again when context changes. No output notification is sent. The host calls destroy to remove the card.
    LOAD["Host loads the form"] --> INIT["init<br/>Create one card in the supplied container"]
    INIT --> RENDER["updateView<br/>Check access and show current stage"]
    CHANGE["Host context changes"] --> RENDER
    RENDER --> DISPLAY["Display only<br/>No changed value sent back"]
    LEAVE["Host removes the control"] --> DESTROY["destroy<br/>Remove the card and release references"]
```

| Method or callback | What the Northstar card does |
|---|---|
| `init` | Creates one card with a title, stage, and help text. Calls its render logic for the initial context. |
| `updateView` | Uses the current context, checks whether the stage can be read, then updates the existing elements. It doesn't create another card each time. |
| `notifyOutputChanged` | Never called. An editor would use this callback to tell the host an output changed, not to confirm a Dataverse save. |
| `getOutputs` | Returns `{}`: the card supplies no change. |
| `destroy` | Removes only the DOM owned by the card and releases references when the host removes it. |

## Follow a value through the card

1. **Check access first.** If the property has an error or the supplied security context denies reading the value, show **Stage unavailable** rather than showing the raw or previously displayed value.
2. **Classify the stage.** The small `StageState.ts` helper compares the raw number with the three configuration values. It doesn't read the form or call a service.
3. **Render text.** `index.ts` picks the title, stage label, and explanation from the RESX file. The card uses readable text rather than color alone and adds no keyboard tab stops.

**Don't confuse temporary null with Open.** A property can be null before the host has data. Render the missing-state message and show the actual stage when a later `updateView` supplies it. Do not copy data from the surrounding form DOM.

The [TypeScript walkthrough](#/learn/dynamics-365-crm/pcf-components#step-4-separate-state-classification-from-the-pcf-lifecycle) separates the small classifier from the host adapter. The [styling and RESX step](#/learn/dynamics-365-crm/pcf-components#step-5-add-scoped-styling-and-localized-accessible-feedback) shows where the words and layout come from.

**References:** [StandardControl methods](https://learn.microsoft.com/en-us/power-apps/developer/component-framework/reference/control) · [updateView and temporary nulls](https://learn.microsoft.com/en-us/power-apps/developer/component-framework/reference/control/updateview) · [Code component best practices](https://learn.microsoft.com/en-us/power-apps/developer/component-framework/code-components-best-practices).
