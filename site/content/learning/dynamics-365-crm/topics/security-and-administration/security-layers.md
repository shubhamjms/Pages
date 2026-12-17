---
title: Security layers
summary: See how environment, app, table, row, and column access affect what a person can do in a model-driven app.
updated: "2026-12-16"
---

## Follow one request through the security checks

Casey opens **Northstar Service Requests** and tries to read **Manager Review** on **SR-101**. If something is missing, work down these checks.

```mermaid
---
config:
  htmlLabels: false
---
flowchart TD
    accTitle: Security checks for reading a protected value in a model-driven app
    accDescr: First check environment and model-driven app access. Then check the table Read privilege and access to the particular row. If the column is secured, check column Read permission as well.
    ENV["1. Environment<br/>Can Casey sign in here?"] --> APP["2. App<br/>Can Casey open this app?"]
    APP --> TABLE["3. Table privilege<br/>Read on Service Request?"]
    TABLE --> ROW["4. Row access<br/>Does Read reach SR-101?"]
    ROW --> COLUMN["5. Secured column<br/>Profile grants Read on Manager Review?"]
    COLUMN --> RESULT["Display the permitted value"]
```

App sharing doesn't grant business-table permissions. A column profile cannot open an app or grant access to a row. An API integration doesn't open the app, but its own identity still needs data access.

### Form controls and views are not security

Hiding **Manager Review** or filtering a view doesn't remove data access. Test the actual operation as the intended user.

### Auditing records activity; it does not grant access

See the [audit checklist](#/learn/dynamics-365-crm/security-and-administration#step-6-plan-auditing-and-administrative-responsibilities) before changing logging or retention.

**References:** [Share a model-driven app](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/share-model-driven-app) · [How row access is determined](https://learn.microsoft.com/en-us/power-platform/admin/how-record-access-determined) · [Column-level security](https://learn.microsoft.com/en-us/power-platform/admin/field-level-security).
