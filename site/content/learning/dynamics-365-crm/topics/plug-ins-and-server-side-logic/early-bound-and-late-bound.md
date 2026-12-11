---
title: Early-bound and late-bound C#
summary: Compare generated properties with Entity attribute keys, and learn what both styles still need to check in a plug-in.
updated: "2026-12-11"
---

## Two ways to work with the same row

**Early-bound** code uses classes generated from Dataverse metadata, such as `Account`. **Late-bound** code uses the generic `Entity` class and looks up columns by their logical names. These are C# coding styles, not pipeline stages or sync/async settings.

```flow-explorer
id: plugin-binding-styles
title: Read Account Name two ways
expanded: true
cases:
  - label: Late-bound
    steps:
      - { label: SDK Entity, detail: Check the logical table name and whether the name key is present. }
      - { label: Read by key, detail: GetAttributeValue of string for name. }
    outcome: No generated model needed. A misspelled attribute key can still compile.
  - label: Early-bound
    steps:
      - { label: Generate from metadata, detail: Compile the Account class with your project. }
      - { label: Convert the incoming row, detail: Use ToEntity of Account after checking its table. }
      - { label: Read by property, detail: Use Account.Name on the typed row. }
    outcome: IntelliSense and compile-time property/type checks. No extra columns are loaded.
```

## Compare the C# snippets

These are equivalent **read-only excerpts**, not two complete plug-ins. Both read the standard Account table and handle a sparse Update Target. The first plug-in in this part uses the late-bound style.

| Concern | Late-bound | Early-bound |
|---|---|---|
| Table and column names | `LogicalName` values and attribute keys | Generated types and properties |
| Compile-time checks | C# checks the requested generic type but cannot validate the Dataverse string key | C# checks that the generated property exists and that its value type matches |
| Tooling | SDK reference; no code generator | Generate and refresh the class library model when metadata changes |
| Missing or null columns | Check the attribute keys | Still check presence when it matters; a typed property alone does not tell you if the key was supplied |

**Late-bound** with `Microsoft.Xrm.Sdk`:

```csharp
static string ReadNameLateBound(Entity target)
{
    if (target.LogicalName != "account" || !target.Contains("name"))
        return null;

    return target.GetAttributeValue<string>("name");
}
```

**Early-bound** with the generated `Account` class in scope:

```csharp
static string ReadNameEarlyBound(Entity target)
{
    if (target.LogicalName != "account" || !target.Contains("name"))
        return null;

    Account typed = target.ToEntity<Account>();
    return typed.Name;
}
```

Both excerpts return `null` when the selected name is unavailable. If your rule needs to distinguish an omitted key from explicit `null`, carry that presence result separately instead of collapsing both cases. `ToEntity<Account>()` is a conversion of values already in memory, not a server retrieval. For a PreOperation change, explicitly write the value back to the original `Target` rather than assuming a converted instance is the registered input object.

## Generate an early-bound model

1. Install the approved Power Platform CLI and authenticate or select the **approved learning environment**. Use `pac auth list` to check the active profile before reading metadata.
2. Generate only the tables you need into your project. For this Account-only example, from PowerShell in the project folder:

```powershell
pac modelbuilder build --entitynamesfilter "account" --namespace "Northstar.Plugins.Model" --outdirectory ".\Model"
```

3. Include the generated source in the plug-in class library, build, and import `Northstar.Plugins.Model` in code that uses `Account`. Inspect the names your generator produced rather than hand-editing generated classes.
4. For repeatable team builds, keep a reviewed settings template and regenerate when the approved schema changes. The model describes metadata, not record permissions, images, or which columns a particular request supplies.

**Choose late-bound** for the small first plug-in or metadata-driven code. **Choose early-bound** when typed fields and discoverability help a larger project. Both styles can appear in the same plug-in: read `Target` from the SDK `Entity` boundary, then convert the part of the code that benefits from a typed model.

**Next:** [Use the Plug-in Registration Tool](#/learn/dynamics-365-crm/plug-ins-and-server-side-logic/plugin-registration).

**References:** [Early-bound and late-bound programming](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/org-service/early-bound-programming), [Generate early-bound classes](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/org-service/generate-early-bound-classes), and [pac modelbuilder reference](https://learn.microsoft.com/en-us/power-platform/developer/cli/reference/modelbuilder).
