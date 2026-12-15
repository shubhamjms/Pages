---
title: "JavaScript web resources: libraries and namespaces"
summary: See how model-driven apps find a JavaScript handler, compare namespace patterns, and learn how to publish and check a library.
updated: "2026-12-11"
---

## What actually runs

The `.js` file is the **library**. The **function** is the code the app calls. A **registration** tells the app which event or command calls that function. Uploading or adding the file does not register a handler. When the browser loads a library it does run statements at the top level, so keep that code limited to definitions and setup, not reads, writes, dialogs, or save operations.

| Name | Example | Where you use it |
|---|---|---|
| Local file | `requestForm.js` | In your source project. |
| Published web-resource name | `learn_/scripts/requestForm.js` | In the solution and the form's library picker. `learn_` is an example publisher prefix. |
| Display name | `Training - Request form` | A readable label in the maker portal. |
| Exported handler name | `NorthstarTraining.ServiceRequest.onLoad` | In the form event's **Function** box. Case matters; no `window.` prefix or `()` is needed. |
| Column logical name | `learn_requeststage` | Inside `formContext.getAttribute(...)`, after verifying the actual schema. It is not the display label or function name. |

## Namespaces and scope

A namespace groups related functions under a recognizable name. The library picker selects a file; that file still needs to expose a function the designer can find.

```flow-explorer
id: namespace-path
title: Follow the function name from file to form
expanded: true
cases:
  - label: Global function
    steps:
      - { label: Script, detail: Define northstarRequestOnLoad. }
      - { label: Function field, detail: Enter northstarRequestOnLoad. }
    outcome: Simple for a tiny sample; a duplicate global name can overwrite it.
  - label: One library owns an object
    steps:
      - { label: Script, detail: Assign the NorthstarTrainingSimple object. }
      - { label: Function field, detail: Enter NorthstarTrainingSimple.onLoad. }
    outcome: Assigning the whole object again replaces its previous methods.
  - label: Multiple files share one namespace
    steps:
      - { label: Reuse the parent, detail: Keep NorthstarTraining if it already exists. }
      - { label: Add a method, detail: Set only ServiceRequest.onLoad. }
      - { label: Function field, detail: Enter NorthstarTraining.ServiceRequest.onLoad. }
    outcome: The Account module stays intact. The same method still needs one owner.
  - label: Keep helpers private with an IIFE
    steps:
      - { label: Inside the IIFE, detail: Keep readFormId private. }
      - { label: Public interface, detail: Return only onLoad. }
      - { label: Function field, detail: Enter NorthstarTraining.ServiceRequest.onLoad. }
    outcome: The form can call onLoad but cannot call the private helper.
  - label: Bundle ES modules or TypeScript
    steps:
      - { label: Source project, detail: Organize with imports and exports. }
      - { label: Browser build, detail: Emit a classic .js bundle exposing a window entry point. }
      - { label: Function field, detail: Enter the matching public name. }
    outcome: A source export alone does not make the handler visible to the form designer.
```

The snippets below are **alternatives**, not four files to install together. Each reads the form's row ID to illustrate scope; none shows a notification, makes a server call, or saves data.

### One top-level function

```javascript namespace-global.js
function northstarRequestOnLoad(executionContext) {
  return executionContext.getFormContext().data.entity.getId();
}
```

In a classic browser script, the function is available by name. Register `northstarRequestOnLoad`. This is easy for a tiny example, but two scripts that define the same global function can overwrite one another. A generic name such as `onLoad` is easy to collide with.

### Object literal for one library

```javascript namespace-object.js
window.NorthstarTrainingSimple = {
  onLoad(executionContext) {
    return executionContext.getFormContext().data.entity.getId();
  }
};
```

Register `NorthstarTrainingSimple.onLoad`. One file owns this object. If a second file assigns the whole object again, it replaces the previous object rather than adding a method.

### Extend a shared namespace across files

```javascript namespace-shared.js
window.NorthstarTraining = window.NorthstarTraining || {};
window.NorthstarTraining.ServiceRequest = window.NorthstarTraining.ServiceRequest || {};

window.NorthstarTraining.ServiceRequest.onLoad = function (executionContext) {
  return executionContext.getFormContext().data.entity.getId();
};
```

Register `NorthstarTraining.ServiceRequest.onLoad`. `existing || {}` creates the object only if it is not already set, so loading this file does not remove another file's `NorthstarTraining.Account` or other methods on `ServiceRequest`. Two files assigning the **same method** still conflict. Give each function one owner.

### Private helpers with an IIFE

```javascript namespace-iife.js
window.NorthstarTraining = window.NorthstarTraining || {};

window.NorthstarTraining.ServiceRequest = (function () {
  "use strict";

  function readFormId(executionContext) {
    return executionContext.getFormContext().data.entity.getId();
  }

  function onLoad(executionContext) {
    return readFormId(executionContext);
  }

  return { onLoad };
})();
```

An **immediately invoked function expression** (IIFE) runs once when the file loads and returns the functions you want to expose. The designer calls `NorthstarTraining.ServiceRequest.onLoad`; `readFormId` stays private inside the file. **Recommended for a small form library with helpers.** This file owns the entire `ServiceRequest` object, so it preserves `Account` but would replace an earlier `ServiceRequest` object. That's different from extending it in the previous example.

### ES modules and TypeScript in a source project

Use `import`/`export` to organize a larger project, or TypeScript to check types. A module's named `export` does not automatically make it a function the form designer can find. Build a browser-compatible **classic `.js` bundle** for the web resource and expose the entry point deliberately. For example, the *source entry file* can do this before bundling:

```javascript
import { onLoad } from "./requestForm.js";

window.NorthstarTraining = window.NorthstarTraining || {};
window.NorthstarTraining.ServiceRequest = { onLoad };
```

Upload the emitted file, not raw `.ts`, a Node/CommonJS sample with `require`, or an unbundled file that expects a module loader. Test the **built** handler name. A top-level `let` or `const` is not a property on `window`; an explicit assignment makes the browser entry point clear.

## Upload, wire, and verify

1. Keep the approved source in version control. From your [unmanaged solution](#/learn/dynamics-365-crm/client-side-customization/web-resources#upload-a-new-web-resource), upload the built or authored `.js` as **Script (JScript)**. Save and publish the resource with approval.
2. Add the published library to the intended Main form, then configure the [actual event and function](#/learn/dynamics-365-crm/client-side-customization/form-events#register-a-handler-in-the-form-designer). Publish the form as a separate step. A main-form command selects its own library and inputs.
3. If one file needs another, record the dependencies. Published web-resource dependencies can load resources together, but **do not guarantee initialization order**. For functions that must initialize in order, use a single bundle or another explicit initialization design.
4. If the file exists but the function is not found, verify the intended form, the published library, exact dotted name, and first script error in browser Developer Tools. Opening the resource URL proves the file is served, not that the intended handler is registered.

Use only documented Client APIs. Do not copy secrets into browser code or use the host form's DOM, deprecated `Xrm.Page`, or assumptions about another window or embedded frame.

**References:** [JavaScript web resources](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/script-jscript-web-resources), [web-resource dependencies](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/web-resource-dependencies), and [JavaScript modules (MDN)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules).

**Next:** [Form events and handler registration](#/learn/dynamics-365-crm/client-side-customization/form-events).
