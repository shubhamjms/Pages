---
title: Write your first plug-in
summary: Build a small IPlugin class that trims a service-request title during PreOperation Create without a second write.
updated: "2026-12-11"
---

## Scenario: Trim the title before the first save

Casey submits `  Wi-Fi fails after sign-in  `. The new Service Request should store `Wi-Fi fails after sign-in`. The lesson uses a verified custom practice table and its primary text column. It does not change standard Case behavior or replace the platform's required-field checks.

```flow-explorer
id: first-plugin-path
title: Follow the submitted title
expanded: true
cases:
  - label: Title has outside spaces
    steps:
      - { label: Create message, detail: Dataverse supplies Target. }
      - { label: PreOperation, detail: Trim the text and change the original Target. }
      - { label: Main operation, detail: Dataverse creates the row with the revised title. }
    outcome: One Create operation. The plug-in sends no separate Update.
  - label: Title does not need trimming
    steps:
      - { label: Read the title, detail: The supplied text is already clean. }
      - { label: Return, detail: Leave Target unchanged. }
    outcome: Dataverse continues with its normal behavior.
  - label: Title is missing or whitespace-only
    steps:
      - { label: Inspect Target, detail: There is no usable title to normalize. }
      - { label: Return, detail: Do not invent a value. }
    outcome: Dataverse and the existing rules decide what happens to missing or invalid titles.
```

## Step 1: Prepare a class library

Follow [Set up a plug-in project](#/learn/dynamics-365-crm/plug-ins-and-server-side-logic/plugin-project-setup) to create the Visual Studio solution and class library, choose **.NET Framework 4.8**, reference **Microsoft.CrmSdk.CoreAssemblies**, and sign the standalone assembly.

Verify the practice table's logical name and the primary text column's logical name. Replace only the placeholders below. For a standalone DLL, use the project's approved strong-name signing configuration. If the project produces a plug-in package for dependent assemblies, use that package workflow instead.

## Step 2: Write the sample

Save this class as `NormalizeRequestTitle.cs`. The `Execute` method gets the context from Dataverse, checks the registration, and passes the incoming row to the small helper. The helper edits the **same** `Target` object.

```csharp NormalizeRequestTitle.cs
using System;
using Microsoft.Xrm.Sdk;

namespace Northstar.Plugins
{
    public sealed class NormalizeRequestTitle : IPlugin
    {
        private static readonly string TableName = "REPLACE_TABLE_LOGICAL_NAME";
        private static readonly string TitleColumn = "REPLACE_TITLE_LOGICAL_NAME";

        public void Execute(IServiceProvider serviceProvider)
        {
            var context = serviceProvider.GetService(typeof(IPluginExecutionContext))
                as IPluginExecutionContext;
            if (context == null)
                throw new InvalidPluginExecutionException("Plug-in execution context is missing.");

            if (TableName.StartsWith("REPLACE_", StringComparison.Ordinal) ||
                TitleColumn.StartsWith("REPLACE_", StringComparison.Ordinal))
                throw new InvalidPluginExecutionException("Configure the practice table and title column.");

            if (context.MessageName != "Create" || context.Stage != 20 || context.Mode != 0 ||
                context.PrimaryEntityName != TableName)
                throw new InvalidPluginExecutionException("Expected synchronous PreOperation Create on the practice table.");

            if (!context.InputParameters.TryGetValue("Target", out var value) ||
                !(value is Entity target) || target.LogicalName != TableName)
                throw new InvalidPluginExecutionException("Expected the practice row in Target.");

            WriteTrimmedTitle(target, TitleColumn);
        }

        internal static void WriteTrimmedTitle(Entity target, string column)
        {
            if (!target.Attributes.TryGetValue(column, out var value) || value == null)
                return;
            if (!(value is string original))
                throw new InvalidPluginExecutionException("The configured title must be a text column.");

            string trimmed = original.Trim();
            if (trimmed.Length > 0 && trimmed != original)
                target[column] = trimmed;
        }
    }
}
```

**Read it in order:** `IPlugin` makes this a plug-in class → `Execute` runs once per matching invocation → `InputParameters["Target"]` identifies the incoming row → the helper edits only the submitted title. The instance holds no per-request state; context and row stay in local variables. There is no service call, image, or OnSave script in this example.

To understand each part, see [what is inside Target](#/learn/dynamics-365-crm/plug-ins-and-server-side-logic/target-entity), [why Execute receives a service provider](#/learn/dynamics-365-crm/plug-ins-and-server-side-logic/plugin-services), and [how Dataverse constructs the class](#/learn/dynamics-365-crm/plug-ins-and-server-side-logic/plugin-constructors). This sample uses an implicit parameterless constructor because it has no step configuration.

## Step 3: Build and verify

1. Build the **Release** configuration of the class library. Identify its output DLL, not a copy of `Microsoft.Xrm.Sdk.dll`. Compiling proves the code builds, not that any event calls it.
2. Check the helper locally using an `Entity` with a synthetic title: `"  Wi-Fi fails after sign-in  "` becomes `"Wi-Fi fails after sign-in"`. A clean title stays clean; a missing or blank value isn't invented; a non-text value is rejected as a bad mapping.
3. After separate environment approval, follow the [PRT guide](#/learn/dynamics-365-crm/plug-ins-and-server-side-logic/plugin-registration#register-the-create-step): **Create → practice Service Request → PreOperation → Synchronous**. No filtering attributes or image are needed for this sample.
4. Create only an approved synthetic request and reopen it to check the stored title. Record the row ID and compare the requested and stored title. An existing row's Update does not call this Create-only step.

**Next:** [The Target entity](#/learn/dynamics-365-crm/plug-ins-and-server-side-logic/target-entity).

**References:** [Write a plug-in](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/write-plug-in), [supported framework targets](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/supported-customizations#support-for-net-framework-versions), and [build, signing, and package requirements](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/build-and-package).
