---
title: 10 - Model-driven application configuration
summary: configure the approved service-request app and complete the eight-item record, including actual normal/negative user tests and clearly pending access work.
type: chapter
level: beginner
updated: "2026-12-01"
draft: false
legacyAnchors:
  start-here-10: start-here
  step-1-define-the-apps-users-and-acceptance-checks: step-1-define-the-apps-users-and-acceptance-checks
  step-2-create-the-app-inside-the-project-solution: step-2-create-the-app-inside-the-project-solution
  step-3-design-a-clear-main-request-form: step-3-design-a-clear-main-request-form
  step-4-add-quick-and-related-experiences-only-when-useful: step-4-add-quick-and-related-experiences-only-when-useful
  step-5-configure-public-views-and-verify-their-filters: step-5-configure-public-views-and-verify-their-filters
  step-6-introduce-charts-dashboards-and-commands: step-6-introduce-charts-dashboards-and-commands
  step-7-save-publish-and-test-the-actual-app-experience: step-7-save-publish-and-test-the-actual-app-experience
  step-8-complete-the-eight-item-app-configuration-record: step-8-complete-the-eight-item-app-configuration-record
  official-references-for-this-part-10: official-references-for-this-part
---

```mermaid
---
config:
  htmlLabels: false
  flowchart: {nodeSpacing: 12, rankSpacing: 24, padding: 8}
---
flowchart TD
    accTitle: Model-driven application components
    APP["Application"] --> NAV["Navigation"]
    APP --> FORMS["Forms"]
    APP --> VIEWS["Views"]
    FORMS --> RELATED["Related records"]
    VIEWS --> CHARTS["Charts"]
    CHARTS --> DASH["Dashboards"]
```

**Prerequisites:** Part 09 and the project solution.

**Planned topics:**

- **Application:** app designer, navigation, and selecting relevant components.
- **Forms:** main, quick-create, and quick-view forms; tabs, sections, and controls.
- **Related records:** subgrids, timelines, and related-record experiences.
- **Views and grids:** public/personal views, filters, and displayed columns.
- **Visualization:** charts and dashboards.
- **Commands and publishing:** supported commands, saving, publishing, and checking the application as a user. Business-rule logic is covered separately in Part 12.
- **Usability:** accessibility and mobile behavior.

## Start here

Part 09 established the learning data model. This part turns it into a **usable model-driven app** with appropriate navigation, forms, views, related information, and verified user behavior.

Configure only the approved project solution and components. App creation/publishing and synthetic record tests need explicit scope and appropriate permissions. If runtime user roles are not ready, retain that acceptance check as pending for Part 11 instead of granting broad access.

## Step 1 - Define the app's users and acceptance checks

Agree who uses the app and what they must accomplish: find a request, inspect its customer/context, create or update permitted work, and recognize the next action.

Verify the Part 09 table/column/relationship definitions and unresolved validation issues before designing around them. A diagram or saved schema is not proof that users can access the data.

Record the app/environment, required tables, essential fields, intended navigation, and test personas. Avoid modifying a shared/vendor app simply to reuse its name.

**Expected result:** a short app brief and measurable user tasks tied to the approved data model.

**Microsoft Learn:** [Model-driven app overview](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/model-driven-app-overview); [Create an app and prerequisites](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-model-driven-app).

## Step 2 - Create the app inside the project solution

1. Open the Part 08 unmanaged project solution in the approved environment.
2. Select **New > App > Model-driven app** in the available maker experience.
3. Enter the approved name, such as Learning Service Requests, and a useful description, then select **Create**.
4. Use **Add page > Dataverse table** for the relevant tables and review the navigation order.
5. Save the definition and verify the actual app is included in the solution.

| Page | Purpose | Access/design consideration |
|---|---|---|
| Service Requests | Primary work list and record experience | Show relevant work, not every unrelated table |
| Accounts | Customer organizations | Include only the appropriate customer experience |
| Contacts | Customer people | Verify permitted relationship/context access |
| Request Categories | Reference information | Editing rights differ from merely reading categories |

App navigation is not data security. Adding a table page does not grant record privileges, and hiding a page does not revoke them.

**Expected result:** a saved app definition with the intended table pages and understandable navigation.

**Microsoft Learn:** [Create a solution-contained model-driven app](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-model-driven-app); [App navigation](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/app-navigation).

## Step 3 - Design a clear main request form

Use the table's **Forms** experience or app designer to create/edit only an approved form. Select the form for the app rather than assuming every form is included.

| Form area | Example information | What to verify |
|---|---|---|
| Request overview | Title, customer, contact, category, priority | Required input and lookup context are available |
| Work details | Description, device count, visit need, follow-up, cost | Appropriate types, labels, and date/currency behavior |
| Work state | Applicable owner/status information | Do not invent unsupported lifecycle values |
| Related/history area | Justified related controls or history | Available relationships/features and permissions |

Group fields into useful tabs/sections, set clear labels, and avoid unnecessary controls. Keep essential fields accessible; hiding a required field is not a validation or security strategy.

Choose field behavior deliberately and verify which form each persona actually opens. Conditional business rules are developed separately in Part 12.

**Expected result:** a usable main form that presents the intended data and permits the required approved inputs.

**Microsoft Learn:** [Create/design forms](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-design-forms); [Design productive forms](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/design-productive-forms).

## Step 4 - Add quick and related experiences only when useful

| Experience | Appropriate purpose | Boundary |
|---|---|---|
| Quick create | A supported short creation experience | Include required fields and verify table/app support |
| Quick view | Display selected related-record information | Not an edit form or a separate database |
| Subgrid/timeline | Display justified related collections/history | Configure actual relationships/features; do not show unrelated data accidentally |

A subgrid might show requests on an approved dedicated customer form, or another real related collection. The current request model does not magically create child collections simply because a control is added.

Timeline content depends on the table's supported notes/activities and configuration. Enable features only within approved scope; do not convert table types or send communications to populate an example.

If no additional experience is needed, document that choice. Do not edit a shared standard main form without reviewing its effect on other apps; a named solution alone is not isolation.

**Expected result:** justified quick/related experiences with verified data and permissions, or clearly deferred unnecessary features.

**Microsoft Learn:** [Quick-create forms](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-edit-quick-create-forms); [Quick-view forms](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-edit-quick-view-forms); [Configure subgrids](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/form-designer-add-configure-subgrid); [Configure timeline](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/set-up-timeline-control).

## Step 5 - Configure public views and verify their filters

| Proposed view | Intended selection | Important check |
|---|---|---|
| Active Requests | Records with the agreed active status | Active is not automatically the same as unresolved business work |
| My Active Requests | Active records owned by the current user | Team-owned work may need a separate agreed view |
| Requests by Priority | Useful columns/sorting for priority review | Filters and sort order must match actual data |

Create/edit approved public views through the table/app designer. Choose columns, order, widths, sorting, and filters, then make the intended views available in the app.

Use actual status/column values from the schema. If business lifecycle fields are added later, review whether view filters need updating.

Public, personal, and system views have different purposes. A view filter is a selection convenience, not a restriction on the underlying user's data privileges.

**Expected result:** verified views that show the expected permitted sample records and do not conceal incorrect access through filtering.

**Microsoft Learn:** [Create/edit views](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-edit-views); [App sharing and data privileges](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/share-model-driven-app).

## Step 6 - Introduce charts, dashboards, and commands

Where justified, create a simple table chart, such as request count by priority, and include it in the app. Add a dashboard only when it helps the agreed user task.

Verify results against the known permitted sample subset, filters, and actual field values. A chart total is not proof of correct permissions or an independently secured reporting dataset.

Keep standard commands when they satisfy the task. Modern command customization distinguishes appearance, action, and visibility; do not add JavaScript/Power Fx actions or hide destructive commands as a substitute for server-side authorization.

**Expected result:** useful, accurate visualization and understood command behavior, without unnecessary dashboards or unapproved actions.

**Microsoft Learn:** [Create/edit system charts](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-edit-system-chart); [Dashboards](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-edit-dashboards); [Command designer concepts](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/command-designer-overview).

## Step 7 - Save, publish, and test the actual app experience

Save and publish the approved app/components using their supported editor actions, then **Play** the app. Do not substitute environment-wide Publish all without its own approval.

| User test | Expected evidence |
|---|---|
| Create/update a valid synthetic request | Saved values and record identity verified |
| Find the same record in a view and form | Correct selection/context rather than a duplicate entry |
| Missing/invalid input | Actual validation behavior and clear error/gap recorded |
| Related-record access | Permitted lookups work; denied data is not exposed |
| Keyboard/mobile use | Labels, navigation, focus, layout, and controls remain usable |
| Ordinary-user access | App and table privileges are verified, not just maker preview |

Check the form and view actually selected for each persona. Publishing does not create the correct user roles. If ordinary-user acceptance waits on Part 11, label it pending rather than declaring the complete app tested.

**Expected result:** saved/published state and expected/actual app tests, with unresolved usability, validation, or access issues explicit.

**Microsoft Learn:** [Save/publish and run the app](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-model-driven-app); [Sharing and runtime access](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/share-model-driven-app); [Screen-reader navigation](https://learn.microsoft.com/en-us/power-apps/user/screen-reader).

## Step 8 - Complete the eight-item app-configuration record

1. Approved environment/solution, app name, and actual configuration scope.
2. Included tables and navigation order.
3. Main form, essential fields, labels, and input/validation checks.
4. Quick/related/history experiences and verified features or justified deferrals.
5. Views, columns, filters, sorting, and expected sample membership.
6. Chart/dashboard/command choices and accuracy/authorization checks.
7. Actual save/publish state and the app/form/view selected at runtime.
8. Functional, negative, accessibility/mobile, and ordinary-user results with open issues/owners.

Do not treat missing permissions, wrong view results, or an unavailable optional component as an invented success. Only actual saved definitions and tested behavior belong in completed evidence.

**Expected result:** a usable app configuration and evidence record, with user-access work clearly carried into Part 11 where needed.

**Microsoft Learn:** [Model-driven app creation](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-model-driven-app); [Forms and usability](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/design-productive-forms); [Views](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-edit-views).

## Official references for this part

- [Model-driven app overview](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/model-driven-app-overview)
- [Create, publish, and run an app](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-model-driven-app)
- [App navigation](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/app-navigation)
- [Forms](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-design-forms)
- [Productive form design](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/design-productive-forms)
- [Quick-create forms](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-edit-quick-create-forms)
- [Quick-view forms](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-edit-quick-view-forms)
- [Subgrids](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/form-designer-add-configure-subgrid)
- [Timeline](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/set-up-timeline-control)
- [Views](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-edit-views)
- [System charts](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-edit-system-chart)
- [Dashboards](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-edit-dashboards)
- [Commands](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/command-designer-overview)
- [Sharing and data access](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/share-model-driven-app)
- [Screen-reader support](https://learn.microsoft.com/en-us/power-apps/user/screen-reader)

**Practice goal:** configure the approved service-request app and complete the eight-item record, including actual normal/negative user tests and clearly pending access work.

**Readiness check:** verify app navigation, forms/views, related information, selected visualizations/commands and usability; confirm a permitted user can create, find, and work on a request, or retain missing ordinary-user access as a pending acceptance issue rather than broadening privileges.
