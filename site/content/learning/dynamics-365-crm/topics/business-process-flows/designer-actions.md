---
title: Designer components and actions
summary: Compare stage and data-step tiles with conditions, user-invoked actions, automatic workflows, and instant cloud flow steps.
updated: "2026-12-15"
---

## Which component should I add?

| Component | What starts it? | Northstar example |
|---|---|---|
| **Stage** | A user progresses to this milestone. | Assessment groups the information the agent needs before Work. |
| **Data Step** | A user views or edits a Dataverse column in the stage flyout. | Enter Assessment Summary. **Required** can gate progress; it doesn't execute an action. |
| **Condition** | The BPF evaluates the branch from fields in the preceding stage. | Specialist requests visit Specialist Review; Standard requests skip it. |
| **Action Step** | A user selects **Execute** in an eligible stage. | An existing supported process action creates a review task. |
| **Workflow** | A configured stage entry/exit or global process event triggers an eligible classic workflow. | An existing classic workflow runs on entering Work. |
| **Flow Step** | A user selects the instant flow in the stage. | Send a review request with a solution-aware instant cloud flow. |

**Start without automation.** You only need stages, data steps, and a condition for the basic lab. Add an automation component only when you can say **who starts it** and **what happens if it fails or is repeated**.

## Add a button the user chooses to run

For an approved **classic process action** or **on-demand workflow**, first confirm it's active, compatible with the BPF's table, and eligible for an Action Step. For a process action, check **As a Business Process Flow action step** in its definition. Global actions and some parameter types aren't supported; see the eligibility list before assuming a custom action or API will appear.

1. Open the process designer, expand the target stage's **Details**, and add an **Action Step** from **Components**.
2. Select the tile. In **Properties**, name the step, select the approved action or workflow under **Execute Process**, configure supported inputs, and select **Apply**.
3. **Validate** and publish the definition change (**Update** when shown on the active definition). In the app, open the correct stage and select **Execute**. Check the actual task or other result. Pressing Execute is not the same as pressing **Next Stage**.

```screenshot-callouts
image: ../../images/part13-learn-action-step.png
title: Configure an Action Step
caption: Microsoft Learn shows an active Opportunity BPF with its sample Ready for review process action. Use only your approved action and matching table.
labelsExpanded: true
railSide: right
callouts:
  - y: 44
    title: Designer commands
    detail: Validate and update the active definition after you test the design.
  - y: 477
    title: Execute Process
    detail: Pick the approved action or on-demand workflow for this step.
  - y: 653
    title: Action Step in the stage
    detail: The tile belongs inside Stage Details, below the data steps.
  - y: 745
    title: Apply
    detail: Apply the settings before updating the definition.
```

## Add automation that runs without a stage button

In an existing classic design that uses **Workflow**, drag it onto the stage for **entry or exit**, or onto **Global Workflow** for the matching process-level event. Select the trigger and the eligible **active, on-demand workflow** with the matching table, then choose **Apply**, validate, and update. **Finishing or abandoning the last stage is not a stage transition**; a last-stage exit workflow isn't a reliable completion trigger. Use a supported process-level event when that is the intended trigger and test the exact event.

For new background work, first consider a [Power Automate cloud flow](#/learn/dynamics-365-crm/power-automate-cloud-flows) with a trigger chosen for the actual requirement. Don't assume a form must be open for background automation.

## Add a user-run instant cloud flow

Create an approved **solution-aware instant flow** using the documented **Dataverse → When a row is selected** pattern for the **BPF instance table**. In the BPF designer, drag **Flow Step** (some versions show **Flow Step (Preview)**) into the stage. Under **Select a Flow**, choose the eligible flow, then **Apply → Validate → Update**. Test the published stage with the intended run permissions and verify the flow result, not just that its button appeared. Don't send real notifications in a learning environment.

```flow-explorer
id: part13-action-moments
title: Three actions, three ways to start them
expanded: true
cases:
  - label: User chooses Execute
    steps:
      - { label: Open the stage, detail: Locate the Action Step. }
      - { label: Select Execute, detail: Run the specified classic action or on-demand workflow. }
    outcome: The button starts the work; opening the stage alone does not.
  - label: Stage or process event
    steps:
      - { label: Trigger the configured event, detail: For example, enter Work. }
      - { label: Start the workflow, detail: The configured classic workflow runs without an Execute click. }
    outcome: Verify the trigger as well as the workflow result.
  - label: User runs an instant flow
    steps:
      - { label: Open the Flow Step, detail: Use the instant flow exposed inside the stage. }
      - { label: Run it, detail: Power Automate runs with the configured connections and input. }
    outcome: Check run history and verify the actual outcome.
```

**References:** [Action Steps, eligibility, and classic workflow placement](https://learn.microsoft.com/en-us/power-automate/create-business-process-flow) · [Workflow and process behavior](https://learn.microsoft.com/en-us/power-automate/business-process-flows-overview) · [Instant flows in a BPF](https://learn.microsoft.com/en-us/power-automate/create-instant-flows).
