---
title: Web resource types and uploads
summary: choose a Power Apps web-resource type, upload files in a solution, and connect them to the right model-driven app surface.
updated: "2026-12-11"
---

## What is a web resource?

A **web resource** is a named file stored in Dataverse for use by a model-driven app. Uploading it makes the file available to the platform; it does not make the app run or display it. A JavaScript file needs a caller such as a form event or command. An image needs a component or page that uses it. This is separate from a record attachment, a [PCF control](#/learn/dynamics-365-crm/pcf-components), and a server plug-in.

After the [client-side concepts](#/learn/dynamics-365-crm/client-side-customization#start-here), use this guide to [pick a type](#/learn/dynamics-365-crm/client-side-customization/web-resources#choose-the-right-file-type), [upload it](#/learn/dynamics-365-crm/client-side-customization/web-resources#upload-a-new-web-resource), then [connect it to the app](#/learn/dynamics-365-crm/client-side-customization/web-resources#connect-the-resource-to-the-app).

## Before choosing a type

Match the **file**, the maker **Type**, and the **consumer** that actually uses it.

```flow-explorer
id: resource-path
title: Which file and consumer go together?
expanded: true
cases:
  - label: React when a form opens
    steps:
      - { label: File, detail: requestForm.js }
      - { label: Maker type, detail: Script (JScript) }
      - { label: Consumer, detail: Form library plus an OnLoad handler. }
    outcome: Uploading a script makes it available; the handler tells the app when to call it.
  - label: Display a help card
    steps:
      - { label: Files, detail: HTML for content; CSS and an image for appearance. }
      - { label: Maker types, detail: "Webpage, Style Sheet, and the matching image type." }
      - { label: Consumer, detail: The form displays HTML; HTML loads the companion files. }
    outcome: CSS styles the help card, not the standard Dynamics form.
  - label: Provide data for another resource
    steps:
      - { label: Files, detail: "An XML file and, if needed, an XSL transformation." }
      - { label: Maker types, detail: Data (XML) and StyleSheet (XSL). }
      - { label: Consumer, detail: A component that reads the XML or applies the transform. }
    outcome: Uploading XML does not create Dataverse rows or run a transformation.
  - label: Show translated messages
    steps:
      - { label: File, detail: A .resx file per language. }
      - { label: Maker type, detail: String (RESX) with the right language and LCID. }
      - { label: Consumer, detail: A JavaScript library with the matching dependency. }
    outcome: The script can look up a translated message by key.
```

## Choose the right file type

| File | Type to choose | What actually uses it |
|---|---|---|
| `.js` | **Script (JScript)** | A form library and event handler, a supported JavaScript command, or a script tag inside your own HTML resource. `JScript` is the maker label for JavaScript. Upload compiled `.js`, not TypeScript `.ts` or a Node test file. |
| `.htm`, `.html` | **Webpage (HTML)** | An HTML web resource component in a form body, or an HTML page opened by `Xrm.Navigation.openWebResource`. It runs in the browser; no server-side HTML processing. |
| `.css` | **Style Sheet (CSS)** | A stylesheet linked from your own HTML resource. It does not style the model-driven app shell or standard form controls. |
| `.png` | **Image (PNG)** | A static image such as a diagram or transparent raster graphic in a form or HTML page. |
| `.jpg` | **Image (JPG)** | A raster photo or illustration that does not need transparency. |
| `.gif` | **Image (GIF)** | An image when the existing asset is a GIF; prefer a static, accessible image when motion is unnecessary. |
| `.ico` | **Image (ICO)** | A Windows icon file for a surface that explicitly accepts it. Check the target's supported icon format. |
| `.svg` | **Vector format (SVG)** | A scalable icon, for example a custom table icon. Use reviewed SVG without embedded scripts; don't treat SVG as equivalent to a passive PNG. |
| `.xml` | **Data (XML)** | A non-sensitive data file that another resource explicitly reads. Uploading it does not create Dataverse rows or run an import. |
| `.xsl`, `.xslt` | **StyleSheet (XSL)** | A transformation file for a consumer that explicitly supports XSLT, not a substitute for CSS. Uploading it does not run a transform. |
| `.resx` | **String (RESX)** | Localized text keys for a JavaScript resource that declares a dependency on the RESX. Set the language and include the LCID in the Name. |

The Dataverse type catalog also lists **Silverlight (XAP)** as a legacy type. Do not use it for new model-driven app work. Check the target designer's supported types before creating a resource. A renamed file does not change its format: don't rename `.zip`, `.json`, or `.ts` to `.js` to get it through the picker.

## Upload a new web resource

**Read-only walkthrough:** use the screenshot without saving. **Hands-on practice:** confirm your approved environment, unmanaged solution and publisher. Uploading or publishing a resource can affect existing consumers; do not do it in a shared form or app without approval.

1. Go to **Power Apps → Solutions**, open the approved unmanaged solution, then select **New → More → Web resource**.
2. Select **Upload file** and choose the original file. Check that **Type** matches the extension using the table above. This is the same initial upload workflow for each type.
3. Set a readable **Display name** and check the technical **Name**. If the pane supplies `learn_`, enter `/scripts/requestGuidance.js` to get `learn_/scripts/requestGuidance.js`. The slash separates the prefix from the folder; don't type the prefix twice. **Name** and **Type** cannot be changed after the first save, so check both now. Use consistent casing for related paths.
4. Add a short description naming its purpose and consumers. If it is RESX, also set **Language** to match its filename LCID. Keep the editable source in your project outside Dataverse.
5. **Save**, then **Publish** the selected resource with approval. The stored URL can help you check that a resource is served, but opening a JavaScript URL only shows the file. It does not verify the function runs on any form.
6. Configure the consumer and publish anything you changed there: the form, command, or app component. Open that actual form/page in the target app to verify it.

```screenshot-callouts
image: ../../images/part16-learn-new-web-resource.png
title: New web resource
caption: Microsoft Learn screenshot of the modern New web resource pane. The prefix shown is an example. Publish is a separate action after saving.
learnSource: https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-edit-web-resources
labelsExpanded: true
callouts:
  - y: 173
    title: Upload file
    detail: Choose the original file from your local source folder.
  - y: 322
    title: Display name
    detail: Give it a label that another maker can find.
  - y: 475
    title: Name and publisher prefix
    detail: The stored name includes the prefix. Verify the path before saving.
  - y: 630
    title: Type
    detail: Match the type to the file extension. It cannot change after creation.
  - y: 937
    title: Language for RESX
    detail: Set the language to match the LCID in a RESX filename.
  - y: 1370
    title: Save
    detail: Save the definition, then publish the approved resource separately.
```

The documented default upload setting is **5 MB**. An environment can configure a different limit; it also affects attachments. Keep learning files small instead of changing that setting. If the picker rejects a file, check the extension, Type, size, and environment configuration before retrying.

## Connect the resource to the app

### JavaScript used by a form or command

Upload **Script (JScript)**. For a form event, add the `.js` resource under **Form libraries** and name the exposed function in the handler. That is different from **Components → Display**, which is where an HTML or Image resource can be placed in the form body. A main-form command selects its own JavaScript library/action and inputs. Don't add a write to an OnLoad handler just to check that the upload worked.

```screenshot-callouts
image: ../../images/part16-learn-form-library.png
title: Add the JavaScript library
caption: Microsoft Learn screenshot of the Add JavaScript Library dialog on an Account form. The existing libraries are examples; choose your own uploaded resource for Service Request.
learnSource: https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/configure-event-handlers-legacy
labelsExpanded: true
callouts:
  - y: 316
    title: Form libraries
    detail: Add library opens the selector from this form.
  - y: 408
    title: Search
    detail: Search for the display name of your uploaded script.
  - y: 517
    title: Verify the Name
    detail: Check the publisher prefix and file path before selecting the row.
  - y: 1434
    title: New or Add
    detail: Add uses your selected library. New creates a resource you do not already have.
```

### HTML, CSS, and an image together

For a small static help card, upload three **separate** resources. These names assume `learn_` is the solution prefix; enter only the portion after the existing prefix when the pane supplies it.

| Stored Name | Type | What to do next |
|---|---|---|
| `learn_/help/requestHelp.html` | Webpage (HTML) | Add this to the Main form body with **Components → Display → HTML web resource**. |
| `learn_/styles/requestHelp.css` | Style Sheet (CSS) | Reference this from the HTML. There is no separate CSS component to insert on the form. |
| `learn_/images/request.svg` | Vector format (SVG) | Use a reviewed static icon. Reference it from HTML, or add a suitable image separately with **Components → Display → Image web resource**. |

Save this local `requestHelp.html`, then upload it as the HTML resource:

```html requestHelp.html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>Request help</title>
    <link rel="stylesheet" href="../styles/requestHelp.css">
  </head>
  <body>
    <main class="request-help">
      <img src="../images/request.svg" width="24" height="24" alt="">
      <h1>Resolution summary</h1>
      <p>Before resolving a request, record what changed and how you checked it.</p>
    </main>
  </body>
</html>
```

```css requestHelp.css
.request-help {
  border: 1px solid #587387;
  padding: 1rem;
  font: 1rem/1.5 system-ui, sans-serif;
}
```

```xml request.svg
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24">
  <path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"
        d="M5 4h14v16H5z M8 9h8 M8 14h8"/>
</svg>
```

`../` goes up from `help` to the common prefix path before entering `styles` or `images`. If the card appears without its styles or icon, compare those **published Names and casing** against the relative links and check the failed URL in browser Developer Tools. The icon is decorative in this example because the heading already explains the content. Provide useful alternative text if an image on its own conveys information. An embedded HTML resource is its own page; don't assume it shares the parent form library or add CSS to the host app through it.

### XML, XSL, and translations

- **XML data:** upload a small file such as `data/helpTopics.xml` with Type **Data (XML)**. Test the consuming resource reads the published path and handles missing/malformed data. It's not a place for customer records, credentials, or private configuration.
- **XSL stylesheet:** upload `transforms/helpTopics.xsl` with Type **StyleSheet (XSL)** only for a reviewed consumer that actually performs the transformation. Test the result in that client; no transform runs just because XML and XSL files sit in the same solution.
- **RESX strings:** create matching keys such as `ResolutionReminder` in reviewable `.resx` files. Upload `strings/Request.1033.resx` and, if enabled, `strings/Request.1036.resx`, with language English (United States) and French (France) respectively. In web-resource dependencies, add both as dependencies of the JavaScript library and publish the affected resources. The code calls `Xrm.Utility.getResourceString("learn_/strings/Request", "ResolutionReminder")` with the **base name**, not `.1033.resx`. Test language selection and missing keys; the chosen language can be present but lack the key.

Source references do not automatically add every referenced file as a solution dependency. Include all required resources in the solution; review supported dependencies and publish them explicitly. Dependencies load in parallel and do not establish script initialization order.

## Update, reuse, or remove a resource

| What you want to do | Action |
|---|---|
| Change the contents while keeping all references | Open the **existing** resource, upload the new file of the same type, verify its Name, then save and publish. Test consumers because each can pick up the change. |
| Bring a resource that already exists in this environment into this solution | Use **Add existing → More → Web resource** and select the existing component. This includes it; it does not upload a file or create an independent copy. |
| Use a different technical name or type | Create a new resource, change and publish its consumers, verify them, then review dependencies before retiring the old one. |
| Undo a bad update | Restore the reviewed prior file through the solution process and publish the affected components. Disable only your handler if immediate containment is approved. Do not delete a shared library to stop an event. |

## Questions and answers

#### Will uploading a .js file show anything by itself?

No. Upload, save, and publish the resource, then tell the form or command which function to call. A file can be available in the library list without being attached to any event.

#### Can a .css file change the standard Dynamics 365 form layout?

No. Use supported form layout settings or an appropriate component. The CSS example styles only its own HTML page.

#### Why not put a secret or customer export in a web resource?

The file is delivered to the client under the Dataverse access context. Users with access to it can inspect its contents. A web resource is not a secure configuration store or a substitute for record permissions.

## Official references

- [Create, edit, and attach web resources](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-edit-web-resources)
- [Web-resource file types, size settings, and references](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/web-resources)
- [HTML web resources and relative file paths](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/webpage-html-web-resources)
- [Image web resources](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/image-web-resources)
- [Localized RESX strings](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/resx-web-resources)
- [Web-resource dependencies](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/web-resource-dependencies)

**Next:** [JavaScript web resources: libraries and namespaces](#/learn/dynamics-365-crm/client-side-customization/javascript-web-resources). Learn how the form locates a function before you register one.
