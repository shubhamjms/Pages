---
title: 03 - Types of Apps
summary: "Model-driven apps, canvas apps and Power Pages: what each does and how to choose."
type: chapter
level: beginner
updated: "2026-12-02"
draft: false
legacyAnchors:
  start-here-3: start-here
  step-1-start-with-the-person-and-the-task: choose-by-the-job
  step-2-understand-model-driven-apps: model-driven-apps
  step-3-understand-canvas-apps: canvas-apps
  step-4-understand-power-pages-websites: power-pages-websites
  step-5-compare-the-three-approaches: compare-the-interfaces
  step-6-follow-one-customer-request-through-different-experiences: follow-one-customer-request
  step-7-choose-the-simplest-experience-and-avoid-mistakes: questions-and-answers
  step-8-complete-the-app-type-decision-exercise: quick-check
  official-references-for-this-part-3: official-references-for-this-part
---

## Start here

An **app** gives people screens to work with data. **UI** means those screens and their controls.

Here we compare two low-code Power Apps approaches and a separate website product. They are choices, not a checklist: you may only need one.

### Choose by the job

Begin with the job, not the product name. Work out **who is using it, what they need to do, where the data lives and which records they may access**.

A phone or an external user alone does not decide the app type. The task and the allowed access matter more.

### Model-driven apps

**System-led UI.** You start with a screen structure provided by the platform, rather than drawing every screen yourself.

- The platform provides navigation, forms and record lists.
- You choose the fields on forms and the columns in views using supported options.
- Dataverse is required. This approach suits work with many related records.

A **form** shows one record. A **view** lists several records.

> **UI control:** Configure the platform's layout and components. It is not locked, but it is less free-form than a canvas app.

### Canvas apps

**Custom UI.** You design the screen around the task: where controls sit, what they show and how people move between screens.

- Use Power Fx formulas for button actions, validation and behaviour.
- Connect to Dataverse or other supported data sources.
- Design and test the layout for the devices people will use.

> **UI control:** Build a tailored screen. Its data still lives in a connected source, not permanently inside the screen.

### Power Pages websites

**A website.** People open pages in their browser to read or submit business information.

- Build website pages, navigation and forms.
- Configure sign-in and which Dataverse records each person may access.
- A website link alone does not grant access to every record.

> **UI control:** Design website pages with their own access rules. This is a separate website product, not a model-driven app made public.

## Example - one customer request

**Our story:** Alex at Contoso asks Northstar for help with a laptop's Wi-Fi. Casey owns request **SR-001**, which is still **In progress**.

These are possible designs, not apps we have created. The diagrams use our fictional story.

```mermaid
---
config:
  theme: neutral
  themeVariables: {primaryColor: "#f4f5f4", primaryBorderColor: "#a4aca7", lineColor: "#66706a"}
  htmlLabels: false
  flowchart: {nodeSpacing: 18, rankSpacing: 24, padding: 10}
---
flowchart TD
    accTitle: Two low-code app choices and a website product
    accDescr: Within Power Platform, this lesson compares model-driven and canvas Power Apps with the separate Power Pages website product.
    PLATFORM["Power Platform"] --> APPS["Power Apps"]
    PLATFORM --> PAGES["Power Pages: website"]
    APPS --> MODEL["Model-driven"]
    APPS --> CANVAS["Canvas"]
```

### Compare the interfaces

Choose a UI example. These unmodified **Microsoft Learn screenshots show Microsoft's sample data**, not Contoso or a live app.

```app-types
options:
  - id: model-driven
    image: ../images/part03-learn-model-driven.png
    width: 2736
    height: 1615
    source: https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/model-driven-app-overview
    alt: "Microsoft Learn model-driven app screenshot: Innovation Challenge navigation, dashboards and related records."
    summary: "System-led UI. Configure supported forms, views and components."
  - id: canvas
    image: ../images/part03-learn-canvas.png
    width: 846
    height: 515
    source: https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/preview-app
    alt: "Microsoft Learn canvas app preview screenshot: a custom hotel housekeeping task screen and the preview device picker."
    summary: "Custom UI. Choose the screen layout, controls and behaviour."
  - id: power-pages
    image: ../images/part03-learn-power-pages.png
    width: 3117
    height: 1327
    source: https://learn.microsoft.com/en-us/power-pages/getting-started/tutorial-display-data-securely
    alt: "Microsoft Learn Power Pages website screenshot: an Applications list filtered to the signed-in sample contact."
    summary: "A website. Design pages and configure site/record access."
```

### Follow one customer request

**Model-driven: Casey manages the request.**

Casey checks its history and records the next action using forms and views.

```mermaid
---
config:
  theme: neutral
  themeVariables: {primaryColor: "#f4f5f4", primaryBorderColor: "#a4aca7", lineColor: "#66706a"}
  htmlLabels: false
  flowchart: {nodeSpacing: 18, rankSpacing: 24, padding: 10}
---
flowchart LR
    accTitle: Casey works with a request through model-driven forms and views
    accDescr: Conceptual example: Casey uses a model-driven app to read or update SR-001 in Dataverse, subject to app and data permissions.
    PERSON["Casey"] --> UI["Forms + views"]
    UI --> DATA["SR-001 in Dataverse"]
```

**Canvas: an optional shorter task screen.**

If useful, Casey could add a note through a custom screen. This example chooses Dataverse as its data source.

```mermaid
---
config:
  theme: neutral
  themeVariables: {primaryColor: "#f4f5f4", primaryBorderColor: "#a4aca7", lineColor: "#66706a"}
  htmlLabels: false
  flowchart: {nodeSpacing: 18, rankSpacing: 24, padding: 10}
---
flowchart LR
    accTitle: A custom canvas screen for Casey's update
    accDescr: An optional canvas app could give Casey a shorter update screen. Dataverse is chosen for this example; canvas apps can also use other supported sources.
    PERSON["Casey"] --> UI["Custom update screen"]
    UI --> DATA["SR-001 in Dataverse"]
```

**Power Pages: Alex uses a customer website.**

Alex could send the requested details. Other customers' records remain unavailable in this configured example.

```mermaid
---
config:
  theme: neutral
  themeVariables: {primaryColor: "#f4f5f4", primaryBorderColor: "#a4aca7", lineColor: "#66706a"}
  htmlLabels: false
  flowchart: {nodeSpacing: 18, rankSpacing: 24, padding: 10}
---
flowchart LR
    accTitle: Alex accesses only permitted request information through a website
    accDescr: In this configured example, Alex signs in to a Power Pages website. Web roles and table permissions restrict which request records Alex can access.
    PERSON["Alex"] --> SITE["Customer website"]
    SITE --> DATA["Alex's allowed records"]
```

**Same record does not mean the same access.**

When deliberately connected, these experiences can use the same request without copying the customer.

```mermaid
---
config:
  theme: neutral
  themeVariables: {primaryColor: "#f4f5f4", primaryBorderColor: "#a4aca7", lineColor: "#66706a"}
  htmlLabels: false
  flowchart: {nodeSpacing: 18, rankSpacing: 24, padding: 10}
---
flowchart LR
    accTitle: One request with separately configured staff and customer access
    accDescr: Casey's app and data permissions are configured separately from Alex's website identity, web roles and table permissions. Sharing Dataverse data does not grant identical access.
    DATA["SR-001 in Dataverse"] -->|Staff permissions| STAFF["Casey's work"]
    DATA -->|Website permissions| CUSTOMER["Alex's permitted details"]
```

Plan an **allowed and a denied** record/action test for each experience. Sending details does not prove that the Wi-Fi issue is fixed.

## Questions and answers

#### Can I completely redesign a model-driven app?

Not like a canvas app. Change its forms, views and supported components; advanced extensions come later.

#### Does a model-driven app need Dataverse?

Yes. Model-driven apps are built on Dataverse.

#### Does a canvas app always need Dataverse?

No. It can use other supported data sources, with the right connections and permissions.

#### Is a Power Pages website always public?

No. Configure who can access its pages and data. Anonymous data access needs deliberate approval.

#### Does mobile mean I must choose canvas?

No. Model-driven apps can be mobile too. Check the task and supported device experience.

#### Does an external user always need Power Pages?

No. Licensed guest options may fit. Check identity, data access, licensing and where the app runs.

#### Will hiding a button protect the records?

No. Enforce the actual platform and data-source permissions.

#### Do these experiences give Alex and Casey the same access?

No. Each person and experience needs the correct permissions.

#### Does Alex sending details close SR-001?

No. It remains **In progress** until the issue is resolved and verified.

### Quick check

#### Does Casey's request list automatically need a new canvas app?

No. A model-driven app may already provide the forms and views Casey needs. Build a custom screen only when the task benefits from it.

**Ready to continue:** explain the three choices and why one fits a task. No app/site creation or environment changes are required.

## Official references for this part

**Microsoft Learn:** **Plan the task** - [Plan a Power Apps project](https://learn.microsoft.com/en-us/power-apps/guidance/planning/introduction).

**Microsoft Learn:** **System-led UI** - [Model-driven app overview](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/model-driven-app-overview).

**Microsoft Learn:** **Custom UI** - [Canvas app overview](https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/getting-started); [UI example and preview tools](https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/preview-app).

**Microsoft Learn:** **Websites** - [Power Pages overview](https://learn.microsoft.com/en-us/power-pages/introduction); [table permissions](https://learn.microsoft.com/en-us/power-pages/security/table-permissions); [UI example and secure data filtering](https://learn.microsoft.com/en-us/power-pages/getting-started/tutorial-display-data-securely).

**Microsoft Learn:** **Compare the options** - [Power Apps app types](https://learn.microsoft.com/en-us/power-apps/powerapps-overview).

**Microsoft Learn:** **Related records** - [Dataverse table relationships](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-edit-entity-relationships).

**Microsoft Learn:** **App and data access** - [Canvas app and data sharing](https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/share-app); [Dataverse ownership and role access](https://learn.microsoft.com/en-us/power-platform/admin/wp-security-cds).

**Microsoft Learn:** **Optional advanced reading** - [Code-first Power Apps](https://learn.microsoft.com/en-us/power-apps/developer/code-apps/overview), outside this beginner comparison.
