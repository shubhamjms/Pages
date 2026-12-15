---
title: Plug-in constructors
summary: Distinguish constructor configuration from Execute inputs and understand parameterless, unsecure, and secure configuration signatures.
updated: "2026-12-11"
---

## Constructor versus Execute

The constructor initializes the plug-in instance. Dataverse can cache and reuse that instance, so **a constructor does not run once per message or per row**. `Execute` receives the context and services for each invocation.

```flow-explorer
id: plugin-constructor-lifetime
title: Put each kind of data in the right place
expanded: true
cases:
  - label: Set up stable configuration
    steps:
      - { label: Registered step, detail: PRT stores the optional configuration strings. }
      - { label: Constructor, detail: Parse the strings and keep only immutable settings. }
    outcome: The instance can reuse those settings across invocations.
  - label: Process the current request
    steps:
      - { label: Execute, detail: Dataverse passes an IServiceProvider for this call. }
      - { label: Local variables, detail: Get the context and read Target or images for this operation. }
    outcome: Do not keep request data or SDK services in the constructor or instance fields.
```

## Choose a constructor signature

| Signature | What it receives |
|---|---|
| `public MyPlugin()` | No step configuration. If you declare no constructor, C# supplies a parameterless one for the simple class used in this lesson. |
| `public MyPlugin(string unsecure)` | The step's unsecure configuration string. Use it for approved non-sensitive settings. |
| `public MyPlugin(string unsecure, string secure)` | Unsecure configuration first, secure configuration second. Secure configuration is stored separately and is not included when the step is exported in a solution; provision it separately in the target environment. |

Do not pass a row ID, `Target`, `IServiceProvider`, or a service connection through the constructor. Do not log either configuration string, use the unsecure box for credentials, or assume securing a string grants permission to an operation.

## Suggested configuration-only example

In this example, the step's **Unsecure Configuration** is an integer threshold such as `8`. The constructor validates it once when the instance is created; `Execute` demonstrates using the immutable value. An invalid or empty configuration is a setup error, not a successful no-op. No record is created or edited.

```csharp
using System;
using System.Globalization;
using Microsoft.Xrm.Sdk;

namespace Northstar.Plugins
{
    public sealed class TraceConfiguredThreshold : IPlugin
    {
        private readonly int threshold;

        public TraceConfiguredThreshold(string unsecure)
        {
            if (!int.TryParse(unsecure, NumberStyles.Integer, CultureInfo.InvariantCulture, out var value) ||
                value <= 0)
                throw new InvalidPluginExecutionException("Set Unsecure Configuration to a positive integer.");
            threshold = value;
        }

        public void Execute(IServiceProvider provider)
        {
            var trace = provider.GetService(typeof(ITracingService)) as ITracingService;
            if (trace == null)
                throw new InvalidPluginExecutionException("Tracing service is unavailable.");
            trace.Trace("Configuration is valid; threshold is {0}.", threshold);
        }
    }
}
```

This lab-owned integer is safe to show as a diagnostic; do not extend the sample to trace arbitrary configuration. Prefer the parameterless [title-trimming example](#/learn/dynamics-365-crm/plug-ins-and-server-side-logic/write-your-first-plugin) for a first registration. For PRT settings, see [Register the Create step](#/learn/dynamics-365-crm/plug-ins-and-server-side-logic/plugin-registration#register-the-create-step).

**Next:** [Early-bound and late-bound C#](#/learn/dynamics-365-crm/plug-ins-and-server-side-logic/early-bound-and-late-bound).

**References:** [Constructor configuration](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/write-plug-in#pass-configuration-data-to-your-plug-in), [PRT configuration fields](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/register-plug-in#set-configuration-data), and [stateless plug-in implementations](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/best-practices/business-logic/develop-iplugin-implementations-stateless).
