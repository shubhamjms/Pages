---
title: 08 - Solutions and customization foundations
summary: "Read the Power Apps Solutions list, identify the publisher and prefix, and learn when to save, publish, or export."
type: chapter
level: beginner
updated: "2026-12-05"
draft: false
legacyAnchors:
  start-here-8: start-here
  step-1-confirm-the-target-and-customization-permission: step-1-confirm-the-target-and-customization-permission
  step-2-understand-the-solution-container: step-2-understand-the-solution-container
  step-3-choose-or-create-the-approved-publisher: step-3-choose-or-create-the-approved-publisher
  step-4-create-the-named-unmanaged-learning-solution: step-4-create-the-named-unmanaged-learning-solution
  step-5-understand-new-add-existing-and-dependencies: step-5-understand-new-add-existing-and-dependencies
  step-6-separate-saving-publishing-and-exporting: step-6-separate-saving-publishing-and-exporting
  step-7-understand-unmanaged-managed-and-layer-behavior: step-7-understand-unmanaged-managed-and-layer-behavior
  step-8-complete-the-solution-foundation-record: step-8-complete-the-solution-foundation-record
  official-references-for-this-part-8: official-references-for-this-part
---

## Start here

**A solution keeps related Power Platform components together.** It gives the Northstar project a place to organize its Service Request table, app, forms, and views before any substantial build. It does not create a new database or protect shared components from changes in the same environment.

Use this lesson in one of two ways:

| Mode | What to do |
|---|---|
| **Read-only walkthrough** | Use the labeled screenshots to identify the solution and publisher. If you follow along in an approved environment, open the existing details and close them without saving. |
| **Approved hands-on practice** | Confirm the environment and permissions, reuse the approved publisher, and create or reopen the named project solution only if authorized. If access is missing, mark the practical work **Blocked**. |

**What you'll learn:** find the [solution](./08-solutions-and-customization-foundations.md#step-1-confirm-the-target-and-customization-permission), read the [publisher](./08-solutions-and-customization-foundations.md#step-3-choose-or-create-the-approved-publisher), choose [New or Add existing](./08-solutions-and-customization-foundations.md#step-5-understand-new-add-existing-and-dependencies), distinguish [Save, Publish, and Export](./08-solutions-and-customization-foundations.md#step-6-separate-saving-publishing-and-exporting), and see [which layer takes effect](./08-solutions-and-customization-foundations.md#which-value-takes-effect). Expand a screenshot to zoom in or select **Read the labels** below it.

The real captures show **Pages Part 07 Table Examples**, the isolated solution used for earlier lessons. The proposed **Customer Onboarding and Service Requests** solution is a separate fictional design. Neither the captures nor this walkthrough indicate that the new project solution was created.

## Step 1 - Confirm the target and customization permission

1. Recheck the account, tenant, environment name/identifier, and purpose recorded in Part 04.
2. In [Power Apps](https://make.powerapps.com), check the **environment selector** before opening **Solutions**. The list shows solutions in that environment. Use **More** in the left menu if Solutions is not visible.
3. Confirm the appropriate solution/publisher permissions with the responsible owner.
4. Agree which objects you may create or add, and whether any publishing action is in scope.
5. Keep synthetic business data separate from the configuration inventory.

If the selected environment isn't the approved development or learning environment, stop before opening any editor. A solution is not an isolation or security boundary within an environment. Several makers can affect shared components; the named container does not make every change harmless.

```screenshot-callouts
image: ../images/part08-maker-solution-list.png
title: Find the training solution
caption: Power Apps training capture. The list is filtered to the training solution. The environment selector is outside this capture; check it first in the maker portal.
callouts:
  - y: 17
    title: Unmanaged filter
    detail: Shows editable solution containers in this environment.
  - y: 83
    title: Display name and Name
    detail: Open the solution by its label. Verify the full unique name in Overview.
  - y: 127
    title: Version and publisher
    detail: This saved solution is version 1.0.0.0 under Learning Publisher.
```

**Expected result:** an identified learning target and explicit customization scope, or a recorded Blocked prerequisite.

**Microsoft Learn:** [Environment types and roles](https://learn.microsoft.com/en-us/power-platform/admin/environments-overview); [Dataverse roles and privileges](https://learn.microsoft.com/en-us/power-platform/admin/security-roles-privileges).

## Step 2 - Understand the solution container

| Component | Why it may belong in a solution |
|---|---|
| Table/column definitions | Package the approved data-model configuration |
| Model-driven app | Include the application definition and relevant components |
| Forms and views | Include the configured record/list experiences |
| Solution-aware flows | Include automation definitions and relevant references |
| Supported code components | Include justified web resources, plug-ins, or other extensions when those modules are reached |

The solution primarily organizes and transports **components/configuration**, not the customer-record dataset. Creating the container does not create every planned table, app, or flow automatically.

```mermaid
---
config:
  theme: neutral
  htmlLabels: false
---
flowchart TD
    accTitle: The solution contains definitions, not a copy of the request rows
    accDescr: The publisher supplies a prefix for new components. The solution groups table, form, view and app definitions. Existing SR-001 data stays in Dataverse.
    PUBLISHER["Publisher: prefix for new names"] --> SOLUTION["Solution: Northstar configuration"]
    SOLUTION --> TABLE["Table and column definitions"]
    SOLUTION --> UI["App, forms and views"]
    TABLE -.-> DATA["SR-001: row data, not in the package"]
```

Some standard components already exist in the environment. The project should include what it changes or requires, not every object merely because it is available.

Open **Objects** to inspect the current inventory; **Recent Items** on the Overview page isn't the full list. The training walkthrough shows table definitions such as **P07 Lab Service Request** and **P07 Lab Device Reading**. A table in the solution is a component, not evidence that business rows were created.

**Expected result:** explain what the project solution contains and why it is different from a database, security role, or backup of business records.

**Microsoft Learn:** [Solutions and component packaging](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/solutions-overview); [Solution concepts](https://learn.microsoft.com/en-us/power-platform/alm/solution-concepts-alm).

## Step 3 - Choose or create the approved publisher

First check whether the organization already has a publisher you should reuse. If a new learning publisher is explicitly authorized, the maker experience provides **New publisher** when creating a solution.

To inspect the example, open **Overview → Edit details → Edit publisher** beside the publisher field, then read the **Properties** tab. Cancel the publisher pane and the solution pane without saving.

```screenshot-callouts
image: ../images/part08-maker-publisher.png
title: Read the publisher properties
caption: Power Apps training capture. This is the existing Learning Publisher, viewed without editing or saving.
callouts:
  - y: 189
    title: Display name
    detail: The readable publisher label shown in the solution.
  - y: 267
    title: Name
    detail: The saved unique name is locked in this editor.
  - y: 455
    title: Prefix
    detail: learn becomes learn_ when used on a new technical name.
  - y: 533
    title: Choice value prefix
    detail: 48260 is the observed value here, not a value to copy.
  - y: 611
    title: Name preview
    detail: learn_Object previews the prefix, not a saved component.
```

| Field | Teaching example | What to verify |
|---|---|---|
| Display Name | Learning Publisher | A recognizable label following the owner's convention |
| Name | `Learningpublisher` in the capture | Verify the intended unique publisher name |
| Prefix | `learn` | An approved prefix chosen before creating custom components |
| Choice value prefix | The generated value in the form | Record the value; do not invent or override it without a requirement |
| Description | Publisher for approved learning exercises | Explain purpose and ownership |

For approved practice, **select the existing publisher if one is provided**; don't resave it. If authorized to create one, check the name and prefix before saving, then verify it appears in the solution's Publisher picker.

The text prefix helps avoid technical-name collisions. For example, the `learn_` shown in the [Part 07 column pane](#/learn/dynamics-365-crm/application-components/columns#text-formats) comes from the publisher for that training exercise. The numeric **Choice value prefix** is used for generated option values, not the readable Choice labels. Neither prefix grants access, and a later prefix change does not rename existing components.

**Expected result:** identify the approved publisher and actual prefix, with saved/verified information rather than an assumed default.

**Microsoft Learn:** [Create a solution and publisher](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-solution); [Publisher concepts and prefixes](https://learn.microsoft.com/en-us/power-platform/alm/solution-concepts-alm).

## Step 4 - Create the named unmanaged learning solution

In the read-only lane, open the training solution's **Overview → Edit details** and expand **More options**. Compare the fields to the capture, then cancel. A saved solution locks its unique **Name**.

```screenshot-callouts
image: ../images/part08-maker-solution-settings.png
title: Read the solution settings
caption: Power Apps training capture. These are the saved settings of the training solution, not a new Northstar solution.
callouts:
  - y: 110
    title: Display name
    detail: The label makers see in the Solutions list.
  - y: 186
    title: Name
    detail: PagesPart07TableExamples is the locked unique name.
  - y: 262
    title: Publisher
    detail: Verify the approved publisher before adding components.
  - y: 378
    title: Version
    detail: Record the exact four-part version, here 1.0.0.0.
  - y: 623
    title: Description
    detail: Optional purpose and scope under More options.
```

For approved hands-on practice:

1. Open **Solutions**; if it is not in the side navigation, use the available **More** navigation.
2. If the approved project solution already exists, reopen it and verify its details. Don't create a second copy.
3. If creation is authorized and the solution is absent, select **New solution** and enter the approved values.
4. Select **Create** or **Save**, as shown in your designer. Reopen the solution to verify the saved details.

| Field | Teaching example | Important distinction |
|---|---|---|
| Display Name | Customer Onboarding and Service Requests | A readable label |
| Name | `CustomerOnboardingServiceRequests` | The unique solution name; choose it before the first save |
| Publisher | Approved Learning Publisher or organizational equivalent | Do not accidentally use an unrelated/default publisher |
| Version | `1.0.0.0` | Use four numeric parts: major.minor.build.revision |
| Description | Learning solution for customer onboarding and service-request exercises | Explain the business purpose |

A solution's unique name supports letters, numbers, and underscores and cannot be changed after saving. Do not use the reserved `_upgrade` term in the solution name.

Work inside this solution for later customizations. A preferred-solution setting can affect where components are stored outside an explicit solution context, but changing that setting is not required here; follow the owner's policy rather than altering shared defaults.

**Expected result:** a saved, reopenable unmanaged project solution with the intended publisher, name, version, and description.

**Microsoft Learn:** [Create a solution](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-solution); [Solution version and lifecycle concepts](https://learn.microsoft.com/en-us/power-platform/alm/solution-concepts-alm).

## Step 5 - Understand New, Add existing, and dependencies

| Action | Meaning | Boundary |
|---|---|---|
| New | Create a component in the current solution context | Follow the appropriate later lesson and approved scope |
| Add existing | Include an available component in the solution | This does not copy its business records or create another database |
| Remove from this solution | Remove its inclusion in the container | Not the same as deleting the object from the environment |
| Delete from this environment | Remove the actual object | Destructive; not part of this learning exercise |

For this part, the container can remain empty, or you may add a specifically approved existing component. Do not create tables or flows solely to make the inventory look complete.

Dependencies describe what another component needs. An app may require its tables/forms/views; a lookup depends on its target table; an automation may need relevant tables and connection references.

**Example:** If the target already has Account and your only change is a custom Account column, choose the needed column under **Edit objects**. If the target has never had the new Service Request table, include the full new table and its required objects for the first release. **Include table metadata** includes table-level settings such as auditing, not all forms and views. None of these choices copies the Account or Service Request rows.

```screenshot-callouts
image: ../images/part08-learn-selected-tables.png
title: Choose what a table contributes
caption: Microsoft Learn maker screenshot for Add existing tables. Account and Custom table are documentation examples, not objects added during this walkthrough.
learnSource: https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-solution#use-segmented-tables-in-a-solution
railSide: right
callouts:
  - y: 362
    title: Include table metadata
    detail: Adds table-level settings. It does not select every object.
  - y: 422
    title: Edit objects
    detail: Select changed columns, forms or views for a table already in target.
  - y: 584
    title: Include all objects
    detail: Choose the full new table when it does not yet exist in target.
```

Inspect **Show dependencies** where supported before deciding that an object can be excluded or removed. If a required component is missing, record what needs it and where that component is provided. The dependency list is not proof that the target is configured correctly.

**Expected result:** list the components actually included, distinguish New from Add existing, and identify any real dependencies without deleting or over-including unrelated objects.

**Microsoft Learn:** [Add and remove solution objects](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-solution); [Solution-component dependency tracking](https://learn.microsoft.com/en-us/power-platform/alm/dependency-tracking-solution-components).

## Step 6 - Separate saving, publishing, and exporting

| Operation | What it does | What it does not prove |
|---|---|---|
| Save | Persist the applicable definition or editor changes | That every changed component is already active for users |
| Publish | Promote applicable unpublished customizations to runtime use | That access, dependencies, or business behavior were tested |
| Export | Package the included configuration as a solution ZIP | That the target environment is configured or that customer data was backed up |

```mermaid
---
config:
  theme: neutral
  htmlLabels: false
---
flowchart LR
    accTitle: Save, publish, and export have different results
    accDescr: Save the definition. Publish only if the component requires it and you are authorized. Test in the running app. Export an approved release package without assuming it has been imported.
    SAVE["Save: store the definition"] --> PUBLISH["Publish if required and approved"]
    PUBLISH --> VERIFY["Verify in the running app"]
    VERIFY --> ZIP["Export for an approved release"]
```

Saving an empty project solution does not require **Publish all customizations**. Example: saving a form edit that has a separate publish step does not show the change to app users yet. Export includes the **published** version of publishable customizations, not the saved draft.

**Publish all customizations is environment-wide.** Even when opened from a solution, it can publish other pending work in that environment. Do not run it indiscriminately in a shared or production environment.

After an authorized publish, verify the actual runtime behavior rather than treating a success message as the entire test. This lesson does not ask you to export/import releases or activate flows.

**Expected result:** distinguish saved configuration, published runtime state, and packaged components, and identify when no publishing action is needed.

**Microsoft Learn:** [Saving and publishing customizations](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-solution#publish-changes); [What is included in an export](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/export-solutions).

## Step 7 - Understand unmanaged, managed, and layer behavior

| Solution form | Introductory purpose | Caution |
|---|---|---|
| Unmanaged | Author/customize in the approved development environment | The container is not an undo boundary; unmanaged customizations share an active layer |
| Managed | Deliver supported solution releases to target environments | Do not directly alter/uninstall vendor components to follow this beginner exercise |

**Package type and layer are different.** Package type tells you whether the solution is unmanaged or managed. A layer records how a **particular component** was customized in this environment. Multiple unmanaged solutions share one unmanaged layer; they do not each have a private copy.

### Which value takes effect?

Suppose the **Request Title** text column has a maximum length of **100** in the first managed release of Northstar. A newer managed release is imported using **Stage for upgrade**. Its pending upgrade layer sets the maximum to **150**, but someone previously customized the same column in the target environment and set it to **80**. You're looking at **one column in one environment**, not three copies of the column.

![Teaching diagram: the active unmanaged layer sets Request Title to 80 characters, masking the newer managed setting of 150 above the original managed setting of 100.](../images/part08-layer-stack.svg)\
*Fictional example. These layer values were not created or tested in TEST ENV.*

| What is in the target? | Effective maximum | Why |
|---|---:|---|
| First managed release only | **100** | Its definition is the top layer for this column. |
| Pending managed upgrade with no unmanaged override | **150** | The pending upgrade sits above the original managed layer and supplies the maximum. |
| Pending managed upgrade with the active unmanaged override | **80** | The local unmanaged setting sits above the managed change. A successful import does not prove the new value takes effect. |

**The top layer wins for most components**, including the text column in this example. **Model-driven apps, forms, and site maps can merge** across layers. For example, two layers might add different sections to the **same Main form**. The resulting form can show both sections, so don't assume the newest layer replaces the entire form. Verify the published form in the running app.

### Read the layer inspector

1. In the approved solution, open **Objects** and find the exact component. To investigate text length, inspect the **column**, not the whole table, and don't confuse similarly named columns.
2. Open **… → Advanced → See solution layers** where supported. Start with the top row and note its **Solution**, **Publisher**, and **Layer Status** if shown. The inspector is for this component in this environment.
3. Open the layer's **Properties**. **Updated** lists properties changed in that layer; **All** (or **All Properties**) also shows unchanged properties. Compare the relevant property with a lower layer before deciding what explains the runtime behavior. Use the running app to verify the result.

```screenshot-callouts
image: ../images/part08-learn-layer-properties.png
title: Read the solution layer inspector
caption: Microsoft Learn screenshot of the Active Accounts view, with the Unmanaged layer above System. The highlighted row is selected so its properties appear on the right. This is a view example, not the fictional Request Title column.
learnSource: https://learn.microsoft.com/en-us/power-apps/maker/data-platform/solution-layers#view-the-solution-layers-for-a-component
railSide: right
callouts:
  - y: 238
    title: Updated and All
    detail: Updated shows changed properties. All also shows unchanged ones.
  - y: 507
    title: Property and value
    detail: In this view example, fetchxml is the saved query definition.
  - y: 592
    title: Unmanaged layer
    detail: On the left, this row is above the System layer.
  - y: 698
    title: System layer
    detail: On the left, this is the base definition for the view.
```

**What we observed in TEST ENV:** the `P07 Lab Service Request` **table** shows one **Unmanaged layer**, marked **Active**. There is no managed layer in that table's list to compare with it. The example above shows what to look for in an environment that has both.

This is an inspection exercise. **Do not select Remove active customizations**. Removing an active layer is not a preview or an undo operation; it can discard customizations and associated data. Deleting an unmanaged solution only removes the container, not its component changes. Uninstalling managed solutions can also have dependency and data consequences.

Keep a meaningful version and change description. For updates, upgrades, pipelines, and recovery planning, see [Part 26 — ALM, deployment, and releases](./26-alm-deployment-and-releases.md).

**Expected result:** explain why authoring containers, deployment packages, and active component layers differ, without performing destructive layer or solution operations.

**Microsoft Learn:** [Managed/unmanaged solution concepts](https://learn.microsoft.com/en-us/power-platform/alm/solution-concepts-alm); [Solution layers and merge behavior](https://learn.microsoft.com/en-us/power-platform/alm/solution-layers-alm); [Inspect component layers](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/solution-layers#view-the-solution-layers-for-a-component).

## Step 8 - Complete the solution-foundation record

Produce an **eight-item foundation record**:

1. Approved environment and confirmed customization scope.
2. Publisher display/unique names, prefix, and observed choice value prefix where applicable.
3. Solution display name and saved unique name.
4. Actual four-part version.
5. Description and business purpose.
6. Actual included components, clearly distinguishing an empty container from planned future components.
7. Relevant dependencies and save/publish state, including why an empty solution needs no Publish all action.
8. Ready or Blocked status, unresolved issues, responsible owner, and approved next steps.

In read-only mode, record what you actually observed and mark creation **Not run**. If required hands-on work cannot proceed because access or approval is missing, mark it **Blocked**. If creation is authorized and performed, reopen the saved objects and verify each item.

**Expected result:** an evidence-based project foundation ready for the data-modeling lesson, with no invented components, unapproved publishes, imports, security changes, or deletions.

**Microsoft Learn:** [Create and verify a solution](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-solution); [Solution concepts and dependencies](https://learn.microsoft.com/en-us/power-platform/alm/solution-concepts-alm).

**Readiness check:** Say which evidence you observed and which work is **Not run** or **Blocked**. Opening the training solution is evidence of inspection, not evidence that the Northstar project solution exists. When the foundation is ready, continue to [Part 09 — Dataverse data modeling](./09-dataverse-data-modeling.md).

## Questions and answers

#### Does exporting the solution back up SR-001?

No. The solution includes configuration, not the ordinary business rows. Data migration and backup are separate tasks.

#### Should I use New or Add existing for Account?

Use **Add existing** to include approved changes to the existing Account table. Creating another Account table does not reuse the original.

#### Will deleting an unmanaged solution undo my form edits?

No. Deleting the unmanaged container does not roll back the component changes. Use the approved recovery process.

## Official references for this part

- [Power Platform environment types and roles](https://learn.microsoft.com/en-us/power-platform/admin/environments-overview)
- [Dataverse roles and privileges](https://learn.microsoft.com/en-us/power-platform/admin/security-roles-privileges)
- [Solutions overview](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/solutions-overview)
- [Create a solution and publisher](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-solution)
- [Solution concepts and lifecycle](https://learn.microsoft.com/en-us/power-platform/alm/solution-concepts-alm)
- [Solution-component dependencies](https://learn.microsoft.com/en-us/power-platform/alm/dependency-tracking-solution-components)
- [Solution layers and merge behavior](https://learn.microsoft.com/en-us/power-platform/alm/solution-layers-alm)
- [Export a solution](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/export-solutions)
