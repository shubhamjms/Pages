---
title: 26 - ALM, deployment, and releases
summary: deliver one reviewed version to a different approved target, with reproducible source/artifact, target bindings, actual smoke tests and authorized contingencies.
type: chapter
level: advanced
updated: "2026-12-01"
draft: false
legacyAnchors:
  start-here-26: start-here
  step-1-inventory-environments-identities-and-release-scope: step-1-inventory-environments-identities-and-release-scope
  step-2-review-solution-contents-dependencies-and-layers: step-2-review-solution-contents-dependencies-and-layers
  step-3-create-reproducible-source-and-a-versioned-artifact: step-3-create-reproducible-source-and-a-versioned-artifact
  step-4-map-target-configuration-and-verify-runtime-ownership: step-4-map-target-configuration-and-verify-runtime-ownership
  step-5-choose-the-supported-delivery-path-and-enforce-gates: step-5-choose-the-supported-delivery-path-and-enforce-gates
  step-6-deploy-to-the-approved-test-target-and-inspect-the-real-result: step-6-deploy-to-the-approved-test-target-and-inspect-the-real-result
  step-7-run-target-smoke-tests-as-the-real-intended-users: step-7-run-target-smoke-tests-as-the-real-intended-users
  step-8-close-the-release-and-document-non-destructive-first-contingencies: step-8-close-the-release-and-document-non-destructive-first-contingencies
  official-references-for-this-part-26: official-references-for-this-part
---

```mermaid
---
config:
  htmlLabels: false
  flowchart: {nodeSpacing: 12, rankSpacing: 24, padding: 8}
---
flowchart TD
    accTitle: Versioned solution delivery and approval
    DEV["Development"] --> TESTS["Tests"]
    TESTS --> SOLUTION["Solution package"]
    SOLUTION --> TEST["Test environment"]
    TEST --> APPROVAL["Approval"]
    APPROVAL --> RELEASE["Approved release"]
```

**Prerequisites:** Part 08 solutions, Part 11 security, reviewed architecture, Part 25's test evidence, the components being released, and a second approved environment.

**Planned topics:**

- **Package the reviewed work:** source control, versions, dependencies, managed artifacts and layers.
- **Configure the actual target:** environments, variables, connections, runtime identities and deployment gates.
- **Verify and recover safely:** target smoke tests, approvals, failed imports and explicitly authorized contingencies.

## Start here

ALM moves reviewed components through a controlled lifecycle. An imported package is not proof of correct connections, permissions, data, runtime behavior or release acceptance.

Use an existing approved development environment and a **different approved test environment**. Work unmanaged in development and deploy the reviewed managed artifact downstream. A managed solution and a Managed Environment are different concepts. Do not create/convert environments, grant consent, change billing or release to production merely to complete this lesson.

## Step 1 - Inventory environments, identities and release scope

Record source and target tenant/environment IDs/URLs, type, purpose, region where relevant, platform owner, access, capacity, licensing and release window. Verify them in the current UI immediately before each permitted operation; similar display names are not sufficient.

List the solution unique name, publisher, selected components, current/next versions and Part 25 evidence. Illustrative version **1.2.0.0** is a teaching example, not your actual deployed version.

Identify who approves, who deploys, who owns each flow/connection, who runs end-user tests and who can recover. Use least privilege; a successful administrator import does not certify the runtime identity.

**Expected result:** an approved release scope with distinct source/target identities and accountable deployment/runtime/recovery owners.

**Microsoft Learn:** [ALM overview](https://learn.microsoft.com/en-us/power-platform/alm/overview-alm); [Environment strategy](https://learn.microsoft.com/en-us/power-platform/alm/environment-strategy-alm).

## Step 2 - Review solution contents, dependencies and layers

Open the development solution and inventory actual tables/columns/keys, relationships, forms/views/charts, app/navigation, roles, rules, selected flows, variables and connection references. Include selected web resources, commands, PCF, plug-in assembly/types/steps/images and custom API metadata/main-handler association where used; do not assume one assembly export automatically includes every registration.

Inspect required dependencies and supported component inclusion. Resolve missing dependencies at the source. Review target layers and unmanaged overrides that could mask the intended managed change.

Choose the servicing operation deliberately. **Update** changes included components but leaves previously installed components omitted from the new package. **Upgrade** can remove those obsolete components; **Stage for Upgrade** defers that removal until the upgrade is applied. Review dependencies and possible table/column data loss before approving removal, not only when planning rollback. Use a patch strategy only when its parent/layer/version rules meet the project need.

Business rows, connection credentials, users/team memberships and separate reporting artifacts are not all packaged as solution components.

**Expected result:** a reviewed component/dependency/layer inventory and an explicit servicing approach with data/configuration separated.

**Microsoft Learn:** [Solution concepts](https://learn.microsoft.com/en-us/power-platform/alm/solution-concepts-alm); [Solution layers](https://learn.microsoft.com/en-us/power-platform/alm/solution-layers-alm); [Update or upgrade](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/update-solutions).

## Step 3 - Create reproducible source and a versioned artifact

Use the team's approved source-control workflow for the unpacked unmanaged solution and selected code/tests. Record CLI/build tool and dependency versions, component version, source commit, build ID and sanitized configuration templates. Preserve the supported package layout; do not manually edit generated solution metadata to manufacture a successful import.

Run relevant builds/tests and authorized solution checker. Triage findings and verify that the package contains exactly the reviewed selected components. Export/build the managed artifact using supported tooling and record its digest and immutable artifact location.

Promote that same reviewed artifact through the intended gates; do not quietly re-export a newer development state between test and release. Source control and a managed package are not backups of the business dataset.

**Expected result:** traceable source plus an identifiable managed build artifact with version/digest, test evidence and no secrets.

**Microsoft Learn:** [Source-control ALM](https://learn.microsoft.com/en-us/power-platform/alm/use-source-control-solution-files); [PAC solution tooling](https://learn.microsoft.com/en-us/power-platform/developer/cli/reference/solution); [Solution checker](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/use-powerapps-checker).

## Step 4 - Map target configuration and verify runtime ownership

List each environment variable's schema name/type, intended default/current target value, consumer and owner. Keep environment-specific URLs/IDs out of source code where the supported variable pattern applies. Plain-text variable values are not a secret store; use approved supported secret handling and never export credentials.

Map every connection reference to an actual authorized target connection. Check connector authentication support, connection owner, required consent, flow ownership, service-principal/application-user permissions where applicable, licensing and expiry. A connection reference is a binding, not a transported credential or permission grant.

Review app/page publication, app sharing, roles, team/user setup and report/workspace configuration as separate steps where required. Correct configuration is target-specific; do not point test integrations at production endpoints to bypass missing setup.

**Expected result:** a reviewed target configuration matrix with no unresolved bindings, secrets or unexpected runtime principals.

**Microsoft Learn:** [Environment variables](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/environmentvariables); [Connection references](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-connection-reference); [Security roles](https://learn.microsoft.com/en-us/power-platform/admin/security-roles-privileges).

## Step 5 - Choose the supported delivery path and enforce gates

Use an administrator-approved Power Platform pipeline where prerequisites are met, or the team's supported Build Tools/CLI/manual-import process for a small controlled rehearsal. Do not introduce a new CI service merely for this course.

For pipelines, verify current environment, Managed Environment, licensing, host, delegated-deployment and target-enforcement requirements. Current guidance includes target Managed Environment enforcement; do not enable paid/admin features or rely on an expired grace period without approval. Built-in pipelines do not support cross-tenant delivery; use the documented appropriate approach if that is the actual requirement.

Before deploying, require the intended artifact, reviewed dependency/configuration mapping, Part 25 gate, authorized target approval, permitted data plan, backup/recovery readiness and named smoke-test owner. A pipeline prevalidation success is not end-to-end business acceptance.

**Expected result:** a supported delivery route with explicit artifact, identity, configuration, approval and recovery gates.

**Microsoft Learn:** [Pipeline capabilities/prerequisites](https://learn.microsoft.com/en-us/power-platform/alm/pipelines); [Target-enforcement guidance](https://learn.microsoft.com/en-us/power-platform/alm/admin-deployment-hub#managed-environments-enforcement-for-pipelines); [Power Platform Build Tools](https://learn.microsoft.com/en-us/power-platform/alm/devops-build-tools).

## Step 6 - Deploy to the approved test target and inspect the real result

After approval, verify target identity again, select the reviewed managed artifact through the approved path, provide reviewed configuration and start the import/deployment. Retain the actual run/import ID, timestamps, artifact digest and complete final status.

Review post-import plug-in/flow activation options against the rollout plan; do not enable outbound processing before target bindings, identities and effects are approved. Managed customizations arrive in a published state; verify the intended app/page/version rather than making unnecessary target customizations.

Inspect warnings, dependency/configuration failures and solution history. Do not recreate missing components manually in the target as an undocumented shortcut or call an import complete while an asynchronous operation is still pending.

If prevalidation/import fails, record the exact sanitized fault and state, correct the source/configuration under review and rerun through the gate. Before retrying an ambiguous result, inspect history and installed version/layers; do not assume a timeout means nothing changed.

Business data loading from Part 23 follows its separately approved sequence once target schema is ready. Package import does not automatically migrate the five training requests.

**Expected result:** an inspected successful target deployment or an explicit diagnosed failure/unknown state, never a success-shaped placeholder.

**Microsoft Learn:** [Import solutions](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/import-update-export-solutions); [Solution history](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/solution-history); [Solution dependency concepts](https://learn.microsoft.com/en-us/power-platform/alm/solution-concepts-alm).

## Step 7 - Run target smoke tests as the real intended users

Verify installed unique name/version, component/layer presence, connection/variable values, owner/identities and app publication. Check each selected plug-in step/image, API contract, command and app/page reference against the reviewed inventory.

As approved non-admin personas, open the target app, locate permitted data, perform a dedicated QA write and invalid/denied case, and read back the stored result. Verify selected flow/integration effects and reporting accuracy/freshness/audience using the target's actual configuration.

Record at least one controlled failure such as a missing test connection or dependency only when explicitly permitted. A correctly blocked deployment/test is useful negative evidence, not a passing release. After correction, retest the failed case and the affected happy path.

**Expected result:** target-specific component/configuration, allowed/denied and end-to-end evidence tied to the exact deployed artifact.

**Microsoft Learn:** [Go-live validation](https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/prepare-to-go-live); [Connection-reference operation](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-connection-reference); [Security privileges](https://learn.microsoft.com/en-us/power-platform/admin/security-roles-privileges).

## Step 8 - Close the release and document non-destructive-first contingencies

Archive eight items: scope/approval, source/build/version, managed artifact/digest, dependency/layer inventory, configuration/identity mapping, import history, target test/UAT results, and recovery/hypercare ownership. Record **Released to the approved target** or **Blocked**, with actual environment and approver.

Do not assume importing an older ZIP is a universal downgrade. A documented pipeline prior-version redeploy exists only when its prerequisites/settings are met, and it can remove newer components/tables and their data with irreversible loss. Managed-solution uninstall can also remove customizations and associated custom-table/column data.

Prefer a reviewed configuration correction or forward fix where appropriate. Any prior-version redeploy, uninstall, restore or other destructive recovery needs separate impact review, data/effect reconciliation, backup eligibility and explicit authorization. A solution change cannot unsend an email or undo an external receipt automatically.

Without the second environment or approvals, keep the release pack prepared and the deployment/target tests Not run. Do not label the fictional 1.2.0.0 artifact as installed.

**Expected result:** a versioned, target-verified release record or truthful blocker, with a specific approved recovery plan instead of a generic "rollback" button.

**Microsoft Learn:** [Prior-version redeploy prerequisites/data-loss warning](https://learn.microsoft.com/en-us/power-platform/alm/redeploy-past-solution-versions); [Managed uninstall/data effects](https://learn.microsoft.com/en-us/power-platform/alm/solution-concepts-alm); [Backup/restore](https://learn.microsoft.com/en-us/power-platform/admin/backup-restore-environments).

## Official references for this part

- [ALM overview](https://learn.microsoft.com/en-us/power-platform/alm/overview-alm)
- [Environment strategy](https://learn.microsoft.com/en-us/power-platform/alm/environment-strategy-alm)
- [Solution concepts](https://learn.microsoft.com/en-us/power-platform/alm/solution-concepts-alm)
- [Solution layers](https://learn.microsoft.com/en-us/power-platform/alm/solution-layers-alm)
- [Update/upgrade behavior](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/update-solutions)
- [Source control](https://learn.microsoft.com/en-us/power-platform/alm/use-source-control-solution-files)
- [PAC solution commands](https://learn.microsoft.com/en-us/power-platform/developer/cli/reference/solution)
- [Solution checker](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/use-powerapps-checker)
- [Environment variables](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/environmentvariables)
- [Connection references](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-connection-reference)
- [Security roles](https://learn.microsoft.com/en-us/power-platform/admin/security-roles-privileges)
- [Pipelines](https://learn.microsoft.com/en-us/power-platform/alm/pipelines)
- [Pipeline target enforcement](https://learn.microsoft.com/en-us/power-platform/alm/admin-deployment-hub#managed-environments-enforcement-for-pipelines)
- [Build Tools](https://learn.microsoft.com/en-us/power-platform/alm/devops-build-tools)
- [Import solutions](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/import-update-export-solutions)
- [Solution history](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/solution-history)
- [Prepare to go live](https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/prepare-to-go-live)
- [Prior-version redeploy warning](https://learn.microsoft.com/en-us/power-platform/alm/redeploy-past-solution-versions)
- [Backup/restore](https://learn.microsoft.com/en-us/power-platform/admin/backup-restore-environments)

**Practice goal:** deliver one reviewed version to a different approved target, with reproducible source/artifact, target bindings, actual smoke tests and authorized contingencies.

**Readiness check:** prove what version runs where and as whom; distinguish managed solution, Managed Environment, import success, runtime acceptance and destructive recovery.
