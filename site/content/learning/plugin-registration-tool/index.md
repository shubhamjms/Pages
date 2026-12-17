The Plug-in Registration Tool is the Windows desktop used to connect to Dataverse and register server extensions. This course walks through the login, the registration tree, and the major dialogs. The labeled screens are official Microsoft Learn images. Use **Contents** to jump to a part or chapter.

Read the chapters in order the first time. After that, open the chapter for the dialog you are filling in.

```mermaid
---
config:
  htmlLabels: false
  flowchart:
    nodeSpacing: 18
    rankSpacing: 28
---
flowchart TD
    accTitle: Plug-in Registration Tool learning path
    accDescr: Start with the registration map, then log in and learn the window. Register an assembly, step, and image before service endpoints, webhooks, actions, and solution follow-up.
    MAP["01 What the tool registers"] --> LOGIN["02 Install and log in"]
    LOGIN --> WINDOW["03 Main window and actions"]
    WINDOW --> ASM["04 Assembly or package"]
    ASM --> STEP["05 Step"]
    STEP --> IMAGE["06 Image"]
    WINDOW --> ENDPOINT["07 Service endpoint"]
    WINDOW --> HOOK["08 Webhook"]
    ASM --> ACTION["09 Actions, activities, packages"]
    STEP --> AFTER["10 Solutions and updates"]
    ENDPOINT --> AFTER
    HOOK --> AFTER
    IMAGE --> AFTER
    ACTION --> AFTER
```

## What this course covers

- How to launch the tool and sign in, including the organization list.
- What each registration object is, and which menu action creates it.
- Every field on the assembly, step, image, service endpoint, and webhook dialogs.
- How custom workflow activities, classic actions, custom APIs, and plug-in packages differ.
- What the tool does not do, especially choosing a solution at registration time.

The short Dataverse lab at [Use the Plug-in Registration Tool](#/learn/dynamics-365-crm/plug-ins-and-server-side-logic/plugin-registration) remains the exercise for one Create sample. This course is the field reference for the whole tool.

## Screenshots still to capture

Do not invent a screen. These dialogs are not in the labeled set yet:

| Chapter | Screen still needed |
| --- | --- |
| Install and log in | Organization picker after the first Login |
| Service endpoint | System Jobs list for the saved endpoint |
| Webhook | Register New Web Hook dialog, with the secret cropped |
| Actions and packages | Package import command; Register New Data Provider dialog |
