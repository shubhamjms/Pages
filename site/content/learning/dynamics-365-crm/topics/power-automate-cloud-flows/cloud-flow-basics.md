---
title: Cloud flow basics
summary: Pick an automated, instant, or scheduled flow, then run a small no-write example safely.
updated: "2026-12-15"
---

## Choose what starts the flow

| Flow type | What starts it? | Northstar example |
|---|---|---|
| **Automated** | An event from a service | A Dataverse Service Request is modified and meets the approval criteria. |
| **Instant** | A person or app makes an explicit request | A technician selects a command to request an approved follow-up. |
| **Scheduled** | **Recurrence** at a configured time | Each weekday, find a bounded batch of overdue requests. |

On scheduled flows, configure the frequency, interval, and time zone where offered. Check the next expected run, especially around daylight saving changes. An automated trigger might poll periodically or receive a service notification; verify the connector's behavior before assuming how quickly it runs or whether it replays missed events. Flows aren't a substitute for synchronous validation when a Dataverse write must be rejected.

## Build a first run without changing data

1. In an approved practice environment, open **Power Automate → Solutions → your solution → New → Automation → Cloud flow → Instant**. Name it **Northstar - Preview Request Message**.
2. Select **Manually trigger a flow**. Add a **Text** input named **Request reference**.
3. Select **+ → Add an action → Data Operation → Compose**. Type `Preview for ` and insert the **Request reference** dynamic content token. Don't add an Outlook or Dataverse write action.
4. Save. Use **Test → Manually** or the flow's **Run** command. Enter `SR-014`. In **Run history**, open the run and expand **Compose**. Expect `Preview for SR-014`. There should be no email and no Dataverse update.

```mermaid
---
config:
  htmlLabels: false
---
flowchart LR
    accTitle: The first Northstar cloud flow
    accDescr: A manual trigger accepts request reference SR-014, Compose builds preview text, and the run history shows the output without sending or saving anything.
    START["1. Manual trigger<br/>Request reference: SR-014"] --> ACTION["2. Compose<br/>Build the preview text"] --> HISTORY["3. Run history<br/>Read the output"]
```

## Understand the designer tabs

| Where to look | What you use it for |
|---|---|
| **Parameters** on a card | Required inputs and action-specific options, such as Dataverse Table name or Outlook To. |
| **Settings** on a card | Supported behavior such as trigger conditions or an action's run-after, retry, and pagination settings. Options vary by card. |
| **Dynamic content** | Reuse an earlier value, such as a row ID from the trigger. Pick the correct value, not a display label with a similar name. |
| **Expression** | Calculate or compare a value, such as testing for an empty string. |
| **Run history** | Inspect actual inputs, outputs, action status, and skipped steps. A green run alone does not prove the business result. |

**References:** [Trigger types and examples](https://learn.microsoft.com/en-us/power-automate/triggers-introduction) · [Build flows in solutions](https://learn.microsoft.com/en-us/power-automate/create-flow-solution).
