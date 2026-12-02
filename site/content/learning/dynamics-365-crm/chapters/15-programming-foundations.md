---
title: 15 - Programming foundations
summary: complete the selected language's local decision, type/debugging, asynchronous, HTTP/JSON, and test exercises, then assemble the eight evidence items.
type: chapter
level: intermediate
updated: "2026-12-01"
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

```mermaid
---
config:
  htmlLabels: false
  flowchart: {nodeSpacing: 12, rankSpacing: 24, padding: 8}
---
flowchart LR
    accTitle: Language and developer foundation paths
    FOUNDATION["Foundations"] --> JS["JavaScript / TypeScript"]
    FOUNDATION --> CS["C# / .NET"]
    FOUNDATION --> WEB["HTTP, Git and tools"]
```

**Prerequisites:** shared platform foundations; no prior programming is assumed.

**Planned topics:**

- **Choose your path:** JavaScript/TypeScript for client/PCF work, C#/.NET for plug-ins/custom APIs, and HTTP/JSON for the selected client.
- **Core concepts:** values, functions, models/collections, events, type contracts, asynchronous work, and explicit errors.
- **Local workflow:** approved tools/versions, debugging, tests, Git, and safe configuration/credentials before later Dynamics operations. Full explanations follow below.

## Start here

Programming turns an agreed requirement into **input, validation, a decision, and an observable result**. First learn those ideas in a small local program; connecting to Dynamics 365 is a separate step.

This walkthrough uses fictional request `LEARN-001`. Its `reference` is a learning label, **not a Dataverse row GUID**. `Normal`, `High`, `Queue`, and `Review` are local example strings, not assumed stored Choice values or application states.

The toy rule is: review a valid request when priority is High **or** hours open is at least 8; otherwise queue it. It does not save a row, assign an owner, enforce platform security, or replace an approved business requirement. No environment access, tenant login, app registration, deployment, or real customer data is needed.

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

## Step 2 - Prepare a safe local workspace and record the tools

Use an approved, user-owned learning folder, not a production solution or the website's source folder. Create only the small files needed for the selected path.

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

Start with this JavaScript fixture in `foundations.test.cjs`:

```javascript
const request = {
  reference: "LEARN-001",
  priority: "Normal",
  hoursOpen: 5
};
```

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

Add this function beneath the JavaScript fixture:

```javascript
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
  return input.priority === "High" || input.hoursOpen >= 8 ? "Review" : "Queue";
}
```

Call `getRoute(request)` and explain why it returns `Queue`. High priority with 5 hours returns `Review`; Normal priority at exactly 8 hours also returns `Review`. Values below 8 are not the same boundary case as exactly 8.

For the C# path, use an approved local console project and replace its program with this equivalent. Do not put it into a plug-in assembly:

```csharp
using System;

public class LearningRequest
{
    public string Reference { get; set; } = "";
    public string Priority { get; set; } = "";
    public double? HoursOpen { get; set; }
}

public static class Program
{
    public static void Main()
    {
        var request = new LearningRequest
        {
            Reference = "LEARN-001", Priority = "Normal", HoursOpen = 5
        };
        Console.WriteLine(GetRoute(request));
    }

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
        return request.Priority == "High" || hours >= 8 ? "Review" : "Queue";
    }
}
```

This console prints `Queue`. For either language, test more than one fixture with an array/collection and a loop. Reject blank references, unsupported priority strings, and invalid hours; do not silently turn them into valid defaults.

**Expected result:** a reusable local decision function with the three specified successful outcomes and explicit invalid-input errors.

**Microsoft Learn:** [JavaScript functions, logic, and loops](https://learn.microsoft.com/en-us/shows/beginners-series-to-javascript/); [C# methods](https://learn.microsoft.com/en-us/dotnet/csharp/methods); [C# classes and instances](https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/types/classes).

## Step 5 - Add type contracts and understand their limits

For the TypeScript path, describe the same fixture in a separate TypeScript file:

```typescript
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

1. Run the configured local type-check command.
2. Change `hoursOpen: 5` to `hoursOpen: "5"` and confirm the compiler reports an incompatible type.
3. Restore the number and confirm the type check succeeds.
4. Explain why negative numbers and blank strings still need runtime/business validation: the declared types alone allow them.

An interface describes a contract; it does not fetch data or validate JSON at runtime. Do not use `any` or a cast to disguise invalid input. Validate unknown external data before treating it as the declared shape.

For the C# path, temporarily change the console fixture's `HoursOpen = 5` to `HoursOpen = "5"` and build. Confirm the incompatible-assignment diagnostic, restore the number, and rebuild successfully. Explain the model's properties, the nullable hours value, and the method's parameter/return types. Read how an interface can define methods/properties implemented by a class; the small static console example does not need another abstraction merely to demonstrate the decision.

Learn how modules/imports or C# namespaces/dependencies organize code. Keep reusable logic separate from an event handler: later, the handler should call the logic, not duplicate it. This part does not yet wire form events or PCF lifecycle methods.

**Expected result:** a demonstrated compiler error and successful correction on the selected path, plus runtime guards that are not replaced by type declarations.

**Microsoft Learn:** [PCF TypeScript implementation context](https://learn.microsoft.com/en-us/power-apps/developer/component-framework/implementing-controls-using-typescript); [C# interfaces](https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/types/interfaces).

**Official language reference:** [TypeScript everyday types and interfaces](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html).

## Step 6 - Debug a failure and await asynchronous work

First reproduce one precise runtime failure: whitespace-only reference text in either language, or string hours `"5"` in JavaScript. Put a breakpoint at the relevant validation check, inspect the value/type, step through the branch, and record the error location and call stack. Correct the fixture, then rerun the same case. In C#, a string hours assignment fails compilation, while a string in JSON can fail binding before the decision method is reached.

For JavaScript, add this **local-only** asynchronous stub beneath `getRoute`:

```javascript
async function readLocalRequest(shouldReject) {
  if (shouldReject) {
    throw new Error("Synthetic read failed");
  }
  return { ...request };
}
```

An `async` function returns a Promise. Awaiting the false case yields the fixture; awaiting the true case throws the declared failure. Use the Step 8 test runner to await both, including the rejection, rather than leaving an unobserved Promise. The stub performs no HTTP request.

For C#, add this class in a separate `LocalReads.cs` file in the local console/test project:

```csharp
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

Await `LocalReads.ReadAsync(false)` and assert its reference; await the true case and assert the specific exception. Use an async test method, or change the console entry point to `public static async Task Main()` with the appropriate `System.Threading.Tasks` import before adding awaited calls. The earlier `void Main()` cannot contain `await`.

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

1. Identify status and content type separately from the body.
2. Parse only the JSON body, not the HTTP status/header lines.
3. Validate required values and types, then run the local decision: `Queue`.
4. Try malformed JSON, a missing hours value, and a numeric string instead of a number. Record parsing/binding versus business-validation failures separately.

JavaScript parsing does not prove the object meets the contract. For this C# fixture, use `JsonSerializer.Deserialize<LearningRequest>` with a new `JsonSerializerOptions` setting `PropertyNameCaseInsensitive = true` to map its camel-case names, then validate the result through `GetRoute`. A class alone does not prove required values were supplied; the nullable hours property prevents confusing missing hours with valid zero. Leave numeric handling strict rather than enabling string-to-number coercion merely to make the negative case pass.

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

For JavaScript, place this block after the fixture, `getRoute`, and `readLocalRequest` in the **same** `foundations.test.cjs` file. With the approved Node.js installation, run `node --test foundations.test.cjs`. It needs no additional test package.

```javascript
const assert = require("node:assert/strict");
const { test } = require("node:test");

test("synthetic request foundations", async () => {
  assert.equal(getRoute(request), "Queue");
  assert.equal(getRoute({ ...request, priority: "High" }), "Review");
  assert.equal(getRoute({ ...request, hoursOpen: 8 }), "Review");
  assert.throws(() => getRoute({ ...request, reference: " " }), /reference/);
  assert.throws(() => getRoute({ ...request, priority: "Other" }), /priority/);
  assert.throws(() => getRoute({ ...request, hoursOpen: -1 }), /hoursOpen/);
  assert.throws(() => getRoute({ ...request, hoursOpen: "5" }), /hoursOpen/);
  assert.equal((await readLocalRequest(false)).reference, "LEARN-001");
  await assert.rejects(readLocalRequest(true), /Synthetic read failed/);
});
```

The runner should report **one passing test containing nine checks**. Unexpected exceptions or failed assertions must produce a failed test, not a printed success label.

For C#, run equivalent successful/invalid cases with the approved project's test convention and awaited task assertions. String hours should be rejected at the JSON/type boundary, not manually converted. Add the malformed/missing JSON cases from Step 7; keep expected and actual outcomes visible.

| Required local case | Expected outcome |
|---|---|
| Normal priority, 5 hours | Queue |
| High priority, 5 hours | Review |
| Normal priority, exactly 8 hours | Review |
| Whitespace-only reference | Explicit reference error |
| Unsupported priority | Explicit priority error |
| Negative hours | Explicit hours error |
| String hours `"5"` | Type/binding/input error, not a valid number |
| Awaited local read success | LEARN-001 returned |
| Awaited local read failure | Synthetic failure observed by the test |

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
