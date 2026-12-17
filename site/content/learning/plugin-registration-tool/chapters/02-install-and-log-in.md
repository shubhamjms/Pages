---
title: 02 - Install and log in
summary: Launch the Windows tool, sign in, and select the environment before registering anything.
type: chapter
level: intermediate
updated: "2026-12-17"
draft: false
---

## Launch the tool

The Plug-in Registration Tool is a Windows desktop. It is not a page in Power Apps. Current installs come from the Power Platform CLI, not from an old standalone download.

1. Install the [Power Platform CLI](https://learn.microsoft.com/en-us/power-platform/developer/cli/introduction) on Windows. `pac tool` is a Windows command.
2. In a terminal, run `pac tool prt`.
3. The first launch downloads the tool and can add a Start menu shortcut. Later launches open the installed copy.
4. Use `pac tool list` if you need to confirm that PRT is installed.

You need a Dataverse user with permission to register components. Microsoft's service-endpoint walkthrough requires **System Customizer** or **System Administrator**. A user who can only read records can still open a connection, but must not register.

## Create the connection

Select **+ Create new connection**. The current tutorial uses these controls:

1. Keep **Office 365** selected. Older screenshots label the same online choice **Microsoft 365**.
2. Leave **Sign-in as current user** selected when the Windows session already uses the account that can access the environment.
3. Select **Show Advanced** only when you must enter a different account and that account does not use multifactor authentication. If the account uses MFA, leave **Show Advanced** cleared. The advanced credential boxes cannot complete that sign-in.
4. Select **Display list of available organizations** when the account can open more than one environment. If you leave it cleared, the tool uses the account's default organization. That is the easiest way to register in the wrong environment.
5. Select **Login**.
6. If the organization list appears, read the organization name and URL, select the approved environment, and select **Login** again.

```screenshot-callouts
image: ../images/prt-login.png
title: Sign in before you register
caption: Microsoft Learn login dialog with Show Advanced open. Keep Office 365 selected. Leave Show Advanced cleared when the account uses multifactor authentication.
learnSource: https://learn.microsoft.com/en-us/power-apps/developer/data-platform/tutorial-write-plug-in
labelsExpanded: true
callouts:
  - y: 125
    title: Office 365
    detail: Keep this selected for online Dataverse.
  - y: 182
    title: Current user
    detail: Leave selected unless another non-MFA account is required.
  - y: 198
    title: Organization list
    detail: Select this when the account can open more than one environment.
  - y: 214
    title: Show Advanced
    detail: Clear this when the account uses multifactor authentication.
  - y: 429
    title: Login
    detail: Sign in, then confirm the organization before you register.
```

```mermaid
---
config:
  htmlLabels: false
---
flowchart TD
    accTitle: Plug-in Registration Tool login
    accDescr: Launch pac tool prt, create a connection, keep Office 365 selected, avoid Show Advanced for MFA, display the organization list when the account has multiple environments, and confirm the organization before registering.
    START["pac tool prt"] --> NEW["+ Create new connection"]
    NEW --> ONLINE["Office 365 or Microsoft 365"]
    ONLINE --> WHO{"Which account?"}
    WHO -->|"Current user, or any MFA account"| CURRENT["Sign-in as current user"]
    WHO -->|"Different account without MFA"| ADVANCED["Show Advanced and enter that account"]
    CURRENT --> LIST{"More than one environment?"}
    ADVANCED --> LIST
    LIST -->|Yes| PICK["Display list of available organizations"]
    LIST -->|No| DEFAULT["Default organization is used"]
    PICK --> CHECK["Read the name and URL, then Login"]
    DEFAULT --> CHECK
```

## Login fields

| Label | What it controls | What to do |
| --- | --- | --- |
| **Office 365** / **Microsoft 365** | Online Dataverse sign-in. The wording depends on the installed tool. | Keep this selected for Power Platform and Dynamics 365 online. |
| **Sign-in as current user** | Uses the account already signed in on this Windows session. | Leave this selected unless you have a specific non-MFA account to enter. |
| **Show Advanced** | Reveals credential boxes for another account. | Clear it when the account uses MFA. Do not type a password into a box the MFA flow will not use. |
| **Display list of available organizations** | After the first Login, shows environments this account can open. | Select it whenever the account has more than one environment. |
| **Login** | Starts Microsoft sign-in, or confirms the organization you selected. | Use it twice when the organization list is enabled: once to sign in, once after you select the environment. |
| Organization name and URL | Identifies the Dataverse environment, not just the tenant. | Stop if either value is not the approved environment. Close the connection and start again. |

## On-premises login is a different dialog

If the deployment type is an on-premises server rather than Office 365, the dialog asks for the server and logon account instead of the online organization picker. Those fields identify the server, port, organization, domain, and user. They are not the path for online Dataverse. Do not fill them with an `https://org.crm.dynamics.com` address and expect the Office 365 flow.

## Confirm the connection before you register

The tool opens a tab for the organization. The tab title and the tree belong to that environment only. A second **Create new connection** can open another environment beside it. Check the tab before every register, update, or unregister action.

A saved connection can be reopened later. Reopening it does not guarantee that your role, the environment URL, or the selected solution is still the one you intend. Read the organization again.

## Still to capture

The login dialog above is labeled. These screens are not in the current Microsoft Learn image:

| Screenshot | Labels to place |
| --- | --- |
| Organization picker after the first Login | Organization name; URL; second Login |
| Connected tool tab | Tab title showing the organization you meant to open |

Sources: [Tutorial: Write and register a plug-in](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/tutorial-write-plug-in) and [Dataverse development tools](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/download-tools-nuget).
