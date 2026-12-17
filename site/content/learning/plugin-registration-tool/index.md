The Plug-in Registration Tool is the Windows desktop used to connect to Dataverse and register server extensions. This course walks through the login, the registration tree, and every major dialog. Screenshots come in the next pass. Each chapter already names the screen and the labels that will be placed on it.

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

Do not invent a screen. Capture the live dialog, then place the labels listed in that chapter's **Capture later** table.

| Chapter | Screen to capture |
| --- | --- |
| Install and log in | Create New Connection, then the organization list |
| Main window | Connected tree and the Register menu |
| Assembly | Register New Assembly after Load Assembly |
| Step | Register New Step with the stage and mode groups visible |
| Image | Register New Image with the attribute list open |
| Service endpoint | Register New Service Endpoint |
| Webhook | Register New Web Hook, once for each authentication type if the value area changes |
| Actions and packages | Package import command, and a workflow activity node if one is registered |
