---
title: Add a business process flow
summary: Follow the maker steps to create the Northstar process, add stages and data steps, build a branch, and make the flow available to app users.
updated: "2026-12-15"
---

## 1. Create the process inside your solution

In [Power Apps](https://make.powerapps.com/), choose the approved practice environment. Open **Solutions → your solution → New → Automation → Process → Business process flow**. Set the display name to **Northstar Service Request**, confirm the solution-prefixed unique name, choose **Service Request** as the table, and select **Create**. The designer starts with one stage.

```mermaid
---
config:
  htmlLabels: false
---
flowchart LR
    accTitle: Maker path to create a business process flow
    accDescr: Open the practice solution, choose New then Automation then Process, and create a Business process flow on Service Request.
    SOL["1. Your solution"] --> NEW["2. New → Automation<br/>→ Process"] --> BPF["3. Business process flow<br/>Table: Service Request"]
```

If **Service Request** isn't offered, check table support, environment, and permissions with your administrator. Don't enable features on a shared table just to follow the lab. If the process already exists and you only want it packaged in another solution, use **Add existing → Automation → Process** and select the existing component. That doesn't create a new definition or switch any request.

## 2. Add stages and data steps

1. Select the first **Stage** tile. In **Properties**, name it **Intake**, then select **Apply**. Use **Components → Stage** and a **+** on the canvas to add **Assessment**, **Work**, and **Resolution**.
2. On **Assessment**, open **Details** and drag in a **Data Step** (called **Step** in some versions). Select it, pick **Assessment Summary** as the column, check **Required**, then select **Apply**.
3. Add **Service Route** as another Assessment step. Use a single Choice with values **Standard** and **Specialist**; require a choice if staff must explicitly choose a route. Add **Resolution Summary** under **Resolution**. Test the final-stage behavior separately from the Part 12 save rule.

```screenshot-callouts
image: ../../images/part13-learn-add-data-step.png
title: Add a step inside a stage
caption: Microsoft Learn reference. The example uses Case. In the lab put Assessment Summary and Service Route in the Assessment stage.
labelsExpanded: true
railSide: right
callouts:
  - y: 41
    title: Stage Details
    detail: Expand the stage to see the steps and the insertion points.
  - y: 87
    title: Data Step drop area
    detail: Drag a Step into this stage, then choose its column in Properties.
```

**What Required does:** It gates supported process progression. It isn't a universal API or import validation. A required Two Options step expects **Yes**; if either **Yes** or **No** is a valid answer, use an appropriate Choice rather than a required boolean step.

## 3. Add the optional Specialist Review

1. Drag **Components → Condition** onto the **+** between **Assessment** and **Work**.
2. In **Properties**, set **Service Route Equals Specialist**, then **Apply**. The condition field must be a step in the **immediately preceding stage**. Keep the lab to one condition.
3. Put **Specialist Review** on the **✓ Yes** branch. Leave **Standard** on **× No**. Use the designer **Connector** to join the Specialist path to the same **Work** stage so both paths then go to **Resolution**. Validate the result before publishing.

```screenshot-callouts
image: ../../images/part13-learn-branch-condition.png
title: Place a condition between stages
caption: Microsoft Learn reference. The purple Condition tile splits the paths. The chapter diagram shows the completed Northstar paths and their shared Work stage.
labelsExpanded: true
railSide: right
callouts:
  - y: 16
    title: Condition and Yes path
    detail: Select the purple tile to set the test. The check mark leads to Yes.
  - y: 48
    title: No path
    detail: The X marks the path used when the condition is false.
```

[See the two routes together](#/learn/dynamics-365-crm/business-process-flows). Check **Service Route** in the published form rather than assuming that setting a value by script will recalculate a native branch.

## 4. Activate and verify in the app

1. In the designer choose **Validate → Save → Activate**. Fix validation errors before activation. Save by itself leaves the definition as a draft.
2. Ask an authorized administrator to use **Edit Security Roles** to grant the intended personas appropriate privileges on the BPF instance table. They still need access to the **app** and the underlying **Service Request** rows and fields.
3. Check that the Service Request table and intended **Main** form are in the app and publish any app/form changes. If the app uses a **Business Process Flows** component list (as in the classic app designer), include this BPF in that list. The process is a bar on the form, not a new navigation page.
4. Open the **published app** as the practice agent and create a synthetic request. Confirm the bar shows **Northstar Service Request**. Fill the required Assessment field and exercise both routes on separate test rows. If more than one process is available, check [process order and switching](#/learn/dynamics-365-crm/business-process-flows/replace-a-business-process-flow).

```mermaid
---
config:
  htmlLabels: false
---
flowchart LR
    accTitle: Make a business process flow usable
    accDescr: Validate and save the definition, activate it, grant the relevant process rights and app access, then open the published form as a regular user.
    DRAFT["Validate<br/>Save"] --> ACTIVE["Activate"] --> ACCESS["Check app and<br/>process permissions"] --> TEST["Test published form<br/>as a regular agent"]
```

**If the bar doesn't appear:** Confirm the definition is active, open the intended app and Main form, check whether the app limits which processes are included, and verify the user's BPF-instance and row privileges. Seeing it as an administrator is not proof agents can use it.

**References:** [Create, edit, and secure a BPF](https://learn.microsoft.com/en-us/power-automate/create-business-process-flow) · [Branching and merging](https://learn.microsoft.com/en-us/power-automate/enhance-business-process-flows-branching) · [Add BPF components in the classic app designer](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/add-edit-app-components).
