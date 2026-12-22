---
title: "Read CRM records, lookups, and all pages"
summary: "Construct a limited query, understand related data, and follow only trusted server-provided continuation links."
updated: "2026-12-18"
learningNotes:
  bestPractice: "Select only required columns and follow the exact trusted continuation link until the complete result is accounted for."
  commonError: "Guessing entity-set or relationship names, treating a formatted label as an identifier, or silently dropping later pages."
  remember: "The same resource token must never be forwarded to an untrusted next-link host."
---

## What you will read

Use an authorized sandbox and only the dedicated `TRAINING-CRMAPI-` contacts created by the next workshop. These requests are examples; placeholder URLs/tokens are not executable credentials.

An **entity set** such as `contacts` is not always obtained by pluralizing the table display name. Confirm `EntitySetName` and navigation-property names from metadata or the documented table reference.

## Read one row

```http
GET [Sandbox URI]/api/data/v9.2/contacts([approved-contact-guid])?$select=contactid,firstname,lastname,_parentcustomerid_value
Authorization: Bearer [Dataverse token]
Accept: application/json
OData-Version: 4.0
OData-MaxVersion: 4.0
Prefer: odata.include-annotations="OData.Community.Display.V1.FormattedValue"
```

| Response item | Meaning |
| --- | --- |
| `contactid` | The record GUID |
| `firstname`, `lastname` | Selected data columns |
| `_parentcustomerid_value` | Lookup GUID where present; not the customer's display name |
| Formatted-value annotation | Optional display text; do not use it as the cross-system key |
| `@odata.etag` | Opaque row version used for conditional operations |

Null values and omitted properties have different meanings depending on query shape and response annotations. Do not invent a customer reference if none was returned.

## Filter and select a bounded list

```http
GET [Sandbox URI]/api/data/v9.2/contacts?$select=contactid,firstname,lastname&$filter=startswith(lastname,'TRAINING-CRMAPI-')&$orderby=contactid
Accept: application/json
Prefer: odata.maxpagesize=25
```

The filter intentionally limits the workshop data. A page-size preference controls page size; it is **not** proof that only 25 rows exist.

For complex Dataverse conditions, FetchXML or a saved query can be appropriate. Do not assume every SQL expression is valid OData, or that a TDS query can update records.

## Retrieve related information

For an approved Contact with an Account parent, a supported navigation query can resemble:

```http
GET [Sandbox URI]/api/data/v9.2/contacts([approved-contact-guid])?$select=contactid,lastname&$expand=parentcustomerid_account($select=accountid,name,accountnumber)
```

`parentcustomerid_account` must be the actual navigation property for the relationship. A customer lookup can refer to different table types; a GUID alone does not always identify which type.

For order lines in the capstone, the code performs a separate `salesorderdetails` query filtered by `_salesorderid_value`. The webhook Target contains the updated order fields, **not automatically all related lines**.

## Follow all pages safely

The server can return:

```json
{
  "value": [
    { "contactid": "11111111-1111-4111-8111-111111111111", "lastname": "TRAINING-CRMAPI-example" }
  ],
  "@odata.nextLink": "https://sandbox.crm.dynamics.com/api/data/v9.2/contacts?$skiptoken=opaque-example"
}
```

This is a synthetic shape example. Follow the actual server link, without reconstructing or interpreting its skip token. Keep authorization scoped to the configured environment.

```integration-diagram
id: crm-continuation-path
title: The client accounts for every returned page
caption: Continuation links are opaque but still must remain on the trusted resource. The lab rejects repeated or excessive pages rather than silently truncating.
steps:
  - label: Approved API client
    detail: Sends a limited first query
    via: Reads rows and next link
  - label: Dataverse page
    detail: Supplies opaque continuation
    via: Client verifies the origin
  - label: Next-page request
    detail: Preserves the trusted token
    via: Accumulates all results
  - label: Complete result
    detail: Has no unhandled next page
```

## Inspect the compiled client

[Download the complete workshop](./content/labs/crm-capstone/crm-capstone.zip). Its transport authenticates each request, disables redirects in the host configuration, checks the API origin/path, and parses continuation pages.

```capstone-code
Core/DataverseTransport.cs
```

The 100-row/20-page bounds are **lab restrictions**. Exceeding them is an explicit error, not a successful partial export. The offline checks simulate a two-page result, an untrusted next link, and a 429 response without contacting Dataverse.

The capstone's source snapshot uses the same transport:

```capstone-code
Core/DataverseOrdersClient.cs
```

It retrieves currency and product-linked order lines, then freezes the mapped warehouse request in the operation store. For a production workload, define coherent snapshot/version rules for changes across related tables.

## Expected result and checks

- Read the intended training row and retain its observed ETag.
- Verify which lookup GUID and relationship type were returned.
- Confirm that every page was processed or an explicit failure was recorded.
- Never forward the resource token to a user-provided continuation host.

## References

- [Query data with the Web API](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/webapi/query/overview)
- [Select columns](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/webapi/query/select-columns)
- [Paging](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/webapi/query/page-results)
- [Retrieve a row](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/webapi/retrieve-table-row)
