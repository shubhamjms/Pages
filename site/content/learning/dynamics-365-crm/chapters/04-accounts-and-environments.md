---
title: 04 - Accounts and environments
summary: "Know which identity, organization, workspace and app you are using before you make a change."
type: chapter
level: beginner
updated: "2026-12-02"
draft: false
legacyAnchors:
  start-here-4: start-here
  step-1-separate-account-tenant-environment-and-customer-record: your-sign-in-account
  step-2-confirm-the-approved-learning-arrangement: check-the-approved-workspace
  step-3-understand-environment-purposes-and-current-setup-limits: environment-purposes
  step-4-sign-in-safely-with-the-correct-identity: check-the-approved-workspace
  step-5-select-and-verify-the-environment: recognize-the-environment-selector
  step-6-verify-dataverse-and-the-required-application: the-app
  step-7-separate-licensing-from-permissions-and-troubleshoot-safely: access-is-more-than-signing-in
  step-8-produce-the-environment-readiness-record: record-what-is-ready
  official-references-for-this-part-4: official-references-for-this-part
---

## Start here

Before using a business app, know **who you are signed in as, which organization you are in, and where the work will happen**.

You can learn these ideas without signing in. Inspecting a real workspace requires an approved account, environment and allowed actions.

### Your sign-in account

**Your identity.** This is the account you use to sign in. For this course, use the work or school account approved by the organization.

An **Account** record in CRM means a customer business. It is not your Microsoft sign-in account.

### Tenant

**The organization's directory.** A Microsoft Entra tenant manages identities and access for an organization.

Your account must be allowed in the intended tenant. Being able to sign in somewhere does not prove you are in the right organization.

### Environment

**A workspace.** It groups apps, flows, connections and, when provisioned, a Dataverse database.

- One tenant can contain several environments.
- Each environment can have **zero or one Dataverse database**.
- Environments have their own resources and a configured region.
- Switching environments does not copy your work to the other workspace.

### The app

**The interface people open to do a job.** Many apps can belong to one environment.

An environment does not automatically include Dynamics 365 Sales, Customer Service or Field Service. The required product must be available, with the right licensing and access.

### Environment purposes

| Type | Simple meaning |
|---|---|
| Production | Real business work. Not a place to experiment without approval. |
| Sandbox | Nonproduction development or testing. Access and safe sample data still matter. |
| Developer | Development and testing under the applicable plan and policies, not production. |
| Trial | Temporary evaluation. Check its expiry and limits. |
| Default | The tenant's shared default workspace, not a private training space. |

**Managed Environments** adds governance features. It does not mean "production" or "safe for this lesson."

### Access is more than signing in

- **License:** is this use of the product covered?
- **App access:** may you open this particular app?
- **Data permissions:** which records and actions are allowed?
- **Maker/admin permissions:** may you build, customize or administer anything?

Environment Maker access does not automatically grant access to an existing Dataverse database. Using an app and changing its design are different permissions.

### Current developer setup

> **Checked 2 December 2026:** Since **15 November 2026**, Developer Plan signup no longer creates an environment automatically, and new unmanaged developer environments cannot be created. Existing unmanaged developer environments are scheduled for suspension from **15 December 2026** and deletion from **15 January 2027**. Managed developer environments need appropriate premium use rights; the Developer Plan alone does not cover running assets there.

Ask the administrator for an approved arrangement. Do not change policies, enable paid features or convert environments to work around an old tutorial.

## Example - find the right workspace

You are learning to support Northstar's Customer Onboarding and Service-Request App. The owner approves **Northstar-Learn**, a **Sandbox**, for read-only inspection of synthetic Contoso data. **Northstar-Prod is not approved.**

This is a fictional example, not evidence that any environment has been created or inspected.

```mermaid
---
config:
  theme: neutral
  themeVariables: {primaryColor: "#f4f5f4", primaryBorderColor: "#a4aca7", lineColor: "#66706a"}
  htmlLabels: false
  flowchart: {nodeSpacing: 18, rankSpacing: 24, padding: 10}
---
flowchart TD
    accTitle: One organization can have several environments
    accDescr: The fictional Northstar tenant has a learning sandbox, a test sandbox and a production environment. Only Northstar-Learn is approved for this lesson.
    TENANT["Northstar tenant"] --> LEARN["Northstar-Learn: Sandbox"]
    TENANT --> TEST["Northstar-Test: Sandbox"]
    TENANT --> PROD["Northstar-Prod: Production"]
```

### Recognize the environment selector

In the maker portal, the selected environment appears in the header. The selector lets authorized makers choose another available workspace.

![Microsoft Learn environment selector showing Contoso Development, Contoso UAT and Contoso sample entries.](../images/part04-learn-environment-switcher.png)

*Screenshot copyright Microsoft. Used with permission from Microsoft. [Microsoft Learn source](https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/intro-maker-portal) - [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Unmodified image.*

These are **Microsoft's sample names**, not our approved environment list. Our example uses **Northstar-Learn**. Your UI may differ; expand the image for detail.

App-only users may use the owner's approved app link instead. They do not need an administrator role just to use an app or study this lesson.

### Check the approved workspace

With permission to inspect an existing workspace:

- Sign in personally and confirm the account and tenant.
- Match the environment **name, identifier/URL, type and purpose** with the owner's instructions. A familiar name alone is not enough.
- Confirm Dataverse and the required app through permitted inspection or owner assistance.
- Open only the approved app and sample data. Do not create tables, install apps, change roles or use production to finish the check.

> **Keep sign-in private:** Never share passwords, authentication codes, recovery codes, tokens or session cookies with a helper.

```mermaid
---
config:
  theme: neutral
  themeVariables: {primaryColor: "#f4f5f4", primaryBorderColor: "#a4aca7", lineColor: "#66706a"}
  htmlLabels: false
  flowchart: {nodeSpacing: 18, rankSpacing: 24, padding: 10}
---
flowchart LR
    accTitle: Inspect the app and data in the approved learning workspace
    accDescr: In this fictional example, the approved identity selects Northstar-Learn and opens its permitted learning app, which uses sample Dataverse records. This does not grant maker or administrator permissions.
    YOU["Approved identity"] --> ENV["Northstar-Learn"]
    ENV --> APP["Learning app"]
    APP --> DATA["Sample Dataverse records"]
```

### Record what is ready

Keep eight short observations. The answers below are a **worked example, not your completed access check**.

| Check | Fictional worked answer |
|---|---|
| Identity and tenant | Approved learner identity in the Northstar tenant |
| Environment | Northstar-Learn; LEARN-01; Sandbox |
| Purpose and owner | Learning inspection; Northstar platform administrator |
| Dataverse | Available, confirmed within the approved arrangement |
| App | Northstar learning app is available to the learner |
| License and permissions | Owner confirms entitlement and the required app/data read access |
| Allowed actions | Read-only sample inspection; no configuration or production work |
| Decision and unresolved issues | Ready for that inspection; any unverified requirement means Blocked |

**LEARN-01 is only a teaching label, not a real environment ID or URL.** In your own local record, use the actual approved details; do not share secrets or customer data.

```mermaid
---
config:
  theme: neutral
  themeVariables: {primaryColor: "#f4f5f4", primaryBorderColor: "#a4aca7", lineColor: "#66706a"}
  htmlLabels: false
  flowchart: {nodeSpacing: 18, rankSpacing: 24, padding: 10}
---
flowchart LR
    accTitle: Missing requirements stay Blocked
    accDescr: For an approved target, confirm the required app, licensing, permissions and allowed actions. Ready covers only the approved inspection. Missing requirements stay Blocked and go to the responsible owner.
    TARGET["Approved target"] --> CHECK["App and access ready?"]
    CHECK -->|Yes| READY["Ready for approved inspection"]
    CHECK -->|No| BLOCKED["Blocked: ask the owner"]
```

**Your turn:** inspect only an already-approved arrangement. If access is missing, record **Blocked**, the unresolved issue and its responsible owner. Reading alone does not complete the environment-dependent check.

## Questions and answers

#### Is my sign-in account the same as a CRM Account?

No. One is your identity; the other is a customer business record.

#### Is a tenant the same as an environment?

No. A tenant can contain several environments, each with its own resources.

#### Can one environment contain several apps?

Yes. The environment is the workspace; an app is one experience within it.

#### Does every environment have Dataverse?

No. An environment can have zero or one Dataverse database. Verify what this task needs.

#### Does Power Apps automatically install every Dynamics 365 app?

No. Check the required product, its availability and its entitlements separately.

#### If I can open an app, may I create tables or change roles?

Not automatically. Data access, customization and administration need their own permissions.

#### Does a license give me access to every record?

No. Licensing and permissions are separate checks. Environment Maker is not blanket database access.

#### Can I use Default or production because it is the only environment I see?

Not without approval. Confirm the right tenant and target with the owner; do not guess or request blanket administrator access.

#### Will a free Developer Plan signup now create my learning environment?

No. Current provisioning rules changed on 15 November 2026. Ask the administrator and check the current guidance below.

#### Can I continue if I do not have an approved environment yet?

Yes for reading. Keep the practical inspection **Blocked** until the required environment, app, entitlement and permissions are confirmed.

## Official references for this part

**Microsoft Learn:** **Core concepts** - [Environments and roles](https://learn.microsoft.com/en-us/power-platform/admin/environments-overview).

**Microsoft Learn:** **Agree the learning arrangement** - [Plan a Power Apps project](https://learn.microsoft.com/en-us/power-apps/guidance/planning/introduction).

**Microsoft Learn:** **Current developer requirements** - [Developer Plan](https://learn.microsoft.com/en-us/power-platform/developer/plan); [Managed Environments licensing](https://learn.microsoft.com/en-us/power-platform/admin/managed-environment-licensing).

**Microsoft Learn:** **Sign-in and the selector** - [Sign in to Power Apps](https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/sign-in-to-power-apps); [maker portal and UI example](https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/intro-maker-portal). Official maker portal: [make.powerapps.com](https://make.powerapps.com).

**Microsoft Learn:** **Administrator view** - [Power Platform admin center](https://learn.microsoft.com/en-us/power-platform/admin/admin-documentation). Official admin portal: [admin.powerplatform.microsoft.com](https://admin.powerplatform.microsoft.com), for authorized administrators.

**Microsoft Learn:** **Apps and their data** - [Model-driven app overview](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/model-driven-app-overview); [app navigation, lists and forms](https://learn.microsoft.com/en-us/power-apps/user/navigation).

**Microsoft Learn:** **Permissions** - [Dataverse roles and privileges](https://learn.microsoft.com/en-us/power-platform/admin/security-roles-privileges).

**Microsoft Learn:** **Lifecycle notices** - [Developer-environment deprecation](https://learn.microsoft.com/en-us/power-platform/important-changes-coming#deprecation-of-unmanaged-developer-environments-and-the-power-apps-developer-plan). Guidance checked on 2 December 2026; recheck it before any later setup action.
