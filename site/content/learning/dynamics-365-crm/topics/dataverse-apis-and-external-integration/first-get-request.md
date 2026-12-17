---
title: Read one row with the Web API
summary: Read a single synthetic Service Request and identify the entity set, row GUID, selected columns, and returned version.
updated: "2026-12-17"
---

## What goes into a GET request?

Start with one question: **What is the reference of this Service Request?** `GET` reads a row; it does not change it. The example uses Northstar fixture names and a deliberately non-routable `.invalid` address. Read it on paper; you don't need a tenant or a token.

```http
GET https://learning.example.invalid/api/data/v9.2/fixture_requests(00000000-0000-0000-0000-000000000001)?$select=fixtureid,reference
Accept: application/json
```

```mermaid
---
config:
  htmlLabels: false
---
flowchart TD
    accTitle: Read one Service Request by its row GUID
    accDescr: GET selects the Dataverse environment and API version, then the entity set and row GUID. The select option requests the ID and reference. The synthetic response is one object containing those fields and the row's ETag.
    HOST["1. Environment and API version<br/>learning.example.invalid / v9.2"] --> SET["2. Entity set<br/>fixture_requests"]
    SET --> ID["3. Row GUID<br/>The value in parentheses"]
    ID --> SELECT["4. Requested columns<br/>fixtureid and reference"]
    SELECT --> RESPONSE["200 OK<br/>One JSON object, not a value array"]
```

**Entity set vs. table name:** The friendly table label is **Service Request**. Web API URLs use the **entity set name**. For a real table, verify it in the maker portal or in the Web API service document; don't just add an `s` to the logical name.

```screenshot-callouts
image: ../../images/part21-learn-copy-set-name.png
title: Find the Web API entity set name
caption: Microsoft Learn reference shows the Contact table in Power Apps. Open your own table to find its set name; fixture_requests is only the name in this exercise.
labelsExpanded: true
railSide: right
callouts:
  - y: 82
    title: Table properties and Tools
    detail: Open the Tools menu on the table page.
  - y: 121
    title: Copy set name
    detail: Use this value in the Web API path.
  - y: 194
    title: Copy logical name
    detail: This is a different value, used in places such as SDK requests.
```

## Read the response

```json
{
  "@odata.etag": "W/\"100\"",
  "fixtureid": "00000000-0000-0000-0000-000000000001",
  "reference": "LEARN-001"
}
```

| What came back | What it means |
|---|---|
| `fixtureid` | The row GUID. Use it to address this exact record. `LEARN-001` is the human-readable reference, not the GUID. |
| `reference` | The business field we asked to read. |
| `@odata.etag` | An opaque version tag. Preserve it exactly; don't calculate the next version from the digits. |

**Quick check:** Which part changes to read a *different row* in the same table? The GUID. Which part changes to request *different columns* on the same row? `$select`.

**Next:** [Choose the caller identity](#/learn/dynamics-365-crm/dataverse-apis-and-external-integration/caller-identity).

**References:** [Read a table row](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/webapi/retrieve-table-row) · [Find the entity set name](https://learn.microsoft.com/en-us/power-automate/dataverse/update#set-lookup-fields).
