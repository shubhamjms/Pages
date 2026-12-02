---
title: 02 - Dynamics 365 and Power Platform
summary: See which apps, data and tools work together in one simple customer-request story.
type: chapter
level: beginner
updated: "2026-12-02"
draft: false
legacyAnchors:
  start-here-2: start-here
  step-1-understand-dynamics-365-as-an-application-family: step-1-understand-dynamics-365-as-an-application-family
  step-2-recognize-the-scope-of-this-learning-path: step-2-recognize-the-scope-of-this-learning-path
  step-3-give-each-platform-component-a-clear-responsibility: step-3-give-each-platform-component-a-clear-responsibility
  step-4-connect-the-application-data-and-interface: step-4-connect-the-application-data-and-interface
  step-5-walk-through-one-connected-business-scenario: step-5-walk-through-one-connected-business-scenario
  step-6-distinguish-standard-features-configuration-and-development: step-6-distinguish-standard-features-configuration-and-development
  step-7-recognize-access-and-tool-boundaries: step-7-recognize-access-and-tool-boundaries
  step-8-complete-the-platform-matching-exercise: step-8-complete-the-platform-matching-exercise
  official-references-for-this-part-2: official-references-for-this-part
---

```mermaid
---
config:
  htmlLabels: false
  flowchart: {nodeSpacing: 18, rankSpacing: 24, padding: 10}
---
flowchart LR
    accTitle: Start with the business need, then select suitable tools
    accDescr: Use a suitable business application or build/extend with Power Platform. These are related approaches: a business application may itself be extended.
    NEED["Business need"] --> APP["Use a suitable business app"]
    NEED --> BUILD["Build or extend with Power Platform"]
    APP -. "Can be extended" .-> BUILD
```

**Prerequisites:** Part 01.

**In this lesson:**

- Choose by the business job.
- Give each component a clear responsibility.
- Check access before any future lab.

## Start here

Part 01 explained **why CRM helps**. Now see **which tool does what**, using the same fictional Northstar/Contoso story. No sign-in, installation or code is needed.

## Step 1 - Understand Dynamics 365 as an application family

**Dynamics 365 is a family of business apps, not one app containing everything.**

```mermaid
---
config:
  htmlLabels: false
  flowchart: {nodeSpacing: 18, rankSpacing: 24, padding: 10}
---
flowchart LR
    accTitle: Choose a Dynamics 365 application by the business job
    accDescr: Sales, Customer Service and Field Service serve different customer jobs. Finance and other ERP applications are separate learning tracks.
    D365["Dynamics 365"] --> SALES["Sales: sell"]
    D365 --> SERVICE["Customer Service: support"]
    D365 --> FIELD["Field Service: on-site work"]
    D365 --> ERP["Finance / ERP: separate track"]
```

Apps must be available and licensed; one sign-in does not automatically include every product.

**Try it:** selling and on-site repair: always the same app?

**Worked answer:** no. Choose the app for the business task.

**Expected result:** explain Dynamics 365 as an application family.

**Microsoft Learn:** [Dynamics 365 overview](https://learn.microsoft.com/en-us/dynamics365/get-started/intro-crossapp-index).

## Step 2 - Recognize the scope of this learning path

| This course | Separate paths |
|---|---|
| CRM/customer-engagement apps + Dataverse + Power Platform | Finance, supply chain, commerce, HR and Business Central |

Other application and AI branches are optional. **Not every Dynamics app stores data or supports development in the same way.**

**Try it:** does finance implementation belong in this core CRM track?

**Worked answer:** no: use its separate business-operations path.

**Expected result:** recognize the boundary of this learning path.

**Microsoft Learn:** [Dynamics developer tracks](https://learn.microsoft.com/en-us/dynamics365/get-started/developers).

## Step 3 - Give each platform component a clear responsibility

**Power Platform is a toolkit. Give each tool a job.**

![Power Apps provides app screens, Power Automate automation, Power BI analytics, Power Pages websites and Copilot Studio agents. Dataverse provides shared data and security for this CRM example.](../images/part02-platform-map.svg)

*Uses supplied Microsoft product icons; an original teaching layout, not product screens. Copilot Studio is shown as text.*

Use only what you need. **Dataverse is not the screen; a flow is not a form.**

**Try it:** in this CRM example, which component stores the customer?

**Worked answer:** Dataverse. Power Apps provides the app experience.

**Expected result:** match a tool to its main responsibility.

**Microsoft Learn:** [Power Platform products and capabilities](https://learn.microsoft.com/en-us/power-platform/); [Dataverse data and terminology](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/data-platform-intro); [Copilot Studio overview](https://learn.microsoft.com/en-us/microsoft-copilot-studio/fundamentals-what-is-copilot-studio).

## Step 4 - Connect the application, data, and interface

Keep **business app, screen, data and automation** apart:

```mermaid
---
config:
  htmlLabels: false
  flowchart: {nodeSpacing: 18, rankSpacing: 24, padding: 10}
---
flowchart LR
    accTitle: Business features, app experience, data and automation
    accDescr: A Dynamics CRM app or a custom model-driven app presents forms and views over Dataverse. An optional flow handles automation when set up. These are different jobs, not automatically completed steps.
    D365["Dynamics 365 CRM app"] --> UI["Model-driven forms + views"]
    CUSTOM["Custom model-driven app"] --> UI
    UI <-->|Read / write| DATA["Dataverse: data + security"]
    DATA -->|Configured| FLOW["Power Automate"]
```

A custom app does not automatically include licensed Sales/Service features. Model-driven apps need Dataverse; **canvas apps can use other data sources**. Part 03 compares app/site types.

**Try it:** does building a custom app automatically give it Sales features?

**Worked answer:** no: product features, licensing and access remain separate.

**Expected result:** distinguish the four jobs without mixing their responsibilities.

**Microsoft Learn:** [Model-driven app overview](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/model-driven-app-overview); [Dataverse data and terminology](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/data-platform-intro).

## Step 5 - Walk through one connected business scenario

Casey captures Contoso's **SR-001** request. It is still **In progress**.

![Casey edits SR-001 in an app; Dataverse stores its owner and state; a configured flow can notify; Power BI reads approved reporting data separately. Casey must still investigate the issue.](../images/part02-request-flow.svg)

Power BI is optional: a basic app chart may be enough. Notifications are not resolution evidence; reporting access needs its own checks.

**Try it:** a notification was sent. Is SR-001 fixed?

**Worked answer:** no. Casey must do and verify the work.

**Expected result:** explain each tool's job without assuming every tool is required or a message means the work is finished.

**Microsoft Learn:** [Power Automate introduction](https://learn.microsoft.com/en-us/power-automate/getting-started); [Power BI overview](https://learn.microsoft.com/en-us/power-bi/fundamentals/power-bi-overview).

## Step 6 - Distinguish standard features, configuration, and development

**Use the simplest supported option first.**

```mermaid
---
config:
  htmlLabels: false
  flowchart: {nodeSpacing: 18, rankSpacing: 24, padding: 10}
---
flowchart TD
    accTitle: Prefer existing capability and configuration before code
    accDescr: Use a suitable standard feature. If it does not fit, check supported configuration. Justify code only when simpler supported options are insufficient.
    STANDARD{"Standard feature fits?"} -->|Yes| USE["Use it"]
    STANDARD -->|No| CONFIG{"Can configuration meet the need?"}
    CONFIG -->|Yes| ADAPT["Adjust supported settings"]
    CONFIG -->|No| CODE["Add code only if needed"]
```

**Configure = adjust supported settings or components.** This is customization too; it does not always need code.

**Try it:** show an existing field on a form: adjust settings or write code?

**Worked answer:** configure first; code is not justified for that task.

**Expected result:** explain one configuration-versus-code decision.

**Microsoft Learn:** [Plan a Power Apps project](https://learn.microsoft.com/en-us/power-apps/guidance/planning/introduction); [Solutions and component packaging](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/solutions-overview).

## Step 7 - Recognize access and tool boundaries

**A login or visible app does not grant every permission.**

```mermaid
---
config:
  htmlLabels: false
  flowchart: {nodeSpacing: 18, rankSpacing: 24, padding: 10}
---
flowchart TD
    accTitle: Four separate checks before a future lab
    accDescr: Verify the environment, required app and license, allowed records and actions, and the identities/access of connections and reports. One check does not grant the others.
    LAB["Before a lab, check"] --> ENV["Right environment"]
    LAB --> APP["Required app + license"]
    LAB --> PERMS["Allowed records + actions"]
    LAB --> CONNECTION["Connections + reporting access"]
```

Opening an app, changing its design and administering an environment are different powers. Flows, agents and websites also need the right identity and data access. No setup or permission changes are required here.

**Try it:** can someone who opens the app read every record?

**Worked answer:** no: check their actual data permissions.

**Expected result:** name checks that must pass before an actual lab.

**Microsoft Learn:** [Environment types and roles](https://learn.microsoft.com/en-us/power-platform/admin/environments-overview); [Dataverse roles and privileges](https://learn.microsoft.com/en-us/power-platform/admin/security-roles-privileges).

## Step 8 - Complete the platform-matching exercise

Try matching the need before checking the answer:

| # | Need | Main component |
|---|---|---|
| 1 | Ready-made sales process | Dynamics 365 Sales |
| 2 | Store customer/request relationships | Dataverse |
| 3 | Employee edits a permitted request | Power Apps |
| 4 | Configured notification or approval | Power Automate |
| 5 | Analyse service trends | Power BI, when justified |
| 6 | External customer website | Power Pages |
| 7 | Agent using approved knowledge/tools | Copilot Studio, optional |

Then explain:

- The four jobs: **business app, screen, data, automation**.
- One configuration-first choice and why it is enough.
- Two access checks: the right environment and permitted records, for example.

This is a matching exercise, **not a requirement to build seven services**.

**Expected result:** seven reasoned matches, one simple design choice and two access checks.

**Microsoft Learn:** [Power Platform products and capabilities](https://learn.microsoft.com/en-us/power-platform/); [Plan a Power Apps project](https://learn.microsoft.com/en-us/power-apps/guidance/planning/introduction).

## Official references for this part

- [Dynamics 365 application family](https://learn.microsoft.com/en-us/dynamics365/get-started/intro-crossapp-index)
- [Power Platform products and capabilities](https://learn.microsoft.com/en-us/power-platform/)
- [Dataverse data and platform responsibilities](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/data-platform-intro)
- [Dynamics developer tracks](https://learn.microsoft.com/en-us/dynamics365/get-started/developers)
- [Copilot Studio overview](https://learn.microsoft.com/en-us/microsoft-copilot-studio/fundamentals-what-is-copilot-studio)
- [Model-driven app overview](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/model-driven-app-overview)
- [Power Automate introduction](https://learn.microsoft.com/en-us/power-automate/getting-started)
- [Power BI overview](https://learn.microsoft.com/en-us/power-bi/fundamentals/power-bi-overview)
- [Plan a Power Apps project](https://learn.microsoft.com/en-us/power-apps/guidance/planning/introduction)
- [Solutions and component packaging](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/solutions-overview)
- [Environment types and roles](https://learn.microsoft.com/en-us/power-platform/admin/environments-overview)
- [Dataverse roles and privileges](https://learn.microsoft.com/en-us/power-platform/admin/security-roles-privileges)

**Practice goal:** match seven needs, sketch the four jobs, justify one simple design choice and name two access checks.

**Readiness check:** explain the app/data/interface/automation/reporting/site/agent roles without assuming one sign-in or license grants every feature or permission.
