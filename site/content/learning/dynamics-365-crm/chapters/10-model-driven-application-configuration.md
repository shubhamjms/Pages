---
title: 10 - Model-driven application configuration
summary: build Northstar's model-driven app from its Dataverse tables, configure navigation, forms, views and related records, then practice with worked scenarios.
type: chapter
level: beginner
updated: "2026-12-11"
draft: false
topics: [scenarios]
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

## Start here

Casey needs to open **Learning Service Requests**, find **SR-001**, see that it belongs to **Contoso Ltd**, and spot the follow-up due at **11:00 on Day 5**. The phone call ended at 09:15, but the request is still **In progress**. This lesson turns the [Part 09 data model](./09-dataverse-data-modeling.md#start-here) into the screens Casey uses to do that job.

**Build:** [create the app](./10-model-driven-application-configuration.md#step-2-create-the-app-inside-the-project-solution), [design the request form](./10-model-driven-application-configuration.md#step-3-design-a-clear-main-request-form), [configure the views](./10-model-driven-application-configuration.md#step-5-configure-public-views-and-verify-their-filters), then [test the published experience](./10-model-driven-application-configuration.md#step-7-save-publish-and-test-the-actual-app-experience).

**Practice:** open the separate [Model-driven app scenarios](#/learn/dynamics-365-crm/model-driven-application-configuration/scenarios) page. Each problem gives you the facts, an answer, why it works, and what to verify.

**What we actually built:** **Learning Service Requests 933461** is a published model-driven training app in **TEST ENV**, in the **Pages Part 07 Table Examples** solution. It uses the existing **P07 Lab Service Request** table. The screenshots show its designer and its [published request grid and Main form](./10-model-driven-application-configuration.md#what-the-published-training-app-shows). This is not the Northstar implementation: SR-001 and SR-002 are fictional, and no records were created for the screenshots.

**Read-only walkthrough:** use the screenshots to follow the build, or open the published training app if you already have access. Mark any practice you did not perform **Not run**.

**Approved hands-on practice:** confirm the [Part 08 project solution](./08-solutions-and-customization-foundations.md#step-8-complete-the-solution-foundation-record), the verified Part 09 schema, and permission to configure, publish and use synthetic records. If approval or a dependency is missing, mark that work **Blocked**. If the app is available but runtime roles are not ready, leave ordinary-user testing **Pending** for Part 11.

**How to read the visuals:** a **Power Apps training capture** shows real UI. A **Northstar illustration** shows the proposed design or expected sample results. Select a screenshot to zoom or use **Read the labels** below it.

## Step 1 - Define the app's users and acceptance checks

| Persona | Task | Acceptance check |
|---|---|---|
| Casey, support agent | Find and work on an open request. | From **Requests → Open Requests**, open SR-001. The intended Main form shows Contoso, Casey, In progress, and the 11:00 follow-up. |
| Support lead | Find open work and identify what's due first. | With access to both sample rows, the lead sees two open requests but only SR-001 due by the example cutoff. |
| Restricted tester | Use the app within assigned access. | An app user can open an allowed row; a known row outside that user's approved effective access is unavailable. A filtered view alone is not evidence of denial. |

Build the **Requests page, one Main form, and one public view first**. Add other pages, forms, and reporting only after the first path works. Record missing columns, relationships, or permissions instead of designing around assumptions.

**Expected result:** a short app brief and measurable user tasks tied to the approved data model.

**Microsoft Learn:** [Model-driven app overview](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/model-driven-app-overview); [Create an app and prerequisites](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-model-driven-app).

## Step 2 - Create the app inside the project solution

1. Open the Part 08 unmanaged project solution in the approved environment.
2. Select **New > App > Model-driven app** in the available maker experience.
3. Enter the approved name, such as Learning Service Requests, and a useful description, then select **Create**.
4. Use **Add page > Dataverse table** for the relevant tables and review the navigation order.
5. In **Pages**, put **Requests** first in the **Customer work** group. Use the **Service** area if you configure areas; a single-area app doesn't need an area switcher. Keep the page label **Requests** even though the Dataverse table is **Service Request**. Review whether each page should appear in navigation.
6. Save the definition, then verify the app is listed under **Apps** in the intended solution. This does not publish the app.

### From the solution to the app designer

```screenshot-callouts
image: ../images/part10-maker-model-driven-entry.png
title: Start a model-driven app
caption: Power Apps training capture. The open menus show where we started the training app from inside the solution.
callouts:
  - y: 33
    title: New
    detail: Start from the approved solution's New menu.
  - y: 147
    title: App
    detail: Open the App submenu to choose the app type.
  - y: 200
    title: Model-driven app
    detail: Choose this type to build on Dataverse tables.
```

```screenshot-callouts
image: ../images/part10-maker-designer-navigation.png
title: Check the added table page
caption: Power Apps training capture. The Pages pane shows the real training table under New Group after Add page. The Northstar guide proposes Customer work as the group name; it was not used here.
callouts:
  - y: 32
    title: Add page
    detail: Choose Dataverse table and select the intended table.
  - y: 351
    title: Navigation group
    detail: New Group contains the page that appears in the running app.
  - y: 406
    title: View entry
    detail: Select the table's view entry to configure the list experience.
  - y: 459
    title: Form entry
    detail: The nested form entry controls which forms the app can use.
```

| Page | Purpose | Access/design consideration |
|---|---|---|
| Requests | Primary work list for Service Request | Add it first. Opening a row in this table page uses a form for that table. |
| Accounts | Customer organizations | Add for the Contoso related-requests walkthrough if approved. |
| Contacts | Customer people | Add a navigation entry only if users need a standalone list. |
| Request Categories | Reference information | Leave out of navigation for the basic build; verify the Category lookup separately. |

![The Requests page opens the Open Requests view. Selecting SR-001 opens its Support Request Main form.](../images/part10-model-driven-app-path.svg)\
*Northstar teaching diagram, not a maker portal screenshot. Page = where you go, view = which rows you see, form = how you work with the selected row.*

**App navigation is not data security.** Adding a page does not grant access, and hiding an entry does not revoke it. See the [navigation scenario](#/learn/dynamics-365-crm/model-driven-application-configuration/scenarios#scenario-1-find-a-request-without-adding-another-page).

**Expected result:** a saved app definition with the intended table pages and understandable navigation.

**Microsoft Learn:** [Create a solution-contained model-driven app](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-model-driven-app); [App navigation](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/app-navigation).

## Step 3 - Design a clear main request form

Open **Service Request → Forms** under **Data experiences** and add a dedicated **Main** form called **Support Request**. Leave unrelated forms alone. Start with a short **Summary** tab; put fields people need to find and triage a request above optional work details.

| Form area | Example information | What to verify |
|---|---|---|
| Summary → Request | Request Title, External Request Number, Customer, Contact, Category, Priority | Include all required inputs. Customer uses the Account-only lookup. |
| Summary → Next action | Follow-up Time, Owner, Status Reason | Show who acts next, by when, and what state the work is in. Verify the viewer's local time display. |
| Details → Work information | Description, Number of Devices, On-site Visit Needed, Estimated Cost | Use the agreed types and labels. A blank cost is not zero. |
| Details → Related context | Customer Summary or timeline, if supported and approved | Useful context, not a copy of customer fields or a substitute for checking record access. |

![Support Request form build: Summary handles triage fields, Details handles work fields, and checks confirm required inputs and local follow-up time behavior.](../images/part10-form-layout-check.svg)\
*Practical form checklist for this lesson. Use it while arranging sections and validating behavior.*

1. Set the form name and place fields using the designer's **Table columns** pane. Check labels, tab order and how the sections stack at a narrow width.
2. Save and publish the approved form. In the **app designer → Pages → Service Request form**, check **Manage forms** or the **In this app** list. Add **Support Request** if it isn't included.
3. If the app has more than one Main form, check whether each is active and available to the intended roles, then check **Form order** and the fallback. A user may also return to a previously selected form. Reopen the same SR-001 as that user and note the form name that actually opens.

### Which Main form is included?

```screenshot-callouts
image: ../images/part10-maker-form-inclusion.png
title: Find the included Main form
caption: Power Apps training capture. The real app includes the training table's Information Main form. It is not the proposed Northstar Support Request form.
callouts:
  - y: 108
    title: In this app
    detail: Check the selected table's form list here, not just the solution list.
  - y: 219
    title: Information Main form
    detail: Check the name and form type, then confirm what actually opens.
```

A hidden or read-only control changes how this form behaves, not what someone can do through another entry point. See [form roles, order and fallback](#/learn/dynamics-365-crm/application-components/forms#form-settings-security-order-and-fallback). Conditional behavior is covered in [Part 12 — Business rules and validation](./12-business-rules-and-validation.md).

**Expected result:** a usable main form that presents the intended data and permits the required approved inputs.

**Microsoft Learn:** [Create/design forms](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-design-forms); [Design productive forms](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/design-productive-forms).

## Step 4 - Add quick and related experiences only when useful

| Experience | Appropriate purpose | Boundary |
|---|---|---|
| Quick Create | Capture a new Service Request with just the essentials. | Enable Quick Create for the table where supported, include the table in the app, and configure the **New Request** Quick Create form. Include the required inputs or verified defaults. Test the actual entry point you'll use. |
| Quick View | See the selected Account's approved details without leaving the request. | Create/publish **Customer Summary** on Account. Add a Quick View component to Support Request, choose the **Customer** lookup and select that Account Quick View form. It displays related data, not editable request fields. |
| Subgrid | From Contoso's Account, see its open requests. | On an approved dedicated Account form, set **Show related records**, select **Service Request (Customer)** or the actual equivalent relationship, and set **Default view = Open Requests**. |
| Timeline | Read call history where activities are supported. | Use the timeline on the request form, with appropriate activity/note settings and privileges. A related call can be completed while its request stays In progress. Do not send communications for the lab. |

The Account subgrid combines **the current Account's relationship** and **the view's filter**. The Requests page uses the view without that Account constraint. For labeled Power Apps examples outside this training app, see [Quick Create](#/learn/dynamics-365-crm/application-components/forms#quick-create-example), [Quick View](#/learn/dynamics-365-crm/application-components/forms#quick-view-example), [subgrid settings](#/learn/dynamics-365-crm/application-components/forms#subgrid-on-a-form), and [timeline](#/learn/dynamics-365-crm/application-components/timeline#read-the-history). Do not edit a shared Account form simply because it was added to an unmanaged solution.

![Subgrid settings example: Show related records + Service Request via Customer + Open Requests default view.](../images/part07-subgrid-settings-example.svg)\
*Practical subgrid settings example reused from Part 07.*

**Expected result:** justified quick/related experiences with verified data and permissions, or clearly deferred unnecessary features.

**Microsoft Learn:** [Quick-create forms](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-edit-quick-create-forms); [Quick-view forms](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-edit-quick-view-forms); [Configure subgrids](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/form-designer-add-configure-subgrid); [Configure timeline](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/set-up-timeline-control).

## Step 5 - Configure public views and verify their filters

| Public view | Filter | Expected with the scenario fixtures and access to both rows |
|---|---|---|
| Open Requests | **Status = Active** for this model. New and In progress are active Status Reasons. | **SR-001 and SR-002**. Check the business meaning of Active on other tables before reusing this filter. |
| My Active Requests | **Status = Active AND Owner = Current User** | **SR-001** for Casey if SR-002 is team-owned. A member of an owner team is not the owner of that team's rows. |
| Follow-ups Due | **Status = Active AND Follow-up Time contains data AND Follow-up Time ≤ Day 5, 11:00** | **SR-001** only. This is a fixed exercise cutoff, not a production relative-time filter. |

![Open Requests returns two rows, while My Active Requests and Follow-ups Due each return one row for different reasons.](../images/part10-view-vs-dashboard-counts.svg)\
*Northstar illustration of expected results. Compare it with the [real view selector in the training app](#/learn/dynamics-365-crm/model-driven-application-configuration/scenarios#scenario-5-explain-why-the-views-return-different-rows).*

1. Open **Service Request → Views → New view**. Start with **Open Requests**. Add **External Request Number**, **Request Title**, **Customer**, **Status Reason**, **Priority**, **Owner** and **Follow-up Time**. Give the title enough width and use clear labels.
2. Set the filter. On **Follow-ups Due**, sort by **Follow-up Time** ascending, then **External Request Number** for ties. Use an actual test date and the team's time zone. If the view editor only offers a calendar-date comparison, don't treat it as an exact 11:00 cutoff: label and test a day-level list, or choose a supported time-precise approach for the actual requirement. Leave SR-002's Follow-up Time blank for this exercise.
3. Save and publish the view. In **app designer → Pages → Requests view → Views**, confirm it is **In this app**. Check which view the user actually starts in: an app/table default and a user's saved preference are not the same thing.

A **public view** is a shared list definition; a **personal view** is saved by a user, and a **system view** serves a purpose such as lookup or Quick Find. None grants permissions to rows. If a filter uses OR, group it correctly: **Owner = Current User AND (Reason = New OR Reason = In progress)** is not **(Owner = Current User AND Reason = New) OR Reason = In progress**.

**Expected result:** verified views that show the expected permitted sample records and do not conceal incorrect access through filtering.

**Microsoft Learn:** [Create/edit views](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-edit-views); [App sharing and data privileges](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/share-model-driven-app).

## Step 6 - Introduce charts, dashboards, and commands

| Component | Northstar configuration | Runtime check |
|---|---|---|
| System chart | **Requests by State**: under **Service Request → Charts**, count request rows by **Status Reason**. Include the chart in the app, and select **Open Requests** as the grid view when testing. | One **In progress** and one **New** when both rows are readable. The chart name says “State,” but grouping uses **Status Reason**, not the built-in Status column. |
| Standard dashboard | In the solution, use **New → Dashboard** and choose a standard two-column layout where available. Name it **Support Overview**. Add a chart tile using Open Requests + Requests by State, and a list tile using Follow-ups Due. Include the dashboard in the app. | **2** in the open-work chart versus **1** in the due list. Each tile uses its own view. |
| Command bar | Keep the built-in commands for this build. Check **New** on the grid and **Save** on the Main form. | Note the surface and affected rows: the open form is one row; a grid command may depend on selection. Availability is not a replacement for permissions. |

![Dashboard check: chart tile uses Open Requests (2 rows) while due list uses Follow-ups Due (1 row). Commands are verified on the surface where they run.](../images/part10-dashboard-command-check.svg)\
*Northstar illustration of what to verify. No chart or dashboard was configured in this training app.*

Add the dashboard only if leads need those two questions on one screen. For the labeled designer walkthroughs, see [Charts](#/learn/dynamics-365-crm/application-components/charts), [Dashboards](#/learn/dynamics-365-crm/application-components/dashboards), and [Commands](#/learn/dynamics-365-crm/application-components/commands). Don't introduce a custom command action to prove that the app can save a request.

**Expected result:** useful, accurate visualization and understood command behavior, without unnecessary dashboards or unapproved actions.

**Microsoft Learn:** [Create/edit system charts](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-edit-system-chart); [Dashboards](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-edit-dashboards); [Command designer concepts](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/command-designer-overview).

## Step 7 - Save, publish, and test the actual app experience

1. **Save** the approved component drafts. **Publish** the forms, views, and other selected components using their supported actions. Save and publish the app so it references the intended components. Do not substitute environment-wide **Publish all** without separate approval.
2. Select **Play** or open the published app from its app entry. Confirm the environment and app before diagnosing a missing form or view.
3. Run the checks below as each approved persona. App sharing alone doesn't grant table or row access. If all you have is a maker preview, record it as that, not as an ordinary-user pass.

```screenshot-callouts
image: ../images/part10-maker-designer-commands.png
title: Find the designer controls
caption: Power Apps training capture of the designer toolbar, not the command bar inside the running app.
callouts:
  - y: 31
    title: Save, Publish and Play
    detail: After the speech bubble, find Save, Save and Publish, then Play.
```

### What the published training app shows

The embedded designer preview did not load, but the **published app opened in a separate signed-in tab**. These screenshots come from that running app, not the preview.

```screenshot-callouts
image: ../images/part10-runtime-requests.png
title: Open the published grid
caption: Power Apps training capture from Learning Service Requests 933461. The Active P07 Lab Service Requests view shows zero rows. The crop excludes the signed-in account header.
callouts:
  - y: 44
    title: Grid command bar
    detail: New starts a request from the current table page.
  - y: 134
    title: Current view
    detail: The view title shows which list is open.
  - y: 312
    title: Table page in navigation
    detail: The highlighted entry is the published table page.
  - y: 1000
    title: Rows shown
    detail: The active view returned zero rows for this signed-in user.
```

```screenshot-callouts
image: ../images/part10-runtime-main-form.png
title: Open a new request form
caption: Power Apps training capture. New on the grid opened a blank Main form, not Quick Create. We returned without saving a record.
callouts:
  - y: 45
    title: Form commands
    detail: Save and Save & Close apply to the request on this form.
  - y: 148
    title: New request
    detail: The heading identifies a new row, not an existing request.
  - y: 356
    title: Required Request Title
    detail: The asterisk marks a required input. No save test was run.
```

**Observed in TEST ENV:** the signed-in maker could open the page, see its active view, open the view selector, and open the new-record Main form. Northstar fixture outcomes and ordinary-user access were **Not run**.

### Test your Northstar build

| User test | Expected evidence |
|---|---|
| Open SR-001 | From Open Requests, open Support Request. Contoso, In progress, and Follow-up Time match the fixture. |
| Save a valid change | Use a separate synthetic test row and reopen it. Confirm the same row ID and saved value. Don't overwrite the story fixtures. |
| Try to save without a title | Record whether the required input is identified and the save blocked on that form. Test other entry points separately if relevant. |
| Check a permitted and a denied record | As the intended user, test allowed access and a known denied row. Record which privilege/access condition was verified; don't broaden the role to pass. |
| Use the keyboard and a narrow layout | Navigate to Requests, change the view, open a row, reach required fields and read errors. Test an actual supported mobile client separately if required. |

![Runtime loop: save, publish, open the app, run persona checks, record evidence, then fix or carry pending access to Part 11.](../images/part10-runtime-test-loop.svg)\
*Practical runtime validation loop for every release candidate.*

Use the [published app and access scenarios](#/learn/dynamics-365-crm/model-driven-application-configuration/scenarios#scenario-7-the-maker-can-open-it-but-casey-cannot) for a diagnostic sequence before changing security settings.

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

## Questions and answers

#### Is a view a page?

No. **Requests** is the navigation page, **Open Requests** chooses its list, and **Support Request** is the Main form for the row you open.

#### Why can a form exist but not open in this app?

The form must be published and available in the app. Main form eligibility, order, fallback, and a remembered selection can affect what opens. Check data privileges separately.

#### Do I need a dashboard before the app is useful?

No. First prove users can find and work on their requests. Add a dashboard if it answers a question they otherwise have to work to find.

## Official references for this part

- [Model-driven app overview](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/model-driven-app-overview)
- [Create, publish, and run an app](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-model-driven-app)
- [App navigation](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/app-navigation)
- [Add and remove forms, views, and charts in the app designer](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-add-remove-forms-views-dashboards)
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

**Readiness check:** work through the [scenario answers](#/learn/dynamics-365-crm/model-driven-application-configuration/scenarios) and separate expected results from observed tests. Continue to [Part 11 — Security and administration](./11-security-and-administration.md#start-here) to verify access for real personas.
