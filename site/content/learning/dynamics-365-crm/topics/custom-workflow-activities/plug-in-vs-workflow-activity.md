---
title: Plug-in vs. custom workflow activity
summary: See what starts each kind of C# code, compare their strengths and trade-offs, and choose the right option for Northstar.
updated: "2026-12-16"
---

## What starts the code?

**A plug-in is code that Dataverse calls for a registered operation. A custom workflow activity is code that a classic workflow calls as one of its steps.**

Imagine Casey saving a Service Request. A plug-in registered for that request's **Update** operation can run as part of the save. The custom activity **Build Follow-up Note** doesn't run just because Casey edits the request. In this lab, Casey runs the parent workflow, and the workflow calls the activity only if the note is blank.

```flow-explorer
id: part19-compare-execution
title: Two ways Dataverse reaches the C# code
expanded: true
cases:
  - label: Plug-in - Dataverse calls the code
    steps:
      - { label: Save request, detail: A form or integration sends a matching Update operation. }
      - { label: Match the registration, detail: Dataverse calls the registered synchronous plug-in. }
      - { label: Validate, detail: Check that a request being resolved has a summary. }
    outcome: The plug-in can reject that save if the check fails.
  - label: Custom workflow activity - the workflow calls the code
    steps:
      - { label: Run Workflow, detail: The on-demand parent workflow starts in the background. }
      - { label: Reach the custom step, detail: Only the blank-note branch passes the summary into the activity. }
      - { label: Return the note, detail: The next Update Record step saves the text. }
    outcome: If the parent skips the step, the activity does not run.
```

## Compare them side by side

| Question | Dataverse plug-in | Custom workflow activity |
|---|---|---|
| **What starts it?** | A supported Dataverse operation matches a registered step, such as **Update** on Service Request. | A classic workflow or supported classic process reaches the custom step. The parent decides what starts the process. |
| **What do you register?** | Register the assembly, then register the message, table where applicable, stage, and execution mode for the event example. The class implements `IPlugin`. | Register the assembly and name the `CodeActivity` so it appears under **Add Step**. There is **no SDK message step** to register for the activity. |
| **Where do the inputs come from?** | From the operation's context, such as `Target` or a registered image where supported. | From the workflow's argument mappings, such as **Resolution Summary** from the current row. |
| **What happens to the result?** | A synchronous step can reject the operation. In **PreOperation**, the plug-in can change the fields being saved. A regular event step does not expose a workflow designer output. | An `OutArgument` can be used by a later workflow step. In this lab, returning **Follow-up Note** does not write to the row. |
| **Does the caller wait?** | The caller waits for a **synchronous** step. An **asynchronous** step runs later and cannot reject the original save. | The activity follows the parent process's timing. A **background** workflow cannot reject the original save. A **real-time** workflow can run as part of a supported operation; the activity itself is not a separate event registration. |

## Where each one has an advantage

- **A plug-in is better when the rule belongs to the operation itself.** You can choose the precise event and stage. A matching server-side step does not depend on which form is open, so the same logic can apply to supported updates from a form or integration. The trade-off is that you must register and test every operation you intend to cover. Synchronous code also adds time to the save.
- **A custom workflow activity is better when an existing classic workflow already owns the process.** Keep the start conditions, branches, and later actions in the designer; put just the reusable calculation in C#. Multiple classic workflows can use the same activity with different mappings. The trade-off is that it only runs when a calling process reaches it, and Power Automate cannot add it as a native cloud-flow step.

**Neither is always faster or better.** Pick the behavior you need first. Don't add a plug-in just to do work a built-in step can do, or add a new classic workflow just to call a calculation that belongs in a modern cloud flow.

## Choose for a real requirement

```mermaid
---
config:
  htmlLabels: false
---
flowchart TD
    accTitle: How to choose between a plug-in and a custom workflow activity
    accDescr: Prefer a built-in option when it meets the requirement. Choose a plug-in when a Dataverse operation must call the code, a custom workflow activity when an existing classic process is the caller, or consider a Custom API for an explicit app or flow call.
    START{"Can a built-in rule, step,<br/>or cloud flow do the job?"}
    START -->|Yes| BUILTIN["Use that option first"]
    START -->|No| WHEN{"What should call the code?"}
    WHEN -->|A Dataverse operation| PLUGIN["Plug-in<br/>Use a synchronous step if the save must wait"]
    WHEN -->|An existing classic process step| ACTIVITY["Custom workflow activity<br/>Map its input and output"]
    WHEN -->|An explicit call from an app or flow| API["Consider a Custom API<br/>Define a request and response"]
```

| Northstar requirement | What I would use | Why |
|---|---|---|
| Block a save when a request would become **Resolved** with a whitespace-only summary, and configuration alone cannot handle it. | **Synchronous plug-in** on the relevant writes. | The response must say the save was rejected, not report a problem after it succeeded. Test the actual messages used by the app and integration. |
| Two existing classic workflows need to build the same note from different source fields. | **Custom workflow activity**. | Both workflows can map different inputs to one C# step and decide what to do with the returned text. |
| Send a Teams notification after a request is saved. | **Power Automate cloud flow**, if it meets the requirement. | The save doesn't need to wait for Teams, and no C# is needed for a straightforward notification. |
| Let an app or flow explicitly request **Resolve Request** and receive a result. | **Custom API**. | This is a named operation with inputs and outputs, not a reaction to every matching save or an internal classic workflow step. |

**Remember:** *Enforce a rule during the save* and *calculate a value for a workflow* are different jobs. The first can call for a plug-in; the second is where a custom workflow activity fits.

For an explicit named operation instead, see [Workflow, plug-in, or Custom API?](#/learn/dynamics-365-crm/custom-apis-and-business-operations/workflow-plugin-or-custom-api).

**Continue learning:** [Part 18: Plug-in stages and timing](#/learn/dynamics-365-crm/plug-ins-and-server-side-logic#pipeline-stages) · [Part 19: Input and output parameters](#/learn/dynamics-365-crm/custom-workflow-activities/input-and-output-parameters) · [Part 20: Custom APIs](#/learn/dynamics-365-crm/custom-apis-and-business-operations).

**References:** [Dataverse plug-ins and when to use them](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/plug-ins) · [Workflow extensions, arguments, and registration](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/workflow/workflow-extensions) · [Classic workflows vs. cloud flows](https://learn.microsoft.com/en-us/power-automate/replace-workflows-with-flows).
