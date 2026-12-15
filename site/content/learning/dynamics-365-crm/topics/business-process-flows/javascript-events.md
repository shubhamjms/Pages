---
title: JavaScript events and registration
summary: Register all five supported process events from form On Load. See which events can cancel an operation and try a read-only event tracer.
updated: "2026-12-15"
---

## Choose the event that matches the moment

Business process flow events are exposed through **`formContext.data.process`**. They are browser-side events, not Power Automate triggers, form `OnSave`, or server validation.

| Event | When does it run? | Can it cancel? | Example use |
|---|---|---|---|
| **OnStageSelected** | A user selects a stage to view it. Scrolling the bar with its chevrons doesn't select a stage. | No | Show help for the selected stage. |
| **OnPreStageChange** | Before an attempted stage move, such as Next, Previous, or Set Active. | Yes, using `preventDefault()` | Check a Specialist Review note before moving forward. |
| **OnStageChange** | After a successful stage move, such as Next or Previous. | No | Refresh a hint for the new active stage. |
| **OnPreProcessStatusChange** | Before the process **instance's** status changes. | Yes, using `preventDefault()` | Apply a client-side guard before allowing a status change, when that policy can be evaluated. |
| **OnProcessStatusChange** | After the process instance's status changes. Read `process.getStatus()`. | No | Refresh guidance when the process finishes or is abandoned. |

```flow-explorer
id: part13-javascript-timing
title: Stage selection, stage movement, and process status
expanded: true
cases:
  - label: Select a stage to look at it
    steps:
      - { label: Select a stage on the bar, detail: The flyout shows the selected stage. }
      - { label: OnStageSelected, detail: Read the selected stage; the active stage can stay the same. }
    outcome: A preview is not a stage move.
  - label: Move to the next stage
    steps:
      - { label: OnPreStageChange, detail: A synchronous handler may cancel the attempted move. }
      - { label: OnStageChange, detail: Runs after a successful change, not after a canceled attempt. }
    outcome: Use the pre-event to guard and the after-event to react.
  - label: Change the process status
    steps:
      - { label: OnPreProcessStatusChange, detail: A synchronous handler may cancel the attempted status change. }
      - { label: OnProcessStatusChange, detail: Read the result such as active, finished, or aborted. }
    outcome: Process status is separate from the request's Status or Request Stage.
```

**Cancellation:** On a supported model-driven form, call `executionContext.getEventArgs().preventDefault()` synchronously in the matching **pre-event**. This also cancels the form save associated with that operation; unsaved edits can remain and the matching after-event does not run. For cross-table navigation, don't assume the stage argument on `OnPreStageChange` or `OnStageChange` is the destination. Don't infer a proposed status from `getStatus()` during the status pre-event: it reports the current status. For a real forward-only gate, see the [Part 17 Specialist Review lab](#/learn/dynamics-365-crm/client-side-customization/javascript-bpf).

## Register the hooks from form On Load

You don't add these five event names in the form designer. **Register one On Load function in the designer.** That function subscribes to the five events in code.

1. In your solution, add and publish the sample below as a **JavaScript web resource**. Use a unique name, such as `northstar_bpf_event_trace.js` after the publisher prefix is applied.
2. Open **Service Request → Forms → Main → Events → On Load** in the solution. Add the library and an event handler. Set **Function** to `NorthstarTraining.BpfEventTrace.register` (no parentheses). Leave it **Enabled** and check **Pass execution context as first parameter**.
3. **Save and publish** the form. Open the published app and confirm you're on the intended Main form and BPF. To remove the sample from the app, remove the On Load handler and publish the form, then reopen the app.

```screenshot-callouts
image: ../../images/part16-learn-execution-context.png
title: Register the On Load initializer
caption: Microsoft Learn reference. The screenshot shows On Save. For the BPF sample choose On Load; the five process hooks are registered inside the JavaScript, not in this dropdown.
learnSource: https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/clientapi/clientapi-execution-context
labelsExpanded: true
callouts:
  - y: 102
    title: Event Type
    detail: Choose On Load for the process event initializer.
  - y: 173
    title: Library
    detail: Select the published BPF trace web resource.
  - y: 244
    title: Function
    detail: Enter the function name from this page without parentheses.
  - y: 358
    title: Execution context
    detail: Check Pass execution context as first parameter.
```

## Try a read-only event tracer

The tracer only logs event names and process metadata to the browser console. It does not save data, move a stage, or block the user. The same callback reference is removed and then added, so registering again on the same form doesn't accumulate extra copies.

```javascript
var NorthstarTraining = window.NorthstarTraining || {};
NorthstarTraining.BpfEventTrace = (function () {
    function makeTrace(eventName) {
        return function (executionContext) {
            const process = executionContext.getFormContext().data.process;
            const args = executionContext.getEventArgs();
            const stage = args?.getStage?.();
            console.info("[BPF event]", eventName, {
                direction: args?.getDirection?.() ?? null,
                eventStage: stage?.getName() ?? null,
                processStatus: process.getStatus()
            });
        };
    }

    const hooks = [
        ["addOnStageSelected", "removeOnStageSelected", makeTrace("OnStageSelected")],
        ["addOnPreStageChange", "removeOnPreStageChange", makeTrace("OnPreStageChange")],
        ["addOnStageChange", "removeOnStageChange", makeTrace("OnStageChange")],
        ["addOnPreProcessStatusChange", "removeOnPreProcessStatusChange", makeTrace("OnPreProcessStatusChange")],
        ["addOnProcessStatusChange", "removeOnProcessStatusChange", makeTrace("OnProcessStatusChange")]
    ];

    function register(executionContext) {
        if (typeof executionContext?.getFormContext !== "function") {
            throw new Error("Enable Pass execution context as first parameter on form On Load.");
        }
        const process = executionContext.getFormContext().data?.process;
        const unsupported = hooks.find(([add, remove]) =>
            typeof process?.[add] !== "function" || typeof process?.[remove] !== "function");
        if (unsupported || typeof process?.getStatus !== "function") {
            console.warn("[BPF event] Process event tracing is not available on this form.");
            return;
        }
        for (const [add, remove, handler] of hooks) {
            process[remove](handler);
            process[add](handler);
        }
    }

    return { register };
})();
```

**Check on a synthetic request:** Click a stage to see the selection event. Move Next with all required steps completed to see **OnPreStageChange** and **OnStageChange** for that move. Finish or abandon an eligible instance to observe the before/after **process status** events. Other UI events can also appear as you interact with the control; compare the pair relevant to each operation. Clear the console between checks. If no event appears, confirm the correct published form, the published library, and the execution-context checkbox.

**References:** [Five process events and their add/remove methods](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/clientapi/reference/formcontext-data-process#process-events-and-event-handler-methods) · [Stage pre-event cancellation](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/clientapi/reference/events/onprestagechange) · [Status pre-event cancellation](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/clientapi/reference/events/onpreprocessstatuschange) · [Form handler registration](#/learn/dynamics-365-crm/client-side-customization/form-events).
