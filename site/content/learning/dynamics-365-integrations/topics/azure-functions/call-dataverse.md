---
title: "Call Dataverse from a Function"
summary: "Follow the token audience and environment permissions through a read-only C# WhoAmI check."
updated: "2026-12-18"
learningNotes:
  bestPractice: "Use a trusted environment root and verify the actual token audience, application user, and operation-specific privileges."
  commonError: "Assuming a successful WhoAmI check authorizes all CRM tables or that a Key Vault token can be reused for Dataverse."
  remember: "The identity-check endpoint is read-only and intentionally does not prove a later write will succeed."
---

## Establish four separate things

1. **Network reachability:** the Function can reach the intended Dataverse endpoint.
2. **Workload identity:** the code can obtain a token using the selected supported credential.
3. **Correct audience:** the token is for the intended Dataverse resource, not Key Vault or Azure Resource Manager.
4. **Dataverse authorization:** the identity is represented and granted appropriate environment permissions.

Managed identity does not mean "all Microsoft services trust this app automatically." Configure the supported Dataverse application-user path and security roles for the actual identity and environment.

```integration-diagram
id: function-dataverse-identity
title: A Function proves its Dataverse identity
caption: WhoAmI is a read-only identity check. It does not prove permission for every table or authorize a later write.
steps:
  - label: Function worker
    detail: Uses its selected credential
    via: Requests a Dataverse token
  - label: Microsoft Entra ID
    detail: Issues the resource token
    via: Worker sends Bearer token
  - label: Dataverse WhoAmI
    detail: Resolves the caller identity
    via: Returns the user identity
  - label: Training response
    detail: Does not change CRM records
```

## Read the configuration guard

`DataverseUrl` is a trusted application setting containing the HTTPS environment root. It is not a request parameter. The sample rejects a missing value, credentials in the URL, query/fragment, or a non-root path and logs the configuration category.

```training-code
TrainingSettings.cs
```

## Read the exact function

```training-code
DataverseIdentityFunction.cs
```

The code derives the resource scope from the configured root, acquires a token, sends a `GET` to `api/data/v9.2/WhoAmI()`, and returns only the verified caller ID with `ReadOnlyIdentityCheck`.

The HTTP client factory reuses connections and sets a bounded timeout. Tokens and upstream payloads are not logged. HTTP failures return an explicit upstream-failure category rather than an invented successful result.

An SDK client is another valid implementation. This example uses authenticated HTTP so the audience, route, verb, and response remain visible to the learner.

## Configure access before calling

| Place | What to check |
| --- | --- |
| Function app Identity | The intended system-assigned identity is enabled, or the chosen user-assigned identity is attached |
| Dataverse environment | The supported application-user/identity setup is present for that environment |
| Security roles | Required privileges are deliberately assigned; do not use administrator access as a default troubleshooting fix |
| Local development | Developer credentials may resolve to a different identity with different rights |
| Production configuration | The URL points to the intended environment; network and identity selection are not inherited from a workstation |

Invoke `GET /api/training/dataverse/whoami` only after setup. In deployed use, satisfy the Function's own inbound controls as well.

## Diagnose the boundary

| Symptom | Investigate |
| --- | --- |
| Token acquisition fails | Credential availability, tenant/identity configuration, network access to identity endpoints |
| Dataverse 401 | Audience/resource, token, identity/environment mismatch |
| Dataverse 403 | Application-user setup, role, access scope, or other target authorization |
| 429 on data work | Service protection, concurrency and `Retry-After` guidance |
| Timeout | DNS/network/service latency and the actual destination |
| WhoAmI succeeds but a table request fails | Operation-specific privileges; WhoAmI was never proof of universal access |

## References

- [Dataverse server-to-server authentication](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/use-single-tenant-server-server-authentication)
- [Manage application users](https://learn.microsoft.com/en-us/power-platform/admin/manage-application-users)
- [Dataverse Web API](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/webapi/overview)
- [Azure Identity credentials](https://learn.microsoft.com/en-us/dotnet/api/overview/azure/identity-readme)
