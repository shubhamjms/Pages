---
title: Build and test the card locally
summary: Generate the types, build the bundle, and use the local browser harness and synthetic cases before touching a Dataverse form.
updated: "2026-12-17"
---

## Run a build, then open the harness

From the folder with `package.json`, run:

```powershell
npm.cmd run refreshTypes
npm.cmd run build -- --buildMode production
npm.cmd start
```

The first command regenerates the manifest types. The second checks the manifest, TypeScript, and resources and writes a component bundle. The last starts the **local browser test harness** with a development build. It doesn't connect to Northstar or create a release ZIP. Use the URL printed in your terminal, not the one in the reference image. Stop and restart the harness after changing the manifest if new inputs don't appear.

```screenshot-callouts
image: ../../images/part22-learn-pcf-harness.png
title: Read the PCF test harness
caption: Microsoft Learn shows a dataset grid. The same harness hosts the Northstar field card, but its Data Inputs will be field properties rather than a CSV upload.
labelsExpanded: true
railSide: right
callouts:
  - y: 112
    title: Local browser
    detail: This is a local preview, not a Dataverse environment.
  - y: 327
    title: Component preview
    detail: Read the result in the left pane as you change the test inputs.
  - y: 504
    title: Context Inputs
    detail: Try a narrow container. Actual form layout still needs a host test.
  - y: 889
    title: Data Inputs
    detail: For the card, supply a mock stage and its numeric mappings here.
```

## Try a few small cases

Use **only** the harness's mock Choice values. For example, with distinct synthetic numbers `0`, `1`, and `2` mapped to Open, In Progress, and Resolved, expect:

| What you try | What the card should show |
|---|---|
| Current stage `1` | **In Progress**, with the read-only note. |
| Change the stage to `0` | **Open**. Zero is a valid number, not a blank. |
| No stage yet | **Stage not available yet**, not Open. |
| Duplicate one mapping | **Stage mapping needs attention**. |
| A stage that isn't mapped | **Unsupported stage value**. |
| A read error or a denied column | **Stage unavailable**, with no previous value left visible. Test this with a mock or the approved form, not the harness alone. |

The harness provides limited Choice metadata. If it won't let you enter an edge case, use the [six-check classifier test](#/learn/dynamics-365-crm/pcf-components#step-6-build-understand-outputs-and-run-local-lifecycle-tests). The local harness is useful for appearance and basic inputs. It does **not** prove form binding, column security, real host accessibility, or that the form stays clean.

**References:** [PCF browser test harness and limitations](https://learn.microsoft.com/en-us/power-apps/developer/component-framework/debugging-custom-controls) · [Code component build and release practices](https://learn.microsoft.com/en-us/power-apps/developer/component-framework/code-components-alm).
