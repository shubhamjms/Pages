---
title: Model-driven app scenarios
summary: Eight Northstar problems with worked answers, configuration choices, and runtime verification steps.
updated: "2026-12-11"
---

## Start with the Northstar fixtures

Read each problem and choose a component or a diagnostic step before reading the answer. Use the [Part 10 build guide](#/learn/dynamics-365-crm/model-driven-application-configuration#start-here) for the maker steps. The Northstar results here are **expected, not observed in a running Northstar app**. The screenshots are labeled as coming from either our training app or Microsoft Learn. Neither shows Northstar data.

| Request | Customer / contact | Owner | Status / Status Reason | Follow-up Time |
|---|---|---|---|---|
| **SR-001** · Laptop Wi-Fi issue | Contoso Ltd / Alex Taylor | Casey | Active / In progress | Day 5, 11:00, team time |
| **SR-002** · Delivery follow-up | Contoso Ltd / blank for the exercise | Dispatch owner team for these exercises | Active / New | Blank for the exercise |

On SR-001, Casey completed a call at **09:15**. The outstanding task is to get non-sensitive error details by **11:00**, not to close the request. Assume both rows are readable when comparing view or dashboard results unless the scenario says otherwise. Extra rows mentioned in a verification step are separate, fictional test cases.

![Scenario map: navigation, form selection, quick create, related records, view filters, dashboard totals, access diagnostics, and timeline state checks.](../../images/part10-scenario-map.svg)\
*Practical image index for the scenario page. Each scenario below follows Problem -> Answer -> Why -> Verify.*

## Scenario 1 - Find a request without adding another page

**Problem:** Casey wants to open SR-001 from the navigation. A teammate proposes a new menu entry for SR-001 and another for SR-002.

**Answer:** Add one **Service Request** table page named **Requests** under **Customer work**. Make **Open Requests** available for that page. Casey selects the view and opens **SR-001** in the **Support Request** Main form.

**Why:** The page takes you to a table experience, the view selects and organizes rows, and the form works with one row. A menu entry per request would duplicate navigation, not model the work.

**Verify:** From Requests, open both rows in turn. The same page and form design can serve both, but each form load shows its own request number, title and row identity. See [Create the app and navigation](#/learn/dynamics-365-crm/model-driven-application-configuration#step-2-create-the-app-inside-the-project-solution).

**See it in Power Apps:** in the training app below, the highlighted entry on the left is the **table page**. The Active view title above the grid is the **list**. Compare this with the [Pages pane in the app designer](#/learn/dynamics-365-crm/model-driven-application-configuration#from-the-solution-to-the-app-designer).

```screenshot-callouts
image: ../../images/part10-runtime-requests.png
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

## Scenario 2 - The old Main form still opens

**Problem:** The maker can see **Support Request** in the Forms list. Casey opens SR-001 in the published app and gets the **General Request** Main form, where Follow-up Time is hard to find.

**Answer:** Check the published app first. Confirm **Support Request** is an active, published Main form and is **In this app**. Check Casey's form eligibility and the form selector. If both Main forms are allowed, compare **Form order** and Casey's last selection. Keep **General Request** as the fallback for the appropriate users rather than removing it to force a result.

**Why:** Saving a form doesn't make it available in the published app. If it *is* available, an eligible remembered selection can explain why two users see different layouts. Form access doesn't grant permission to the Service Request row.

**Verify:** Open the same SR-001 as Casey and record the actual form name and whether **Follow-up Time** is visible. Check an intended fallback persona separately. If Casey can't open the record at all, start with [Scenario 7](#/learn/dynamics-365-crm/model-driven-application-configuration/scenarios#scenario-7-the-maker-can-open-it-but-casey-cannot).

**See it in Power Apps:** in the app designer, select the table's form entry under **Pages**. Check **In this app** before troubleshooting which layout the user sees.

```screenshot-callouts
image: ../../images/part10-maker-form-inclusion.png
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

## Scenario 3 - Capture quickly without losing required data

**Problem:** The service desk needs a short form to log a request during a call. A draft contains only Request Title and Description, so the Account and category aren't captured.

**Answer:** Use a **New Request** Quick Create form if the table and entry point support it. Include **Request Title**, **External Request Number**, **Customer**, **Category**, and **Priority** unless an agreed Priority default is verified on that path. Keep optional details on the Main form. Enable the table's Quick Create setting where supported, publish the form, and include the table in the app.

**Why:** Quick Create reduces layout, not data requirements. A User Local follow-up may be left for later, but a request without its required Customer breaks the related views and rollup. The **Customer** field selects an Account row, not a text label.

**See it in Power Apps:** this Account example shows where required fields appear in a Quick Create panel. Use that same check for **New Request**. Compare it with the [blank Main form opened by New in the training app](#/learn/dynamics-365-crm/model-driven-application-configuration#what-the-published-training-app-shows).

```screenshot-callouts
image: ../../images/part07-learn-quick-create.png
title: Quick Create panel
caption: Microsoft Learn screenshot showing the Quick Create layout for Account, not a Main form for an existing row.
learnSource: https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-edit-quick-create-forms
callouts:
  - y: 33
    title: New record
    detail: This panel creates one row without leaving the current screen.
  - y: 209
    title: Required field
    detail: Account Name has an asterisk. Include inputs needed to save.
  - y: 737
    title: Grouped inputs
    detail: Sections group fields. Keep this layout shorter than the Main form.
  - y: 1164
    title: Save and Close or Cancel
    detail: Save and Close creates the row. Cancel leaves without saving.
```

**Verify:** With approved synthetic data, check what actually opens from the intended create command. Try a missing Customer, then a valid separate test row with a unique number. Reopen the saved row on its Main form and confirm the lookups and Priority. Don't assume every **New** button uses Quick Create.

## Scenario 4 - Show the Account and its related requests

**Problem:** On SR-001, Casey needs to see Contoso's summary. From Contoso's Account, the lead needs a list of its open requests, not every open request in the system.

**Answer:** On **Support Request**, use **Customer Summary**, a Quick View form from Account tied to the **Customer** lookup. On the dedicated **Account** Main form, add a subgrid with **Show related records**, **Service Request via Customer**, and **Default view = Open Requests**.

**Why:** Quick View goes from the request to one parent and displays its fields. The subgrid goes the other way: it starts with requests linked to the current Account, then applies the view. Neither copies the Account's fields into Service Request.

**See it in Power Apps:** the designer below uses **Primary Contact** on Account and displays **Contact Quick Form**. For Northstar, choose **Customer** on Service Request and display the Account's **Customer Summary**. Configure the [Account subgrid](#/learn/dynamics-365-crm/application-components/forms#subgrid-on-a-form) separately.

```screenshot-callouts
image: ../../images/part07-learn-quick-view.png
title: Configure a Quick View
caption: Microsoft Learn maker screenshot. This dialog is opened when adding a Quick View control to a Main form.
learnSource: https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-edit-quick-view-forms#add-a-quick-view-control-to-a-main-form
railSide: right
callouts:
  - y: 100
    title: "Lookup: Primary Contact"
    detail: The lookup on the Main form points to the related record.
  - y: 172
    title: Contact Quick Form
    detail: Use this layout to show fields from the selected Contact.
```

**Verify:** On SR-001, confirm the summary is for Contoso, not Alex or the owner. Open Contoso's related list and expect **SR-001 and SR-002**. An active request for a different Account may appear in the global Open Requests view but must not appear in Contoso's subgrid.

## Scenario 5 - Explain why the views return different rows

**Problem:** Casey can read both requests. **Open Requests** shows two rows, **My Active Requests** shows one, and **Follow-ups Due** also shows one. A teammate says the two one-row lists must use the same filter.

**Answer:** The lists coincide for these fixtures, but they answer different questions:

| View | Include SR-001? | Include SR-002? | Reason |
|---|---|---|---|
| Open Requests | Yes | Yes | Both have **Status = Active**. |
| My Active Requests | Yes | No | Casey owns SR-001. The Dispatch team owns SR-002; team access and individual ownership are different. |
| Follow-ups Due | Yes | No | SR-001 is due at the cutoff; SR-002 has no Follow-up Time. |

**Why:** The owner filter is independent of the deadline filter. A team-owned request with a populated overdue deadline can appear in **Follow-ups Due** without appearing in **My Active Requests**.

```screenshot-callouts
image: ../../images/part10-runtime-view-picker.png
title: Switch lists in the live app
caption: Power Apps training capture from the published app. The real view selector shows Active and Inactive training views, not the three fictional Northstar views above.
callouts:
  - y: 42
    title: View selector
    detail: Open this menu from the title above the grid.
  - y: 166
    title: Current and default view
    detail: The tick marks the current view. Default is a separate label.
  - y: 222
    title: Another view
    detail: Inactive changes the list on the same table page.
```

**Verify:** Test a deadline exactly at **11:00** and one at **11:01** on the same day. Only the first matches an inclusive 11:00 cutoff. If both appear because the editor only saved a date condition, record that as a day-level view, not a passed time-precise test. A view filter isn't a permission boundary.

## Scenario 6 - Explain two in the chart and one in the dashboard list

**Problem:** **Support Overview** shows **2** on the chart and **1** in the follow-up list. The lead expects both tiles on one dashboard to match.

**Answer:** The chart counts rows from **Open Requests** and groups by **Status Reason**: **In progress = 1**, **New = 1**. The other tile lists rows from **Follow-ups Due**: **SR-001** only.

**Why:** The dashboard brings components together but doesn't give them a common filter. Counting rows by Status Reason is also different from summing devices or counting completed calls. A count of active requests in a chart is not the Account's stored [rollup value](#/learn/dynamics-365-crm/dataverse-data-modeling#rollup-count-open-requests-on-an-account).

**See it in Power Apps:** the designer below shows where a chart tile gets its **View** and **Chart**. For Northstar, the corresponding choices are **Open Requests** and **Requests by State**. Inspect the other tile separately for **Follow-ups Due**.

```screenshot-callouts
image: ../../images/part07-learn-dashboard-designer.png
title: Set up a chart tile
caption: Microsoft Learn maker screenshot of Add Component for a standard dashboard. For a list tile, choose a table and view rather than a chart.
learnSource: https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-edit-dashboards#create-a-new-standard-dashboard
callouts:
  - y: 237
    title: Record Type
    detail: Select the table, here Account.
  - y: 309
    title: View
    detail: My Active Accounts supplies the rows for this tile.
  - y: 380
    title: Chart
    detail: Accounts by Industry groups and counts the selected rows.
  - y: 508
    title: Chart preview
    detail: The axis shows Count All. The bar is a result, not a setting.
```

**Verify:** For the same user, compare each tile with its own source view and check the chart measure, grouping and extra filters. If Casey completes another call on SR-001 but the request remains Active, that call alone shouldn't lower the open-request count.

## Scenario 7 - The maker can open it but Casey cannot

**Problem:** The maker can open the preview and see SR-001. Casey either can't find the app or can open it but can't read SR-001.

**Answer:** Separate the failure into layers:

1. **Can't find or launch the app:** check the environment, published app, app sharing and applicable licensing for Casey.
2. **App opens but a page or view is missing:** check app inclusion and publication. A missing view alone doesn't show that the user is denied the underlying record.
3. **App opens but SR-001 can't be read:** verify Casey's table privilege and effective row access through roles, ownership, teams or sharing. Check the intended Account lookup separately.

**Why:** A maker may have privileges Casey doesn't. Publishing, hiding a navigation entry, or assigning a form does not repair Dataverse record access.

**Verify:** As the approved non-admin persona, open a known allowed request and check that a known denied request stays unavailable through the app. Record the observed result without changing security just to pass. If an approved user isn't ready, mark this test **Pending** and carry it to [Part 11](#/learn/dynamics-365-crm/security-and-administration#start-here).

## Scenario 8 - A completed call is not a resolved request

**Problem:** At 09:15 Casey used a timeline command to finish the phone call. Someone expects SR-001 to disappear from Open Requests immediately.

**Answer:** Leave **SR-001 In progress** while details are outstanding. The timeline's completion command affected the **Phone Call** row. Closing the Service Request would be a different action on a different row, governed by the agreed work process.

**Why:** The timeline shows related activities; it doesn't make their status the request's status. Where you select a command matters: a form targets its current row, while a grid command may depend on selected rows.

**See it in Power Apps:** the **Active** badge below belongs to the **Phone Call** card, not to the Account open on the form. In Northstar, look for **Completed** on Casey's call card and **In progress** on the request itself.

```screenshot-callouts
image: ../../images/part07-learn-timeline.png
title: Read a timeline in the app
caption: Microsoft Learn screenshot from Customer Service Hub. The red box marks the timeline on an Account form. The Contacts list to its right is a separate subgrid.
learnSource: https://learn.microsoft.com/en-us/power-apps/user/add-activities
callouts:
  - y: 82
    title: Open record
    detail: Check which record is open before reading its history.
  - y: 203
    title: Timeline controls
    detail: Search and filter narrow the list. Plus starts a new entry.
  - y: 235
    title: Quick note entry
    detail: The text box and paperclip belong to the note, not the Account fields.
  - y: 286
    title: Activity card
    detail: Read the type, subject and status. Expand it for more details.
  - y: 533
    title: Note card
    detail: A note can appear alongside activities but is not a task or call.
```

**Verify:** Reopen SR-001 and compare the two records: completed call at **09:15**, request **In progress**, and follow-up **11:00**. Expect SR-001 to remain in Open Requests. Don't add automation that closes requests on call completion just to make this test pass.

## Record what you verified

For each scenario, record the **persona**, **app and component**, **expected result**, **actual result**, and **status**. Example: “Casey / Open Requests / SR-001 and SR-002 are visible if granted access to both / no runtime test performed / Not run.” A paper answer is not a publish, a data change, or a passed user test.

[Return to the Part 10 build guide](#/learn/dynamics-365-crm/model-driven-application-configuration#start-here) or use the common **Contents** menu to reopen a scenario.
