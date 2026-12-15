---
title: 15 - Classic Dataverse workflows
summary: Compare classic workflow types and triggers, read the designer with labeled screenshots, and build background and real-time examples.
type: chapter
level: beginner
updated: "2026-12-15"
draft: false
topics:
  - workflow-types
  - designer-settings
  - workflow-steps
  - background-workflow
  - real-time-workflow
  - troubleshooting-and-migration
sequenceTopics: true
---

## Start here

A **classic Dataverse workflow** is a process that runs configured steps, such as checking a field or updating a row. It does not show a stage bar like a [business process flow](./13-business-process-flows.md). Learn it so you can maintain existing Dynamics 365 solutions. For new background automation, start with [Power Automate](./14-power-automate-cloud-flows.md) when it meets the requirement.

| Page | What you'll learn |
|---|---|
| [Workflow types and triggers](#/learn/dynamics-365-crm/classic-workflows/workflow-types) | Which mode waits for completion, and what starts a workflow. |
| [Designer settings and scope](#/learn/dynamics-365-crm/classic-workflows/designer-settings) | Set the table, mode, scope, and identity. See the [Before/After options](#/learn/dynamics-365-crm/classic-workflows/designer-settings#before-and-after-are-not-background-settings) for every real-time event. |
| [Workflow steps and actions](#/learn/dynamics-365-crm/classic-workflows/workflow-steps) | Use the labeled **Add Step** panels to choose conditions, actions, waits, and stopping options. |
| [Build a background workflow](#/learn/dynamics-365-crm/classic-workflows/background-workflow) | Run a guarded update on demand and confirm the System Job and saved result. |
| [Build a real-time workflow](#/learn/dynamics-365-crm/classic-workflows/real-time-workflow) | Stop a create operation with a missing reference and verify that no row was saved. |
| [Troubleshooting and migration](#/learn/dynamics-365-crm/classic-workflows/troubleshooting-and-migration) | Find the right log, prevent loops, and decide when a cloud flow can take over. |

The eight steps below are the short version of the background lab. The linked pages show the fields and buttons in more detail. Microsoft Learn screenshots show reference designs; the Northstar diagrams explain what to configure and test in an approved practice environment.

```mermaid
---
config:
  htmlLabels: false
---
flowchart TD
    accTitle: How Northstar's classic workflow fills a blank follow-up note
    accDescr: An agent runs the workflow on a saved request. The workflow fills a blank Follow-up Note and leaves an existing note unchanged.
    START["Agent runs the workflow<br/>on a saved request"] --> CHECK{"Follow-up Note blank?"}
    CHECK -->|Yes| UPDATE["Update the request<br/>Set the default note"]
    CHECK -->|No| KEEP["Keep the existing note"]
```

## Step 1 - Choose background or real-time

| Workflow mode | When the steps run | What to watch for |
|---|---|---|
| **Background** | Dataverse queues the work. The original operation does not wait for it. | It may not finish immediately; inspect its **System Job** when troubleshooting. |
| **Real-time** | The caller waits for the synchronous workflow. | It can affect the current operation, including canceling it when configured to do so. A cloud flow isn't a drop-in replacement for that behavior. |

Use **background** for the practice example. It fills an optional note; it doesn't need to stop a user's save.

## Step 2 - Inspect the existing process settings

Open the approved solution and locate the workflow under **Processes**. Record its primary **Table**, **Run this workflow in the background** setting, **Scope**, **Available to Run** options, **Start when** events, and the fields listed under **Record fields change**, if it uses that trigger. Then inspect the steps and the identity and permissions the process uses. Scope alone does not grant access.

## Step 3 - Create an on-demand practice workflow

In an isolated practice solution, select **New → Automation → Process → Workflow**. Name it **Northstar - Fill Follow-up Note**, choose **Service Request**, and leave the background option selected. In the classic editor, enable **As an on-demand process** and leave automatic start events off. Use the narrowest approved scope. Don't change a shared workflow to follow the example.

## Step 4 - Add a condition and an update

In **Add Step**, choose **Check Condition**. Test whether the approved text column **Follow-up Note** does not contain data. Inside that branch, add **Update Record** for the current Service Request. Open **Set Properties**, set only the note to `Review the request at the next follow-up.`, and save. Leave the other branch empty so a note already written by an agent is preserved.

## Step 5 - Activate only the approved practice copy

Save and review the table, mode, permissions, and trigger. With approval, activate the practice workflow and run it using the available workflow command on a saved test request. If you cannot use a practice environment, trace the steps on paper and mark the run **Not tested**.

## Step 6 - Check both outcomes

| Test input | Expected result |
|---|---|
| Blank Follow-up Note | The job completes and adds the default note. Verify the stored value. |
| Follow-up Note already filled | The saved note stays unchanged. |
| Request edited without running the workflow | This on-demand-only process does not start. |

Check the background job and the actual row separately. A job that ran does not prove that the correct branch changed the right field.

## Step 7 - Plan a replacement without running both

List the old workflow's triggers, conditions, security context, steps, and any coded dependencies. Compare those with the proposed replacement. Before switching, test what happens to already-queued work and define who can turn the old process back on. Avoid two active automations producing the same update, task, or notification. If the classic process rejects a write synchronously, evaluate a supported synchronous rule or plug-in rather than moving the check into an after-save flow.

## Step 8 - Record the decision

Write down the current mode, the expected and observed outcomes, and whether to **keep**, **replace**, or **retire** the process. If its Add Step menu contains a step supplied by an assembly, identify that dependency before changing the workflow. [Part 19 - Custom workflow activities](./19-custom-workflow-activities.md) explains how those steps work.

## Official references for this part

- [Background workflows](https://learn.microsoft.com/en-us/power-automate/workflow-processes)
- [Real-time workflows](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/overview-realtime-workflows)
- [Configure workflow steps](https://learn.microsoft.com/en-us/power-automate/configure-workflow-steps)
- [Replace classic workflows with Power Automate](https://learn.microsoft.com/en-us/power-automate/replace-workflows-with-flows)
