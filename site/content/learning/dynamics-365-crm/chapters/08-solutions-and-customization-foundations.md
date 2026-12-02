---
title: 08 - Solutions and customization foundations
summary: create/reopen the approved publisher and unmanaged project solution, then verify the eight foundation items; retain Blocked status when actual customization access is missing.
type: chapter
level: beginner
updated: "2026-12-01"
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

```mermaid
---
config:
  htmlLabels: false
  flowchart: {nodeSpacing: 12, rankSpacing: 24, padding: 8}
---
flowchart TD
    accTitle: Solution publisher and components
    PUBLISHER["Publisher"] --> SOLUTION["Solution"]
    SOLUTION --> TABLES["Tables"]
    SOLUTION --> APPS["Apps"]
    SOLUTION --> LOGIC["Automation"]
```

**Prerequisites:** Stage 1 (Parts 01-07) and appropriate customization permissions.

**Planned topics:**

- Publishers, prefixes, naming conventions, and component descriptions.
- Create a named unmanaged solution before substantial customization.
- Create and add components inside the intended solution.
- Dependencies, saving, and publishing.
- Managed versus unmanaged solutions, versioning, and solution layers.

## Start here

Stage 1 explained the platform and safe inspection. This part begins the configuration foundation: organize the project in an **approved unmanaged learning solution** with the correct publisher before creating substantial customizations.

Actual publisher/solution creation needs the approved environment, entitlements, and maker/customizer permissions. Stage 1 read access is not automatically permission to configure. If those prerequisites are missing, record the practical work as Blocked; do not switch to production or grant yourself broad administrator access.

The values below are fictional teaching examples. Reuse the organization's approved publisher and naming conventions when provided. This guide does not mean environment changes have already been performed.

## Step 1 - Confirm the target and customization permission

1. Recheck the account, tenant, environment name/identifier, and purpose recorded in Part 04.
2. Confirm that this is the approved development/learning target, not production or an unrelated shared workspace.
3. Confirm the appropriate solution/publisher permissions with the responsible owner.
4. Agree which objects you may create or add, and whether any publishing action is in scope.
5. Keep synthetic business data separate from the configuration inventory.

A solution is not an isolation or security boundary within an environment. Several makers can affect shared components; the named container does not make every change harmless.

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

Some standard components already exist in the environment. The project should include what it changes or requires, not every object merely because it is available.

**Expected result:** explain what the project solution contains and why it is different from a database, security role, or backup of business records.

**Microsoft Learn:** [Solutions and component packaging](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/solutions-overview); [Solution concepts](https://learn.microsoft.com/en-us/power-platform/alm/solution-concepts-alm).

## Step 3 - Choose or create the approved publisher

First check whether the organization already has a publisher you should reuse. If a new learning publisher is explicitly authorized, the maker experience provides **New publisher** when creating a solution.

| Field | Teaching example | What to verify |
|---|---|---|
| Display Name | Learning Publisher | A recognizable label following the owner's convention |
| Name | `learningpublisher` | The intended unique publisher name |
| Prefix | `learn` | An approved prefix chosen before creating custom components |
| Choice value prefix | The generated value in the form | Record the value; do not invent or override it without a requirement |
| Description | Publisher for approved learning exercises | Explain purpose and ownership |

1. Select the approved publisher, or open **New publisher** only within the authorized scope.
2. Check names and prefix before saving.
3. Save the publisher and verify it is available for the intended solution.

The prefix helps avoid component-name collisions; it is not the record owner or a security permission. Later changing a publisher prefix does not retroactively rename existing components.

**Expected result:** identify the approved publisher and actual prefix, with saved/verified information rather than an assumed default.

**Microsoft Learn:** [Create a solution and publisher](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-solution); [Publisher concepts and prefixes](https://learn.microsoft.com/en-us/power-platform/alm/solution-concepts-alm).

## Step 4 - Create the named unmanaged learning solution

In the approved maker experience:

1. Open **Solutions**; if it is not in the side navigation, use the available **More** navigation.
2. Select **New solution**.
3. Review the fields below using the approved values.
4. Save/create using the action presented by the current interface.
5. Find and reopen the solution to verify its details.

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

Inspect dependency information where available. When including a table, review which metadata and objects are selected rather than blindly selecting every available object. Actual packaging/deployment checks come in later modules.

**Expected result:** list the components actually included, distinguish New from Add existing, and identify any real dependencies without deleting or over-including unrelated objects.

**Microsoft Learn:** [Add and remove solution objects](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-solution); [Solution-component dependency tracking](https://learn.microsoft.com/en-us/power-platform/alm/dependency-tracking-solution-components).

## Step 6 - Separate saving, publishing, and exporting

| Operation | What it does | What it does not prove |
|---|---|---|
| Save | Persist the applicable definition or editor changes | That every changed component is already active for users |
| Publish | Promote applicable unpublished customizations to runtime use | That access, dependencies, or business behavior were tested |
| Export | Package solution components in the selected form | That the target environment is configured or that customer data was backed up |

Saving an empty project solution does not require **Publish all customizations**. Later component editors may require a publish step; use the correct supported action within the approved scope.

**Publish all customizations is environment-wide.** Even when opened from a solution, it can publish other pending work in that environment. Do not run it indiscriminately in a shared or production environment.

After an authorized publish, verify the actual runtime behavior rather than treating a success message as the entire test. This lesson does not ask you to export/import releases or activate flows.

**Expected result:** distinguish saved configuration, published runtime state, and packaged components, and identify when no publishing action is needed.

**Microsoft Learn:** [Saving and publishing customizations](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-solution); [Solution lifecycle](https://learn.microsoft.com/en-us/power-platform/alm/solution-concepts-alm).

## Step 7 - Understand unmanaged, managed, and layer behavior

| Solution form | Introductory purpose | Caution |
|---|---|---|
| Unmanaged | Author/customize in the approved development environment | The container is not an undo boundary; unmanaged customizations share an active layer |
| Managed | Deliver supported solution releases to target environments | Do not directly alter/uninstall vendor components to follow this beginner exercise |

Layering helps determine which component configuration takes effect. Some component types use merge behavior and others use the top layer; do not assume one simple "last import wins" rule explains every component.

Deleting an unmanaged solution removes the container, not a reliable rollback of its customizations. Removing/uninstalling managed components can have dependency and data consequences. Neither is a default cleanup step here.

Keep a meaningful version and change description. Source control, managed exports, updates/upgrades, pipelines, and recovery planning are expanded in the delivery stage.

**Expected result:** explain why authoring containers, deployment packages, and active component layers differ, without performing destructive layer or solution operations.

**Microsoft Learn:** [Managed/unmanaged solution concepts](https://learn.microsoft.com/en-us/power-platform/alm/solution-concepts-alm); [Solution layers and merge behavior](https://learn.microsoft.com/en-us/power-platform/alm/solution-layers-alm).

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

If you have only conceptual access, record a proposed plan and the missing prerequisite as Blocked; do not claim the publisher or solution was created. If creation is authorized, reopen the saved objects and verify each item.

**Expected result:** an evidence-based project foundation ready for the data-modeling lesson, with no invented components, unapproved publishes, imports, security changes, or deletions.

**Microsoft Learn:** [Create and verify a solution](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-solution); [Solution concepts and dependencies](https://learn.microsoft.com/en-us/power-platform/alm/solution-concepts-alm).

## Official references for this part

- [Power Platform environment types and roles](https://learn.microsoft.com/en-us/power-platform/admin/environments-overview)
- [Dataverse roles and privileges](https://learn.microsoft.com/en-us/power-platform/admin/security-roles-privileges)
- [Solutions overview](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/solutions-overview)
- [Create a solution and publisher](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-solution)
- [Solution concepts and lifecycle](https://learn.microsoft.com/en-us/power-platform/alm/solution-concepts-alm)
- [Solution-component dependencies](https://learn.microsoft.com/en-us/power-platform/alm/dependency-tracking-solution-components)
- [Solution layers and merge behavior](https://learn.microsoft.com/en-us/power-platform/alm/solution-layers-alm)

**Practice goal:** create/reopen the approved publisher and unmanaged project solution, then verify the eight foundation items; retain Blocked status when actual customization access is missing.

**Readiness check:** verify environment, publisher/prefix, solution names/version, actual component inventory, dependencies and save/publish distinctions. Do not assume deletion is rollback, publishing is a complete test, or a named solution isolates changes from other environment work.
