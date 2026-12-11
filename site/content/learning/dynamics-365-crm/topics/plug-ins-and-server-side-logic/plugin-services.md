---
title: Get plug-in services
summary: See what Dataverse passes to Execute, how to get each SDK service, and which user the organization service runs as.
updated: "2026-12-11"
---

## What Dataverse passes to Execute

Dataverse calls `Execute(IServiceProvider serviceProvider)`. Use that provider **during the invocation** to obtain the context and services needed for that operation.

```flow-explorer
id: plugin-service-map
title: From IServiceProvider to the right object
expanded: true
cases:
  - label: Understand the current operation
    steps:
      - { label: IServiceProvider, detail: Ask for IPluginExecutionContext. }
      - { label: Execution context, detail: Inspect MessageName and Stage; read InputParameters and the configured images. }
    outcome: The context describes the request. It is not a connection for reading other rows.
  - label: Record what happened
    steps:
      - { label: IServiceProvider, detail: Ask for ITracingService. }
      - { label: Trace, detail: Write a short diagnostic with the correlation ID and stage. }
    outcome: Where plug-in tracing is enabled, inspect the trace without exposing customer data or secrets.
  - label: Read a different Dataverse row
    steps:
      - { label: IServiceProvider, detail: Ask for IOrganizationServiceFactory. }
      - { label: Factory, detail: Create the organization service with context.UserId. }
      - { label: IOrganizationService, detail: Request only the columns needed from the related row. }
    outcome: This is a separate SDK call made under the reviewed step identity.
```

## How to get each service in C#

This example shows service acquisition. Keep only the parts the plug-in actually uses. The [first title-trimming plug-in](#/learn/dynamics-365-crm/plug-ins-and-server-side-logic/write-your-first-plugin) needs the context only; it modifies `Target` without a service write. A registered image is usually the better source if you only need previous values from the same row.

```csharp
using System;
using Microsoft.Xrm.Sdk;
using Microsoft.Xrm.Sdk.Query;

namespace Northstar.Plugins
{
    public static class PluginServiceExamples
    {
        public static string ReadAccountName(IServiceProvider provider, EntityReference account)
        {
            if (account == null || account.LogicalName != "account" || account.Id == Guid.Empty)
                throw new InvalidPluginExecutionException("An Account row is required.");

            var context = provider.GetService(typeof(IPluginExecutionContext)) as IPluginExecutionContext;
            var tracing = provider.GetService(typeof(ITracingService)) as ITracingService;
            var factory = provider.GetService(typeof(IOrganizationServiceFactory)) as IOrganizationServiceFactory;
            if (context == null || tracing == null || factory == null)
                throw new InvalidPluginExecutionException("The plug-in context or required service is missing.");

            tracing.Trace("ReadAccountName: correlation {0}, stage {1}", context.CorrelationId, context.Stage);
            IOrganizationService service = factory.CreateOrganizationService(context.UserId);
            Entity row = service.Retrieve("account", account.Id, new ColumnSet("name"));
            return row.GetAttributeValue<string>("name");
        }
    }
}
```

This is a helper example, not a class to register. If the read is denied, treat it as a failure rather than retrying under a more privileged account. Use the platform-supplied SDK service; don't authenticate again or call the Dataverse Web API from inside the plug-in. Trace output is diagnostic evidence, not proof that the original transaction committed.

## Which identity does the service use?

| Value | Meaning |
|---|---|
| `context.UserId` | The effective execution user from the step configuration. Normally use this explicitly. |
| `context.InitiatingUserId` | The user that initiated the operation. Can differ from `UserId` under impersonation. |
| `CreateOrganizationService(null)` | Uses SYSTEM in a plug-in. Do not use it as an override for missing privileges. |
| `CreateOrganizationService(Guid.Empty)` | Uses the same user as the execution context's `UserId` in a plug-in. The explicit `context.UserId` is clearer for this lesson. |

Keep the provider, context, tracing object, factory, and organization service in **local variables**, not in fields on the plug-in instance. A generated `PluginBase` may expose these through its local context; the lifetime rule is the same.

**Next:** [Plug-in constructors](#/learn/dynamics-365-crm/plug-ins-and-server-side-logic/plugin-constructors).

**References:** [Services available to plug-ins](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/write-plug-in#services-you-can-use-in-your-code), [service factory identity](https://learn.microsoft.com/en-us/dotnet/api/microsoft.xrm.sdk.iorganizationservicefactory.createorganizationservice), and [plug-in tracing](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/logging-tracing).
