---
title: Package, bind, and verify on a form
summary: Turn the component bundle into a solution, bind the card to the custom Request Stage column, and verify the actual form without changing business data.
updated: "2026-12-17"
---

## Follow the artifacts from your computer to the form

```mermaid
---
config:
  htmlLabels: false
---
flowchart TD
    accTitle: From local PCF project to the published form
    accDescr: The PCF project produces a component bundle. A solution project references it and produces a ZIP. After approval a maker imports the ZIP, configures the bound field, and verifies the published form as an approved user.
    PROJECT["PCF project<br/>Manifest, TypeScript, CSS, RESX"] --> BUILD["Local build<br/>Component bundle"]
    BUILD --> SOLUTION["Referenced by a solution project<br/>Build the solution ZIP"]
    SOLUTION --> IMPORT["After approval<br/>Import into the intended environment"]
    IMPORT --> BIND["On the Main form<br/>Bind the Choice and enter three option numbers"]
    BIND --> CHECK["Publish only the intended changes<br/>Verify with an approved non-admin user"]
```

1. **Package the component.** Create a separate solution project with `pac solution init` using the reviewed publisher name and prefix. Run `pac solution add-reference` pointing to the folder containing the `.pcfproj`. Build in the reviewed configuration and check the ZIP, version, and dependencies. A successful `npm` build is not a solution import.
2. **Import only after approval.** In Power Apps, confirm the target environment and use **Solutions → Import solution** for the reviewed ZIP. Confirm the component is listed. `pac pcf push` is a development shortcut, not the release workflow.
3. **Open the correct form.** In the practice solution, open the custom Service Request table's intended **Main form**. Select the existing **Request Stage** column in the preview. In its property pane, choose **Components → + Component** and select the imported **Request stage summary** control. If it's missing, check the solution import, form, and supported column type before changing anything.
4. **Fill the component settings.** Bind `requestStage` to that single Choice. Set **Open option value**, **In Progress option value**, and **Resolved option value** to the actual numeric option values from the approved table. Confirm the intended web form configuration, then save and publish only the approved changes.

```screenshot-callouts
image: ../../images/part22-learn-pcf-form-designer.png
title: Find the modern form designer
caption: Microsoft Learn shows the general Components pane on a sample form. For a field-bound PCF, select the existing field in the preview, then use Components in that field's property pane.
labelsExpanded: true
callouts:
  - y: 109
    title: Components pane
    detail: This is the general form palette, not the selected field's bindings.
  - y: 182
    title: Find a component
    detail: Use search when browsing the modern form's component list.
  - y: 315
    title: Form preview
    detail: Select Request Stage on your form before setting its component.
```

```screenshot-callouts
image: ../../images/part22-learn-pcf-field-properties.png
title: See the field binding and input settings
caption: This older Microsoft Learn screenshot uses Choices Picker in the classic editor. It shows the binding and configuration concepts. Don't copy its field, mapping, or device selections into the Northstar lab.
labelsExpanded: true
callouts:
  - y: 111
    title: Classic Controls tab
    detail: Older screens use Controls. Start with the modern form designer.
  - y: 206
    title: Selected component
    detail: For Northstar choose Request stage summary for the web form.
  - y: 343
    title: Bound column
    detail: Bind the card to the actual Request Stage Choice column.
  - y: 372
    title: Component inputs
    detail: Enter the three actual stage numbers, not the sample icon mapping.
```

## Verify the published result

On an approved synthetic request, check that the correct form loads and the shown stage matches the stored value. Test an empty stage, an unavailable value, and moving between rows. Verify as an approved non-admin that the card doesn't dirty the form, clear the field, add a tab stop, or hide the approved route for authorized stage changes. Check narrow widths, 200% zoom, and actual accessibility in the host. A web form check doesn't certify mobile or offline use.

**References:** [Package a code component](https://learn.microsoft.com/en-us/power-apps/developer/component-framework/import-custom-controls) · [Modern Components pane](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/add-move-configure-or-delete-components-on-form#add-components-to-a-form) · [Add a component to a column](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/add-move-configure-or-delete-components-on-form#add-components-for-a-column-on-the-form) · [Microsoft's older Choices Picker configuration](https://learn.microsoft.com/en-us/power-apps/developer/component-framework/tutorial-create-model-driven-field-component#deploy-and-configure-in-a-model-driven-app).
