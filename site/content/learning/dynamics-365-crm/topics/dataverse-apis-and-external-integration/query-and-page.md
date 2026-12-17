---
title: Query and page through rows
summary: Select, filter, and sort a collection, then use the exact continuation URL to read every page.
updated: "2026-12-17"
---

## Decide what rows and columns you need

Remove the GUID from the single-row URL to request a **collection**. The first page in this teaching example asks for two columns on synthetic rows with a learning reference.

```http
GET https://learning.example.invalid/api/data/v9.2/fixture_requests?$select=fixtureid,reference&$filter=startswith(reference,'LEARN-')&$orderby=fixtureid%20asc
Accept: application/json
Prefer: odata.maxpagesize=2
```

| Part | Job |
|---|---|
| `$select=fixtureid,reference` | Which **columns** to return. |
| `$filter=startswith(reference,'LEARN-')` | Which **rows** match. This prefix is an example, not authorization or proof that these are the approved fixture IDs. |
| `$orderby=fixtureid%20asc` | Which **order** to use. The GUID is unique; `%20` encodes a space. |
| `Prefer: odata.maxpagesize=2` | The requested maximum rows **per page**, not across the whole query. |

A collection response puts the rows in a **`value` array**. If more rows are available, Dataverse includes **`@odata.nextLink`**. No next link means the query has ended; it doesn't prove the query covered the intended business scope.

## Follow the link instead of building page numbers

```mermaid
---
config:
  htmlLabels: false
---
flowchart TD
    accTitle: Collect three pages before sending the five-record fixture
    accDescr: The example returns two rows on page one, two on page two, and one on page three. Check the trusted destination before each continuation request and send the returned next link unchanged. On the final page confirm all five approved IDs.
    FIRST["Page 1: 2 rows"] -->|Next link unchanged| SECOND["Page 2: 2 rows"]
    SECOND -->|Next link unchanged| THIRD["Page 3: 1 row"]
    THIRD -->|No next link| CHECK["Confirm 5 distinct approved rows<br/>Then prepare the export"]
```

Keep the same page-size preference on each request. Verify the next link stays on the approved HTTPS origin and entity-set path before sending it. Pass the original URL unchanged: don't decode its skip token, add filters, invent `$skip` offsets, or combine `$top` with the page-size preference.

**Quick check:** If page 2 fails, have you collected all five rows? **No.** Treat the read as incomplete and do not send a partial export.

**Next:** [See the bounded retry rules and receipt checks in the offline lab](#/learn/dynamics-365-crm/dataverse-apis-and-external-integration/five-record-export).

**References:** [Dataverse OData query options](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/webapi/query/overview) · [Page results with nextLink](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/webapi/query/page-results).
