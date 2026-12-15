---
title: 15 - Programming foundations
summary: learn JavaScript and C# with a local service-request lab, then see how a Dynamics 365 form script and a Dataverse plug-in apply the same business rule.
type: chapter
level: intermediate
updated: "2026-12-11"
draft: false
legacyAnchors:
  start-here-15: start-here
  step-1-choose-the-next-extension-and-the-language-it-needs: step-1-choose-the-next-extension-and-the-language-it-needs
  step-2-prepare-a-safe-local-workspace-and-record-the-tools: step-2-prepare-a-safe-local-workspace-and-record-the-tools
  step-3-recognize-values-types-objects-and-collections: step-3-recognize-values-types-objects-and-collections
  step-4-build-one-small-function-with-explicit-validation: step-4-build-one-small-function-with-explicit-validation
  step-5-add-type-contracts-and-understand-their-limits: step-5-add-type-contracts-and-understand-their-limits
  step-6-debug-a-failure-and-await-asynchronous-work: step-6-debug-a-failure-and-await-asynchronous-work
  step-7-read-an-httpjson-contract-without-calling-a-tenant: step-7-read-an-httpjson-contract-without-calling-a-tenant
  step-8-run-the-checks-and-complete-the-eight-item-evidence-pack: step-8-run-the-checks-and-complete-the-eight-item-evidence-pack
  official-references-for-this-part-15: official-references-for-this-part
---

## Start here

**Stage 3 starts here.** In Stage 2 you configured screens, business rules, and automation. Now suppose Northstar needs to test a triage decision before deciding where it belongs. Write the rule as a small function you can run and debug on your computer. Connecting that function to Dynamics 365 comes later.

**Choose one language:** start with **JavaScript** for the [form scripting path](./16-client-side-customization.md#start-here) or **C#** for the [plug-in path](./17-plug-ins-and-server-side-logic.md#start-here). No prior programming is assumed. The TypeScript exercise is optional preparation for [PCF](./20-pcf-components.md#start-here). You do not need to complete both languages to move on.

**What you'll build:** [write one decision](./15-programming-foundations.md#step-4-build-one-small-function-with-explicit-validation), [debug a failure](./15-programming-foundations.md#step-6-debug-a-failure-and-await-asynchronous-work), and [run the local checks](./15-programming-foundations.md#step-8-run-the-checks-and-complete-the-eight-item-evidence-pack). The same rule is used in both languages: review a valid request when priority is **High** or hours open is **8 or more**; otherwise queue it.

**New to code?** Start with [how to read one request](./15-programming-foundations.md#read-one-request), then [follow the eight-hour case](./15-programming-foundations.md#follow-the-eight-hour-case) and [read a test](./15-programming-foundations.md#read-one-test-before-running-it). Read the examples in your chosen language first; the other language makes the same decisions.

**Want to see where the code goes in Dynamics 365?** Compare a [JavaScript web resource and a C# plug-in](./15-programming-foundations.md#how-this-code-fits-dynamics-365) before starting the local lab.

The lab uses `LEARN-001`, a fictional request snapshot, not SR-001 from the running story or a Dataverse row GUID. `Normal`, `High`, `Queue`, and `Review` are local strings, not stored Choice IDs or application states. The function doesn't save a row, assign an owner, or enforce security. **No tenant sign-in or live data is needed.**

## Step 1 - Choose the next extension and the language it needs

| Selected next topic | Foundation to practice now | Do not assume |
|---|---|---|
| Part 16 client customization | JavaScript functions, events, objects, and asynchronous work | Browser code runs on every data-entry path or grants access |
| Parts 17-18 plug-ins/custom APIs | C# types, methods, classes, validation, and exceptions | A modern console project's target is a supported plug-in target |
| Part 19 integration | HTTP/JSON, identity/access concepts, and the selected client's language | A successful sign-in proves permission for an operation |
| Part 20 PCF | JavaScript foundations, TypeScript contracts/compiler feedback, and supported tooling | Every component needs its own framework or service |
| Part 21 Canvas/custom pages | Shared logic/data/security vocabulary, then relevant Power Fx/app guidance | Every app maker must first finish C#, PCF, and JavaScript |

1. Name the actual task you want to implement later.
2. Explain why standard configuration, a rule, or a flow is insufficient before choosing code.
3. Select the relevant language checkpoint. C# learners may use the C# equivalents below without first completing the JavaScript track.
4. Keep HTTP, debugging, source review, and safe handling of input/errors as shared foundations.

**Expected result:** a justified next module and language path, without treating every technology as a compulsory build.

**Microsoft Learn:** [Power Platform development choices](https://learn.microsoft.com/en-us/training/modules/get-started-power-platform-development/); [Plug-in development and target framework](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/write-plug-in); [PCF project prerequisites](https://learn.microsoft.com/en-us/power-apps/developer/component-framework/create-custom-controls-using-pcf).

## How this code fits Dynamics 365

**The requirement:** “If the Request Stage is **Resolved**, enter a **Resolution Summary**.” These are custom columns on Service Request, not the standard Case resolution action. Try a [business rule](./12-business-rules-and-validation.md#start-here) first if it can meet the requirement across the intended entry points. The two examples below show what custom code does when it is needed.

| Question | JavaScript web resource | C# Dataverse plug-in |
|---|---|---|
| Where does it run? | In the browser, on a model-driven form that loads the `.js` library and has a handler registered. | On the Dataverse server, when the operation matches the registered step. |
| When does this example run? | On form load and when either relevant field changes. | Before a matching **Create** operation, using a synchronous step. |
| What does it read? | The values currently on the form, including edits not yet saved. | The values sent to Dataverse in the request payload (`Target`). |
| What does it do? | Shows or clears a reminder. **It does not block saving.** | Rejects a matching create that submits **Resolved** with no summary. |

Both snippets use **example logical names** (`learn_servicerequest`, `learn_requeststage`, `learn_resolutionsummary`) and **an example numeric Choice value** (`100000002` for Resolved). They are for reading and local practice, not deployment. Verify the actual names, types, and numeric option in your solution before using the later labs. The eight-hour routing lab below is a separate exercise.

### JavaScript web resource: show a reminder on the form

A web resource stores the script in a solution. Adding it to a form as a **library** makes its functions available; an **event handler** tells the form when to call a specific function.

```javascript request-form-reminder.js
var Part15RequestForm = {
  showReminder: function (executionContext) {
    const form = executionContext.getFormContext();
    const stage = form.getAttribute("learn_requeststage");
    const summary = form.getAttribute("learn_resolutionsummary");
    if (!stage || !summary) {
      throw new Error("Add Request Stage and Resolution Summary to this form.");
    }

    const isResolved = stage.getValue() === 100000002;
    const text = summary.getValue();
    const isBlank = text === null || text.trim() === "";
    const noticeId = "part15.resolution";
    form.ui.clearFormNotification(noticeId);

    if (isResolved && isBlank) {
      const shown = form.ui.setFormNotification(
        "Add a resolution summary.", "WARNING", noticeId);
      if (!shown) throw new Error("Could not show the resolution reminder.");
    }
  }
};
```

1. **Find the form:** `executionContext` is passed to the function by the event. `getFormContext()` gives the handler the form it should work with.
2. **Read the values:** `getAttribute()` locates the form column using its logical name. `getValue()` reads the current value. For a single Choice it is a number or `null`; for text it is a string or `null`. A column not on the form is different from a column whose value is blank.
3. **Show the hint:** `&&` means both conditions must be true. The notification ID lets the script remove only its own warning when the stage changes or the user adds text. It does not save or edit the record.

**How it is connected:** In the approved [Part 16 form scripting lab](#/learn/dynamics-365-crm/client-side-customization/javascript-form#register-the-form-handlers), create a JavaScript web resource in the solution, add the library to the Main form, and add the function to **OnLoad** and **OnChange** for both fields. Use the function name (for this sample, `Part15RequestForm.showReminder`, without parentheses) and select **Pass execution context as first parameter** for each handler. Save and publish the approved form, then change the values in the running app and check that the warning appears and clears.

### C# plug-in: reject an invalid create

Dataverse calls `Execute` when the server operation matches a registered step. The simplest version below checks a **new** request only. It neither runs on an existing row's Update nor changes any data itself.

```csharp RequireSummaryOnCreate.cs
using System;
using Microsoft.Xrm.Sdk;

public sealed class RequireSummaryOnCreate : IPlugin
{
    public void Execute(IServiceProvider services)
    {
        var context = services.GetService(typeof(IPluginExecutionContext))
            as IPluginExecutionContext;
        if (context == null || context.MessageName != "Create" ||
            context.PrimaryEntityName != "learn_servicerequest")
            throw new InvalidPluginExecutionException("Expected Service Request Create.");

        if (!context.InputParameters.TryGetValue("Target", out var value) ||
            !(value is Entity target))
            throw new InvalidPluginExecutionException("The Create request has no Target row.");

        int? stage = target.GetAttributeValue<OptionSetValue>("learn_requeststage")?.Value;
        string summary = target.GetAttributeValue<string>("learn_resolutionsummary");
        if (stage == 100000002 && string.IsNullOrWhiteSpace(summary))
            throw new InvalidPluginExecutionException("Add a resolution summary.");
    }
}
```

1. **Find the operation:** the execution context tells the plug-in which message and table it is handling. `Target` contains the new row's submitted values. These setup checks prevent a misregistered step from silently doing nothing.
2. **Read the values:** C# receives the single Choice in `OptionSetValue`; `.Value` is the stored number. `?.Value` gives `null` if no choice was supplied. `IsNullOrWhiteSpace` treats missing, empty, and spaces-only text as blank.
3. **Reject or continue:** `throw` with `InvalidPluginExecutionException` rejects the current operation in a synchronous step. If this rule doesn't throw, Dataverse continues processing; that does not guarantee the save will succeed.

**How it is connected:** Build the class in a supported plug-in project, register the assembly, then register a **step**. For this narrow example, that step is **Create → Service Request → PreValidation → Synchronous**, assuming Resolved is not the default and no later logic changes either field. A DLL by itself does not run. On **Update**, `Target` might contain only the changed summary, not the current stage. [Part 17 Target and images](./17-plug-ins-and-server-side-logic.md#target-and-images) explains how to use a **pre-image** (selected values from before the update) and distinguish an omitted field from an explicit clear. The [advanced resolution lab](#/learn/dynamics-365-crm/plug-ins-and-server-side-logic/resolution-lab) registers and tests the complete Create/Update example.

### Predict what happens in the app and through the API

| Try this | What the form script does | What the Create plug-in does |
|---|---|---|
| On a new request form, choose Resolved and leave summary blank. | Shows the warning. | Rejects Create **if the save reaches the matching step**. |
| On that same form, type a summary. | Clears the warning. | This rule lets Create continue if the submitted summary contains text. |
| Create a Resolved request through the Dataverse API with spaces as the summary. | No form was opened, so the script does not run. | Rejects the matching Create. |
| Clear the summary on an existing Resolved request and save. | Shows the warning on the configured form. | This Create-only step **does not run on Update**. Use the Part 17 example for that case. |

Read more: [JavaScript web resources](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/script-jscript-web-resources), [form context](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/clientapi/clientapi-form-context), and [how plug-in exceptions affect a save](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/handle-exceptions).

## Step 2 - Prepare a safe local workspace and record the tools

Use an approved, user-owned learning folder, not a production solution or the website's source folder. Create only the small files needed for the selected path.

| Path | Start in your practice folder | Run it |
|---|---|---|
| JavaScript | Create `foundations.test.cjs` and add the JavaScript blocks in Steps 3, 4, 6, and 8 in that order. | `node --test foundations.test.cjs` |
| C# | Create a modern .NET console project with `dotnet new console -n RequestFoundations`. Open the `RequestFoundations` project folder. Use Steps 4, 6, and 8 for its files. | `dotnet run` from the directory containing the `.csproj` file. |

| Tool | Purpose | Evidence to record |
|---|---|---|
| VS Code and approved extensions | Edit, inspect diagnostics, and debug | Editor/extension versions and relevant license/policy approval |
| Node.js, when using the JavaScript example | Run local JavaScript and built-in tests | Installed version and the target project's supported version |
| Local TypeScript compiler, when selected | Check types before emitting JavaScript | Project/compiler version and type-check command |
| .NET SDK, when using C# | Build/run the local console example | Installed SDK and console target framework |
| Git | Review and track permitted source | Repository location, ignored files, and reviewed changes |
| Power Platform CLI, only when later work needs it | Supported project/solution tooling | Version and relevant extension/project requirements |

The editor edits source, a compiler checks/translates it, and a runtime executes the program. An SDK bundles development tools; its version is not the same thing as the target framework's supported APIs/runtime.

In a Windows terminal, inspect only the tools you need: `node --version`, `npm.cmd --version`, `dotnet --info`, `git --version`, or `pac --version`. A version check is not a reason to install everything or log into a tenant.

Current PCF setup guidance specifies Node.js LTS and Power Platform CLI tooling. Current plug-in guidance targets **.NET Framework**; recheck the supported target when starting Part 17. The C# console example here is a language exercise, not a plug-in project or deployment template.

Use approved installers/package sources and existing project conventions. Do not install an unknown package just because a command is missing. Keep credentials out of source, fixtures, terminal recordings, and screenshots. An ignore rule does not remove a secret already tracked by Git.

A .NET SDK's first run can initialize local tooling, including an HTTPS development certificate. This console exercise needs no web server or certificate trust; do not trust a certificate or change other settings merely to complete it.

**Expected result:** a reproducible local tool record, with missing tools/policies explicitly Blocked and no unapproved environment changes.

**Microsoft Learn:** [Node.js on Windows](https://learn.microsoft.com/en-us/windows/dev-environment/javascript/nodejs-on-windows); [.NET CLI](https://learn.microsoft.com/en-us/dotnet/core/tools/dotnet); [Development certificate behavior](https://learn.microsoft.com/en-us/dotnet/core/tools/dotnet-dev-certs); [Power Platform CLI](https://learn.microsoft.com/en-us/power-platform/developer/cli/introduction); [Git foundations](https://learn.microsoft.com/en-us/training/modules/intro-to-git/).

## Step 3 - Recognize values, types, objects, and collections

### Read one request

Start with this JavaScript fixture in `foundations.test.cjs`. A **fixture** is known input you can reuse every time you test. For C#, the same three values appear in Step 4.

```javascript foundations.test.cjs
const request = {
  reference: "LEARN-001",
  priority: "Normal",
  hoursOpen: 5
};
```

Read `const request = { ... }` as “give this group of values the name `request`.” The braces group properties, like fields on a request form. The dot picks one property: `request.hoursOpen` gives **the number `5`**, not the whole request. JavaScript uses `:` between a property name and its value in this object; the C# example uses `=` when creating its object.

| Concept | Beginner meaning | Example/check |
|---|---|---|
| Variable | A name referring to a value | `request` refers to the fixture |
| String | Text, not a number merely because it contains digits | `"5"` is different from `5` |
| Number | A numeric value used in calculations/comparisons | `hoursOpen` is 5 |
| Boolean | True or false | Whether priority equals `"High"` |
| Object/class instance | Related named values | Reference, priority, hours open |
| Array/collection | A group of values/records; arrays and lists preserve order, but not every collection guarantees it | Several synthetic requests to inspect in a loop |
| Missing/null value | No usable value has been supplied | Must be distinguished from a valid zero |
| Event | A notification that an action/change occurred | A form load or field change in Part 16; no handler is registered here |

In JavaScript, `const` prevents reassigning the variable; it does not make the object's properties immutable. Prefer strict comparisons and deliberately validate external values rather than relying on automatic conversion.

In C#, distinguish `string`, `bool`, and numeric types such as `int`/`double`. The C# model in Step 4 uses `double?` for hours: `null` means missing, while `0` is an actual numeric value. A class defines a shape; an instance holds the particular request's values.

Write down each field's required type and allowed values. Predict the result before running it: numeric `5 + 3` is 8; JavaScript string `"5" + 3` is `"53"`. Neither a type name nor a field's display label supplies business validation.

**Expected result:** a three-field synthetic fixture and an explained distinction between text/numbers, collections, and missing/zero values.

**Microsoft Learn:** [JavaScript variables, types, and arrays](https://learn.microsoft.com/en-us/shows/beginners-series-to-javascript/); [First C# code and variables](https://learn.microsoft.com/en-us/training/paths/get-started-c-sharp-part-1/); [C# type system](https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/types/).

## Step 4 - Build one small function with explicit validation

A function or method receives input, performs a defined operation, and returns a result or reports a failure. Keep this decision separate from file, network, or Dataverse writes.

### Trace the decision

![The request is validated first. Invalid input stops with an error. For valid input, High priority or at least 8 open hours returns Review; otherwise the result is Queue.](../images/part15-request-routing.svg)\
*Northstar teaching diagram. The arrows show the order of the checks, not a Dataverse workflow.*

| Priority | Hours open | Expected result | Why |
|---|---:|---|---|
| Normal | 5 | `Queue` | Neither review condition is true. |
| High | 5 | `Review` | High priority is enough by itself. |
| Normal | 7.99 | `Queue` | This is still below the threshold. |
| Normal | 8 | `Review` | The threshold is inclusive. |
| High | -1 | Error | Validation happens before either review condition. |

### Follow the eight-hour case

Imagine `LEARN-001` is still **Normal**, but its hours open change from `5` to `8`. Read the rule in this order:

1. **Validate the input.** The reference is nonblank, the priority is allowed, and `8` is a valid number. An invalid value would stop the function here with `throw`.
2. **Ask two yes/no questions.** Is the priority High? **No.** Are the hours open at least 8? **Yes.** `||` means **or**, so one yes is enough. `>=` includes 8; `>` would exclude it.
3. **Return the result.** The caller gets `Review`. Once `return` runs, the function stops; it does not continue to `Queue`.

**Try it in your head:** what about **High** priority with `-1` hours? It **throws an hours error at step 1**. The rule never reaches the High-priority check. A returned label is a decision, not a change to the record.

### Write the JavaScript function

Add this function beneath the JavaScript fixture:

```javascript foundations.test.cjs
function getRoute(input) {
  if (input === null || typeof input !== "object" || Array.isArray(input)) {
    throw new TypeError("request must be an object");
  }
  if (typeof input.reference !== "string" || input.reference.trim() === "") {
    throw new TypeError("reference must be nonblank text");
  }
  if (input.priority !== "Normal" && input.priority !== "High") {
    throw new TypeError("priority must be Normal or High");
  }
  if (typeof input.hoursOpen !== "number" ||
      !Number.isFinite(input.hoursOpen) || input.hoursOpen < 0) {
    throw new TypeError("hoursOpen must be a finite nonnegative number");
  }
  if (input.priority === "High" || input.hoursOpen >= 8) {
    return "Review";
  }
  return "Queue";
}
```

**How to read the JavaScript:**

| Code | Read it as |
|---|---|
| `function getRoute(input)` | Define a named set of instructions. `input` is the name used inside the function for whatever the caller passes. |
| `getRoute(request)` | Run those instructions with the `request` object. Inside the function, `input` now refers to that object. |
| `typeof input.hoursOpen !== "number"` | Is the value anything other than a number? The string `"5"` is not the number `5`. |
| `input.priority !== "Normal" && input.priority !== "High"` | Reject it only when it is neither allowed value. `&&` means **and**: both comparisons must be true. |
| `input.priority === "High"` | Compare the value without converting types. `===` compares; a single `=` assigns a value. |

To try just the decision, temporarily add `console.log(getRoute(request));` and run `node foundations.test.cjs`. It prints `Queue`. Remove that print line before adding the test runner.

### Write the C# method

In the console project, create `RequestRouting.cs` next to `Program.cs`. Put the model and the rule in this separate file so the same method can be called from both the first run and the later checks.

```csharp RequestRouting.cs
using System;

public class LearningRequest
{
    public string Reference { get; set; } = "";
    public string Priority { get; set; } = "";
    public double? HoursOpen { get; set; }
}

public static class RequestRouting
{
    public static string GetRoute(LearningRequest? request)
    {
        if (request is null)
            throw new ArgumentNullException(nameof(request));
        if (string.IsNullOrWhiteSpace(request.Reference))
            throw new ArgumentException("reference must be nonblank text");
        if (request.Priority != "Normal" && request.Priority != "High")
            throw new ArgumentException("priority must be Normal or High");
        if (!request.HoursOpen.HasValue)
            throw new ArgumentException("hoursOpen is required");
        double hours = request.HoursOpen.Value;
        if (double.IsNaN(hours) || double.IsInfinity(hours) || hours < 0)
            throw new ArgumentException("hoursOpen must be a finite nonnegative number");
        if (request.Priority == "High" || hours >= 8)
            return "Review";
        return "Queue";
    }
}
```

Replace the generated `Program.cs` with this first check:

```csharp Program.cs
using System;

var request = new LearningRequest
{
    Reference = "LEARN-001", Priority = "Normal", HoursOpen = 5
};
Console.WriteLine(RequestRouting.GetRoute(request));
```

`dotnet run` prints `Queue`. `new LearningRequest` creates one request object. Its properties, such as `Reference`, have `get` and `set` so code can read or assign their values. `RequestRouting.GetRoute` makes the decision without changing that object.

**How to read the C# method:** `public static string GetRoute(LearningRequest? request)` means other code can call `GetRoute` directly on `RequestRouting` (`public static`), pass a `LearningRequest` that could be null (`LearningRequest?`), and get text back on success (`string`). The first check rejects a null request. For the hours property, `double?` means “a number or no value”; check `HasValue` before reading `Value`. `null` isn't `0`.

**Expected result:** a reusable local decision function with the three specified successful outcomes and explicit invalid-input errors.

**Microsoft Learn:** [JavaScript functions, logic, and loops](https://learn.microsoft.com/en-us/shows/beginners-series-to-javascript/); [C# methods](https://learn.microsoft.com/en-us/dotnet/csharp/methods); [C# classes and instances](https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/types/classes).

## Step 5 - Add type contracts and understand their limits

For the optional TypeScript path, describe the same fixture in a separate `request-types.ts` file:

```typescript request-types.ts
interface LearningRequest {
  reference: string;
  priority: "Normal" | "High";
  hoursOpen: number;
}

const typedRequest: LearningRequest = {
  reference: "LEARN-001",
  priority: "Normal",
  hoursOpen: 5
};

console.log(typedRequest.reference);
```

1. With an approved TypeScript compiler on your path, run `tsc --noEmit --strict request-types.ts`. If your project provides the compiler instead, use its existing type-check command. `--noEmit` checks without writing a JavaScript file.
2. Change `hoursOpen: 5` to `hoursOpen: "5"` and confirm the compiler reports an incompatible type.
3. Restore the number and confirm the type check succeeds.
4. Explain why negative numbers and blank strings still need runtime/business validation: the declared types alone allow them.

Read `interface LearningRequest` as a checklist of properties and their types. In that interface, `priority: "Normal" | "High"` means **one of those two strings**. `const typedRequest: LearningRequest` asks the compiler to check the object against that checklist. The `|` between types describes allowed values; it doesn't run an `if` statement.

**Compiler check vs. runtime check:** `hoursOpen: "5"` fails the TypeScript assignment because it is text. `hoursOpen: -1` passes the type check because it is a number, but the routing function rejects it when it runs. The interface also does not validate JSON fetched later. Don't use `any` or a cast to make a mismatch disappear.

For the C# path, temporarily change the console fixture's `HoursOpen = 5` to `HoursOpen = "5"` and build. Confirm the incompatible-assignment diagnostic, restore the number, and rebuild successfully. Explain the model's properties, the nullable hours value, and the method's parameter/return types. Read how an interface can define methods/properties implemented by a class; the small static console example does not need another abstraction merely to demonstrate the decision.

Learn how modules/imports or C# namespaces/dependencies organize code. Keep reusable logic separate from an event handler: later, the handler should call the logic, not duplicate it. This part does not yet wire form events or PCF lifecycle methods.

**Expected result:** a demonstrated compiler error and successful correction on the selected path, plus runtime guards that are not replaced by type declarations.

**Microsoft Learn:** [PCF TypeScript implementation context](https://learn.microsoft.com/en-us/power-apps/developer/component-framework/implementing-controls-using-typescript); [C# interfaces](https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/types/interfaces).

**Official language reference:** [TypeScript everyday types and interfaces](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html).

## Step 6 - Debug a failure and await asynchronous work

First reproduce a runtime failure by changing the first-run reference to `" "` in your `foundations.test.cjs` fixture or C# `Program.cs`. If you're on JavaScript, temporarily add back the Step 4 print line to call the function. Put a breakpoint on the reference check, start the program in the debugger, and examine the value, the reason it is blank after trimming, and the caller in the **Call Stack**. Let the error surface. Restore `LEARN-001`, rerun, and compare the result. Remove the temporary JavaScript print line again before Step 8.

Try explaining the error in one sentence: “The caller passed a string, but it had no usable reference.” This is different from passing string hours `"5"`: C# rejects that assignment at compile time, while a JSON string can fail at the binding step before the method is called.

For JavaScript, add this **local-only** asynchronous stub beneath `getRoute`:

```javascript foundations.test.cjs
async function readLocalRequest(shouldReject) {
  if (shouldReject) {
    throw new Error("Synthetic read failed");
  }
  return { ...request };
}
```

`readLocalRequest(false)` gives you a **Promise**, not the request itself. Think of it as a handle to the result. With `await readLocalRequest(false)`, the caller gets the request when the Promise succeeds. With `await readLocalRequest(true)`, the caller sees the `Synthetic read failed` error instead. Here `true` deliberately simulates a failure; the sample does not make an HTTP request.

For C#, add this class in a separate `LocalReads.cs` file in the local console/test project:

```csharp LocalReads.cs
using System;
using System.Threading.Tasks;

public static class LocalReads
{
    public static async Task<LearningRequest> ReadAsync(bool shouldReject)
    {
        await Task.Yield();
        if (shouldReject)
            throw new InvalidOperationException("Synthetic read failed");
        return new LearningRequest
        {
            Reference = "LEARN-001", Priority = "Normal", HoursOpen = 5
        };
    }
}
```

`Task<LearningRequest>` is the C# equivalent idea: a task you can await to get a `LearningRequest`. Step 8 checks both the success and the failure. In both languages, `await` is where the caller receives the result or sees the error; it does not turn a failure into an empty request.

`Task.Yield()` introduces a scheduled continuation for this exercise; it is not a network request, delay guarantee, or retry implementation. In either language, do not treat unfinished work as a completed result or replace a failed read with an empty successful request.

In either language, distinguish input failure, missing configuration, and an external operation failure. Catch a specific failure only where it can be handled meaningfully; otherwise let it reach a boundary that reports a failed operation/test. Record sanitized diagnostic evidence, not tokens or complete real payloads.

**Expected result:** one reproduced/debugged input failure, one awaited success, and one explicitly observed asynchronous failure.

**Microsoft Learn:** [JavaScript asynchronous concepts](https://learn.microsoft.com/en-us/shows/beginners-series-to-javascript/); [Edge JavaScript debugging](https://learn.microsoft.com/en-us/microsoft-edge/devtools/javascript/); [C# debugging in VS Code](https://learn.microsoft.com/en-us/dotnet/core/tutorials/debugging-with-visual-studio-code); [C# asynchronous programming](https://learn.microsoft.com/en-us/dotnet/csharp/asynchronous-programming/); [Exceptions and handling](https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/exceptions/).

## Step 7 - Read an HTTP/JSON contract without calling a tenant

An HTTP request has a method, a target URL, headers, and sometimes a body. A response has a status, headers, and usually a body. JSON is a text format; a JavaScript object or C# instance is an in-memory value. REST is an API architectural style involving resources and operations, not another name for JSON or an authentication mechanism.

Use this saved **fictional response fixture**, not a live Dataverse URL:

```http
HTTP/1.1 200 OK
Content-Type: application/json

{"reference":"LEARN-001","priority":"Normal","hoursOpen":5}
```

1. **Read the response.** `200 OK` is the HTTP result. `Content-Type` tells you what kind of body to expect. Neither checks the values inside.
2. **Turn the body into values the program can read.** Use `JSON.parse` in JavaScript or `JsonSerializer.Deserialize` in C#. Give it only the text after the blank line. In C#, *binding* means putting JSON values into the matching C# properties.
3. **Check the request.** Pass the result to `getRoute` or `GetRoute`. With the valid body above, `Normal` and `5` return `Queue`. A body can be readable JSON and still describe an invalid request.

| Body to try | JavaScript | C# |
|---|---|---|
| Valid fixture above | `JSON.parse` produces an object; the rule returns `Queue`. | Deserialization produces a request; the rule returns `Queue`. |
| `{` | JSON parser fails. | JSON parser fails. |
| Right reference and priority, but no `hoursOpen` property | Parses; the decision rejects `undefined` hours. | Deserializes; the decision rejects `null` hours. |
| `"hoursOpen":"5"` instead of `"hoursOpen":5` | Parses; the decision rejects a string. | Strict numeric binding rejects the string. |

JavaScript parsing does not prove the object meets the contract. In C#, `PropertyNameCaseInsensitive = true` lets incoming `hoursOpen` bind to `HoursOpen`; it does not turn a string into a number. The nullable hours property prevents confusing a missing value with a valid zero.

| Example status | What to investigate | What it does not prove |
|---|---|---|
| 200 | Successful HTTP response and the expected body contract | A valid business result or permission for another operation |
| 400 | Invalid request/input according to that API | That retrying the unchanged request will fix it |
| 401 | Missing, invalid, or unacceptable authentication credentials | That a new token will grant every data permission |
| 403 | Refusal/access policy for the requested operation | That broader privileges should be granted to bypass it |
| 429 | Throttling and documented retry guidance | That unlimited retries or duplicate writes are safe |
| 500 | Server failure and correlation/diagnostic evidence | Whether a prior side effect completed |

Authentication establishes identity; authorization determines allowed operations. Neither the response fixture nor a local routing label tests Dataverse roles. Real Web API requests use documented endpoints, identifiers, identity/access, and OData conventions in Part 19; this flat example is not a Dataverse wire contract.

**Expected result:** an explained valid response and explicit malformed/missing/wrong-type failures, with authentication and authorization kept distinct.

**Microsoft Learn:** [HTTP status codes](https://learn.microsoft.com/en-us/dotnet/api/system.net.httpstatuscode); [JSON deserialization and options](https://learn.microsoft.com/en-us/dotnet/standard/serialization/system-text-json/deserialization); [Authentication versus authorization](https://learn.microsoft.com/en-us/entra/identity-platform/authentication-vs-authorization); [Dataverse Web API conventions](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/webapi/overview).

## Step 8 - Run the checks and complete the eight-item evidence pack

### Read one test before running it

Use the **Normal priority, 8 hours** case. A test compares two answers:

| Part of the test | What it means in this case |
|---|---|
| Input | Run the function with `LEARN-001`, `Normal` priority, and `8` hours. |
| Actual | The answer the function returns when it runs. |
| Expected | The answer we wrote down from the requirement: `Review`. |
| What failure would tell you | If the rule accidentally used `> 8`, the actual answer would be `Queue`. The check should fail and point to that case. |

The loop runs the same comparison once for each row in `cases`. The negative checks expect an **error**, not a routing label: valid input should produce an answer, and invalid input should be rejected.

### Run the JavaScript checks

Place this block after the fixture, `getRoute`, and `readLocalRequest` in the **same** `foundations.test.cjs` file. Run `node --test foundations.test.cjs`. It needs no additional test package.

```javascript foundations.test.cjs
const assert = require("node:assert/strict");
const { test } = require("node:test");

test("Routing and validation", () => {
  const cases = [
    { priority: "Normal", hoursOpen: 0, expected: "Queue" },
    { priority: "Normal", hoursOpen: 5, expected: "Queue" },
    { priority: "High", hoursOpen: 5, expected: "Review" },
    { priority: "Normal", hoursOpen: 7.99, expected: "Queue" },
    { priority: "Normal", hoursOpen: 8, expected: "Review" },
    { priority: "Normal", hoursOpen: 8.01, expected: "Review" }
  ];
  for (const { priority, hoursOpen, expected } of cases) {
    assert.equal(getRoute({ ...request, priority, hoursOpen }), expected,
      `${priority} priority at ${hoursOpen} hours`);
  }
  assert.throws(() => getRoute({ ...request, reference: " " }), /reference/);
  assert.throws(() => getRoute({ ...request, priority: "Other" }), /priority/);
  assert.throws(() => getRoute({ ...request, priority: "High", hoursOpen: -1 }), /hoursOpen/);
  assert.throws(() => getRoute({ ...request, hoursOpen: Infinity }), /hoursOpen/);
});

test("Awaited local read", async () => {
  assert.equal((await readLocalRequest(false)).reference, "LEARN-001");
  await assert.rejects(readLocalRequest(true), /Synthetic read failed/);
});

test("Local JSON contract", () => {
  const body = '{"reference":"LEARN-001","priority":"Normal","hoursOpen":5}';
  const missingHours = '{"reference":"LEARN-001","priority":"Normal"}';
  const textHours = '{"reference":"LEARN-001","priority":"Normal","hoursOpen":"5"}';
  assert.equal(getRoute(JSON.parse(body)), "Queue");
  assert.throws(() => JSON.parse("{"), SyntaxError);
  assert.throws(() => getRoute(JSON.parse(missingHours)), /hoursOpen/);
  assert.throws(() => getRoute(JSON.parse(textHours)), /hoursOpen/);
});
```

`...request` copies the fixture's fields into a new object; the properties that follow override values for that one case. `assert.equal(actual, expected)` checks an answer. `assert.throws(() => ...)` takes a small function the test runner can call to see whether it throws. `assert.rejects` checks a failed Promise, so the test awaits it. Expect **3 passing tests**: routing and validation, awaited local read, and the local JSON contract.

### Run the C# checks

Keep `RequestRouting.cs` from Step 4 and `LocalReads.cs` from Step 6. Replace the first-run `Program.cs` with this console check. It uses no test package and exits with an error if an expected result or exception doesn't match.

```csharp Program.cs
using System;
using System.Text.Json;

var cases = new (string Priority, double Hours, string Expected)[]
{
    ("Normal", 0, "Queue"),
    ("Normal", 5, "Queue"),
    ("High", 5, "Review"),
    ("Normal", 7.99, "Queue"),
    ("Normal", 8, "Review"),
    ("Normal", 8.01, "Review")
};
foreach (var entry in cases)
{
    var input = new LearningRequest
    {
        Reference = "LEARN-001", Priority = entry.Priority, HoursOpen = entry.Hours
    };
    Check(RequestRouting.GetRoute(input), entry.Expected, $"{entry.Priority} at {entry.Hours} hours");
}
ExpectError<ArgumentException>(() => RequestRouting.GetRoute(
    new LearningRequest { Reference = " ", Priority = "Normal", HoursOpen = 5 }), "reference");
ExpectError<ArgumentException>(() => RequestRouting.GetRoute(
    new LearningRequest { Reference = "LEARN-001", Priority = "Other", HoursOpen = 5 }), "priority");
ExpectError<ArgumentException>(() => RequestRouting.GetRoute(
    new LearningRequest { Reference = "LEARN-001", Priority = "High", HoursOpen = -1 }), "hoursOpen");
ExpectError<ArgumentException>(() => RequestRouting.GetRoute(
    new LearningRequest { Reference = "LEARN-001", Priority = "Normal", HoursOpen = double.PositiveInfinity }), "hoursOpen");
Console.WriteLine("Passed: Routing and validation");

Check((await LocalReads.ReadAsync(false)).Reference, "LEARN-001", "successful read");
bool observedFailure = false;
try
{
    await LocalReads.ReadAsync(true);
}
catch (InvalidOperationException ex) when (ex.Message == "Synthetic read failed")
{
    observedFailure = true;
}
if (!observedFailure)
    throw new Exception("The local read was expected to fail.");
Console.WriteLine("Passed: Awaited local read");

var json = new JsonSerializerOptions { PropertyNameCaseInsensitive = true };
const string body = "{\"reference\":\"LEARN-001\",\"priority\":\"Normal\",\"hoursOpen\":5}";
const string missingHours = "{\"reference\":\"LEARN-001\",\"priority\":\"Normal\"}";
const string textHours = "{\"reference\":\"LEARN-001\",\"priority\":\"Normal\",\"hoursOpen\":\"5\"}";
Check(RequestRouting.GetRoute(JsonSerializer.Deserialize<LearningRequest>(body, json)), "Queue", "valid JSON");
ExpectError<JsonException>(() => JsonSerializer.Deserialize<LearningRequest>("{", json));
ExpectError<ArgumentException>(() => RequestRouting.GetRoute(
    JsonSerializer.Deserialize<LearningRequest>(missingHours, json)), "hoursOpen");
ExpectError<JsonException>(() => JsonSerializer.Deserialize<LearningRequest>(textHours, json));
Console.WriteLine("Passed: Local JSON contract");

static void Check(string actual, string expected, string label)
{
    if (actual != expected)
        throw new Exception($"{label}: expected {expected}, got {actual}");
}

static void ExpectError<T>(Action run, string? messagePart = null) where T : Exception
{
    try { run(); }
    catch (T ex) when (messagePart is null ||
        ex.Message.Contains(messagePart, StringComparison.OrdinalIgnoreCase)) { return; }
    throw new Exception(messagePart is null
        ? $"Expected {typeof(T).Name}."
        : $"Expected {typeof(T).Name} containing '{messagePart}'.");
}
```

Run `dotnet run`. It should print:

```text
Passed: Routing and validation
Passed: Awaited local read
Passed: Local JSON contract
```

Each C# row such as `("Normal", 8, "Review")` groups a priority, hours value, and expected answer. `foreach` reads one row at a time. `Check` compares the actual and expected text. `ExpectError<ArgumentException>` runs the supplied code and expects that error type; a normal return would fail the check.

The `Passed:` lines only appear after the checks for that group succeed. If a check fails, read the first error rather than treating earlier output as a pass for the whole lab. In a shared development project, use the team's test framework instead of a console check.

### Record the result

Finish these eight evidence items:

1. Selected next module/language and why code is appropriate.
2. Approved local tool versions, project location, and target-framework distinction.
3. Synthetic fixture, required fields, allowed values, and missing/zero semantics.
4. Reusable decision code with the exact priority/8-hour boundary.
5. Compiler diagnostics/correction and remaining runtime validation.
6. Debugging evidence plus awaited success/failure outcomes.
7. HTTP/JSON cases and the identity-versus-access explanation.
8. Test command/results, reviewed source with no credentials, and Ready or Blocked status.

The relevant language checkpoint is complete only when its tests actually run and the learner explains the outcomes. Reading the examples, a green editor icon, or another learner's test output is not completion evidence.

**Expected result:** a reproducible, explained local evidence pack, ready for the selected extension without claiming a deployment or live API test.

**Microsoft Learn:** [C# unit-testing workflow](https://learn.microsoft.com/en-us/dotnet/core/testing/unit-testing-with-mstest); [Git source review foundations](https://learn.microsoft.com/en-us/training/modules/intro-to-git/); [JavaScript learning exercises](https://learn.microsoft.com/en-us/shows/beginners-series-to-javascript/).

**Official runtime references:** [Node.js assertions](https://nodejs.org/api/assert.html); [Node.js built-in test runner](https://nodejs.org/api/test.html).

## Questions and answers

#### Why is a High-priority request with negative hours an error?

High priority can make a **valid** request eligible for review. It doesn't make invalid input valid. If you skip validation, a bad record can look like a successful routing decision.

#### Why isn't the TypeScript interface enough?

It catches type mismatches in code you check with the compiler. A JSON response arrives at runtime, and even a valid number can be negative. That's why the decision still checks its input.

#### Where should I go next?

For browser-side guidance, continue to [Part 16 — Client-side customization](./16-client-side-customization.md#start-here). For C# and server-side behavior, go to [Part 17 — Plug-ins and server-side logic](./17-plug-ins-and-server-side-logic.md#start-here). Neither lesson turns the console app into a deployment artifact.

## Official references for this part

- [Power Platform extension choices](https://learn.microsoft.com/en-us/training/modules/get-started-power-platform-development/)
- [Plug-in target/tooling guidance](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/write-plug-in)
- [PCF project/tool prerequisites](https://learn.microsoft.com/en-us/power-apps/developer/component-framework/create-custom-controls-using-pcf)
- [Node.js on Windows](https://learn.microsoft.com/en-us/windows/dev-environment/javascript/nodejs-on-windows)
- [.NET CLI](https://learn.microsoft.com/en-us/dotnet/core/tools/dotnet)
- [Development certificate behavior](https://learn.microsoft.com/en-us/dotnet/core/tools/dotnet-dev-certs)
- [Power Platform CLI](https://learn.microsoft.com/en-us/power-platform/developer/cli/introduction)
- [JavaScript beginner series](https://learn.microsoft.com/en-us/shows/beginners-series-to-javascript/)
- [C# first-code exercises](https://learn.microsoft.com/en-us/training/paths/get-started-c-sharp-part-1/)
- [C# types](https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/types/)
- [C# methods](https://learn.microsoft.com/en-us/dotnet/csharp/methods)
- [C# classes](https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/types/classes)
- [PCF TypeScript context](https://learn.microsoft.com/en-us/power-apps/developer/component-framework/implementing-controls-using-typescript)
- [C# interfaces](https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/types/interfaces)
- [TypeScript Handbook - official language documentation](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
- [JavaScript debugging](https://learn.microsoft.com/en-us/microsoft-edge/devtools/javascript/)
- [C# debugging](https://learn.microsoft.com/en-us/dotnet/core/tutorials/debugging-with-visual-studio-code)
- [C# asynchronous programming](https://learn.microsoft.com/en-us/dotnet/csharp/asynchronous-programming/)
- [C# exceptions](https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/exceptions/)
- [HTTP status codes](https://learn.microsoft.com/en-us/dotnet/api/system.net.httpstatuscode)
- [JSON deserialization](https://learn.microsoft.com/en-us/dotnet/standard/serialization/system-text-json/deserialization)
- [Authentication versus authorization](https://learn.microsoft.com/en-us/entra/identity-platform/authentication-vs-authorization)
- [Dataverse Web API](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/webapi/overview)
- [Git foundations](https://learn.microsoft.com/en-us/training/modules/intro-to-git/)
- [C# unit testing](https://learn.microsoft.com/en-us/dotnet/core/testing/unit-testing-with-mstest)
- [Node.js assertions - official runtime documentation](https://nodejs.org/api/assert.html)
- [Node.js test runner - official runtime documentation](https://nodejs.org/api/test.html)

**Practice goal:** complete the selected language's local decision, type/debugging, asynchronous, HTTP/JSON, and test exercises, then assemble the eight evidence items.

**Readiness check:** explain and test the valid/invalid cases and the exact 8-hour boundary; observe failures explicitly, distinguish identity from access, review credential-free source, and record any gaps. A C# learner need not complete every JavaScript exercise first. Live connections, form events, plug-in registration, and PCF deployment require their separate later labs and approval.
