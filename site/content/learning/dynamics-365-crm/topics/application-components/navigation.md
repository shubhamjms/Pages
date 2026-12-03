---
title: Navigation
summary: "Find pages in a running model-driven app and connect them to the maker's navigation tree."
updated: "2026-12-03"
---

## What it is

**Navigation gets you to the right page.** It does not change your environment, create a table, or grant access to data. Use it when you need to move between work areas, lists, dashboards or other pages in one app.

| Label | Meaning | Example |
|---|---|---|
| **Area** | A top-level collection of work | Service |
| **Group** | A heading that organizes links | Customer work |
| **Subarea / page** | A destination you select | Requests |

## What users see

![Numbered Microsoft Learn Asset Checkout app with the navigation expanded beside a Products list.](../../images/part07-learn-navigation-user.png)\
*Microsoft Learn user view. **1** app name; **2** expand or collapse navigation; **3** Recent; **4** Pinned; **5** page links; **6** expand or collapse the group. Used with permission from Microsoft. [Source](https://learn.microsoft.com/en-us/power-apps/user/navigation#move-between-pages-and-rows) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).*

Verify the app name and environment first. Open navigation, choose an area if the app has an area switcher, then select the page. Home, Recent and Pinned are shortcuts and may be hidden by the app. A page missing from the sidebar does not prove that the underlying table is missing.

## What makers configure

At [make.powerapps.com](https://make.powerapps.com), choose the environment, then inspect **Apps → model-driven app → Edit → Pages → Navigation**. You can also reach the app from its solution.

![Numbered Microsoft Learn app designer showing a Pages tree, app preview and selected table form properties.](../../images/part07-learn-navigation-maker.png)\
*Microsoft Learn maker view. **1** command bar; **2** app preview; **3** page tree; **4** selected page properties. **5–7** adjust the preview, not the deployed app. Used with permission from Microsoft. [Source](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/app-designer-overview) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).*

The maker chooses the page type and destination, label, order and group. **Navigation → … → Settings** controls Home, Recent, Pinned, collapsible groups and multiple areas where supported. The **All other pages** list shows components such as forms and views; not every component is a sidebar link. Preview is a layout check, not proof of what another user can open.

## Example

### Worked settings example

In Northstar's fictional app, Casey chooses **Service → Customer work → Requests**. That opens a grid. Choosing the Requests page does not choose an individual request; the next action is to find SR-001 in a [view](#/learn/dynamics-365-crm/application-components/views).

**App navigation settings:** use **Service** as the area if multiple areas are enabled, **Customer work** as the group, and **Requests** as the label for a table page targeting **Service Request**. Putting it above another page changes the menu order. Renaming that link does not rename the Dataverse table.

```mermaid
---
config:
  theme: neutral
  htmlLabels: false
---
flowchart LR
    accTitle: Northstar navigation setup
    accDescr: The Service area contains the Customer work group. Its Requests page opens the Service Request table list.
    AREA["Area: Service"] --> GROUP["Group: Customer work"] --> PAGE["Requests: Service Request table list"]
```

## Questions and answers

#### If a page is absent, should I add it?

No. First confirm the app, environment and your access. A maker can compare the published navigation with the intended design.

#### Does moving a link move data?

No. Navigation changes the route to a page, not the stored records.

## References

- [Navigation in the running app](https://learn.microsoft.com/en-us/power-apps/user/navigation)
- [App designer and navigation settings](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/app-designer-overview#navigation-pane-options)
