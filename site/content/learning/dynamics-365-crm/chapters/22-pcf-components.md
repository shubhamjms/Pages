---
title: 22 - PCF components
summary: Build a read-only Request Stage Card, test it locally, and learn how to bind it to a model-driven form with labeled screenshots.
type: chapter
level: intermediate
updated: "2026-12-17"
draft: false
topics:
  - choose-a-component
  - scaffold-the-project
  - manifest-and-properties
  - lifecycle-and-rendering
  - test-the-card
  - add-to-a-form
sequenceTopics: true
legacyAnchors:
  start-here-20: start-here
  step-1-decide-whether-custom-ui-is-justified-and-choose-the-host: step-1-decide-whether-custom-ui-is-justified-and-choose-the-host
  step-2-scaffold-an-isolated-local-project-and-record-the-tooling: step-2-scaffold-an-isolated-local-project-and-record-the-tooling
  step-3-define-the-manifest-and-actual-binding-contract: step-3-define-the-manifest-and-actual-binding-contract
  step-4-separate-state-classification-from-the-pcf-lifecycle: step-4-separate-state-classification-from-the-pcf-lifecycle
  step-5-add-scoped-styling-and-localized-accessible-feedback: step-5-add-scoped-styling-and-localized-accessible-feedback
  step-6-build-understand-outputs-and-run-local-lifecycle-tests: step-6-build-understand-outputs-and-run-local-lifecycle-tests
  step-7-package-attach-and-verify-only-in-the-approved-environment: step-7-package-attach-and-verify-only-in-the-approved-environment
  step-8-complete-the-eight-item-component-evidence-pack: step-8-complete-the-eight-item-component-evidence-pack
  official-references-for-this-part-20: official-references-for-this-part
---

```mermaid
---
config:
  htmlLabels: false
  flowchart: {nodeSpacing: 12, rankSpacing: 24, padding: 8}
---
flowchart TD
    accTitle: The read-only Request Stage Card at a glance
    accDescr: The form supplies one Choice and three mappings to the card. The card displays the stage without changing the saved value.
    PROPERTIES["Form supplies one Choice<br/>and three numeric mappings"] --> CONTROL["PCF Request Stage Card"]
    CONTROL --> UI["Show the stage in words<br/>No write or external call"]
```

**Prerequisites:** Part 16 JavaScript/TypeScript foundations, relevant client/data API knowledge, the project solution, and supported Node.js/npm and Power Platform CLI tooling.

## Start here

Use **PCF** when Power Apps needs a reusable control that the standard controls can't provide. In this lesson the control shows one Service Request's stage as a **read-only card**. It doesn't change the stage, call a service, or replace Dataverse security.

1. [What is a PCF component?](#/learn/dynamics-365-crm/pcf-components/choose-a-component) — Compare a field slider with a dataset tile view using Microsoft Learn examples.
2. [Create the project in VS Code](#/learn/dynamics-365-crm/pcf-components/scaffold-the-project) — See what each PAC command and project file does, then download the lab files.
3. [Read the manifest](#/learn/dynamics-365-crm/pcf-components/manifest-and-properties) — See what each setting controls, how to choose its value, and what the maker fills in on the form.
4. [Follow the lifecycle](#/learn/dynamics-365-crm/pcf-components/lifecycle-and-rendering) — See how the host mounts, updates, and removes the card.
5. [Build and test locally](#/learn/dynamics-365-crm/pcf-components/test-the-card) — Use the browser harness and check expected results without Dataverse.
6. [Package, bind, and verify](#/learn/dynamics-365-crm/pcf-components/add-to-a-form) — Follow the screenshots to see where the control and its properties go on the form.

The images are **Microsoft Learn reference screenshots**, not a deployment of Northstar. Importing the component, editing a form, and testing Dataverse records require separate approval.

## Full technical workshop

The eight steps below contain the exact source, local tests, and host verification checklist. Start in an isolated folder and do not connect the local lab to Dataverse.

### Step 1 - Decide whether custom UI is justified and choose the host

| Choice | Typical purpose | Boundary |
|---|---|---|
| Standard Choice control/form configuration | Ordinary selection/display of Request Stage | Prefer it when it meets the UX requirement |
| Field code component | A reusable presentation/editor around one bound value and declared inputs | This lab is a read-only presentation, not an editor |
| Dataset code component | A collection experience such as a specialized grid/calendar | Requires record/column/loading/paging/selection design |
| React/platform-library component | Justified richer UI using the supported rendering model | Not required for this small static card |
| Canvas app/custom page | A separate task/app surface | Part 23; do not build it merely to demonstrate PCF |

Agree why a compact reusable summary and explicit state feedback help this learning scenario. If the standard control already suffices, record that decision and keep PCF as a local learning exercise instead of adding redundant production UI.

For a dataset variation, use the dataset's records, columns, sorted IDs, loading/error and paging APIs. Do not assume it is a single field or copy Part 21's raw OData continuation loop into a host-managed dataset. Repeated refresh/load calls from every updateView can create loops and performance problems.

This example targets a **model-driven online main form**. Canvas/Power Pages/mobile/offline support and API availability must be checked separately; a component's framework-level availability does not certify every API or host combination. No WebAPI, formContext, browser storage, or external service is needed here.

**Expected result:** a documented UI requirement, field/dataset distinction, supported target host, and standard-control alternative.

**Microsoft Learn:** [PCF overview/availability](https://learn.microsoft.com/en-us/power-apps/developer/component-framework/overview); [Dataset API](https://learn.microsoft.com/en-us/power-apps/developer/component-framework/reference/dataset); [React/platform libraries](https://learn.microsoft.com/en-us/power-apps/developer/component-framework/react-controls-platform-libraries); [Host limitations](https://learn.microsoft.com/en-us/power-apps/developer/component-framework/limitations).

### Step 2 - Scaffold an isolated local project and record the tooling

Use an approved user-owned source folder, not this website's source or a production solution checkout. Verify supported Node.js LTS/npm, Power Platform CLI, editor, package source/policies and the solution-build tools before installing anything.

In the new folder, the supported scaffold command is:

```powershell
pac pcf init --namespace Learning --name RequestStageCard --template field --framework none
npm.cmd install
```

The scaffold creates the dependency manifest before install. Record actual CLI/Node/package/build-tool versions and retain the generated lockfile. Do not install arbitrary global tooling, approve unexpected install scripts, disable TLS checks, or connect to a tenant merely because a local command fails.

| Generated item | Purpose |
|---|---|
| `.pcfproj` | Component project/build integration |
| Component folder and `ControlManifest.Input.xml` | Declared component identity, properties and resources |
| `index.ts` | StandardControl lifecycle adapter |
| `generated/ManifestTypes.d.ts` after generation | Types derived from the manifest, not hand-authored substitutes |
| `package.json` / lockfile / TypeScript and lint configuration | Repeatable local tooling |

Use the namespace/class/folder names consistently. `Learning` is a teaching namespace; actual publisher/solution identities must be reviewed before deployment. `--framework none` deliberately uses native markup without adding a rendering library for three paragraphs.

**Expected result:** a reproducible local field project with supported tools, no environment connection, and understood generated-versus-authored files.

**Microsoft Learn:** [PCF CLI scaffold/options](https://learn.microsoft.com/en-us/power-platform/developer/cli/reference/pcf); [Create/build a component](https://learn.microsoft.com/en-us/power-apps/developer/component-framework/create-custom-controls-using-pcf); [First-component prerequisites/workflow](https://learn.microsoft.com/en-us/power-apps/developer/component-framework/implementing-controls-using-typescript).

### Step 3 - Define the manifest and actual binding contract

Replace the component's manifest with this teaching contract:

```xml ControlManifest.Input.xml
<?xml version="1.0" encoding="utf-8"?>
<manifest>
  <control namespace="Learning" constructor="RequestStageCard" version="0.0.1"
           display-name-key="ControlDisplayName" description-key="ControlDescription"
           control-type="standard">
    <external-service-usage enabled="false" />
    <property name="requestStage" display-name-key="StageProperty"
              description-key="StageDescription" of-type="OptionSet" usage="bound" required="true" />
    <property name="openValue" display-name-key="OpenProperty"
              description-key="MapDescription" of-type="Whole.None" usage="input" required="true" />
    <property name="inProgressValue" display-name-key="InProgressProperty"
              description-key="MapDescription" of-type="Whole.None" usage="input" required="true" />
    <property name="resolvedValue" display-name-key="ResolvedProperty"
              description-key="MapDescription" of-type="Whole.None" usage="input" required="true" />
    <resources>
      <code path="index.ts" order="1" />
      <css path="css/RequestStageCard.css" order="1" />
      <resx path="strings/RequestStageCard.1033.resx" version="1.0.0" />
    </resources>
  </control>
</manifest>
```

The manifest property name `requestStage` is the component contract, **not an assumed Dataverse logical column name**. In the actual form configuration, bind it to the approved custom Request Stage single Choice from Part 12. Do not substitute system Status/Status Reason or a BPF stage.

Set the three numeric inputs to the actual stored Open/In Progress/Resolved option values, not localized labels or tutorial fixture numbers. They must be distinct valid 32-bit integers; zero is a possible numeric value, not "missing." No numeric default is silently assumed.

Bound properties can participate in output changes; input properties configure the component. This component deliberately never notifies an output change and supplies no updated bound value. That design is not an editor template; later editing would need its own value/disabled/security/null/persistence contract.

All resource paths/class names must match the authored files. Regenerate types after manifest changes instead of editing ManifestTypes or adding casts to hide a mismatch.

**Expected result:** one actual Choice binding, three reviewed input mappings, and declared code/CSS/localization resources with no external-service feature.

**Microsoft Learn:** [Property types/usage](https://learn.microsoft.com/en-us/power-apps/developer/component-framework/manifest-schema-reference/property); [Resources](https://learn.microsoft.com/en-us/power-apps/developer/component-framework/manifest-schema-reference/resources); [Model-driven field component/metadata/security](https://learn.microsoft.com/en-us/power-apps/developer/component-framework/tutorial-create-model-driven-field-component).

### Step 4 - Separate state classification from the PCF lifecycle

Add `StageState.ts` inside the component folder:

```typescript StageState.ts
export interface StageMapping {
  open: number | null;
  inProgress: number | null;
  resolved: number | null;
}

export type StageState =
  | "open" | "inProgress" | "resolved"
  | "missing" | "setup" | "unsupported" | "unavailable";

function isChoiceInteger(value: number | null): value is number {
  return typeof value === "number" && Number.isInteger(value) &&
    value >= -2147483648 && value <= 2147483647;
}

export function classifyStage(value: number | null, mapping: StageMapping): StageState {
  const codes = [mapping.open, mapping.inProgress, mapping.resolved];
  if (!codes.every(isChoiceInteger) || new Set(codes).size !== 3) return "setup";
  if (value === null) return "missing";
  if (!isChoiceInteger(value)) return "unsupported";
  if (value === mapping.open) return "open";
  if (value === mapping.inProgress) return "inProgress";
  if (value === mapping.resolved) return "resolved";
  return "unsupported";
}
```

The helper does not read records or infer permissions. Null may mean a field is unset **or temporarily not ready**; do not invent Open/zero or permanently cache an earlier record's stage.

Replace `index.ts` with:

```typescript index.ts
import type { IInputs, IOutputs } from "./generated/ManifestTypes";
import { classifyStage } from "./StageState";
import type { StageState } from "./StageState";

export class RequestStageCard implements ComponentFramework.StandardControl<IInputs, IOutputs> {
  private root?: HTMLDivElement;
  private title?: HTMLParagraphElement;
  private status?: HTMLParagraphElement;
  private help?: HTMLParagraphElement;

  public init(
    context: ComponentFramework.Context<IInputs>,
    _notifyOutputChanged: () => void,
    _state: ComponentFramework.Dictionary,
    container: HTMLDivElement
  ): void {
    if (this.root) throw new Error("RequestStageCard is already initialized.");
    const document = container.ownerDocument;
    this.root = document.createElement("div");
    this.root.className = "learning-stage-card";
    this.root.setAttribute("role", "group");
    this.title = document.createElement("p");
    this.title.className = "learning-stage-card__title";
    this.status = document.createElement("p");
    this.status.className = "learning-stage-card__state";
    this.status.setAttribute("role", "status");
    this.status.setAttribute("aria-live", "polite");
    this.status.setAttribute("aria-atomic", "true");
    this.help = document.createElement("p");
    this.help.className = "learning-stage-card__help";
    this.root.append(this.title, this.status, this.help);
    container.appendChild(this.root);
    this.updateView(context);
  }

  public updateView(context: ComponentFramework.Context<IInputs>): void {
    if (!this.root || !this.title || !this.status || !this.help) {
      throw new Error("Initialize RequestStageCard before updateView.");
    }
    const stage = context.parameters.requestStage;
    const access = stage.security;
    let state: StageState;
    if (stage.error || access?.readable === false ||
        (access?.secured === true && access.readable !== true)) {
      state = "unavailable";
    } else if (context.parameters.openValue.error ||
               context.parameters.inProgressValue.error ||
               context.parameters.resolvedValue.error) {
      state = "setup";
    } else {
      state = classifyStage(stage.raw, {
        open: context.parameters.openValue.raw,
        inProgress: context.parameters.inProgressValue.raw,
        resolved: context.parameters.resolvedValue.raw
      });
    }
    if (this.root.dataset.state !== state) {
      this.root.dataset.state = state;
      this.status.textContent = "";
      this.help.textContent = "";
    }
    const name = this.text(context, "ControlDisplayName");
    const label = this.text(context, "State_" + state);
    const helpKey = state === "open" || state === "inProgress" || state === "resolved"
      ? "ReadOnlyNote" : "Help_" + state;
    const help = this.text(context, helpKey);
    if (this.root.getAttribute("aria-label") !== name) this.root.setAttribute("aria-label", name);
    if (this.title.textContent !== name) this.title.textContent = name;
    if (this.status.textContent !== label) this.status.textContent = label;
    if (this.help.textContent !== help) this.help.textContent = help;
  }

  public getOutputs(): IOutputs {
    return {};
  }

  public destroy(): void {
    this.root?.remove();
    this.root = undefined;
    this.title = undefined;
    this.status = undefined;
    this.help = undefined;
  }

  private text(context: ComponentFramework.Context<IInputs>, key: string): string {
    const value = context.resources.getString(key);
    if (!value || value === key || value.trim() === "") {
      throw new Error("Missing RequestStageCard resource: " + key);
    }
    return value;
  }
}
```

The adapter checks unreadable/error states **before reading the stage raw value** and clears the old status/help on a state change before looking up new resource strings. A missing resource must not leave the previous record's stage visible after access is lost. It does not show raw error payloads. These client checks are respectful presentation behavior, not a substitute for Dataverse security.

Creating/updating DOM **inside the supplied component container** is different from manipulating the host app's HTML. Do not search the surrounding form DOM, use Xrm/formContext/private APIs, or store records/tokens in localStorage/sessionStorage.

**Expected result:** a typed, independently testable classifier and a small adapter with explicit state feedback, no default stage, no retained record context, and no data calls/writes.

**Microsoft Learn:** [StandardControl lifecycle](https://learn.microsoft.com/en-us/power-apps/developer/component-framework/reference/control); [updateView and temporary nulls](https://learn.microsoft.com/en-us/power-apps/developer/component-framework/reference/control/updateview); [Best practices/security/host DOM](https://learn.microsoft.com/en-us/power-apps/developer/component-framework/code-components-best-practices); [Localized getString/fallback behavior](https://learn.microsoft.com/en-us/power-apps/developer/component-framework/reference/resources/getstring).

### Step 5 - Add scoped styling and localized, accessible feedback

Create `css\RequestStageCard.css` inside the component folder:

```css RequestStageCard.css
.learning-stage-card {
  box-sizing: border-box;
  max-inline-size: 100%;
  padding: 0.75rem;
  border: 1px solid currentColor;
  border-radius: 0.25rem;
  color: inherit;
  background: transparent;
  overflow-wrap: anywhere;
}
.learning-stage-card .learning-stage-card__title {
  margin: 0 0 0.35rem;
  font-weight: 600;
}
.learning-stage-card .learning-stage-card__state {
  margin: 0;
  font-size: 1.1rem;
  font-weight: 700;
}
.learning-stage-card .learning-stage-card__help {
  margin: 0.5rem 0 0;
  line-height: 1.4;
}
```

Create `strings\RequestStageCard.1033.resx` with the declared English resources:

```xml RequestStageCard.1033.resx
<?xml version="1.0" encoding="utf-8"?>
<root>
  <resheader name="resmimetype"><value>text/microsoft-resx</value></resheader>
  <resheader name="version"><value>2.0</value></resheader>
  <resheader name="reader"><value>System.Resources.ResXResourceReader, System.Windows.Forms, Version=4.0.0.0, Culture=neutral, PublicKeyToken=b77a5c561934e089</value></resheader>
  <resheader name="writer"><value>System.Resources.ResXResourceWriter, System.Windows.Forms, Version=4.0.0.0, Culture=neutral, PublicKeyToken=b77a5c561934e089</value></resheader>
  <data name="ControlDisplayName" xml:space="preserve"><value>Request stage summary</value></data>
  <data name="ControlDescription" xml:space="preserve"><value>Read-only summary of the configured custom Request Stage.</value></data>
  <data name="StageProperty" xml:space="preserve"><value>Request Stage</value></data>
  <data name="StageDescription" xml:space="preserve"><value>Bind the approved custom single Choice column.</value></data>
  <data name="OpenProperty" xml:space="preserve"><value>Open option value</value></data>
  <data name="InProgressProperty" xml:space="preserve"><value>In Progress option value</value></data>
  <data name="ResolvedProperty" xml:space="preserve"><value>Resolved option value</value></data>
  <data name="MapDescription" xml:space="preserve"><value>Use the actual numeric Choice value, not a fixture number.</value></data>
  <data name="State_open" xml:space="preserve"><value>Open</value></data>
  <data name="State_inProgress" xml:space="preserve"><value>In Progress</value></data>
  <data name="State_resolved" xml:space="preserve"><value>Resolved</value></data>
  <data name="State_missing" xml:space="preserve"><value>Stage not available yet</value></data>
  <data name="State_setup" xml:space="preserve"><value>Stage mapping needs attention</value></data>
  <data name="State_unsupported" xml:space="preserve"><value>Unsupported stage value</value></data>
  <data name="State_unavailable" xml:space="preserve"><value>Stage unavailable</value></data>
  <data name="ReadOnlyNote" xml:space="preserve"><value>Read-only summary. Use approved application behavior to make changes.</value></data>
  <data name="Help_missing" xml:space="preserve"><value>Wait for data or check that a stage is set.</value></data>
  <data name="Help_setup" xml:space="preserve"><value>Review the three actual, distinct Choice mappings.</value></data>
  <data name="Help_unsupported" xml:space="preserve"><value>Review the current value and configured stage mappings.</value></data>
  <data name="Help_unavailable" xml:space="preserve"><value>Ask the learning owner to check column access and data availability.</value></data>
</root>
```

Use these keys consistently; getString otherwise returns a missing key's identifier, so the adapter explicitly surfaces incomplete resources instead of presenting that as finished UI. Add reviewed translations/LCIDs for actual supported locales; one 1033 resource is not a claim of full multilingual acceptance.

The card uses visible text, not color alone, to convey state. It has no fake button, positive tabindex, hidden interactive control or keyboard handler. It should add **zero tab stops**, preserve surrounding focus and avoid repeated live-region announcements for unchanged updates. Native markup is intentional for a read-only summary; richer interactive components need their own keyboard, labeling, focus and screen-reader design.

Inherit host colors and use scoped selectors, wrapping text and relative sizing. Test real contrast/high-contrast themes and 200% zoom rather than assuming CSS or a screenshot proves accessibility.

**Expected result:** complete resource keys and bounded styling, with meaningful readable state/help and an explicit locale/accessibility test plan.

**Microsoft Learn:** [Resource declarations](https://learn.microsoft.com/en-us/power-apps/developer/component-framework/manifest-schema-reference/resources); [RESX localization](https://learn.microsoft.com/en-us/power-apps/developer/component-framework/manifest-schema-reference/resx); [Code-component accessibility guidance](https://learn.microsoft.com/en-us/power-apps/developer/component-framework/code-components-best-practices).

### Step 6 - Build, understand outputs, and run local lifecycle tests

Run the generated project's scripts, not a handwritten substitute type definition:

```powershell
npm.cmd run refreshTypes
npm.cmd run build -- --buildMode production
```

Verify actual manifest validation, generated IInputs/IOutputs, lint, TypeScript and bundle results. Do not hide a mismatch with `any`, edit generated types, disable rules, or deploy a development bundle to make the check appear successful.

| Lifecycle surface | Example behavior | What an editor would additionally need |
|---|---|---|
| init | Create one owned root with three text paragraphs, then render the current context | Register owned interaction handlers once |
| updateView | Reevaluate current values/access/resources; reuse the same elements | Reconcile authoritative host updates with pending user changes |
| notifyOutputChanged | **Never called** by this read-only card | Notify deliberately after a valid permitted user change, not on every render |
| getOutputs | `{}`: no updated bound value is supplied | Return the correctly typed changed bound property with reviewed null/clear semantics |
| destroy | Remove the owned root and release element references | Also remove listeners, timers, subscriptions or framework mounts the editor owns |

Output notification is not a saved-record receipt. The host's binding/dirty/save behavior and server validation still decide persistence. Do not turn the read-only example into a stage editor by merely changing getOutputs or adding an OnChange loop.

For a first classifier test, compile the authored helper with the project's installed compiler:

```powershell
.\node_modules\.bin\tsc.cmd .\RequestStageCard\StageState.ts --target ES2020 --module commonjs --outDir .\.local-tests --skipLibCheck --types node
node --test .\tests\stage-state.test.cjs
```

Create `tests\stage-state.test.cjs` with:

```javascript stage-state.test.cjs
const assert = require("node:assert/strict");
const { test } = require("node:test");
const { classifyStage } = require("../.local-tests/StageState.js");

test("configured stage classification", () => {
  const mapping = { open: 0, inProgress: 1, resolved: 2 };
  assert.equal(classifyStage(0, mapping), "open");
  assert.equal(classifyStage(1, mapping), "inProgress");
  assert.equal(classifyStage(2, mapping), "resolved");
  assert.equal(classifyStage(null, mapping), "missing");
  assert.equal(classifyStage(99, mapping), "unsupported");
  assert.equal(classifyStage(1, { ...mapping, resolved: 1 }), "setup");
});
```

Expect one passing test with six checks. The option numbers are synthetic test values, not environment mappings. This test proves neither PCF host security nor Dataverse binding.

Extend local tests with the real PCF types and an appropriate DOM/test fixture:

- All three mapped values, valid zero, null, unknown/noninteger values, missing/out-of-range/duplicate mappings.
- Error/unreadable properties, readable-but-not-editable data, delayed null-to-value and record/security changes; unreadable data must not expose an old value.
- init/update/destroy/remount, multiple component instances, no growth beyond one root/three paragraphs, no output notifications or record writes.
- At least 100 identical updates: same root/text nodes, no redundant text/attribute mutations and no focus movement.
- No added tab stops, complete localized keys, literal text rather than HTML injection, and explicit missing-resource failures.

Use `npm.cmd start` or the generated harness script for local visual checks. Harness metadata/security/API availability and exact layout differ from a deployed host; an unsupported harness capability should be recorded and checked with a focused mock or approved platform test, not replaced with guessed production values.

**Expected result:** a genuine component build plus helper/lifecycle/DOM/harness evidence, clearly separated from actual form/save/security acceptance.

**Microsoft Learn:** [Lifecycle methods](https://learn.microsoft.com/en-us/power-apps/developer/component-framework/reference/control); [getOutputs contract](https://learn.microsoft.com/en-us/power-apps/developer/component-framework/reference/control/getoutputs); [destroy cleanup](https://learn.microsoft.com/en-us/power-apps/developer/component-framework/reference/control/destroy); [Harness/debugging limitations](https://learn.microsoft.com/en-us/power-apps/developer/component-framework/debugging-custom-controls); [Build/release practices](https://learn.microsoft.com/en-us/power-apps/developer/component-framework/code-components-alm).

### Step 7 - Package, attach and verify only in the approved environment

Obtain approval before push/import/form changes. A local `.pcfproj` build or bundle is not itself a configured form experience.

1. Use the reviewed publisher/solution and supported solution project (`.cdsproj`) referencing the component project; create the intended production/release solution artifact.
2. Record component/resource/solution versions, package contents, dependencies and build mode. `npm build` produces component artifacts; it does not prove a solution ZIP was built or imported.
3. If using `pac pcf push` for an explicitly approved development test, verify environment, publisher prefix and target solution first. Without a solution selection it can use a temporary PowerAppsTools solution; it is not a production ALM shortcut.
4. Import the reviewed artifact, add the code component to the intended custom Request Stage field on the actual main form, and configure all three numeric inputs from verified metadata.
5. Save/publish only the intended form/app components and test as approved non-admin personas. Keep a usable standard-control route for actual stage changes; this card intentionally provides no editor.
6. Verify fresh/empty records, known/unknown stage values, readonly and unreadable columns, record switching, form navigation and actual loaded version.

Prove that loading, rerendering, errors, unmounting and remounting cause **no dirty field, output-driven value clearing or unintended save**. Local `{}` outputs and a callback counter are not a substitute for this actual host check. Existing Part 17 guidance and Part 18/20 rules remain independent.

Check keyboard navigation past the card, screen-reader name/state/help announcements, 200% zoom, narrow containers, themes/high contrast and any intended device. Multiple instances must not collide or alter neighboring controls. A web-only test does not certify mobile/offline/Canvas/Power Pages.

Set a numeric performance budget appropriate to the approved host and measure actual load/update behavior. The local 100-update structural test is useful but does not prove tenant/browser/device timing or eliminate solution dependency costs.

**Expected result:** a reviewed package and verified form binding/version/no-write UX, or an explicit unperformed/Blocked deployment and host-test record.

**Microsoft Learn:** [Component ALM/build modes](https://learn.microsoft.com/en-us/power-apps/developer/component-framework/code-components-alm); [Package/import a component](https://learn.microsoft.com/en-us/power-apps/developer/component-framework/import-custom-controls); [Add code components to model-driven apps](https://learn.microsoft.com/en-us/power-apps/developer/component-framework/add-custom-controls-to-a-field-or-entity); [PCF push behavior](https://learn.microsoft.com/en-us/power-platform/developer/cli/reference/pcf).

### Step 8 - Complete the eight-item component evidence pack

1. Requirement/standard-control alternative, field/dataset choice, target host and intentionally read-only scope.
2. Tool/runtime/package/lockfile versions, generated project/types, source inventory and build/lint results.
3. Manifest identity/properties/resources, actual Choice binding/mappings, no guessed defaults or external features.
4. Pure helper and adapter evidence for missing/setup/unknown/unavailable states, lifecycle and resource failures.
5. Output/no-write/cleanup/focus behavior, multiple instances and the measured 100-update structural test.
6. Actual package/import/form/version/persona/binding/dirty-state tests, with unavailable host capabilities recorded honestly.
7. Keyboard/screen-reader/zoom/theme/device/localization and numeric performance results or explicit gaps/owners.
8. Approved solution/version/dependency/rollback plan and Ready or Blocked status.

Rollback should restore the intended form's standard control or reviewed previous component/solution version, with dependencies and other component instances checked first. Do not delete a shared component or assume removing a bundle reverses form configuration.

PCF is a scenario-dependent extension, not a compulsory deliverable when standard controls satisfy the requirement. Local type/DOM/harness success means **locally verified only** until actual host, security, persistence and accessibility tests run. Authoring this lesson does not import, push, publish, change a record or enable a tenant feature.

**Expected result:** an auditable component decision and evidence pack with supported APIs, explicit no-write behavior, meaningful failure feedback and honest deployment/accessibility gaps.

**Microsoft Learn:** [Best practices/host/API/accessibility boundaries](https://learn.microsoft.com/en-us/power-apps/developer/component-framework/code-components-best-practices); [Host limitations](https://learn.microsoft.com/en-us/power-apps/developer/component-framework/limitations); [Component ALM/versioning](https://learn.microsoft.com/en-us/power-apps/developer/component-framework/code-components-alm); [Framework overview/licensing](https://learn.microsoft.com/en-us/power-apps/developer/component-framework/overview).

## Official references for this part

- [PCF overview/availability/licensing](https://learn.microsoft.com/en-us/power-apps/developer/component-framework/overview)
- [PCF CLI/scaffold/push](https://learn.microsoft.com/en-us/power-platform/developer/cli/reference/pcf)
- [Create/build component tooling](https://learn.microsoft.com/en-us/power-apps/developer/component-framework/create-custom-controls-using-pcf)
- [First-component workflow](https://learn.microsoft.com/en-us/power-apps/developer/component-framework/implementing-controls-using-typescript)
- [Manifest property types/usage](https://learn.microsoft.com/en-us/power-apps/developer/component-framework/manifest-schema-reference/property)
- [Manifest resources](https://learn.microsoft.com/en-us/power-apps/developer/component-framework/manifest-schema-reference/resources)
- [RESX localization](https://learn.microsoft.com/en-us/power-apps/developer/component-framework/manifest-schema-reference/resx)
- [StandardControl lifecycle](https://learn.microsoft.com/en-us/power-apps/developer/component-framework/reference/control)
- [updateView/null behavior](https://learn.microsoft.com/en-us/power-apps/developer/component-framework/reference/control/updateview)
- [getOutputs](https://learn.microsoft.com/en-us/power-apps/developer/component-framework/reference/control/getoutputs)
- [destroy](https://learn.microsoft.com/en-us/power-apps/developer/component-framework/reference/control/destroy)
- [getString/missing keys](https://learn.microsoft.com/en-us/power-apps/developer/component-framework/reference/resources/getstring)
- [Model-driven field metadata/security tutorial](https://learn.microsoft.com/en-us/power-apps/developer/component-framework/tutorial-create-model-driven-field-component)
- [Dataset API](https://learn.microsoft.com/en-us/power-apps/developer/component-framework/reference/dataset)
- [React/platform libraries](https://learn.microsoft.com/en-us/power-apps/developer/component-framework/react-controls-platform-libraries)
- [Best practices/accessibility/security/host DOM](https://learn.microsoft.com/en-us/power-apps/developer/component-framework/code-components-best-practices)
- [Harness/debugging limitations](https://learn.microsoft.com/en-us/power-apps/developer/component-framework/debugging-custom-controls)
- [Host limitations](https://learn.microsoft.com/en-us/power-apps/developer/component-framework/limitations)
- [Build modes/solutions/versioning](https://learn.microsoft.com/en-us/power-apps/developer/component-framework/code-components-alm)
- [Packaging/import](https://learn.microsoft.com/en-us/power-apps/developer/component-framework/import-custom-controls)
- [Model-driven form association](https://learn.microsoft.com/en-us/power-apps/developer/component-framework/add-custom-controls-to-a-field-or-entity)

**Practice goal:** justify and locally build/test the read-only stage card, or retain the standard control; only with explicit approval package/import/configure it and verify all eight evidence items.

**Readiness check:** explain manifest/binding/lifecycle/output behavior; test real mappings, null/invalid/unavailable input, no-write behavior, accessibility, cleanup, performance and solution dependencies. Do not treat a successful build, DOM mock, disabled field or attractive status card as proof of deployment, security or persistence.
