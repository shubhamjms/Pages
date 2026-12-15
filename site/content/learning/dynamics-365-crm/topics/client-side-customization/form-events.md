---
title: Form events and handler registration
summary: Choose the correct model-driven form event, register a JavaScript function, and distinguish execution context, form context, and command inputs.
updated: "2026-12-11"
---

## Event, handler, and context

**Event** is what happened (for example, Request Stage changed). **Handler** is the function the app calls in response. **Execution context** describes that occurrence. **Form context** is the object the function uses to work with the current form. Start with the [JavaScript library and namespace guide](#/learn/dynamics-365-crm/client-side-customization/javascript-web-resources) if the dotted function name is new to you.

## Register a handler in the form designer

1. In the approved solution, open **Tables → your table → Forms**, then choose the specific **Main** form used by the app. A different Main form or Quick Create form does not inherit this registration.
2. Use **Form libraries → Add library** to select the published JavaScript web resource. Verify the library's stored Name, not just its display name. Reopen the picker if a newly published file is not listed.
3. For **On Load** or **On Save**, select the form and open its **Events** tab. For **On Change**, select the field and open that field's **Events** tab. Expand the intended event and choose **Event Handler**. Labels may vary with the designer version.
4. Choose the **Library**, enter the exact **Function** (for example, `NorthstarTraining.Diagnostics.onLoad`), leave **Enabled** checked, and check **Pass execution context as first parameter** when the function expects it. Leave extra parameters empty unless the function requires them. Use **Done**.
5. **Save and publish** the approved form. Open the published app using the intended form and user, and reproduce the trigger. For text OnChange, change the text and leave the field. For OnSave, use only an approved synthetic test row and verify actual outcomes for the relevant save modes.

```screenshot-callouts
image: ../../images/part16-learn-execution-context.png
title: Read the event settings
caption: Microsoft Learn screenshot of Configure Event. It shows On Save for illustration. Use On Load for the diagnostic example and select your own library.
learnSource: https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/clientapi/clientapi-execution-context
labelsExpanded: true
callouts:
  - y: 102
    title: Event Type
    detail: Choose the trigger. On Load is not On Save.
  - y: 173
    title: Library
    detail: Select the published script containing your handler.
  - y: 244
    title: Function
    detail: Enter the exact dotted name. Do not add parentheses.
  - y: 312
    title: Enabled
    detail: A disabled handler stays registered but does not run.
  - y: 358
    title: Execution context
    detail: Check this if the first input is the event context.
  - y: 467
    title: Extra parameters
    detail: These follow the execution context when it is included.
```

If more than one handler is registered for the event, the displayed order is the order in which the handlers are invoked. Keep the order deliberate. The event pipeline supports up to 50 handlers for a single event; that is a limit, not a goal.

## Pass the right argument

```flow-explorer
id: handler-arguments
title: What lands in the function's first parameter?
expanded: true
cases:
  - label: Form handler with the checkbox checked
    steps:
      - { label: Event fires, detail: The app invokes the registered handler. }
      - { label: First argument, detail: executionContext }
      - { label: Open the form context, detail: executionContext.getFormContext() }
    outcome: Extra configured arguments come after the execution context.
  - label: Form handler with the checkbox cleared
    steps:
      - { label: Event fires, detail: The app invokes the registered handler. }
      - { label: First argument, detail: "First configured value, or undefined if none." }
    outcome: No execution context is injected. A function expecting it will fail its context check.
  - label: OnChange registered in JavaScript
    steps:
      - { label: Register a reference, detail: attribute.addOnChange(handler) }
      - { label: Column changes, detail: The app supplies executionContext automatically. }
      - { label: Read the context, detail: Use getFormContext() or getEventSource(). }
    outcome: There is no maker checkbox for this registration.
  - label: Main-form command with PrimaryControl
    steps:
      - { label: Click the command, detail: The command passes PrimaryControl. }
      - { label: First argument, detail: Form context directly. }
      - { label: Read a column, detail: primaryControl.getAttribute(...) }
    outcome: Do not call getFormContext() on PrimaryControl.
```

| How the function is called | What it receives | What to do in the function |
|---|---|---|
| Designer form event, checkbox **selected** | `executionContext` first, then any configured values in order | Call `executionContext.getFormContext()`. |
| Designer form event, checkbox **cleared** | No execution context; any configured values start at argument one | Only use this for a function designed to work without event context. |
| Registered in code, such as `attribute.addOnChange(handler)` | Platform supplies `executionContext` automatically | Pass a function **reference**, not `handler()`. There is no checkbox or designer parameter list for this registration. |
| Main-form command configured with `PrimaryControl` | Form context directly | Use `primaryControl.getAttribute(...)`. Do not call `primaryControl.getFormContext()`. |
| Grid command with `SelectedControl` (classic ribbon) | Grid context directly | Use grid APIs; selected IDs are a different input. Don't expect a form, or reuse a form handler unchanged. Check the actual command designer's available parameters. |

The parameter's name in JavaScript does not change what the platform passes. Naming a variable `executionContext` does not supply it; and a C# plug-in's execution context is unrelated to the browser's form context.

### Worked example with extra parameters

For an approved practice **OnLoad** handler, select **Pass execution context as first parameter** and enter `"Training form", true` in the additional parameters box. The order is **context, label, Boolean**, not label first. Omit additional parameters on handlers that do not need them, such as the first form lab.

```javascript formEventArguments.js
window.NorthstarTraining = window.NorthstarTraining || {};
window.NorthstarTraining.Diagnostics = {
  onLoad(executionContext, label, verbose) {
    if (typeof executionContext?.getFormContext !== "function") {
      throw new Error("Enable Pass execution context as first parameter.");
    }

    const form = executionContext.getFormContext();
    const table = form.data.entity.getEntityName();
    if (verbose === true) console.info(label + ": " + table);
  }
};
```

With the checkbox cleared and the same extra parameters, `"Training form"` lands in the first position and the guard reports the configuration error. `"true"` (quoted text) is not the Boolean `true`. This diagnostic logs only the chosen label and table name; it never reads or saves a record.

### Read the context for the current event

| Method | When it helps |
|---|---|
| `getFormContext()` | Access the form's columns or controls. In grid events the context can represent a grid item rather than a Main form. |
| `getEventSource()` | Find what fired the event. In column **OnChange**, this is the changed attribute, so `source.getName()` gives its logical name. In **OnLoad**, the source is the form's `ui` object, not a column. It is not a browser DOM element. |
| `getEventArgs()` | Get event-specific data. OnSave can give `getSaveMode()` and `preventDefault()`; OnChange has no equivalent save arguments. PostSave has `getIsSaveSuccess()` to distinguish success from a server error. |
| `getDepth()`, `setSharedVariable()`, `getSharedVariable()` | Inspect handler order or share a small value between handlers in that event pipeline. Don't treat these values as permanent state or as the plug-in pipeline's depth. |

## Choose the event by what you need

```flow-explorer
id: event-moments
title: Which event matches the moment?
expanded: true
cases:
  - label: Open the form
    steps:
      - { label: Form opens, detail: OnLoad runs. }
      - { label: Check current values, detail: Initialize the reminder. }
    outcome: OnLoad can also run after the first save of a new row.
  - label: Change a field
    steps:
      - { label: Value changes, detail: "For text, usually wait until focus leaves the field." }
      - { label: OnChange, detail: Recheck the reminder synchronously. }
    outcome: setValue() by itself does not fire OnChange.
  - label: Attempt a save
    steps:
      - { label: Save requested, detail: OnSave runs before the operation. }
      - { label: Read save arguments, detail: Check the mode or apply approved validation. }
    outcome: An OnSave attempt is not evidence that Dataverse saved the row.
  - label: Receive the save result
    steps:
      - { label: Save completes, detail: PostSave runs on success or server error. }
      - { label: Check the result, detail: getIsSaveSuccess() }
    outcome: Report the actual result. It is too late to cancel the original operation.
```

| Event or source | When it happens | Typical use and boundary |
|---|---|---|
| **Form `OnLoad`** | Initial form load and after the first save of a new row | Set up form guidance. It can run more than once; not every control is ready at this point. |
| **Form `Loaded`** | After the form finishes loading; register with `formContext.ui.addLoaded` | Defer nonessential work until the form has loaded. This is not a data refresh notification. |
| **Form data `OnLoad`** | Initial data load, explicit refresh, or when data is refreshed after a save; `formContext.data.addOnLoad` | Re-evaluate behavior after data changes on reload. It is not the same as the designer's form OnLoad. Use `getDataLoadState()` where needed. |
| **Column `OnChange`** | Usually after a changed value loses focus; some Yes/No presentations fire immediately. It can also fire on changed values received during refresh, or through `fireOnChange()` | Update a local reminder. `setValue()` alone does **not** dispatch OnChange. Avoid firing it again from the same handler without a guard. |
| **Form `OnSave`** | Before a form save attempt, including AutoSave or navigation with pending changes where applicable | Inspect `getSaveMode()`; for example, `1` means Save and `70` means AutoSave. It does not mean a server write succeeded. Don't use it as an API or import validator. |
| **Form `PostSave`** | After a save completes with success or server error; register with `formContext.data.entity.addOnPostSave` in Unified Interface | Check `getIsSaveSuccess()` before showing a success message. Too late to prevent the original save. Some scheduling tables use `Book` instead of normal form save behavior; see the linked event docs. |
| **Tab `TabStateChange`** | Tab is expanded or collapsed | Run work only for that tab, for instance when expanding it. It's not a column edit. |
| **Lookup `PreSearch`** | Before the lookup searches; register on the control with `addPreSearch` | Apply an approved lookup filter. A lookup filter is not authorization. If a column has multiple controls, consider each relevant control. |
| **IFRAME `OnReadyStateComplete`** | IFRAME content finishes loading | Use the supported IFRAME lifecycle. It is not the form's OnLoad. |

Other surfaces have their own events and contracts: **subgrid OnLoad**, **grid OnRecordSelect / OnChange / OnSave** where supported by the grid, **lookup OnLookupTagClick**, **control OnOutputChange**, **knowledge-base search** events, and **business process flow** stage/status/selection events. For example, updating a custom Request Stage Choice does not change the business process flow stage. Use the [Client API event catalog](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/clientapi/reference/events) for the applicable surface instead of attaching everything to form OnLoad.

### Adding a handler in code without duplicates

Prefer the designer for a known Main form field. Use the API when the surface requires it, or when the registration must be conditional. The following example shares a stable function reference and removes only its own previous registration before adding it. Configure the `register` function once on form OnLoad and pass execution context. For this example the **Account Name (`name`)** column must be on the form.

```javascript dynamicFormEvent.js
window.NorthstarTraining = window.NorthstarTraining || {};
window.NorthstarTraining.AccountEvents = (function () {
  function onNameChange(executionContext) {
    const source = executionContext.getEventSource();
    console.info("Changed column: " + source.getName());
  }

  function register(executionContext) {
    const form = executionContext.getFormContext();
    const name = form.getAttribute("name");
    if (!name) throw new Error("Add Account Name to this practice form.");
    name.removeOnChange(onNameChange);
    name.addOnChange(onNameChange);
  }

  return { register };
})();
```

The platform passes context to `onNameChange` automatically. Do not also configure the same OnChange handler in the designer. A new anonymous wrapper on every load would not be the same reference for `removeOnChange`. Use documented `add...`/`remove...` method pairs on the correct object.

## Keep save decisions and async work separate

- **OnChange is synchronous.** Don't await a network-dependent UI decision or make synchronous network calls there. Offer an explicit command for an on-demand read instead.
- **Async OnLoad and OnSave are opt-in per app.** In the model-driven app designer, check **Settings → Features** for the corresponding async handler setting. With it enabled, return one Promise per handler; use `Promise.all` to combine related work when needed. The default wait limit is **10 seconds per returned Promise**. An `async` keyword alone is not the whole configuration.
- **Cancellation is separate.** In an OnSave handler, call `getEventArgs().preventDefault()` synchronously when the requirement calls for it. It prevents the save, not the execution of the other handlers. Where supported, `preventDefaultOnError()` cancels the save on script failure, Promise rejection, or timeout; a rejected Promise alone is not a reliable cancellation strategy. `disableAsyncTimeout()` is an OnSave exception for deliberate longer waits and must run before any await or async calls. Do not use any of these in the advisory reminder.
- **Context has a lifetime.** Copy the primitive values or IDs you need before starting async work; don't assume that a retained form, control, or execution context still refers to the same screen when work completes.

**References:** [Configure handlers](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/configure-event-handlers-legacy), [event pipeline and programmatic registration](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/clientapi/events-forms-grids), [execution context](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/clientapi/clientapi-execution-context), [OnLoad](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/clientapi/reference/events/form-onload), [OnSave](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/clientapi/reference/events/form-onsave), [PostSave](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/clientapi/reference/events/postsave), and [classic ribbon parameters](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/pass-data-page-parameter-ribbon-actions).

## Continue to the JavaScript labs

1. [Form lab: OnLoad and OnChange](#/learn/dynamics-365-crm/client-side-customization/javascript-form). Start with one message, then wire a resolution reminder.
2. [Read lab: form and Dataverse](#/learn/dynamics-365-crm/client-side-customization/javascript-read). Read what was typed, what was saved, and what the user can see in a query.
3. [Write lab: draft, create, and update](#/learn/dynamics-365-crm/client-side-customization/javascript-write). Compare editing a form with writing to the server.
4. [BPF lab: routes and stage movement](#/learn/dynamics-365-crm/client-side-customization/javascript-bpf). Compare Standard and Specialist routes, then test a forward-only stage check.
5. [Action lab: Resolve Request](#/learn/dynamics-365-crm/client-side-customization/javascript-custom-action). Call a row-bound Dataverse action from a command and interpret the outcome.
